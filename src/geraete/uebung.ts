import { computed, effectScope, ref, shallowRef, watch } from 'vue'
import type { ClassId, KeineZeitGrund, WkrPunkt, Sprache } from '../types'
import { WKR_ANNAHMEN } from '../wkr/annahmen'
import { istNichtGestartet, maskeFuer } from '../wkr/maske'
import type { ListenSicht, ListenStart } from '../wkr/sicht'
import { teileVon, type ListenTeil } from '../wkr/liste'
import { zufallAus } from '../lib/beispielwerte'
import { NICHT_GESTARTET } from '../lib/abmeldung'
import { disqCodes } from '../lib/scoring'
import { neueSaat } from '../lib/saat'
import { uebungsSchritt, uebungsSicht, uebungsStand, ziehVor, type UebungsStand } from '../wkr/uebung'
import type { ListenAufgabe } from './aufgaben'
import type {
  BestandEintrag,
  EigenerAbschluss,
  EntwurfEintrag,
  ErfassungsQuelle,
  MaskenZeile,
  PruefZeile,
  Pruefung,
  SchlangenEintrag,
  ZeilenStufe,
  ZuletztZeile,
} from './erfassen'

/**
 * Übungs-Kern der WKR-Maske (W3, Plan docs/plan-wkr-w3.md §4.2, G13, 21.11.2026): dieselbe Schnittstelle wie die
 * echte Erfassung ({@link ErfassungsQuelle}), aber **ohne Transport, ohne Ablage, ohne Store** – kein WebSocket, kein
 * fetch, nichts im localStorage (die Ansicht legt die Oberfläche selbst ab). Die Sicht kommt aus wkr/uebung.ts
 * (erfundene Starts ohne Namen); jede Zeile bekommt nach WKR_ANNAHMEN.uebungQuittungMs ihre Quittung, die Zeile zum
 * `uebungRueckfrageBei`. Start einmal eine Beispiel-Rückfrage.
 *
 * Übungstakt (Nutzer 21.11.2026: „dass der nächste Starter immer erst so 2–6 Sekunden später kommt, nachdem man was
 * geschickt hat. Dann hin und wieder auch mal vorher“; WKR_ANNAHMEN.uebungFolgeNachSenden Y1–Y3): Ist die eigene
 * Schlange nach dem Abschicken leer, kommt der nächste Start nach zufällig {@link UEBUNG_FOLGE_MS}. Jeder
 * {@link UEBUNG_FRUEH_JEDER}. gezeigte Start zieht einen weiteren nach sich, der ebenso nach 2–6 s kommt – auch wenn der
 * WKR noch nichts geschickt hat (dann stehen zwei an, wie früher). `uebungTaktSek` ist nur noch der Rückfall, wenn
 * der WKR so lange nichts tut. Zufall aus einer Saat je Übung (Tests: `saat`).
 */

/** Wartezeit vom Abschicken bis zum nächsten Start, zufällig gleichverteilt in [von, bis] ms (Nutzer 21.11.2026). */
export const UEBUNG_FOLGE_MS = [2000, 6000] as const
/**
 * Jeder wievielte gezeigte Start schon „vorher“ einen weiteren nach sich zieht – zufällig neu gezogen in [von, bis]
 * nach jedem frühen (Nutzer: „hin und wieder“; der 4.–6. ist häufig genug zum Üben der Schlange, aber nicht die Regel).
 */
export const UEBUNG_FRUEH_JEDER = [4, 6] as const

