import type { AppState, BereichBetrieb, BereichId, ClassId, GezeigterStart, PaarSeite, ParallelRunde, Parcours, PunktId, StartRef, Starter, TrackItem } from '../types'
import { planEvent, type ParcoursPlan } from '../planung/plan'
import { istRunde } from '../planung/parallelRunden'
import { parallelActiveClasses } from '../planung/parallel'
import { hasParallel, PARALLEL, versucheNacheinander } from '../config/catalog'
import { konfigVon } from '../state/reducer/gemeinsam'
import { felderJeKennung, laufSchluessel, werteVon, type Feld } from '../lib/eingaben'
import { nichtGestartet } from '../lib/erfassung'
import { festeRunden, parallelListen } from '../lib/parallelBogen'
import { attemptSchluessel } from '../lib/parallelSchluessel'
import { BETRIEB_ANNAHMEN } from './annahmen'
import { abgleich, bloeckeIn, planPartner, zeigerIn } from './schritte'

// Die Folge der Starts im Betrieb – rein, ohne DOM und ohne Store. Sie wird nie gespeichert, sondern
// immer aus dem Stand abgeleitet (BETRIEB_ANNAHMEN.folgeAbgeleitet): je Parcours die Folge der
// Verzahnung (`planEvent(stand).plans[].sequence`, dieselbe wie auf den WKR-Bögen), je Lauf einmal.
// Im Stand (`AppState.betrieb`) steht nur, was gezeigt und begonnen wurde – und ab E2 die Abweichungen:
// ein Schnappschuss der ganzen Folge (`reihenfolge`), der über die abgeleitete gelegt wird (Abgleich,
// betrieb/schritte.ts), zurückgestellte Starts und Klassen, deren Boot fehlt.
//
// Ein Start heißt nach dem, was ihn ausmacht (StartRef), als Text über `refKey`: So bleibt er derselbe,
// wenn Nachmeldungen, Abmeldungen oder eine andere Zahl der Läufe die Stellen verschieben.
//
// Parallelslalom (Bereich `parallel`, E4, nur unter UIM): je festgeschriebener Runde ein Punkt (`runde:<runde>`,
// in der Folge von vergleicheRunden), die Starts aus `parallelPlaene[runde].starts` in ihrer Reihenfolge. Ein
// Start ist ein Paar; seine Kennung bilden die gespeicherten IDs auf A und B (fest.starts[i].a/b), nie die
// aufgelösten Heats – dort würde ein gelöschter Starter zum Dummy, die Kennung eines schon gezeigten Starts
// änderte sich, und er stünde wieder offen da (Kritik K8). Der Betrieb ändert die Pläne nie.

/** Der Bereich des Parallelslaloms (ab E4, nur unter UIM). */
export const PARALLEL_BEREICH: BereichId = PARALLEL

// --- Kennungen ----------------------------------------------------------------------------------

/** Die Kennung eines Starts als Text – eindeutig ohne Annahmen über die Form der Starter-IDs. */
export function refKey(ref: StartRef): string {
  return ref.art === 'm' ? JSON.stringify(['m', ref.starter, ref.lauf]) : JSON.stringify(['p', ref.runde, ref.attempt, ref.a, ref.b])
}

const ganzAb1 = (n: unknown): n is number => typeof n === 'number' && Number.isInteger(n) && n >= 1
const starterId = (x: unknown): x is string => typeof x === 'string' && x !== ''

/** Der Start zu einer Kennung; `null`, wenn sie nicht von `refKey` stammen kann. */
export function liesRef(key: unknown): StartRef | null {
  if (typeof key !== 'string') return null
  let teile: unknown
  try {
    teile = JSON.parse(key)
  } catch {
    return null
  }
  if (!Array.isArray(teile)) return null
  if (teile[0] === 'm' && teile.length === 3 && starterId(teile[1]) && ganzAb1(teile[2])) return { art: 'm', starter: teile[1], lauf: teile[2] }
  const seite = (x: unknown): x is string | null => x === null || starterId(x)
  if (teile[0] === 'p' && teile.length === 5 && typeof teile[1] === 'string' && istRunde(teile[1]) && (teile[2] === 1 || teile[2] === 2) && seite(teile[3]) && seite(teile[4]))
    return { art: 'p', runde: teile[1], attempt: teile[2], a: teile[3], b: teile[4] }
  return null
}

/** Ist das die Kennung eines Punkts (`lauf:n`, `runde:<runde>`)? */
export function istPunktId(x: unknown): x is PunktId {
  if (typeof x !== 'string') return false
  const lauf = /^lauf:([1-9]\d*)$/.exec(x)
  if (lauf) return true
  return x.startsWith('runde:') && istRunde(x.slice('runde:'.length))
}

/** Der Punkt eines Laufs: `lauf:n`. */
export const laufPunkt = (n: number): PunktId => `lauf:${n}`

/** Die Nummer eines Lauf-Punkts; `undefined` bei einer Runde. */
export function laufVonPunkt(punkt: PunktId): number | undefined {
  const m = /^lauf:([1-9]\d*)$/.exec(punkt)
  return m ? Number(m[1]) : undefined
}

/** Der Punkt einer Runde des Parallelslaloms: `runde:pre`. */
export const rundenPunkt = (runde: ParallelRunde): PunktId => `runde:${runde}`

/** Die Runde eines Runden-Punkts; `undefined` bei einem Lauf. */
export function rundeVonPunkt(punkt: PunktId): ParallelRunde | undefined {
  if (!punkt.startsWith('runde:')) return undefined
  const runde = punkt.slice('runde:'.length)
  return istRunde(runde) ? runde : undefined
}

// --- Bereiche -----------------------------------------------------------------------------------

export interface BereichInfo {
  id: BereichId
  /**
   * Name wie im Stand (der Parcours); die Anzeigetafel übersetzt ihn (betrieb/sicht.ts). Der Parallelslalom hat
   * keinen im Stand ('') – Sicht und Oberfläche nennen ihn in ihrer Sprache.
   */
  name: string
  art: 'manoevrieren' | 'parallel'
}

/** Ist das der Bereich des Parallelslaloms? */
export const istParallel = (bereich: BereichId): boolean => bereich === PARALLEL_BEREICH

/**
 * Gibt es den Parallelslalom als Bereich: nur unter einem Regelwerk mit der Disziplin (UIM; unter DM nie, auch
 * nicht in Texten – config/catalog.ts hasParallel) und nur, wenn jemand in seinen Klassen fährt oder schon eine
 * Runde festgeschrieben ist.
 */
function mitParallel(stand: AppState): boolean {
  if (!hasParallel(stand.regelwerk)) return false
  const aktiv = new Set(parallelActiveClasses())
  return stand.starters.some((s) => aktiv.has(s.klasse)) || Object.keys(stand.parallelPlaene).length > 0
}

/**
 * Die Bereiche des Betriebs: jeder Parcours, auf dem Starter fahren, in der Folge der Verzahnung, unter UIM
 * dahinter der Parallelslalom (E4). Mit `anzeige` nur die der gemeinsamen Anzeigetafel (`anzeige.bereiche`, in
 * deren Reihenfolge; leer oder ohne gültigen Eintrag = automatisch: alle Parcours, der Parallelslalom erst, wenn
 * dort eine Runde begonnen ist – BETRIEB_ANNAHMEN.parallelAufDerTafel).
 */
export function bereicheZumStand(stand: AppState, optionen: { anzeige?: boolean } = {}): BereichInfo[] {
  const klassen = new Set(stand.starters.map((s) => s.klasse))
  const alle: BereichInfo[] = stand.parcoursList.filter((p) => p.classIds.some((k) => klassen.has(k))).map((p) => ({ id: p.id, name: p.name, art: 'manoevrieren' }))
  if (mitParallel(stand)) alle.push({ id: PARALLEL_BEREICH, name: '', art: 'parallel' })
  if (!optionen.anzeige) return alle
  const wahl = [...new Set(stand.anzeige.bereiche)].flatMap((id) => alle.filter((b) => b.id === id))
  if (wahl.length > 0) return wahl
  const automatisch = alle.filter((b) => b.art !== 'parallel' || !BETRIEB_ANNAHMEN.parallelAufDerTafel || betriebVon(stand, b.id).begonnen.length > 0)
  return automatisch.length > 0 ? automatisch : alle
}

/**
 * Gibt es diesen Bereich: einen Parcours der Verzahnung (auch ohne Starter – dort gibt es nur nichts zu zeigen) oder
 * den Parallelslalom unter einem Regelwerk, das ihn kennt?
 */
export function bereichBekannt(stand: Pick<AppState, 'parcoursList' | 'regelwerk'>, bereich: BereichId): boolean {
  if (istParallel(bereich)) return hasParallel(stand.regelwerk)
  return stand.parcoursList.some((p) => p.id === bereich)
}

const LEER: BereichBetrieb = Object.freeze({
  begonnen: [],
  gezeigt: [],
  ohneAnzeige: [],
  zurueckgestellt: [],
  reihenfolge: null,
  ausgesetzt: [],
  vorziehen: BETRIEB_ANNAHMEN.vorziehenVorgabe,
  meldung: null,
}) as BereichBetrieb

/** Ein Bereich, in dem noch nichts geschehen ist. Nicht verändern – neue Stände entstehen per Spread. */
export const BEREICH_LEER: Readonly<BereichBetrieb> = LEER

/** Der Betrieb eines Bereichs; ohne Eintrag der leere. */
export function betriebVon(stand: Pick<AppState, 'betrieb'>, bereich: BereichId): BereichBetrieb {
  return Object.hasOwn(stand.betrieb.bereiche, bereich) ? stand.betrieb.bereiche[bereich] : LEER
}

/** Ist im Bereich nichts geschehen (dann braucht er keinen Eintrag)? */
export function bereichLeer(b: BereichBetrieb): boolean {
  return (
    b.begonnen.length === 0 &&
    b.gezeigt.length === 0 &&
    b.ohneAnzeige.length === 0 &&
    b.zurueckgestellt.length === 0 &&
    b.reihenfolge === null &&
    b.ausgesetzt.length === 0 &&
    b.vorziehen === BETRIEB_ANNAHMEN.vorziehenVorgabe &&
    b.meldung === null &&
    (b.wiederholung?.length ?? 0) === 0
  )
}

// --- Wiederholung nach Ausfall (Nutzer 26.11.2026, R11-11) -----------------------------------------

/**
 * Wie oft ein gezeigter Versuch dieses Starts abgebrochen wurde (Ausfall, Wiederholung entschieden): die Zahl der
 * Einträge in `gezeigt` mit `abgebrochen`. 0 = nie. Die WKR-Geräte bekommen den Start danach unter einer neuen Kennung
 * (wkr/versuch.ts) – so gilt er dort als neuer Start, und eine späte Zeile zum abgebrochenen Versuch ist erkennbar.
 */
export function abbruecheVon(b: Pick<BereichBetrieb, 'gezeigt'>, key: string, seite?: PaarSeite): number {
  let n = 0
  for (const g of b.gezeigt) if (g.ref === key && abgebrochenAuf(g, seite)) n++
  return n
}

/**
 * Ist dieser gezeigte Versuch für die Seite `seite` abgebrochen? Im Parallelslalom wiederholt nach einem Ausfall
 * vielleicht nur ein Boot (Nutzer 27.11.2026, R13-02; GezeigterStart.nur): Für das andere ist der Versuch gefahren und
 * gilt – seine Listen (Racecourse) behalten Kennung, Schlange und Zeile. Ohne `seite` (Manövrieren, oder „irgendein
 * Boot“): jeder Abbruch.
 */
export function abgebrochenAuf(g: Pick<GezeigterStart, 'abgebrochen' | 'nur'>, seite?: PaarSeite): boolean {
  return g.abgebrochen === true && (seite === undefined || g.nur === undefined || g.nur === seite)
}

/**
 * Welches Boot eines Paares wiederholt (R13-02): `nur` des letzten Abbruchs dieses Starts vor der Stelle `bis` in
 * `gezeigt` (Vorgabe: über alle) – `null`, wenn dieser Abbruch alle Boote traf oder es keinen gibt. Nach einer
 * Wiederholung nur von A steht B in der Wiederholung als „–“ (betrieb/sicht.ts), auch in der Wahl eines weiteren Ausfalls.
 */
export function wiederholtNur(b: Pick<BereichBetrieb, 'gezeigt'>, key: string, bis = b.gezeigt.length): PaarSeite | null {
  for (let i = Math.min(bis, b.gezeigt.length) - 1; i >= 0; i--) {
    const g = b.gezeigt[i]
    if (g.ref === key && g.abgebrochen) return g.nur ?? null
  }
  return null
}

/**
 * Die Seiten eines Paares, deren Boot im zuletzt gezeigten, geltenden Versuch fuhr (R13-02): laut Folge (leer = Dummy,
 * gelöscht, X), nach einer Wiederholung nur eines Boots nur dieses. Die Wahl beim Ausfall bietet genau sie an.
 */
export function gefahreneSeiten(b: Pick<BereichBetrieb, 'gezeigt'>, e: Pick<FolgeEintrag, 'key' | 'paar'>): PaarSeite[] {
  return e.paar ? faehrendeSeiten(e.paar, wiederholtNur(b, e.key)) : []
}

/** Die Seiten eines Paares, auf denen jemand fährt, mit `nur` (Wiederholung nur eines Boots) nur diese – A vor B. */
function faehrendeSeiten(paar: Pick<FolgePaar, 'aFaehrt' | 'bFaehrt'>, nur: PaarSeite | null): PaarSeite[] {
  return (['a', 'b'] as const).filter((x) => (x === 'a' ? paar.aFaehrt : paar.bFaehrt) && (nur === null || nur === x))
}