export interface UebungsOptionen {
  regelwerk: string
  typeId: string
  /** Steg: nur Ablegen bzw. Anlegen üben (F16); ohne = ganzer Steg. */
  teil?: ListenTeil
  /**
   * Gewünschte Sprache der Liste – die Gerätesprache (WkrUebung, SG5); gilt nur, wenn das Regelwerk sie anbietet
   * (wkr/uebung.ts uebungsStand), sonst und ohne Angabe die des Regelwerks. Eine andere Sprache unter „Mehr“ übersetzt
   * WkrGeraet wie bei jeder Liste (wkr/sprache.ts) – der Kern baut dafür nichts neu.
   */
  sprache?: Sprache
  /** Uhr (Tests); Vorgabe Date.now. */
  uhr?: () => number
  /** Rückfall-Takt in ms, wenn der WKR so lange nichts tut (Vorgabe WKR_ANNAHMEN.uebungTaktSek). */
  taktMs?: number
  /** Saat des Zufalls (Wartezeiten, früher Start); Vorgabe neu je Übung. */
  saat?: number
  /** Wartezeit bis zum nächsten Start in ms, [von, bis] (Vorgabe {@link UEBUNG_FOLGE_MS}; Tests: [0, 0]). */
  folgeMs?: readonly [number, number]
}

interface UebZeile {
  z: number
  s: string
  sn?: string
  klasse: string | null
  t?: ListenTeil
  k?: true
  punkt: WkrPunkt | null
  zellen: Record<string, string>
  /** „Keine Zeit“ (W5.4, ZT4) wie im echten Kern: ersetzt das Kennzeichen des Starts, ein Wert im Feld hebt es auf. */
  kz?: Record<string, KeineZeitGrund>
  stufe: ZeilenStufe
  /** Stand der Übung vor dieser Zeile – zum Zurückholen, solange nichts anderes geschah. */
  vorher: UebungsStand
  nachher: UebungsStand
}