/**
 * Fährt in diesem Start noch jemand? Im Manövrieren: nicht entfallen (X). Im Parallelslalom dazu: Ein Paar, das auf die
 * Wiederholung nur eines Boots wartet (bzw. sie gefahren hat), lebt nur von diesem Boot ({@link gefahreneSeiten}) – fährt
 * es nicht mehr (Abmeldung setzt X in den geleerten Attempt, X von Hand), entfällt der Start wie im Manövrieren:
 * nicht unter „Wiederholung offen“, nie offen/frei, nicht in der Wahl `gefahren`, kein „Doch keine Wiederholung“
 * (Prüfbefund 27.11.2026 – vorher blieb ein leeres Paar stehen und kam als „Attempt 1 · Repeat“ ohne Boote auf die Tafel).
 */
export function faehrtNoch(b: Pick<BereichBetrieb, 'gezeigt'>, e: Pick<FolgeEintrag, 'key' | 'paar' | 'entfaellt'>): boolean {
  return !e.entfaellt && (!e.paar || gefahreneSeiten(b, e).length > 0)
}

/**
 * Gilt der i-te gezeigte Versuch für die Listen der Seite `seite` (Parallelslalom, R13-02; Prüfbefund 27.11.2026)? Nein,
 * wenn er abgebrochen ist und ihr Boot traf ({@link abgebrochenAuf}) – und nein, wenn er die Wiederholung nur des ANDEREN
 * Boots ist (der letzte Abbruch davor traf nur das andere): Ihr Boot fuhr dann nicht noch einmal, ihre Zeile gilt aus
 * dem früheren Versuch (BETRIEB_ANNAHMEN.wiederholungParallelGeraete, WHP4). Ohne `seite` (Manövrieren, Listen ohne
 * Racecourse): jeder nicht abgebrochene. EINE Stelle für Schlange, P der Pausen, „überfällig“, Marken, Durchfahrt
 * und „unterwegs“ (wkr/) – vorher hing das an der Reihenfolge in der Schlange (`gesehen`), und eine damals pausierte
 * oder erst später digitale Liste bekam die Wiederholung des anderen Boots als neuen Start.
 */
export function giltAuf(b: Pick<BereichBetrieb, 'gezeigt'>, i: number, seite?: PaarSeite): boolean {
  const g = b.gezeigt[i]
  if (!g || abgebrochenAuf(g, seite)) return false
  if (seite === undefined) return true
  const nur = wiederholtNur(b, g.ref, i)
  return nur === null || nur === seite
}

/**
 * Die gezeigten, geltenden Starts der begonnenen Punkte eines Bereichs, der jüngste zuerst, je Start einmal – die Wahl
 * für „Wiederholung (Ausfall)“ (R11-11, WH3; Paare seit R13-02). Ohne abgebrochene Versuche, ohne Starts, die nicht
 * (mehr) in der Folge stehen oder entfallen (X; ein Paar ohne Boot, das noch fährt – {@link faehrtNoch}). EINE Stelle
 * für die Sicht (betrieb/sicht.ts `gefahren`) und die Prüfung am Host, wenn das Freigabe-Handy auslöst (Nutzer
 * 27.11.2026, R13-01; {@link ausfallGrund}) – so bietet das Handy nie etwas an, das der Host ablehnt, und umgekehrt.
 */
export function gefahreneStarts(l: Pick<BereichLage, 'folge' | 'begonnen' | 'erledigt'>, b: Pick<BereichBetrieb, 'gezeigt'>): FolgeEintrag[] {
  const nachKey = new Map(l.folge.map((e) => [e.key, e]))
  const begonnen = new Set(l.begonnen)
  const gesehen = new Set<string>()
  const out: FolgeEintrag[] = []
  for (let i = b.gezeigt.length - 1; i >= 0; i--) {
    const g = b.gezeigt[i]
    if (g.abgebrochen || gesehen.has(g.ref)) continue
    gesehen.add(g.ref)
    const e = nachKey.get(g.ref)
    if (e && faehrtNoch(b, e) && begonnen.has(e.punkt) && l.erledigt.has(e.key)) out.push(e)
  }
  return out
}

/**
 * Die Starter eines gefahrenen Starts, die eine Wiederholung träfe: im Manövrieren der Starter; im Parallelslalom die
 * Boote, die fuhren ({@link gefahreneSeiten}), mit `nur` nur das dieser Seite (leer, wenn es nicht fuhr).
 */
function wiederholendeStarter(b: Pick<BereichBetrieb, 'gezeigt'>, e: FolgeEintrag, nur?: PaarSeite): string[] {
  if (!e.paar) return [e.starter]
  const paar = e.paar
  return gefahreneSeiten(b, e)
    .filter((x) => nur === undefined || x === nur)
    .flatMap((x) => (paar[x] !== null ? [paar[x]] : []))
}

/** Warum für einen Start keine Wiederholung nach Ausfall geht – Codes, wie der Host sie dem Freigabe-Handy nennt. */
export type AusfallGrund = 'nicht-gezeigt' | 'abgemeldet'

/**
 * Geht für `ref` (mit `nur`: nur für das Boot dieser Seite) eine Wiederholung nach Ausfall? `null` = ja. Sonst der
 * Grund: `nicht-gezeigt` – nicht unter den gefahrenen Starts des Bereichs ({@link gefahreneStarts}: nicht gezeigt,
 * abgebrochen, Lauf bzw. Runde nicht begonnen, entfallen) oder `nur` nennt ein Boot, das nicht fuhr; `abgemeldet` – ein
 * Starter, den sie träfe, ist abgemeldet (WH10). Dieselben Regeln wie die Wahl an der Start-Freigabe (AusfallWahl.vue)
 * und strenger als der Reducer, der nur „gezeigt, geltend, nicht abgemeldet“ prüft. Geprüft am Host, wenn das
 * Freigabe-Handy auslöst (Nutzer 27.11.2026, R13-01; geraete/aufgaben.ts erlaubteWiederholung). Rein.
 */
export function ausfallGrund(stand: AppState, bereich: BereichId, ref: string, nur?: PaarSeite): AusfallGrund | null {
  const b = betriebVon(stand, bereich)
  const e = gefahreneStarts(lage(stand, bereich), b).find((x) => x.key === ref)
  if (!e) return 'nicht-gezeigt'
  const ids = wiederholendeStarter(b, e, nur)
  if (ids.length === 0) return 'nicht-gezeigt'
  return ids.some((id) => stand.abgemeldet.includes(id)) ? 'abgemeldet' : null
}

/**
 * Die abgemeldeten Starter unter den gefahrenen Starts eines Bereichs (je Boot) – für das Freigabe-Handy, das sie in
 * der Wahl ausgraut (Nutzer 27.11.2026, R13-01; BETRIEB_ANNAHMEN.wiederholungHandyAbmeldungen). Nur diese, nie alle
 * Abmeldungen: Mehr braucht die Wahl nicht (wkr/freigabe.ts `ausfallGesperrt`, nie in der öffentlichen Sicht).
 */
export function ausfallGesperrt(stand: AppState, bereich: BereichId): string[] {
  if (stand.abgemeldet.length === 0) return []
  const ab = new Set(stand.abgemeldet)
  const b = betriebVon(stand, bereich)
  return [...new Set(gefahreneStarts(lage(stand, bereich), b).flatMap((e) => wiederholendeStarter(b, e)))].filter((id) => ab.has(id))
}

/** Ist der zuletzt gezeigte Versuch dieses Starts abgebrochen und der Start seitdem nicht wieder gezeigt? */
export function wartetAufWiederholung(b: Pick<BereichBetrieb, 'gezeigt'>, key: string): boolean {
  for (let i = b.gezeigt.length - 1; i >= 0; i--) if (b.gezeigt[i].ref === key) return b.gezeigt[i].abgebrochen === true
  return false
}

/**
 * Die Zellen (`${laufSchluessel}|${starterId}`) aller Starts, die wiederholt werden oder wurden – für den Hinweis in der
 * Erfassung („Wiederholung nach Ausfall – Werte der Wiederholung eintragen“), über alle Bereiche. Rein; der
 * Lauf-Schlüssel des Manövrierens kommt von außen (Disziplin des Aufbaus). Parallelslalom (R13-02, 27.11.2026): der
 * Attempt-Schlüssel und nur die Boote, die wiederholen (`nur`).
 */
export function wiederholteZellen(stand: Pick<AppState, 'betrieb'>, laufKey: (lauf: number) => string): Set<string> {
  const out = new Set<string>()
  for (const b of Object.values(stand.betrieb.bereiche)) {
    for (const g of b.gezeigt) {
      if (!g.abgebrochen) continue
      const r = liesRef(g.ref)
      if (r?.art === 'm') out.add(`${laufKey(r.lauf)}|${r.starter}`)
      else if (r?.art === 'p') {
        for (const seite of ['a', 'b'] as const) {
          const id = r[seite]
          if (id !== null && abgebrochenAuf(g, seite)) out.add(`${attemptSchluessel(r.runde, r.attempt)}|${id}`)
        }
      }
    }
  }
  return out
}

/**
 * Ist im Bereich Betrieb möglich – „Lauf beginnen“ und „Start zeigen“? Manövrieren: nur mit
 * festgeschriebener Verzahnung (BETRIEB_ANNAHMEN.nurFestgeschrieben); erst dann stehen Nummern und Folge fest.
 * Parallelslalom: sobald eine Runde festgeschrieben ist – nur festgeschriebene stehen im Programm, und eine
 * Runde gilt unabhängig von der Sperre der Verzahnung (der Vorlauf bleibt an erfasste Werte gebunden,
 * planung/parallelRunden.ts `vorlaufGebunden`; die Runden danach werden je Klasse festgeschrieben).
 */
export function bereichFest(stand: AppState, bereich: BereichId): boolean {
  if (istParallel(bereich)) return programm(stand, bereich).length > 0 || !BETRIEB_ANNAHMEN.nurFestgeschrieben
  return !BETRIEB_ANNAHMEN.nurFestgeschrieben || stand.verzahnungLocked
}

// --- Programm und Folge -------------------------------------------------------------------------

/** Werden die Versuche eines Starters direkt nacheinander gefahren (ein Punkt `lauf:1`)? Wie die WKR-Bögen: nur mit mehr als einem Lauf. */
function nacheinander(stand: AppState): boolean {
  return Math.max(1, stand.laufCount) > 1 && versucheNacheinander({ regelwerk: stand.regelwerk, versucheNacheinander: stand.versucheNacheinander })
}

/** Der Punkt, zu dem ein Lauf gehört: `lauf:n`, mit „Versuche nacheinander“ immer `lauf:1`. */
export function punktVonLauf(stand: AppState, lauf: number): PunktId {
  return nacheinander(stand) ? laufPunkt(1) : laufPunkt(lauf)
}

/** Die Läufe eines Punkts: [n], mit „Versuche nacheinander“ alle. */
export function laeufeVonPunkt(stand: AppState, punkt: PunktId): number[] {
  const n = laufVonPunkt(punkt)
  if (n === undefined) return []
  return nacheinander(stand) ? Array.from({ length: Math.max(1, stand.laufCount) }, (_, i) => i + 1) : [n]
}

/**
 * Das Programm eines Bereichs: seine Punkte in ihrer Folge. Manövrieren: `lauf:1` bis zur Zahl der
 * Läufe, mit „Versuche nacheinander“ nur `lauf:1` (BETRIEB_ANNAHMEN.versucheNacheinanderEinPunkt).
 * Die Knoten haben keinen Lauf und kommen nicht vor. Ein unbekannter Bereich hat keines.
 *
 * Parallelslalom: die festgeschriebenen Runden in der Folge, in der sie gefahren werden (vergleicheRunden:
 * Vorlauf, seine Wiederholungen, Halbfinale, dessen Wiederholungen, Kleines Finale, Finale – seit 21.11.2026 ist
 * das Kleine Finale ein eigener Punkt `runde:small` vor `runde:final`). Eine Runde ohne festgeschriebenen Plan gibt es noch nicht; eine Wiederholung, die erst
 * nach dem Halbfinale festgeschrieben wird, ordnet sich davor ein und wartet als nicht begonnener Punkt
 * (BETRIEB_ANNAHMEN.begonnenAlsMenge).
 */
export function programm(stand: AppState, bereich: BereichId): PunktId[] {
  if (!bereichBekannt(stand, bereich)) return []
  if (istParallel(bereich)) return festeRunden(stand.parallelPlaene).map(rundenPunkt)
  if (nacheinander(stand)) return [laufPunkt(1)]
  return Array.from({ length: Math.max(1, stand.laufCount) }, (_, i) => laufPunkt(i + 1))
}

/**
 * Ein Start des Parallelslaloms in der Folge: Runde, Attempt und wer auf A und B steht – die IDs wie im
 * festgeschriebenen Plan, auch eines gelöschten Starters (die Kennung bleibt so stabil, Kritik K8).
 */
export interface FolgePaar {
  runde: ParallelRunde
  attempt: 1 | 2
  a: string | null
  b: string | null
  /**
   * Fährt auf A bzw. B jemand? `false` = die Seite ist leer: Dummy, Starter gelöscht oder X „nicht gestartet“ in
   * einer Disq-Zelle dieses Attempts (BETRIEB_ANNAHMEN.parallelLeereSeite).
   */
  aFaehrt: boolean
  bFaehrt: boolean
}

/** Ein Start in der abgeleiteten Folge eines Bereichs. */
export interface FolgeEintrag {
  /** Kennung (`refKey`). */
  key: string
  ref: StartRef
  punkt: PunktId
  /** Der Starter; im Parallelslalom der der ersten Seite, die fährt (A vor B), sonst A bzw. B laut Plan, sonst ''. */
  starter: string
  /** Lauf bzw. Versuch; im Parallelslalom der Attempt. */
  lauf: number
  /** Im Parallelslalom die Klasse des Starts (laut Plan, sonst die eines Starters darauf). */
  klasse: ClassId
  /**
   * Der Start entfällt – nie offen, nie der Nächste. Manövrieren: X „nicht gestartet“ in einer Disq-Zelle dieses
   * Laufs (Steg oder Vorsteg). Parallelslalom: auf keiner Seite fährt jemand (beide leer: Dummy, gelöscht, X).
   */
  entfaellt: boolean
  /** Nur im Parallelslalom: das Paar. */
  paar?: FolgePaar
}