export function oeffneUebung(o: UebungsOptionen): ErfassungsQuelle {
  const uhr = o.uhr ?? Date.now
  const teil = o.teil && teileVon(o.typeId) ? o.teil : undefined
  // Ohne gezeigte Starts beginnen: Die Übung zeigt gleich selbst, bis die eigene Schlange einen hat (zeige()).
  let stand = uebungsStand(o.regelwerk, o.typeId, o.sprache, 0)
  const kennung = uebungsSicht(stand).liste
  const aufgabe: ListenAufgabe = { art: 'liste', liste: kennung, ...(teil ? { teil } : {}) }
  const sichten = shallowRef<Readonly<Record<string, ListenSicht | null>>>({ [kennung]: uebungsSicht(stand) })
  const rev = ref(0)
  // Am Tisch (Knoten): die vorgezogene Klasse für den Vorschlag (Y4); sonst immer null.
  const vorgezogen = shallowRef<ClassId | null>(null)
  let zeilen: UebZeile[] = []
  const abschl: EigenerAbschluss[] = []
  const entw = new Map<string, { sn?: string; zellen: Record<string, string> }>()
  const timer = new Set<ReturnType<typeof setTimeout>>()
  let naechsteZ = Math.max(1, Math.floor(uhr()))
  let neue = 0
  let gestoppt = false

  const sicht = () => sichten.value[kennung]!
  const setzeStand = (neu: UebungsStand, status?: ListenSicht['status']) => {
    stand = neu
    const s = uebungsSicht(stand)
    s.status = status ?? sicht().status
    sichten.value = { [kennung]: s }
    vorgezogen.value = stand.erledigt !== undefined ? (stand.vorziehen ?? null) : null
  }
  const spaeter = (ms: number, f: () => void) => {
    const t = setTimeout(() => {
      timer.delete(t)
      if (!gestoppt) f()
    }, ms)
    timer.add(t)
  }
  const geaendert = () => rev.value++

  const scope = effectScope(true)

  const eigen = (liste: string) => liste === kennung
  // Knoten (W5.3): der Starter steht im Bestand – Startnummer und Klasse von dort.
  const startVon = (s: string): Pick<ListenStart, 'key' | 'startNr' | 'klasse'> | undefined => [...sicht().schlange, ...sicht().danach, ...(sicht().bestand ?? [])].find((x) => x.key === s)
  /** Liste ohne Lauf (Knoten, KN8): kein Takt, kein Zeigen. */
  const tisch = !!sicht().bestand
  // Gerät für den ganzen Steg (WKR_ANNAHMEN.stegGanzAblegenZuerst, T3): Anlegen erst, wenn das Ablegen geschickt ist.
  const passt = (s: ListenStart, t: ListenTeil | undefined) =>
    t ? !s.teile?.[t] && !(t === 'an' && !teil && WKR_ANNAHMEN.stegGanzAblegenZuerst && !s.teile?.ab) : !(s.teile?.ab && s.teile?.an)

  // --- Übungstakt (Nutzer 21.11.2026, Y1–Y3) ---
  const zufall = zufallAus(o.saat ?? neueSaat())
  const zwischen = (von: number, bis: number) => von + Math.floor(zufall() * (bis - von + 1))
  const folge = o.folgeMs ?? UEBUNG_FOLGE_MS
  const wartezeit = () => zwischen(folge[0], folge[1])
  const ziehFrueh = () => zwischen(UEBUNG_FRUEH_JEDER[0], UEBUNG_FRUEH_JEDER[1])
  let fruehBei = ziehFrueh()
  let gezeigt = 0
  /** Der eine geplante nächste Start (nach dem Abschicken oder „vorher“) – nie zwei zugleich. */
  let kommt: ReturnType<typeof setTimeout> | null = null
  let ruhe: ReturnType<typeof setTimeout> | null = null
  const aktiv = () => !gestoppt && !tisch && sicht().status === 'aktiv'
  /**
   * Was der WKR gerade vor sich hat: gezeigte Starts seines Teils (ohne „Als Nächstes“ vorab – die sieht der Vorsteg
   * bzw. das Ablegen immer, sie sind nicht „der nächste Starter“).
   */
  const vorIhm = () => sicht().schlange.filter((s) => !s.vorab && !s.entfaellt && passt(s, teil)).length

  function plane(ms: number) {
    if (kommt !== null || gestoppt) return
    kommt = setTimeout(() => {
      kommt = null
      zeige()
    }, ms)
  }
  function stoppeKommt() {
    if (kommt !== null) clearTimeout(kommt)
    kommt = null
  }
  /** Rückfall: Tut der WKR `taktMs` lang nichts, kommt trotzdem ein Start (wie früher der feste Takt). */
  function weckeRuhe() {
    if (ruhe !== null) clearTimeout(ruhe)
    // Am Tisch (Knoten) gibt es keinen Takt – auch keinen Rückfall.
    ruhe = gestoppt || tisch
      ? null
      : setTimeout(() => {
          ruhe = null
          zeige()
        }, o.taktMs ?? WKR_ANNAHMEN.uebungTaktSek * 1000)
  }
  /**
   * Zeigt den nächsten Start – am Steg-Anlegen so viele, bis einer anlegen kann (der zuletzt gezeigte ist noch im
   * Boot, T1/T2). Pausiert/abgemeldet zeigt nichts; „Weiter“ holt es nach. Jeder `fruehBei`. zieht einen weiteren nach.
   */
  function zeige() {
    weckeRuhe()
    if (!aktiv()) return
    const vorher = vorIhm()
    for (let i = 0; i < WKR_ANNAHMEN.schlange; i++) {
      const neu = uebungsSchritt(stand, null)
      if (neu === stand) break
      setzeStand(neu)
      if (vorIhm() > vorher) break
    }
    if (++gezeigt >= fruehBei) {
      gezeigt = 0
      fruehBei = ziehFrueh()
      plane(wartezeit())
    }
  }
  /** Nach dem Abschicken (oder „Weiter“): Hat der WKR nichts mehr vor sich, kommt der nächste nach 2–6 s. */
  function naechsterBald() {
    weckeRuhe()
    if (aktiv() && vorIhm() === 0) plane(wartezeit())
  }

  /** Quittung nach kurzer Zeit; die Zeile zum n-ten Start bekommt einmal die Beispiel-Rückfrage (G13). */
  function quittiere(z: UebZeile, rueckfrage: boolean) {
    spaeter(WKR_ANNAHMEN.uebungQuittungMs, () => {
      if (!zeilen.includes(z)) return
      if (rueckfrage) {
        const [feld, wert] = Object.entries(z.zellen).find(([, w]) => w !== '') ?? Object.entries(z.zellen)[0] ?? ['', '']
        const aufbau = z.klasse ? maskeFuer(sicht(), z.klasse as never) : null
        const anders = aufbau?.teile.find((t) => t.feld === feld)?.codes.find((c) => c.code !== wert)?.code ?? (wert === '' ? '1' : '')
        const lauf = [...sicht().schlange, ...sicht().danach].find((x) => x.key === z.s)?.lauf ?? (tisch ? 'manoevrieren/0' : 'manoevrieren/1')
        z.stufe = { stufe: 'rueckfrage', zellen: [{ feld, lauf, steht: anders }] }
      } else z.stufe = { stufe: 'uebernommen' }
      geaendert()
    })
  }

  function neueZeile(z: Omit<UebZeile, 'z' | 'stufe' | 'vorher' | 'nachher'>, vorher: UebungsStand): number {
    const zeile: UebZeile = { ...z, z: naechsteZ++, stufe: { stufe: 'unterwegs', gesendet: true }, vorher, nachher: stand }
    zeilen.push(zeile)
    zeilen = zeilen.slice(-WKR_ANNAHMEN.zuletzt)
    if (!z.k) neue++
    // Keine Beispiel-Rückfrage auf „Nicht gestartet“ (24.11.2026, NG7): Am Bedienrechner stünde in der leeren Disq.-Zelle
    // nichts anderes – eine erfundene Rückfrage dort lehrte etwas Falsches.
    quittiere(zeile, !z.k && !istNichtGestartet(z.zellen) && neue === WKR_ANNAHMEN.uebungRueckfrageBei)
    geaendert()
    return zeile.z
  }

  const stufeLesen = () => void rev.value
  const listen = scope.run(() => computed(() => [aufgabe]))!
  const schlange = scope.run(() =>
    computed(() => ({ [kennung]: sicht().schlange.filter((s) => passt(s, teil)).map((s): SchlangenEintrag => ({ ...s })) })),
  )!
  const stufen = scope.run(() =>
    computed(() => {
      stufeLesen()
      return Object.fromEntries(zeilen.map((z) => [z.z, z.stufe])) as Record<number, ZeilenStufe>
    }),
  )!
  const zuletzt = scope.run(() =>
    computed(() => {
      stufeLesen()
      return zeilen
        .slice()
        .reverse()
        .map((z): ZuletztZeile => ({
          z: z.z,
          liste: kennung,
          s: z.s,
          ...(z.sn !== undefined ? { sn: z.sn } : {}),
          ...(z.t ? { teil: z.t } : {}),
          punkt: z.punkt,
          korrektur: !!z.k,
          zellen: { ...z.zellen },
          stufe: z.stufe,
          ...(z.kz && Object.keys(z.kz).length > 0 ? { kz: { ...z.kz } } : {}),
        }))
    }),
  )!
  const entwuerfe = scope.run(() =>
    computed(() => {
      stufeLesen()
      return [...entw.entries()].map(([k, e]): EntwurfEintrag => {
        const i = k.lastIndexOf('|')
        const t = k.slice(i + 1)
        return { liste: kennung, s: k.slice(0, i), ...(t === 'ab' || t === 'an' ? { teil: t } : {}), ...(e.sn !== undefined ? { sn: e.sn } : {}), zellen: { ...e.zellen } }
      })
    }),
  )!
  const ek = (s: string, t: ListenTeil | undefined) => `${s}|${t ?? ''}`
  const wartend = scope.run(() =>
    computed(() => {
      stufeLesen()
      return zeilen.filter((z) => z.stufe.stufe === 'unterwegs').length
    }),
  )!
  // Wie im Kern (geraete/erfassen.ts): seit wann etwas ohne Quittung wartet, über einen Reiterwechsel hinweg.
  const wartendSeit = shallowRef<number | null>(null)
  scope.run(() => watch(() => wartend.value > 0, (ja) => (wartendSeit.value = ja ? (wartendSeit.value ?? Date.now()) : null)))

  /**
   * Werte der Zeilen eines Starts übereinander: ein leerer Wert eines ANDEREN Steg-Teils löscht nicht, was ein Teil
   * gesetzt hat (gemeinsame Disq./Bemerkung, Prüfbefund W3 21.11.2026 – wie geraete/erfassen.ts mit `wt`).
   */
  function stapel(reihe: readonly UebZeile[]): Record<string, string> {
    const out: Record<string, string> = {}
    const von = new Map<string, ListenTeil | undefined>()
    for (const z of reihe) {
      for (const [f, w] of Object.entries(z.zellen)) {
        if (w === '' && von.has(f) && von.get(f) !== undefined && von.get(f) !== z.t) continue
        out[f] = w
        von.set(f, z.t)
      }
    }
    return out
  }

  function pruefung(liste: string, punkt: WkrPunkt, t?: ListenTeil): Pruefung {
    if (!eigen(liste)) return { zeilen: [], offen: [], x: [] }
    const jeStart = new Map<string, PruefZeile>()
    for (const z of zeilen) {
      if (z.punkt !== punkt || (t !== undefined && z.t !== undefined && z.t !== t)) continue
      const zellen = stapel(zeilen.filter((x) => x.s === z.s && x.punkt === punkt && x.z <= z.z && (t === undefined || x.t === undefined || x.t === t)))
      jeStart.set(z.s, { s: z.s, ...(z.sn !== undefined ? { sn: z.sn } : {}), klasse: z.klasse, zellen, stufe: z.stufe, x: Object.values(zellen).some((w) => w.split(/[\s,;/]+/).includes('X')) })
    }
    const out = [...jeStart.values()]
    const b = sicht().bestand
    const offen = b
      ? b.filter((x) => !x.erledigt).map((x): SchlangenEintrag => ({ key: x.key, startNr: x.startNr, klasse: x.klasse, titel: '', lauf: '' }))
      : sicht().punkt?.id === punkt
        ? sicht().schlange.filter((s) => !s.vorab && !s.entfaellt && passt(s, t)).map((s) => ({ ...s }))
        : []
    return { zeilen: out, offen, x: out.filter((z) => z.x).map((z) => z.sn ?? z.s) }
  }

  function status(liste: string, st: ListenSicht['status']): number | null {
    if (gestoppt || !eigen(liste)) return null
    setzeStand(stand, st)
    if (st === 'aktiv') naechsterBald()
    return naechsteZ++
  }

  // Der erste Start steht sofort da.
  zeige()
  gezeigt = 0

  return {
    uebung: true,
    vorgezogen,
    /**
     * „Klasse vorziehen“ (Nutzer 22.11.2026, R7-45, Y4): wirkt einmal auf den nächsten gezeigten Start. Steht gerade
     * keiner vor dem WKR (nach dem Abschicken läuft der Übungstakt), kommt er sofort – der Übende will die Maske sehen.
     */
    zieheKlasseVor(liste, klasse) {
      if (gestoppt || !eigen(liste)) return false
      const neu = ziehVor(stand, klasse)
      if (neu === stand) return stand.vorziehen === klasse
      setzeStand(neu)
      if (aktiv() && vorIhm() === 0) {
        stoppeKommt()
        zeige()
      }
      return true
    },
    verbunden: scope.run(() => computed(() => true))!,
    verbindung: scope.run(() => computed(() => 'verbunden' as const))!,
    entzogen: scope.run(() => computed(() => false))!,
    listen,
    // Die Übung meldet sich ab wie bisher (Ruhe mit „Weiter digital“, WKR_ANNAHMEN.abmeldenUebungWieBisher).
    abgemeldet: scope.run(() => computed(() => []))!,
    sichten,
    schlange,
    // Knoten (W5.3): erledigt = in der Sicht der Übung abgehakt; `z` = die neueste eigene Zeile (Korrektur).
    bestand: scope.run(() =>
      computed(() => {
        stufeLesen()
        const b = sichten.value[kennung]?.bestand
        if (!b) return {}
        return {
          [kennung]: b.map((x): BestandEintrag => {
            const z = zeilen.filter((y) => y.s === x.key).at(-1)?.z
            return { ...x, ...(z !== undefined ? { z } : {}) }
          }),
        }
      }),
    )!,
    schlangeTeil: (liste, t) => (eigen(liste) && sicht().teile ? sicht().schlange.filter((s) => passt(s, t)).map((s) => ({ ...s })) : []),
    stufen,
    zuletzt,
    hinweise: scope.run(() => computed(() => ({ [kennung]: [] })))!,
    abschluesse: scope.run(() =>
      computed(() => {
        stufeLesen()
        return abschl.slice().reverse()
      }),
    )!,
    wartend,
    getrenntSeit: shallowRef(null),
    wartendSeit,
    schicke(liste, zeile: MaskenZeile) {
      if (gestoppt || !eigen(liste) || typeof zeile.s !== 'string' || zeile.s === '') return null
      if (teil && zeile.teil && zeile.teil !== teil) return null
      const t = teil ?? zeile.teil
      const start = startVon(zeile.s)
      const vorher = stand
      // Punkt vor dem Schritt: Mit der letzten Nummer beginnt sonst schon der nächste Lauf.
      const punkt = sicht().punkt?.id ?? null
      entw.delete(ek(zeile.s, t))
      // Ein Teil-Gerät übt allein: Den anderen Teil erledigt „das andere Handy“ gleich mit, sonst stauten sich die
      // Starts in der Übung. Nur das Gerät für den ganzen Steg erledigt je Teil – außer die Zeile trägt ein X
      // („Nicht gestartet“ oder der X-Knopf im Ablegen, Prüfbefund 24.11.2026, NG7): Wie echt fällt der Start dann aus
      // JEDER Schlange (wkr/schlange.ts „X fällt weg“), das Anlegen bekommt ihn nie – ein Boot, das nie ablegte, legt
      // auch nicht an.
      // Ohne Nachrücken (0): Der nächste kommt erst nach 2–6 s (naechsterBald).
      const mitX = Object.values(zeile.zellen).some((w) => disqCodes(w).includes(NICHT_GESTARTET))
      setzeStand(uebungsSchritt(stand, { s: zeile.s, ...(!teil && t && !mitX ? { teil: t } : {}) }, 0))
      naechsterBald()
      // „Nicht gestartet · Disq. X“ (24.11.2026, NG7) ist wie echt eine gewöhnliche Zeile mit X im Disq.-Feld.
      const kz = zeile.kz ? { kz: { ...zeile.kz } } : {}
      return neueZeile({ s: zeile.s, ...(start ? { sn: start.startNr } : {}), klasse: start?.klasse ?? null, ...(t ? { t } : {}), punkt, zellen: { ...zeile.zellen }, ...kz }, vorher)
    },
    keineZeit(z) {
      const alt = zeilen.find((x) => x.z === z)
      if (!alt) return {}
      // Wie geraete/erfassen.ts: die jüngste Zeile mit `kz` gilt, ein Wert im Feld danach hebt es auf.
      let kz: Record<string, KeineZeitGrund> = {}
      for (const x of zeilen.filter((y) => y.s === alt.s && y.punkt === alt.punkt)) {
        if (x.kz) kz = { ...x.kz }
        for (const [f, w] of Object.entries(x.zellen)) if (w !== '') delete kz[f]
      }
      return kz
    },
    stand(z) {
      const alt = zeilen.find((x) => x.z === z)
      if (!alt) return null
      return stapel(zeilen.filter((x) => x.s === alt.s && x.punkt === alt.punkt && (x.t === undefined || alt.t === undefined || x.t === alt.t)))
    },
    korrigiere(z, zellen, kz) {
      const alt = zeilen.find((x) => x.z === z)
      if (gestoppt || !alt) return null
      // Die Rückfrage gilt mit der Korrektur als beantwortet (in der Übung entscheidet niemand am Bedienrechner).
      if (alt.stufe.stufe === 'rueckfrage') alt.stufe = { stufe: 'uebernommen', nachRueckfrage: true }
      weckeRuhe()
      return neueZeile({ s: alt.s, ...(alt.sn !== undefined ? { sn: alt.sn } : {}), klasse: alt.klasse, ...(alt.t ? { t: alt.t } : {}), k: true, punkt: alt.punkt, zellen: { ...alt.zellen, ...zellen }, ...(kz ? { kz: { ...kz } } : {}) }, stand)
    },
    // Übung: kein Bedienrechner, dem man „So lassen“ melden könnte (W3-35) – nur das Band geht weg (WkrMaske).
    soLassen: () => null,
    pausiere: (liste) => status(liste, 'pausiert'),
    meldeAb: (liste) => status(liste, 'abgemeldet'),
    weiter: (liste) => status(liste, 'aktiv'),
    // Übung: keine Einteilung und kein Name auf dem Gerät (G13, W3-13) – der Abschluss fragt jedes Mal.
    wkrName: () => ({ name: '', einteilung: '', eigen: false }),
    setzeWkrName: () => false,
    schliesseAb(liste, punkt, name, restPapier) {
      if (gestoppt || !eigen(liste) || typeof name !== 'string' || name.trim() === '' || name.trim().length > WKR_ANNAHMEN.nameMax) return null
      const a: EigenerAbschluss = { id: naechsteZ++, liste, punkt, stufe: 'unterwegs' }
      abschl.push(a)
      const offen = pruefung(liste, punkt, teil).offen.length > 0
      spaeter(WKR_ANNAHMEN.uebungQuittungMs, () => {
        if (offen && !restPapier) {
          a.stufe = 'abgelehnt'
          a.grund = 'offen'
        } else a.stufe = 'angenommen'
        geaendert()
      })
      geaendert()
      return a.id
    },
    gesehen() {},
    entwurf(liste, s, t) {
      const e = eigen(liste) ? entw.get(ek(s, t)) : undefined
      return e ? { ...e.zellen } : null
    },
    merkeEntwurf(liste, s, t, zellen) {
      if (gestoppt || !eigen(liste) || typeof s !== 'string' || s === '') return false
      const k = ek(s, t)
      entw.delete(k)
      if (Object.values(zellen).some((w) => w !== '')) {
        const sn = startVon(s)?.startNr
        entw.set(k, { ...(sn !== undefined ? { sn } : {}), zellen: { ...zellen } })
      }
      geaendert()
      return true
    },
    verwirfEntwurf(liste, s, t) {
      if (eigen(liste) && entw.delete(ek(s, t))) geaendert()
    },
    entwuerfe,
    holeZurueck(z) {
      const alt = zeilen.find((x) => x.z === z)
      // Nur ohne Quittung und solange danach nichts geschah (sonst stünde die Übung anders da).
      if (gestoppt || !alt || alt.stufe.stufe !== 'unterwegs' || alt.nachher !== stand) return null
      zeilen = zeilen.filter((x) => x !== alt)
      if (!alt.k) neue--
      setzeStand(alt.vorher)
      // Der Start steht wieder an: Der nach dem Abschicken geplante nächste kommt nicht mehr.
      stoppeKommt()
      weckeRuhe()
      if (Object.values(alt.zellen).some((w) => w !== '')) entw.set(ek(alt.s, alt.t), { ...(alt.sn !== undefined ? { sn: alt.sn } : {}), zellen: { ...alt.zellen } })
      geaendert()
      return { s: alt.s, zellen: { ...alt.zellen }, ...(alt.t ? { teil: alt.t } : {}) }
    },
    pruefung,
    stop() {
      if (gestoppt) return
      gestoppt = true
      stoppeKommt()
      if (ruhe !== null) clearTimeout(ruhe)
      ruhe = null
      for (const t of timer) clearTimeout(t)
      timer.clear()
      scope.stop()
    },
  }
}