/**
 * Die Pläne der Verzahnung je Parcours, je Planungsstand einmal gerechnet: Wer die Lage aller Bereiche
 * braucht (Sicht, Reducer), rechnet die Verzahnung so nur einmal – auch über die Schritte des Betriebs
 * hinweg, die einen neuen Stand mit denselben Startern und Parcours anlegen. planEvent hängt nur an
 * Parcours, Startern, Booten und `class4Small` (planung/plan.ts); Stände sind unveränderlich, die
 * Zuordnung nach Referenz also sicher.
 */
interface PlanEintrag {
  boats: AppState['boats']
  class4Small: boolean
  jeParcours: ReadonlyMap<string, ParcoursPlan>
}
const plaene = new WeakMap<readonly Parcours[], WeakMap<readonly Starter[], PlanEintrag>>()
function planVon(stand: AppState, parcoursId: string): ParcoursPlan | undefined {
  let jeStarter = plaene.get(stand.parcoursList)
  if (!jeStarter) plaene.set(stand.parcoursList, (jeStarter = new WeakMap()))
  let eintrag = jeStarter.get(stand.starters)
  if (!eintrag || eintrag.boats !== stand.boats || eintrag.class4Small !== stand.class4Small) {
    eintrag = { boats: stand.boats, class4Small: stand.class4Small, jeParcours: new Map(planEvent(stand).plans.map((p) => [p.parcoursId, p])) }
    jeStarter.set(stand.starters, eintrag)
  }
  return eintrag.jeParcours.get(parcoursId)
}

/** Die Spur-Anordnung eines Bereichs (Klassen und Pausen je Spur) – dieselbe wie Verzahnung und WKR-Bögen. Der Parallelslalom hat keine. */
export function spurenVon(stand: AppState, bereich: BereichId): TrackItem[][] {
  return bereichBekannt(stand, bereich) && !istParallel(bereich) ? (planVon(stand, bereich)?.tracks ?? []) : []
}

/**
 * Die abgeleitete Folge des Parallelslaloms: je festgeschriebener Runde ihre Starts in der Reihenfolge des Plans
 * (dieselbe wie auf den Listen der race officials, lib/parallelBogen.ts). Kennung aus den gespeicherten IDs
 * (`fest.starts[i].a/b`, Kritik K8). Eine Seite ist leer bei Dummy, gelöschtem Starter oder X in einer Disq-Zelle
 * des Attempts (die Listen des Parallelslaloms – dieselbe Frage wie Erfassung und Wertung); der Start entfällt nur,
 * wenn auf keiner Seite jemand fährt (BETRIEB_ANNAHMEN.parallelLeereSeite: startEntfaellt oder beide X – und
 * ebenso ein Dummy gegen ein X). Eine doppelte Kennung (nur in einem von Hand gebauten Plan möglich) zählt einmal.
 */
function parallelFolge(stand: AppState): FolgeEintrag[] {
  const konfig = konfigVon(stand)
  const listen = parallelListen(konfig)
  const nachId = new Map(stand.starters.map((s) => [s.id, s]))
  const felder = new Map<ClassId, ReadonlyMap<string, Feld>>()
  const felderVon = (klasse: ClassId) => {
    let f = felder.get(klasse)
    if (!f) felder.set(klasse, (f = felderJeKennung(konfig, klasse, listen)))
    return f
  }
  const faehrt = (id: string | null, runde: ParallelRunde, attempt: 1 | 2): boolean => {
    const p = id === null ? undefined : nachId.get(id)
    if (!p) return false
    return !nichtGestartet(werteVon(stand.eingaben, attemptSchluessel(runde, attempt), p.id), felderVon(p.klasse))
  }
  const out: FolgeEintrag[] = []
  const gesehen = new Set<string>()
  for (const runde of festeRunden(stand.parallelPlaene)) {
    const punkt = rundenPunkt(runde)
    for (const s of stand.parallelPlaene[runde]?.starts ?? []) {
      const ref: StartRef = { art: 'p', runde, attempt: s.attempt, a: s.a, b: s.b }
      const key = refKey(ref)
      if (gesehen.has(key)) continue
      gesehen.add(key)
      const aFaehrt = faehrt(s.a, runde, s.attempt)
      const bFaehrt = faehrt(s.b, runde, s.attempt)
      // Die Klasse des Starts: laut Plan (Runden nach dem Vorlauf), sonst die eines Starters darauf. Fehlen beide
      // (beide gelöscht), entfällt der Start ohnehin – die Klasse wird dann nie gelesen.
      const klasse = s.klasse ?? nachId.get(s.a ?? '')?.klasse ?? nachId.get(s.b ?? '')?.klasse ?? parallelActiveClasses()[0]
      const starter = (aFaehrt ? s.a : bFaehrt ? s.b : (s.a ?? s.b)) ?? ''
      const paar: FolgePaar = { runde, attempt: s.attempt, a: s.a, b: s.b, aFaehrt, bFaehrt }
      out.push({ key, ref, punkt, starter, lauf: s.attempt, klasse, entfaellt: !aFaehrt && !bFaehrt, paar })
    }
  }
  return out
}

/**
 * Die abgeleitete Folge ALLER Punkte eines Bereichs hintereinander: je Lauf die Folge der Verzahnung;
 * mit „Versuche nacheinander“ je Starter Versuch 1 … n direkt hintereinander, alle im Punkt `lauf:1`.
 * Entfallene Starts (X) bleiben mit `entfaellt` an ihrer Stelle, damit die Stellen der übrigen nicht
 * springen, wenn ein X gesetzt oder entfernt wird. Ohne den Schnappschuss des Betriebs – das ist
 * {@link startfolge}.
 */
export function abgeleiteteFolge(stand: AppState, bereich: BereichId): FolgeEintrag[] {
  const punkte = programm(stand, bereich)
  if (punkte.length === 0) return []
  if (istParallel(bereich)) return parallelFolge(stand)
  const folge = planVon(stand, bereich)?.sequence ?? []
  const konfig = konfigVon(stand)
  const disziplin = konfig.getAufbau(stand.aufbau).disziplin
  // Die Felder hängen an der Klasse – je Klasse einmal holen.
  const felder = new Map<ClassId, ReadonlyMap<string, Feld>>()
  const felderVon = (klasse: ClassId) => {
    let f = felder.get(klasse)
    if (!f) felder.set(klasse, (f = felderJeKennung(konfig, klasse)))
    return f
  }
  const abgemeldet = BETRIEB_ANNAHMEN.abgemeldetNurDurchX ? undefined : new Set(stand.abgemeldet)
  // Dieselbe Frage wie Wertung und Erfassung (lib/erfassung.ts `nichtGestartet`): ein X in irgendeiner
  // Disq-Zelle des Laufs, am Steg ODER am Vorsteg, auch neben anderen Codes (BETRIEB_ANNAHMEN.abgemeldetNurDurchX).
  const entfaellt = (s: Starter, lauf: number) => {
    if (abgemeldet?.has(s.id)) return true
    return nichtGestartet(werteVon(stand.eingaben, laufSchluessel(disziplin, lauf), s.id), felderVon(s.klasse))
  }
  const eintrag = (s: Starter, lauf: number, punkt: PunktId): FolgeEintrag => {
    const ref: StartRef = { art: 'm', starter: s.id, lauf }
    return { key: refKey(ref), ref, punkt, starter: s.id, lauf, klasse: s.klasse, entfaellt: entfaellt(s, lauf) }
  }
  if (nacheinander(stand)) {
    const laeufe = laeufeVonPunkt(stand, laufPunkt(1))
    return folge.flatMap((s) => laeufe.map((lauf) => eintrag(s, lauf, laufPunkt(1))))
  }
  return punkte.flatMap((punkt) => {
    const lauf = laufVonPunkt(punkt)!
    return folge.map((s) => eintrag(s, lauf, punkt))
  })
}

/**
 * Die Folge des Betriebs: die abgeleitete, darüber der Schnappschuss, wenn die Bedienung abgewichen ist
 * (Abgleich, betrieb/schritte.ts). Das ist die Folge, nach der Anzeigetafel und Start-Freigabe gehen.
 */
export function startfolge(stand: AppState, bereich: BereichId): FolgeEintrag[] {
  return abgleich(abgeleiteteFolge(stand, bereich), betriebVon(stand, bereich).reihenfolge)
}

// --- Lage ---------------------------------------------------------------------------------------

/** Ein Start aus dem Verlauf der Anzeige; `eintrag` fehlt, wenn er in der Folge nicht mehr vorkommt (Starter gelöscht, Lauf entfallen). */
export interface GezeigtEintrag {
  key: string
  ref: StartRef | null
  zeit: number
  eintrag: FolgeEintrag | null
  /** Dieser Versuch ist nach einem Ausfall abgebrochen (R11-11, 26.11.2026) – er zählt nicht als erledigt. */
  abgebrochen: boolean
}

/** Wo ein Bereich steht – alles, was Anzeigetafel, Start-Freigabe und die Schritte des Betriebs brauchen. */
export interface BereichLage {
  bereich: BereichId
  /** Betrieb möglich (Verzahnung festgeschrieben). */
  fest: boolean
  programm: PunktId[]
  /** Die begonnenen Punkte des Programms, in dessen Folge. */
  begonnen: PunktId[]
  /**
   * Der laufende Punkt: der letzte begonnene im Programm. Im Parallelslalom die Runde des Nächsten, sonst die des
   * Starts im Boot, sonst die zuletzt begonnene (BETRIEB_ANNAHMEN.parallelRundenFuerSich).
   */
  laufend: PunktId | null
  /** Der erste Punkt des Programms, der nicht begonnen ist. */
  naechsterPunkt: PunktId | null
  /**
   * Der Punkt, um den es an der Start-Freigabe gerade geht (Klassen aussetzen und vorziehen, B-9/B-10): der
   * laufende, solange dort noch Starts frei sind oder ihr Boot fehlt; sonst der des Nächsten; sonst ein
   * begonnener, in dem nur noch Starts ausgesetzter Klassen offen sind; sonst der nächste Punkt, der beginnen
   * kann. `null`, wenn alles vorbei ist.
   */
  arbeitsPunkt: PunktId | null
  /** Die ganze Folge des Betriebs (abgeleitet, mit Schnappschuss), auch Entfallene. */
  folge: FolgeEintrag[]
  /** Die abgeleitete Folge ohne Schnappschuss – zum Vergleich: Gleicht ihr die neue Folge, braucht es keinen. */
  abgeleitet: FolgeEintrag[]
  /** Die Bedienung ist von der Folge der Verzahnung abgewichen (es gibt einen Schnappschuss). */
  abweichend: boolean
  /** „Im Boot“: der zuletzt gezeigte Start (bleibt am Ende eines Punkts stehen). */
  aktuell: GezeigtEintrag | null
  vorig: GezeigtEintrag | null
  /** Kennungen der gezeigten Starts. */
  gezeigtKeys: ReadonlySet<string>
  /**
   * Kennungen der erledigten Starts: gezeigt oder „ohne Anzeige“ (Einsteigen). Ein Start, dessen gezeigter Versuch nach
   * einem Ausfall abgebrochen wurde, ist es erst wieder, wenn er erneut gezeigt ist (R11-11, 26.11.2026).
   */
  erledigt: ReadonlySet<string>
  /** Höchste Stelle eines erledigten Starts (gezeigt oder ohne Anzeige) eines begonnenen Punkts in der Folge; −1 = keiner. */
  zeiger: number
  /**
   * Nicht erledigt, nicht zurückgestellt, Klasse nicht ausgesetzt und nicht nachzuholen – über alle Punkte,
   * in der Folge. Starts nicht begonnener Punkte zählen dazu, auch vor dem Zeiger: Sie warten auf ihren Punkt.
   */
  offen: FolgeEintrag[]
  /** Die offenen Starts begonnener Punkte (ohne Gäste, die auf ihren Block warten, 29.11.2026); der erste ist der Nächste. */
  frei: FolgeEintrag[]
  /** Nicht erledigt, begonnener Punkt, vor dem Zeiger: Nachmeldung, entferntes X, verpasster Lauf. Nie von selbst der Nächste. */
  nachzuholen: FolgeEintrag[]
  /** Zurückgestellte Starts (B-3, bleiben sichtbar), in der Folge. */
  zurueckgestellt: FolgeEintrag[]
  /**
   * „Wiederholung offen“ (Nutzer 26.11.2026, R11-11): Starts, deren Versuch nach einem Ausfall abgebrochen wurde und die
   * noch nicht wieder eingereiht sind (BereichBetrieb.wiederholung), in der Folge. Sie fahren nie von selbst.
   */
  wiederholung: FolgeEintrag[]
  /** Nicht erledigte Starts ausgesetzter Klassen („Boot fehlt“, V-5/L-7), in der Folge – sie fahren nicht. */
  bootFehlt: FolgeEintrag[]
  /** Die ausgesetzten Klassen („Boot fehlt“), wie im Betrieb vermerkt. */
  ausgesetzt: ClassId[]
  /** „Andere Klassen vorziehen“, solange eine Klasse aussetzt. */
  vorziehen: boolean
  /** Der erste offene Start, dessen Punkt begonnen ist (BETRIEB_ANNAHMEN.freigabeNachPunkt); `null` am Ende eines Punkts. */
  naechster: FolgeEintrag | null
}

/**
 * Gäste, die auf ihren Block warten (BETRIEB_ANNAHMEN.gastWartetAufSeinenBlock): Starts, die in der Folge im Block eines
 * anderen Punkts stehen (betrieb/schritte.ts bloeckeIn), dessen Lauf noch nicht begonnen ist. Nur mit Umstellungen
 * (`an`: Schnappschuss, nicht im Parallelslalom) – sonst steht jeder Start im Block seines Punkts.
 */
function gastWartet(folge: readonly FolgeEintrag[], punkte: readonly PunktId[], begonnen: ReadonlySet<PunktId>, an: boolean): Set<string> {
  const out = new Set<string>()
  if (!an || !BETRIEB_ANNAHMEN.gastWartetAufSeinenBlock) return out
  const block = bloeckeIn(folge, punkte)
  folge.forEach((e, i) => {
    const p = punkte[block[i]]
    if (p !== undefined && p !== e.punkt && !begonnen.has(p)) out.add(e.key)
  })
  return out
}

/** Wann ein Punkt begonnen wurde (BereichBetrieb.beginn); `null` = nicht begonnen oder ohne Zeit. */
export function beginnVon(b: Pick<BereichBetrieb, 'begonnen' | 'beginn'>, punkt: PunktId): number | null {
  const z = b.beginn?.[punkt]
  return b.begonnen.includes(punkt) && typeof z === 'number' ? z : null
}

/**
 * Die Beginn-Zeiten der begonnenen Punkte, die im Programm NACH einem Punkt stehen (Punkte ohne Zeit fehlen) – für
 * verspätete Starter (Nutzer 29.11.2026, BETRIEB_ANNAHMEN.verspaeteteStarter; WKR_ANNAHMEN VS2/VS3): Ein Start, gezeigt
 * nach dem Beginn eines späteren Laufs, ist dort Gast (der Lauf 1 eines Verspäteten in Lauf 2); ein Start, nach dessen
 * Zeigen ein späterer Lauf begonnen wurde, ist organisatorisch zu Ende gefahren. Prüfbefund 29.11.2026: maßgeblich ist
 * der Beginn („Lauf 2 beginnen“) – nicht das erste Zeigen eines Starts des späteren Laufs (ein gezielt gezeigter Start
 * von Lauf 2 mitten in Lauf 1, B-5, machte sonst jeden gewöhnlichen Start danach zum Gast) und nicht der Block der Folge
 * (an der Grenze gehört ein Gast zum Block davor, S-9: der Lauf 1 eines Verspäteten gleich nach dem ersten Start von
 * Lauf 2 wäre keiner). Im Parallelslalom keine – die Runden laufen je Klasse für sich, umgestellt wird dort nicht.
 */
export function spaetereBeginne(stand: AppState, bereich: BereichId): (punkt: string) => number[] {
  if (istParallel(bereich)) return () => []
  const b = betriebVon(stand, bereich)
  const punkte = programm(stand, bereich)
  const zeiten = punkte.map((p) => beginnVon(b, p))
  const rang = new Map<string, number>(punkte.map((p, i) => [p, i]))
  return (punkt) => {
    const r = rang.get(punkt)
    return r === undefined ? [] : zeiten.slice(r + 1).filter((z): z is number => z !== null)
  }
}

/**
 * Die Lage eines Bereichs aus Stand und Folge. Maßgeblich für „der Nächste“ ist der Punkt, nicht die
 * Stelle (S-9): Ein Start von Lauf 1 im Block von Lauf 2 bleibt freigegeben; ein Start eines nicht
 * begonnenen Punkts wartet, bis der Punkt beginnt – auch wenn er vor dem Zeiger steht (ein dritter Lauf
 * mitten in Lauf 2). Am Ende eines Punkts bleibt der letzte gezeigte Start stehen
 * (BETRIEB_ANNAHMEN.endeBleibtStehen), `naechster` ist dann `null`.
 *
 * Einteilung eines nicht erledigten, nicht entfallenen Starts, in dieser Rangfolge: Wiederholung offen (Ausfall, noch
 * nicht wieder eingereiht – R11-11, 26.11.2026); zurückgestellt (B-3);
 * „Boot fehlt“ (Klasse ausgesetzt, gleich wo er steht – vom Zeiger überholt ist er kein Nachzügler);
 * nachzuholen (vor dem Zeiger, Punkt begonnen); sonst offen.
 */
export function lage(stand: AppState, bereich: BereichId): BereichLage {
  const b = betriebVon(stand, bereich)
  const punkte = programm(stand, bereich)
  const begonnenMenge = new Set(b.begonnen)
  const begonnen = punkte.filter((p) => begonnenMenge.has(p))
  const abgeleitet = abgeleiteteFolge(stand, bereich)
  const gezeigtKeys = new Set(b.gezeigt.map((g) => g.ref))
  // Erledigt: gezeigt oder „ohne Anzeige“ (Einsteigen). Ein abgebrochener Versuch (Ausfall, R11-11) erledigt nichts –
  // der Start ist wieder offen, bis er erneut gezeigt wird (BETRIEB_ANNAHMEN.wiederholungNichtErledigt).
  const erledigt = new Set([...b.gezeigt.filter((g) => !g.abgebrochen).map((g) => g.ref), ...b.ohneAnzeige])
  const folge = abgleich(abgeleitet, b.reihenfolge)
  const stelle = new Map(folge.map((e, i) => [e.key, i]))

  const gezeigtEintrag = (g: GezeigterStart | undefined): GezeigtEintrag | null => {
    if (!g) return null
    const i = stelle.get(g.ref)
    return { key: g.ref, ref: liesRef(g.ref), zeit: g.zeit, eintrag: i === undefined ? null : folge[i], abgebrochen: g.abgebrochen === true }
  }

  // Nur Erledigtes begonnener Punkte schiebt den Zeiger (BETRIEB_ANNAHMEN.zeigerNurBegonnene): Wird
  // „Versuche nacheinander“ mitten im Lauf ausgeschaltet, steht ein schon gefahrener zweiter Versuch im
  // Block von Lauf 2 – der Zeiger dort machte alle, die in Lauf 1 noch nicht dran waren, zu Nachzüglern.
  // Ebenso ein gezielt gezeigter Start eines späteren Laufs (B-5).
  const zeiger = zeigerIn(folge, erledigt, begonnenMenge, BETRIEB_ANNAHMEN.zeigerNurBegonnene)
  const zurueck = new Set(b.zurueckgestellt)
  // „Wiederholung offen“ (R11-11): nur, solange der letzte gezeigte Versuch abgebrochen ist (ein veralteter Eintrag eines
  // schon wieder gezeigten Starts zählt nicht).
  const wiederholen = new Set((b.wiederholung ?? []).filter((k) => wartetAufWiederholung(b, k)))
  const ausgesetzt = new Set(b.ausgesetzt)
  // Überholt (BETRIEB_ANNAHMEN.nichtBegonneneWarten): Punkt begonnen, und hinter dem Start ist schon ein
  // Start SEINES oder eines späteren begonnenen Punkts erledigt. Ohne Umstellungen ist das dasselbe wie „vor
  // dem Zeiger“; ein dritter Lauf aber, der mitten in Lauf 2 gesetzt und dort übergangen wurde, ist nicht
  // überholt – er wartet auf Lauf 3 und ist dann der Erste (S-9).
  // Im Parallelslalom nur ein Start SEINER Runde (BETRIEB_ANNAHMEN.parallelRundenFuerSich): Die Runden laufen je
  // Klasse für sich – ein Re-run, der festgeschrieben wird, nachdem im Halbfinale schon gezeigt wurde, steht in der
  // Folge der Runden davor und wäre sonst sofort ein Nachzügler, der nie von selbst drankommt.
  const jeRunde = istParallel(bereich) && BETRIEB_ANNAHMEN.parallelRundenFuerSich
  const rang = new Map(punkte.map((p, i) => [p, i]))
  const ueberholt: boolean[] = new Array(folge.length).fill(false)
  let spaetesterRang = -1
  const erledigtDahinter = new Set<PunktId>()
  for (let i = folge.length - 1; i >= 0; i--) {
    const e = folge[i]
    const r = rang.get(e.punkt) ?? -1
    ueberholt[i] = begonnenMenge.has(e.punkt) && (jeRunde ? erledigtDahinter.has(e.punkt) : spaetesterRang >= r)
    if (erledigt.has(e.key) && begonnenMenge.has(e.punkt)) {
      spaetesterRang = Math.max(spaetesterRang, r)
      erledigtDahinter.add(e.punkt)
    }
  }

  const offen: FolgeEintrag[] = []
  const nachzuholen: FolgeEintrag[] = []
  const zurueckgestellt: FolgeEintrag[] = []
  const wiederholung: FolgeEintrag[] = []
  const bootFehlt: FolgeEintrag[] = []
  // Wiederholung nur eines Boots (R13-02): `nur` des letzten Abbruchs je Paar, einmal gesammelt. Fährt dieses Boot nicht
  // mehr (X), entfällt der Start wie im Manövrieren (faehrtNoch, Prüfbefund 27.11.2026).
  const nurJe = new Map<string, PaarSeite | null>()
  for (const g of b.gezeigt) if (g.abgebrochen) nurJe.set(g.ref, g.nur ?? null)
  const ohneBoot = (e: FolgeEintrag) => !!e.paar && faehrendeSeiten(e.paar, nurJe.get(e.key) ?? null).length === 0
  folge.forEach((e, i) => {
    if (e.entfaellt || ohneBoot(e) || erledigt.has(e.key)) return
    const nachzuegler = BETRIEB_ANNAHMEN.nachzueglerNachzuholen && (BETRIEB_ANNAHMEN.nichtBegonneneWarten ? ueberholt[i] : i < zeiger)
    // Wiederholung offen vor allem anderen: Die Wettkampfleitung setzt den Start selbst an seine Stelle (R11-11).
    if (wiederholen.has(e.key)) wiederholung.push(e)
    else if (zurueck.has(e.key)) zurueckgestellt.push(e)
    else if (ausgesetzt.has(e.klasse) && (BETRIEB_ANNAHMEN.bootFehltVorNachzuholen || !nachzuegler)) bootFehlt.push(e)
    else if (nachzuegler) nachzuholen.push(e)
    else offen.push(e)
  })
  const aktuell = gezeigtEintrag(b.gezeigt.at(-1))
  const imBoot = aktuell?.eintrag ?? null
  // Ein Paar im Boot fährt seinen anderen Attempt, bevor eine andere Runde drankommt (BETRIEB_ANNAHMEN.parallelPaarZuEnde):
  // Ein begonnener Re-run oder das später festgeschriebene Halbfinale einer Klasse stehen in der Folge der Runden vorn.
  // Der Attempt rückt nur in `offen` vor den ersten freigegebenen Start – die gespeicherte Folge bleibt, wie sie ist.
  // Nur ein Attempt, der im Plan direkt dahinter steht (planPartner) – im Vorlauf wechseln die Bootstypen dazwischen.
  if (jeRunde && BETRIEB_ANNAHMEN.parallelPaarZuEnde && imBoot?.paar && begonnenMenge.has(imBoot.punkt)) {
    const erster = offen.findIndex((e) => begonnenMenge.has(e.punkt))
    const partner = planPartner(abgeleitet, imBoot.key)
    if (erster >= 0 && partner !== null && offen[erster].punkt !== imBoot.punkt) {
      const i = offen.findIndex((e) => e.key === partner)
      if (i > erster) offen.splice(erster, 0, ...offen.splice(i, 1))
    }
  }
  // Organisatorisch (Nutzer 29.11.2026, BETRIEB_ANNAHMEN.gastWartetAufSeinenBlock): Ein Start, den die Bedienung in den Block
  // eines späteren, noch nicht begonnenen Laufs gesetzt hat („Verschieben … nach Lauf 2“ für den Lauf 1 eines
  // Verspäteten), wartet auf diesen Lauf – sonst wäre er gleich nach dem Ende seines eigenen der Nächste.
  const wartet = gastWartet(folge, punkte, begonnenMenge, b.reihenfolge !== null && !jeRunde)
  const frei = offen.filter((e) => begonnenMenge.has(e.punkt) && !wartet.has(e.key))
  const naechster = frei[0] ?? null
  const naechsterPunkt = punkte.find((p) => !begonnenMenge.has(p)) ?? null
  // Der laufende Punkt: der letzte begonnene im Programm. Im Parallelslalom (BETRIEB_ANNAHMEN.parallelRundenFuerSich)
  // die Runde des Nächsten, ohne ihn die des Starts im Boot, sonst die zuletzt begonnene – ein Re-run, der nach dem
  // Halbfinale beginnt, ist dann „in progress“, obwohl das Halbfinale im Programm danach steht.
  const zuletztBegonnen = [...b.begonnen].reverse().find((p) => rang.has(p)) ?? null
  const laufend = jeRunde ? (naechster?.punkt ?? (imBoot && begonnenMenge.has(imBoot.punkt) ? imBoot.punkt : zuletztBegonnen)) : (begonnen.at(-1) ?? null)
  // Der Arbeitspunkt (BETRIEB_ANNAHMEN.klassenImLaufendenPunkt): der laufende, solange dort noch Starts frei sind
  // oder auf ihr Boot warten – ein Nachzügler eines früheren Laufs, der gerade als Nächster eingereiht ist, nimmt
  // den Klassen des laufenden nicht ihr „Boot fehlt“ und „Vorziehen“ (B-9, B-10).
  const imLaufenden = laufend !== null && [...frei, ...bootFehlt].some((e) => e.punkt === laufend)

  return {
    bereich,
    fest: bereichFest(stand, bereich),
    programm: punkte,
    begonnen,
    laufend,
    naechsterPunkt,
    arbeitsPunkt: imLaufenden ? laufend : (naechster?.punkt ?? [...begonnen].reverse().find((p) => bootFehlt.some((e) => e.punkt === p)) ?? naechsterPunkt),
    folge,
    abgeleitet,
    abweichend: b.reihenfolge !== null,
    aktuell,
    vorig: gezeigtEintrag(b.gezeigt.at(-2)),
    gezeigtKeys,
    erledigt,
    zeiger,
    offen,
    frei,
    nachzuholen,
    zurueckgestellt,
    wiederholung,
    bootFehlt,
    ausgesetzt: b.ausgesetzt,
    vorziehen: b.vorziehen,
    naechster,
  }
}
