import { load as yamlLoad, YAMLException } from 'js-yaml'
import { feldKennungen, spaltenKennung } from './feld.ts'
import { findeKombi, kombiReihenfolge } from './kombi.ts'
import { abwandlung, aufbauIds, eintragId, GERAETE, mitZeiten, nummerierung } from './zeitnahme.ts'
import { AUFGABEN, aufloesen, BLICKE, BOJEN_IDS, hochziehen, istInlineKurzform, istKurzform } from './kurzform.ts'
import { bereichsGrenzen, GROESSEN_GRUPPEN, istGroessenGruppe } from '../domain/startnrBereiche.ts'
import type { ClassId } from '../types'
import { istSprachCode, SPRACH_ANNAHMEN, SPRACH_CODES, type SprachCode } from '../i18n/sprachen.ts'
import { POKAL_PLATZ_VARIANTEN, POKAL_VARIANTEN, STARTABSTAND_MAX, STARTABSTAND_MIN, STICH_KRITERIEN } from './schema.ts'
import type {
  RawAufbau,
  RawAufbauEintrag,
  RawBeschriftung,
  RawConfig,
  RawDirektpunkt,
  RawDisq,
  RawDisziplin,
  RawErgebnisSpalte,
  RawKatalog,
  RawKurs,
  RawLegendeHinweis,
  RawPosition,
  RawQuelle,
  RawRegelwerk,
  RawRegelwerkListe,
  RawSpalte,
  RawUeberwachung,
} from './schema'

/**
 * Eine Übersetzung, wie sie in i18n/<sprache>.yaml stehen könnte (schema.ts RawUebersetzung, RawRegelwerkTexte) –
 * eigene, lockere Kopie wie ConfigInput: Ohne sie liefen die Felder der neuen Sprachen ungeprüft durch (Plan Sprachen
 * §2.2, Scheibe A5). Werte sind `unknown`: Die Prüfung nimmt nur nicht leere Texte als vorhanden.
 */
export type UebersetzungInput = {
  texte?: Record<string, unknown>
  hinweise?: Record<string, unknown>
  bezeichnungen?: Record<string, unknown>
  menue?: Record<string, unknown>
  regelwerke?: Record<
    string,
    {
      quelle?: unknown
      einheit?: unknown
      fehlerHinweis?: unknown
      disqualifikationen?: Record<string, unknown>
      kataloge?: Record<string, { titel?: unknown; fehler?: Record<string, unknown> }>
      direktpunkte?: Record<string, { titel?: unknown; text?: unknown }>
      legendeHinweise?: unknown[]
    }
  >
}

/**
 * Locker getypte Eingabe: Der Validator prüft gerade evtl. fehlerhaftes YAML,
 * darf also keinen vollständig gültigen RawConfig voraussetzen. Ein echter
 * RawConfig ist hierzu zuweisbar.
 */
export type ConfigInput = {
  id?: string
  sprachen?: string[]
  listenSprache?: string
  laenderKuerzel?: string
  quelle?: string
  quelleEn?: string
  einheit?: string
  einheitEn?: string
  fehlerHinweis?: string
  fehlerHinweisEn?: string
  legendeHinweise?: RawLegendeHinweis[]
  direktpunkte?: Array<Partial<RawDirektpunkt>>
  uebersetzungen?: Record<string, UebersetzungInput>
  klassen?: Array<string | number>
  ohneSpalten?: Record<string, string[]>
  stichentscheid?: string[]
  vorgabeListen?: Record<string, string[]>
  wertungslaeufe?: { laeufe?: number; streichlaeufe?: number; nurVorgabe?: boolean; nachRegel?: Record<string, number> }
  wertungJeDisziplin?: Record<string, { stichentscheid?: string[]; wertungslaeufe?: { laeufe?: number; streichlaeufe?: number } }>
  aushang?: { unterschrift?: boolean; punkte?: boolean }
  versucheNacheinander?: boolean
  pokal?: { vorgabe?: string[]; uim?: { punkte?: number[]; beste?: number; mindestens?: number }; stichentscheid?: { zaehlt?: string; plaetze?: number } }
  pokalPunkte?: Record<string, number[]>
  startabstaende?: Record<string, unknown>
  startNrPraefix?: Record<string, unknown>
  startNrBereiche?: unknown
  geburtstagsGrenzen?: unknown
  disqualifikationen?: Array<Partial<RawDisq>>
  kataloge?: Record<string, Partial<RawKatalog>>
  hinweise?: Record<string, string>
  bezeichnungen?: Record<string, string>
  beschriftungen?: Array<Partial<RawBeschriftung>>
  aufbauten?: Array<Partial<RawAufbau>>
  kurse?: Array<Partial<RawKurs>>
  disziplinen?: Array<Partial<RawDisziplin>>
  ueberwachung?: RawUeberwachung[]
  positionen?: Array<Partial<RawPosition>>
}

// Semantische Prüfung der YAML-Konfiguration: Die Positionen werden gegen JEDES
// Regelwerk geprüft, denn jedes muss alles anbieten, worauf sie verweisen. Der
// Parser (js-yaml) fängt bereits Syntaxfehler und doppelte Mapping-Keys ab; hier
// geht es um die fachlichen Regeln, die gültiges YAML NICHT verhindert:
//   • doppelte Definitionen (Positions-IDs, Spalten-Keys, Fehler-Codes …)
//   • Verweise ins Leere (Aufbau → Position, Spalte → Katalog/Summenspalte …)
// Genutzt von validate.test.ts (blockt Commit/CI) und scripts/check-config.ts.

export type Severity = 'error' | 'warning'

export interface ConfigIssue {
  severity: Severity
  /** Kurz-Code zum Nachschlagen, z. B. 'DUP_POSITION_ID'. */
  code: string
  /** Verständliche Meldung (deutsch). */
  message: string
  /** Fundstelle, z. B. 'positionen[3] (id: mueb)'. */
  where: string
  /** Werte für eine übersetzte Fassung der Meldung (Oberfläche: `own.issue.<code>`). */
  params?: Record<string, string>
}

const VALID_TYPEN = new Set<RawSpalte['typ']>([
  'boje',
  'code',
  'punkte',
  'zeit',
  'disq',
  'text',
  'summe',
  'trenner',
])

const VALID_TRENNER = new Set(['fett', 'doppelt', 'gepunktet', 'gestrichelt', 'linie'])
const TRENNER_TEXT = [...VALID_TRENNER].join(' | ')

// Bleibt lokal: types.ts würde hier einen Laufzeit-Import nötig machen, und das
// Skript check-config.ts läuft ohne Bundler.
const VALID_KLASSEN = new Set(['E', '1', '2', '3', '4', '5', '6', '7'])

/** Bereiche, denen Disqualifikationen und Positionen zugeordnet sein können. */
const VALID_BEREICHE = new Set(['vorsteg', 'steg', 'parcours', 'mueb'])

/** Werte, die in der Liste mehr als einmal vorkommen (Wert → Anzahl). */
function duplicates<T>(items: readonly T[], keyOf: (t: T) => string | undefined): Map<string, number> {
  const counts = new Map<string, number>()
  for (const it of items) {
    const k = keyOf(it)
    if (k === undefined || k === '') continue
    counts.set(k, (counts.get(k) ?? 0) + 1)
  }
  return new Map([...counts].filter(([, n]) => n > 1))
}

/** Grundsprache der YAML-Texte und Sprache der Inline-Texte (A-10, wie config/sprache.ts – hier ohne die Kataloge). */
const GRUNDSPRACHE: SprachCode = SPRACH_ANNAHMEN.ablage.grund
const INLINE_SPRACHE: SprachCode = SPRACH_ANNAHMEN.ablage.inline

/** Ein nicht leerer Text – in einer Übersetzung zählt nur er. */
const istText = (x: unknown): x is string => typeof x === 'string' && x.trim() !== ''

/** Ein Objekt (kein Array): Nur darin lässt sich nach Code nachschlagen. */
const objekt = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x)

/** Der Eintrag zu einem Code (YAML schreibt `1:` als Zahl, der Schlüssel ist dann „1“). */
const feld = (tabelle: unknown, code: unknown): unknown => (objekt(tabelle) && code !== undefined ? tabelle[String(code)] : undefined)

/** Die Schlüssel eines Objekts, sonst keine. */
const schluessel = (x: unknown): string[] => (objekt(x) ? Object.keys(x) : [])

/** Eine Boje oder Aufgabe, die in einem Aufbau keine Liste abdeckt. */
export interface UeberwachungsLuecke {
  aufbau: string
  /** Die Lücke besteht nur mit zusammengelegten Listen. */
  nurZusammengelegt: boolean
  /** Name für Meldungen an die Pflege der YAML-Dateien, z. B. „Tor 1 (hin seiteA)“. */
  element: string
  klassen: string[]
  /**
   * Woher die Lücke stammt, für Oberflächen mit eigener Sprache (Assistent): die Spalte,
   * ggf. mit ihrer Boje (`sub`, z. B. „hin seiteA“), oder der Katalog der Fehler-Spalte.
   */
  key?: string
  sub?: string
  katalog?: string
}

/** Was eine Liste für eine Klasse abdeckt: „key|sub“, „key“ und „katalog:id“. */
function abgedeckt(positionen: Array<Partial<RawPosition>>, klasse: string): Set<string> {
  const gilt = (klassen?: Array<string | number>) => !klassen || klassen.map(String).includes(klasse)
  const out = new Set<string>()
  for (const pos of positionen) {
    if (!gilt(pos.klassen)) continue
    for (const sp of pos.spalten ?? []) {
      if (!sp?.key || !gilt(sp.klassen)) continue
      out.add(spaltenKennung(sp.key))
      for (const kennung of feldKennungen(sp, pos.katalog)) out.add(kennung)
    }
  }
  return out
}

/**
 * Prüft je Aufbau und Klasse, ob jede Boje und jede Aufgabe aus `ueberwachung` auf einer
 * Liste steht, auch mit zusammengelegten Positionen. Aufbauten mit `eigeneStrecke`
 * zählen nicht.
 */
export function ueberwachungsLuecken(raw: ConfigInput): UeberwachungsLuecke[] {
  const positionen = raw.positionen ?? []
  const pruefungen = raw.ueberwachung ?? []
  const klassenAlle = [...VALID_KLASSEN]
  const luecken = new Map<string, UeberwachungsLuecke>()
  for (const a of raw.aufbauten ?? []) {
    if (a?.eigeneStrecke || !a?.id) continue
    const normal = aufbauIds(a.positionen)
    const kombi = findeKombi(normal, positionen)
    const varianten: Array<[string[], boolean]> = [[normal, false]]
    if (kombi?.ersetzt && kombi.id) varianten.push([kombiReihenfolge(normal, kombi.id, kombi.ersetzt), true])
    for (const [ids, zusammengelegt] of varianten) {
      const liste = ids.map((id) => positionen.find((p) => p?.id === id)).filter((p): p is Partial<RawPosition> => !!p)
      for (const klasse of klassenAlle) {
        const da = abgedeckt(liste, klasse)
        for (const p of pruefungen) {
          if (p.klassen && !p.klassen.map(String).includes(klasse)) continue
          const fehlend: Array<Pick<UeberwachungsLuecke, 'element' | 'key' | 'sub' | 'katalog'>> = p.katalog
            ? da.has(`katalog:${p.katalog}`) ? [] : [{ element: p.name, katalog: p.katalog }]
            : p.sub
              ? p.sub.filter((s) => !da.has(`${p.key}|${s}`)).map((s) => ({ element: `${p.name} (${s})`, key: p.key, sub: s }))
              : da.has(p.key ?? '') ? [] : [{ element: p.name, key: p.key }]
          for (const herkunft of fehlend) {
            const schluessel = `${a.id}|${zusammengelegt}|${herkunft.element}`
            const eintrag = luecken.get(schluessel) ?? { aufbau: a.id, nurZusammengelegt: zusammengelegt, ...herkunft, klassen: [] }
            eintrag.klassen.push(klasse)
            luecken.set(schluessel, eintrag)
          }
        }
      }
    }
  }
  // Fehlt etwas schon ohne Zusammenlegen, ist die zusammengelegte Variante nichts Neues.
  const alle = [...luecken.values()]
  return alle.filter((l) => !l.nurZusammengelegt || !alle.some((n) => !n.nurZusammengelegt && n.aufbau === l.aufbau && n.element === l.element))
}

/**
 * Prüft die bereits geparste, zusammengeführte Roh-Konfiguration. Gibt eine
 * Liste von Befunden zurück (leer = alles gut). `error` sollte den Build/Commit
 * blocken, `warning` ist ein Hinweis.
 */
/** Positionen in Kurzform: Blick, Bojen und Aufgaben müssen zum festen Wortschatz gehören. */
export function kurzformBefunde(quelle: RawQuelle): ConfigIssue[] {
  const issues: ConfigIssue[] = []
  // Positionen direkt im Aufbau dürfen keine ID nutzen, die es schon gibt.
  const ids = new Set((quelle?.positionen ?? []).map((p) => p?.id))
  for (const a of quelle?.aufbauten ?? [])
    for (const e of a?.positionen ?? []) {
      if (!istInlineKurzform(e)) continue
      if (ids.has(e.id))
        issues.push({
          severity: 'error',
          code: 'KURZFORM_DOPPELT',
          message: `Die Position "${e.id}" im Aufbau "${a.id}" gibt es schon. Bitte eine andere id wählen.`,
          where: `aufbauten (id: ${a.id})`,
        })
      ids.add(e.id)
    }
  ;(hochziehen(quelle).positionen ?? []).forEach((pos, i) => {
    if (!pos || typeof pos !== 'object' || !istKurzform(pos)) return
    const where = `positionen[${i}]${pos.id ? ` (id: ${pos.id})` : ''}`
    const err = (code: string, message: string) => issues.push({ severity: 'error', code, message, where })
    if (pos.blick !== undefined && !BLICKE.includes(pos.blick))
      err('KURZFORM_BLICK', `Blick "${pos.blick}" in "${pos.id}" muss ${BLICKE.join(' | ')} sein.`)
    if (pos.bojen !== undefined && !Array.isArray(pos.bojen)) err('KURZFORM_BOJEN', `bojen in "${pos.id}" muss eine Liste sein.`)
    for (const b of Array.isArray(pos.bojen) ? pos.bojen : [])
      if (!BOJEN_IDS.includes(b)) err('KURZFORM_BOJE', `Unbekannte Boje "${b}" in "${pos.id}" (erlaubt: ${BOJEN_IDS.join(', ')}).`)
    if (pos.aufgaben !== undefined && !Array.isArray(pos.aufgaben)) err('KURZFORM_AUFGABEN', `aufgaben in "${pos.id}" muss eine Liste sein.`)
    for (const a of Array.isArray(pos.aufgaben) ? pos.aufgaben : [])
      if (!AUFGABEN.includes(a)) err('KURZFORM_AUFGABE', `Unbekannte Aufgabe "${a}" in "${pos.id}" (erlaubt: ${AUFGABEN.join(', ')}).`)
    if (!pos.bojen?.length && !pos.aufgaben?.length)
      err('KURZFORM_LEER', `Position "${pos.id}" hat weder "spalten" noch "bojen" oder "aufgaben".`)
    if (pos.zeiten !== undefined && !pos.aufgaben?.includes('zeit'))
      err('KURZFORM_ZEITEN', `Position "${pos.id}" nennt "zeiten", aber nicht die Aufgabe "zeit".`)
  })
  return issues
}

function gueltigeZeiten(zeiten: unknown): boolean {
  return Array.isArray(zeiten) && zeiten.length > 0 && zeiten.every((g) => GERAETE.includes(g))
}

/** Ein abgewandelter Eintrag im Aufbau: `{ id, titel?, zeiten? }`. */
function gueltigerEintrag(e: unknown): e is RawAufbauEintrag {
  if (!e || typeof e !== 'object') return false
  const { id, titel, zeiten, ...rest } = e as Record<string, unknown>
  return (
    typeof id === 'string' &&
    Object.keys(rest).length === 0 &&
    (titel === undefined || typeof titel === 'string') &&
    (zeiten === undefined || gueltigeZeiten(zeiten))
  )
}

export function validateRawConfig(raw: ConfigInput): ConfigIssue[] {
  const issues: ConfigIssue[] = []
  const add = (severity: Severity, code: string, message: string, where: string) =>
    issues.push({ severity, code, message, where })
  const err = (code: string, message: string, where: string) => add('error', code, message, where)
  const warn = (code: string, message: string, where: string) => add('warning', code, message, where)

  const positionen = raw.positionen ?? []
  const kataloge = raw.kataloge ?? {}
  const hinweise = raw.hinweise ?? {}
  const aufbauten = raw.aufbauten ?? []
  const beschriftungen = raw.beschriftungen ?? []
  const disqs = raw.disqualifikationen ?? []

  const katalogIds = new Set(Object.keys(kataloge))
  const hinweisIds = new Set(Object.keys(hinweise))
  const positionIds = new Set<string>()

  // ---- Duplikate auf oberster Ebene ---------------------------------------
  for (const [id, n] of duplicates(positionen, (p) => p?.id))
    err('DUP_POSITION_ID', `Positions-ID "${id}" ${n}× definiert.`, 'positionen')
  for (const p of positionen) if (p?.id) positionIds.add(p.id)

  for (const [id, n] of duplicates(aufbauten, (a) => a?.id))
    err('DUP_AUFBAU_ID', `Aufbau-ID "${id}" ${n}× definiert.`, 'aufbauten')

  for (const [id, n] of duplicates(beschriftungen, (b) => b?.id))
    err('DUP_BESCHRIFTUNG_ID', `Beschriftungs-ID "${id}" ${n}× definiert.`, 'beschriftungen')

  for (const [code, n] of duplicates(disqs, (d) => (d ? String(d.code) : undefined)))
    err('DUP_DISQ_CODE', `Disqualifikations-Code "${code}" ${n}× definiert.`, 'disqualifikationen')

  // Die Eingabe akzeptiert je Zeichen einen Buchstaben (siehe lib/disq).
  for (const d of disqs)
    if (d && !/^[A-Z]$/.test(String(d.code)))
      err('BAD_DISQ_CODE', `Disqualifikations-Code "${d.code}" muss ein einzelner Großbuchstabe sein.`, 'disqualifikationen')

  for (const [kid, kat] of Object.entries(kataloge)) {
    for (const [code, n] of duplicates(kat?.fehler ?? [], (f) => (f ? String(f.code) : undefined)))
      err('DUP_FEHLER_CODE', `Fehler-Code "${code}" ${n}× im Katalog "${kid}".`, `kataloge.${kid}`)
    // Die Eingabe akzeptiert nur Zahlen als Fehlercode (siehe lib/codes).
    for (const f of kat?.fehler ?? [])
      if (f && !/^\d+$/.test(String(f.code)))
        err('BAD_FEHLER_CODE', `Fehler-Code "${f.code}" im Katalog "${kid}" muss eine Zahl sein.`, `kataloge.${kid}`)
    // Klassen je Code (W3-07, 21.11.2026): nur Klassen des Regelwerks, höchstens eine der beiden Angaben.
    const regelKlassen = new Set((raw.klassen ?? []).map(String))
    for (const f of kat?.fehler ?? []) {
      if (!f) continue
      const genannt = [...(f.abKlasse !== undefined ? [f.abKlasse] : []), ...(f.klassen ?? [])].map(String)
      if (f.abKlasse !== undefined && f.klassen !== undefined)
        err('BAD_FEHLER_KLASSE', `Fehler-Code "${f.code}" im Katalog "${kid}": entweder abKlasse oder klassen.`, `kataloge.${kid}`)
      for (const k of genannt)
        if (raw.klassen && !regelKlassen.has(k)) err('BAD_FEHLER_KLASSE', `Fehler-Code "${f.code}" im Katalog "${kid}": Klasse "${k}" gibt es im Regelwerk nicht.`, `kataloge.${kid}`)
    }
    // Höchstzahl je Lauf und Buchstabe danach (Nutzer 24.11.2026, WKR_ANNAHMEN CM1/CM2): `max` eine ganze Zahl ≥ 1;
    // `danach` nur mit `max` (sonst wüsste niemand, wann), ein Disq.-Buchstabe des Regelwerks und nie X – ein Tipp auf
    // einen Fehlercode kann kein „nicht gestartet“ sein. Ob er auf den Listen des Katalogs gilt: unten je Position.
    for (const f of kat?.fehler ?? []) {
      if (!f) continue
      if (f.max !== undefined && (typeof f.max !== 'number' || !Number.isInteger(f.max) || f.max < 1))
        err('BAD_FEHLER_MAX', `Fehler-Code "${f.code}" im Katalog "${kid}": max muss eine ganze Zahl ab 1 sein.`, `kataloge.${kid}`)
      if (f.danach === undefined) continue
      const d = String(f.danach)
      if (f.max === undefined) err('BAD_FEHLER_DANACH', `Fehler-Code "${f.code}" im Katalog "${kid}": danach braucht max.`, `kataloge.${kid}`)
      if (d === 'X') err('BAD_FEHLER_DANACH', `Fehler-Code "${f.code}" im Katalog "${kid}": danach darf nicht X („nicht gestartet“) sein.`, `kataloge.${kid}`)
      else if (!disqs.some((x) => x && String(x.code) === d))
        err('UNKNOWN_FEHLER_DANACH', `Fehler-Code "${f.code}" im Katalog "${kid}": danach "${d}" ist kein Disqualifikations-Code des Regelwerks.`, `kataloge.${kid}`)
    }
  }

  // Eindeutige Codes über alle Kataloge halten die A4-Legende lesbar.
  const alleFehler = Object.values(kataloge).flatMap((k) => k?.fehler ?? [])
  for (const [code, n] of duplicates(alleFehler, (f) => (f ? String(f.code) : undefined)))
    warn('DUP_FEHLER_CODE_KATALOGE', `Fehler-Code "${code}" steht in ${n} Katalogen.`, 'kataloge')

  for (const k of raw.klassen ?? [])
    if (!VALID_KLASSEN.has(String(k)))
      err('BAD_KLASSE', `Unbekannte Klasse "${k}" (erlaubt: E, 1 bis 7).`, 'klassen')

  for (const d of disqs)
    for (const b of d?.bereiche ?? [])
      if (!VALID_BEREICHE.has(b))
        err('UNKNOWN_DISQ_BEREICH', `Disqualifikation "${d?.code}" nennt den unbekannten Bereich "${b}".`, 'disqualifikationen')

  // ---- Positionen im Detail ------------------------------------------------
  positionen.forEach((pos, i) => {
    const where = `positionen[${i}]${pos?.id ? ` (id: ${pos.id})` : ''}`
    if (!pos || typeof pos !== 'object') {
      err('BAD_POSITION', 'Position ist kein Objekt.', where)
      return
    }
    if (!pos.id) err('MISSING_POSITION_ID', 'Position ohne "id".', where)

    const spalten = pos.spalten ?? []
    if (spalten.length === 0) warn('EMPTY_POSITION', `Position "${pos.id}" hat keine Spalten.`, where)

    for (const [key, n] of duplicates(spalten, (s) => s?.key))
      err('DUP_SPALTE_KEY', `Spalten-Key "${key}" ${n}× in Position "${pos.id}".`, where)

    const spaltenKeys = new Set(spalten.map((s) => s?.key).filter(Boolean) as string[])
    const summeKeys = new Set(
      spalten.filter((s) => s?.typ === 'summe').map((s) => s?.key).filter(Boolean) as string[],
    )

    if (pos.katalog && !katalogIds.has(pos.katalog))
      err('UNKNOWN_KATALOG', `Position "${pos.id}" verweist auf unbekannten Katalog "${pos.katalog}".`, where)

    for (const id of pos.ersetzt ?? [])
      if (!positionen.some((p) => p?.id === id))
        err('UNKNOWN_POSITION_REF', `Position "${pos.id}" ersetzt die unbekannte Position "${id}".`, where)

    // Ein Hinweis darf auch direkter Freitext sein (dann Leerzeichen/Zeilen);
    // nur einzelne Wörter werden als Verweis-ID gewertet und geprüft.
    if (pos.hinweis && !/\s/.test(pos.hinweis) && !hinweisIds.has(pos.hinweis))
      warn(
        'UNKNOWN_HINWEIS',
        `Position "${pos.id}" verweist auf unbekannten Hinweis "${pos.hinweis}" (wird als Freitext angezeigt).`,
        where,
      )

    if (pos.summeSpalte && !summeKeys.has(pos.summeSpalte)) {
      if (spaltenKeys.has(pos.summeSpalte))
        err('BAD_SUMME_SPALTE', `summeSpalte "${pos.summeSpalte}" in "${pos.id}" ist keine Spalte vom Typ "summe".`, where)
      else err('UNKNOWN_SUMME_SPALTE', `summeSpalte "${pos.summeSpalte}" in "${pos.id}" existiert nicht.`, where)
    }

    if (pos.subTrenner && !VALID_TRENNER.has(pos.subTrenner))
      err('BAD_SUBTRENNER', `subTrenner "${pos.subTrenner}" in "${pos.id}" muss ${TRENNER_TEXT} sein.`, where)

    if (pos.zeiten !== undefined && !gueltigeZeiten(pos.zeiten))
      err('BAD_ZEITEN', `zeiten in "${pos.id}" muss eine Liste aus ${GERAETE.join(' | ')} sein.`, where)

    // Bildgenerator: braucht ein Ziel (`bild`). Abblenden muss er nichts, den Rahmen der
    // Quelle entfernt er immer.
    if (pos.bildGenerator && !pos.bild && !pos.bildImBrowser)
      err('MISSING_BILD', `Position "${pos.id}" hat bildGenerator: true, aber kein "bild" (Zielordner).`, where)
    if (pos.abblenden !== undefined && !Array.isArray(pos.abblenden))
      err('BAD_ABBLENDEN', `abblenden in "${pos.id}" muss eine Liste von Element-IDs sein.`, where)

    if (pos.disq !== undefined && typeof pos.disq !== 'string') {
      err('BAD_DISQ', `disq in "${pos.id}" muss 'alle', 'keine' oder ein Bereich sein (keine Liste von Buchstaben).`, where)
    } else if (pos.disq !== undefined && pos.disq !== 'alle' && pos.disq !== 'keine' && !VALID_BEREICHE.has(pos.disq)) {
      err('UNKNOWN_DISQ_BEREICH', `Position "${pos.id}" verweist auf den unbekannten Bereich "${pos.disq}".`, where)
    }

    // `danach` (Nutzer 24.11.2026): Der Buchstabe muss auf jeder Liste gelten, die den Katalog in einer Code-Spalte
    // führt (Bereich der Position, `disq:`) – sonst setzte der Tipp nach `max` einen Buchstaben, den die Liste nicht annimmt.
    const bereich = typeof pos.disq === 'string' ? pos.disq : undefined
    const genutzt = new Set(spalten.flatMap((sp) => (sp && sp.typ === 'code' && (sp.katalog ?? pos.katalog) ? [(sp.katalog ?? pos.katalog) as string] : [])))
    for (const kid of genutzt)
      for (const f of kataloge[kid]?.fehler ?? []) {
        if (f?.danach === undefined) continue
        const d = disqs.find((x) => x && String(x.code) === String(f.danach))
        if (!d) continue // schon UNKNOWN_FEHLER_DANACH
        const gilt = bereich !== undefined && bereich !== 'keine' && (bereich === 'alle' || !d.bereiche || d.bereiche.includes(bereich))
        if (!gilt)
          err('BAD_FEHLER_DANACH_BEREICH', `Fehler-Code "${f.code}" im Katalog "${kid}": "${f.danach}" gilt auf der Liste "${pos.id}" (Bereich ${bereich ?? 'keiner'}) nicht.`, where)
      }

    spalten.forEach((sp, j) => {
      const sw = `${where} · spalte "${sp?.key ?? j}"`
      if (!sp || typeof sp !== 'object') {
        err('BAD_SPALTE', 'Spalte ist kein Objekt.', sw)
        return
      }
      // Trenner-Eintrag: keine Datenspalte - kein key nötig, nur Design prüfen.
      if (sp.typ === 'trenner') {
        if (sp.design && !VALID_TRENNER.has(sp.design))
          err('BAD_TRENNER', `trenner-Design "${sp.design}" (${sw}) muss ${TRENNER_TEXT} sein.`, sw)
        return
      }
      if (!sp.key) err('MISSING_SPALTE_KEY', 'Spalte ohne "key".', sw)
      if (!sp.typ) err('MISSING_SPALTE_TYP', `Spalte "${sp.key}" ohne "typ".`, sw)
      else if (!VALID_TYPEN.has(sp.typ)) err('BAD_SPALTE_TYP', `Unbekannter Spalten-Typ "${sp.typ}" (Spalte "${sp.key}").`, sw)

      if (sp.katalog && !katalogIds.has(sp.katalog))
        err('UNKNOWN_KATALOG', `Spalte "${sp.key}" verweist auf unbekannten Katalog "${sp.katalog}".`, sw)

      if (sp.punkteSpalte && !summeKeys.has(sp.punkteSpalte)) {
        if (spaltenKeys.has(sp.punkteSpalte))
          err('BAD_PUNKTE_SPALTE', `punkteSpalte "${sp.punkteSpalte}" (Spalte "${sp.key}") ist keine Spalte vom Typ "summe".`, sw)
        else
          err('UNKNOWN_PUNKTE_SPALTE', `punkteSpalte "${sp.punkteSpalte}" (Spalte "${sp.key}") existiert nicht in "${pos.id}".`, sw)
      }

      // Der Spaltenname muss zum Tor passen, sonst steht der Fehler auf dem Papier.
      const tor = /^t([1-5])[a-c]?$/.exec(sp.key ?? '')
      if (sp.typ === 'boje' && tor && sp.label !== `Tor ${tor[1]}`)
        warn('FALSCHER_TORNAME', `Spalte "${sp.key}" in "${pos.id}" heißt "${sp.label}", erwartet "Tor ${tor[1]}".`, sw)

      // Ohne `innen` bleibt die Spalte im Schema Innen/Außen bei R/L, der Hinweis aber nicht.
      if (sp.typ === 'boje' && sp.key && /^t[1-4][a-c]$/.test(sp.key) && !sp.innen)
        warn('FEHLT_INNEN', `Tor-Spalte "${sp.key}" in "${pos.id}" hat keine Angabe "innen".`, sw)

      if (sp.innen && sp.innen !== 'seiteA' && sp.innen !== 'seiteB')
        err('BAD_INNEN', `innen "${sp.innen}" (Spalte "${sp.key}") muss 'seiteA' oder 'seiteB' sein.`, sw)

      if (sp.trenner && !VALID_TRENNER.has(sp.trenner))
        err('BAD_TRENNER', `trenner "${sp.trenner}" (Spalte "${sp.key}") muss ${TRENNER_TEXT} sein.`, sw)

      if (sp.subTrenner && !VALID_TRENNER.has(sp.subTrenner))
        err('BAD_SUBTRENNER', `subTrenner "${sp.subTrenner}" (Spalte "${sp.key}") muss ${TRENNER_TEXT} sein.`, sw)

      // Der Kopf ersetzt die Beschriftung Zelle für Zelle: Er braucht genau so viele Einträge.
      if (sp.subKopf !== undefined && (!Array.isArray(sp.subKopf) || sp.subKopf.length !== (sp.sub?.length ?? 0) || sp.subKopf.some((k) => typeof k !== 'string')))
        err('BAD_SUBKOPF', `subKopf (Spalte "${sp.key}") muss so viele Texte haben wie sub (${sp.sub?.length ?? 0}).`, sw)

      if (sp.geraet !== undefined && (sp.typ !== 'zeit' || !GERAETE.includes(sp.geraet)))
        err('BAD_GERAET', `geraet "${sp.geraet}" (Spalte "${sp.key}") gibt es nur bei typ: zeit, als ${GERAETE.join(' | ')}.`, sw)
    })
  })

  // Unter jedem Regelwerk geprüft: Der Titel reist mit dem Aufbau, auch dorthin, wo Englisch gilt.
  positionen.forEach((pos, i) => {
    if (pos?.titelEn !== undefined && typeof pos.titelEn !== 'string')
      err('BAD_TITEL_EN', `titelEn in "${pos.id}" muss ein Text sein.`, `positionen[${i}]${pos?.id ? ` (id: ${pos.id})` : ''}`)
  })

  // ---- Sprachen: Gibt es sie, und fehlt irgendwo eine Übersetzung? (A-12) ---
  const erlaubt = SPRACH_CODES.join(', ')
  for (const sp of raw.sprachen ?? [])
    if (!istSprachCode(sp)) err('BAD_SPRACHE', `Unbekannte Sprache "${sp}" (erlaubt: ${erlaubt}).`, 'sprachen')
  for (const sp of Object.keys(raw.uebersetzungen ?? {}))
    if (!istSprachCode(sp)) err('BAD_SPRACHE', `Übersetzung in eine unbekannte Sprache "${sp}" (erlaubt: ${erlaubt}).`, `uebersetzungen.${sp}`)
  if (raw.listenSprache !== undefined && !(raw.sprachen ?? [GRUNDSPRACHE]).includes(raw.listenSprache))
    err('BAD_SPRACHE', `listenSprache "${raw.listenSprache}" steht nicht in "sprachen" (${(raw.sprachen ?? [GRUNDSPRACHE]).join(', ')}).`, 'listenSprache')
  if (raw.laenderKuerzel !== undefined && raw.laenderKuerzel !== 'iso' && raw.laenderKuerzel !== 'ioc')
    err('BAD_LAENDER_KUERZEL', `laenderKuerzel "${raw.laenderKuerzel}" ist unbekannt (erlaubt: iso, ioc).`, 'laenderKuerzel')
  // Deutsch ist der Wortlaut der YAML-Dateien selbst; jede weitere angebotene Sprache braucht jeden Text.
  for (const sp of new Set(raw.sprachen ?? []))
    if (istSprachCode(sp) && sp !== GRUNDSPRACHE) pruefeSprache(sp)

  function pruefeSprache(sprache: SprachCode) {
    // Englisch steht inline im Regelwerk und in i18n/en.yaml, jede weitere Sprache in ihrer Datei (A-10).
    const inline = sprache === INLINE_SPRACHE
    const datei = `i18n/${sprache}.yaml`
    const ablage = raw.uebersetzungen?.[sprache]
    const rw = objekt(ablage?.regelwerke) ? ablage?.regelwerke?.[raw.id ?? ''] : undefined
    const rwWo = (bereich: string) => (inline ? bereich : `${datei}: regelwerke.${raw.id ?? '?'}.${bereich}`)
    const fehlt = (was: string, where: string) =>
      issues.push({ severity: 'error', code: 'MISSING_TEXT', message: `Text in „${sprache}“ fehlt: ${was}.`, where, params: { sprache, was } })
    const unbekannt = (was: string, where: string) =>
      issues.push({ severity: 'error', code: 'UNKNOWN_TEXT', message: `Text in „${sprache}“ ohne Gegenstück im Regelwerk: ${was}.`, where, params: { sprache, was } })

    // Regelwerk: Englisch aus den Inline-Feldern, jede andere Sprache aus regelwerke.<id> (nach Code, A-10).
    for (const d of disqs)
      if (!istText(inline ? d?.en : feld(rw?.disqualifikationen, d?.code))) fehlt(`Disqualifikation "${d?.code}"`, rwWo('disqualifikationen'))
    for (const [kid, kat] of Object.entries(kataloge)) {
      const ab = objekt(rw?.kataloge) ? rw?.kataloge?.[kid] : undefined
      if (kat?.titel && !istText(inline ? kat.titelEn : ab?.titel)) fehlt(`Titel des Katalogs "${kid}"`, rwWo(`kataloge.${kid}`))
      for (const f of kat?.fehler ?? [])
        if (!istText(inline ? f?.en : feld(ab?.fehler, f?.code))) fehlt(`Fehler-Code "${f?.code}"`, rwWo(`kataloge.${kid}`))
    }
    for (const d of raw.direktpunkte ?? []) {
      const ab = objekt(rw?.direktpunkte) ? rw?.direktpunkte?.[d?.titel ?? ''] : undefined
      if (inline ? !istText(d?.en) || !istText(d?.titelEn) : !istText(ab?.text) || !istText(ab?.titel)) fehlt(`Fehler ohne Code "${d?.titel}"`, rwWo('direktpunkte'))
    }
    if (raw.fehlerHinweis && !istText(inline ? raw.fehlerHinweisEn : rw?.fehlerHinweis)) fehlt('fehlerHinweis', inline ? 'fehlerHinweisEn' : rwWo('fehlerHinweis'))
    if (raw.einheit && !istText(inline ? raw.einheitEn : rw?.einheit)) fehlt('einheit', inline ? 'einheitEn' : rwWo('einheit'))
    if (raw.quelle && !istText(inline ? raw.quelleEn : rw?.quelle)) fehlt('quelle', inline ? 'quelleEn' : rwWo('quelle'))
    const legende = raw.legendeHinweise ?? []
    legende.forEach((h, i) => {
      const da = inline ? typeof h !== 'string' && istText(h?.en) : Array.isArray(rw?.legendeHinweise) && istText(rw?.legendeHinweise[i])
      if (!da) fehlt(`Hinweis "${typeof h === 'string' ? h : h?.text}"`, rwWo('legendeHinweise'))
    })

    // Was in der Ablage steht und im Regelwerk kein Gegenstück hat: meist ein Tippfehler im Code.
    if (inline && ablage?.regelwerke?.[raw.id ?? ''] !== undefined)
      unbekannt(`Abschnitt regelwerke.${raw.id} (Englisch steht im Regelwerk selbst: en, titelEn …)`, `${datei}: regelwerke.${raw.id}`)
    if (!inline && objekt(rw)) {
      const codes = new Set(disqs.map((d) => String(d?.code)))
      for (const c of schluessel(rw.disqualifikationen)) if (!codes.has(c)) unbekannt(`Disqualifikation "${c}"`, rwWo('disqualifikationen'))
      for (const kid of schluessel(rw.kataloge)) {
        const kat = kataloge[kid]
        if (!kat) {
          unbekannt(`Katalog "${kid}"`, rwWo('kataloge'))
          continue
        }
        const ab = rw.kataloge?.[kid]
        if (objekt(ab) && ab.titel !== undefined && !kat.titel) unbekannt(`Titel des Katalogs "${kid}"`, rwWo(`kataloge.${kid}`))
        const fehlerCodes = new Set((kat.fehler ?? []).map((f) => String(f?.code)))
        for (const c of schluessel(objekt(ab) ? ab.fehler : undefined)) if (!fehlerCodes.has(c)) unbekannt(`Fehler-Code "${c}" (Katalog "${kid}")`, rwWo(`kataloge.${kid}`))
      }
      const direkt = new Set((raw.direktpunkte ?? []).map((d) => d?.titel))
      for (const titel of schluessel(rw.direktpunkte)) if (!direkt.has(titel)) unbekannt(`Fehler ohne Code "${titel}"`, rwWo('direktpunkte'))
      const zahl = Array.isArray(rw.legendeHinweise) ? rw.legendeHinweise.length : 0
      if (zahl > legende.length) unbekannt(`${zahl} legendeHinweise, das Regelwerk hat ${legende.length}`, rwWo('legendeHinweise'))
      for (const bereich of ['quelle', 'einheit', 'fehlerHinweis'] as const)
        if (rw[bereich] !== undefined && !raw[bereich]) unbekannt(bereich, rwWo(bereich))
    }

    // Positionen: in jeder Sprache nach deutschem Wortlaut aus uebersetzungen.<sprache> (für Englisch i18n/en.yaml).
    const texte = objekt(ablage?.texte) ? ablage.texte : {}
    const hinweisTexte = objekt(ablage?.hinweise) ? ablage.hinweise : {}
    // Eine frei benannte Position eines eigenen Aufbaus (`bildImBrowser`, siehe eigene.ts) kann
    // nicht in i18n/en.yaml stehen. Ihr englischer Titel ist freiwillig (`titelEn`): Ohne ihn
    // steht auf Listen in anderen Sprachen der deutsche (`uebersetzt` fällt darauf zurück). Das ist ein
    // Hinweis, kein Fehler – sonst ließe sich unter UIM kein eigener Aufbau speichern. Nur für Englisch: Der Assistent
    // fragt keinen weiteren Titel (A-18); jede andere Sprache nimmt den englischen.
    const ohneTitelEn = (titel: string, where: string) => {
      if (!inline) return
      issues.push({
        severity: 'warning',
        code: 'EN_TITEL_FEHLT',
        message: `Position "${titel}" hat keinen englischen Titel (titelEn). Auf Listen in anderen Sprachen steht der deutsche.`,
        where,
        params: { titel },
      })
    }
    positionen.forEach((pos, i) => {
      const where = `positionen[${i}]${pos?.id ? ` (id: ${pos.id})` : ''}`
      if (pos?.titel && !(inline && pos.titelEn) && !istText(texte[pos.titel])) {
        if (pos.bildImBrowser) ohneTitelEn(pos.titel, where)
        else fehlt(`Titel "${pos.titel}" (${datei})`, where)
      }
      if (pos?.hinweis && hinweisIds.has(pos.hinweis) && !istText(hinweisTexte[pos.hinweis]))
        fehlt(`Hinweis "${pos.hinweis}" (${datei})`, where)
      const spalten = pos?.zeiten && gueltigeZeiten(pos.zeiten) ? mitZeiten(pos as RawPosition).spalten : (pos?.spalten ?? [])
      for (const sp of spalten)
        if (sp?.label && !istText(texte[sp.label])) fehlt(`Spaltenname "${sp.label}" (${datei})`, where)
    })
    for (const a of aufbauten)
      for (const e of a?.positionen ?? []) {
        const pos = typeof e === 'object' && e && gueltigerEintrag(e) ? positionen.find((p) => p?.id === e.id) : undefined
        if (!pos?.spalten || typeof e !== 'object') continue
        const neu = abwandlung(pos as RawPosition, e)
        const where = `Aufbau ${a?.id} (${e.id})`
        // Auch eine umbenannte Liste eines eigenen Aufbaus ({ id: zeit, titel: … }) ist frei benannt.
        if (!istText(texte[neu.titel])) {
          if (a?.eigen) ohneTitelEn(neu.titel, where)
          else fehlt(`Titel "${neu.titel}" (${datei})`, where)
        }
        for (const sp of neu.spalten)
          if (sp.label && !istText(texte[sp.label])) fehlt(`Spaltenname "${sp.label}" (${datei})`, where)
      }
    for (const b of beschriftungen)
      if (b?.id && !objekt(ablage?.bezeichnungen?.[b.id])) fehlt(`Bezeichnungs-Schema "${b.id}" (${datei})`, 'beschriftungen')
    // Menünamen (SP-08): freiwillig – wer sie übersetzt (Block `menue`), übersetzt jeden; ohne `menue` steht der Titel
    // im Menü, und den prüft schon `texte`.
    if (objekt(ablage?.menue))
      for (const name of new Set(positionen.map((p) => p?.menue).filter((m): m is string => !!m)))
        if (!istText(ablage.menue[name])) fehlt(`Menüname "${name}" (${datei})`, 'menue')
  }

  // ---- Regelwerk: Spalten, die es hier nicht gibt --------------------------
  for (const [pid, keys] of Object.entries(raw.ohneSpalten ?? {})) {
    const pos = positionen.find((p) => p?.id === pid)
    if (!pos) {
      err('UNKNOWN_POSITION_REF', `ohneSpalten verweist auf unbekannte Position "${pid}".`, 'ohneSpalten')
      continue
    }
    for (const key of keys)
      if (!(pos.spalten ?? []).some((s) => s?.key === key))
        err('UNKNOWN_SPALTE', `ohneSpalten: Position "${pid}" hat keine Spalte "${key}".`, 'ohneSpalten')
  }

  // ---- Aufbau: Spalten, die seine Listen nicht haben ------------------------
  for (const a of raw.aufbauten ?? []) {
    for (const [pid, keys] of Object.entries(a?.ohneSpalten ?? {})) {
      const pos = positionen.find((p) => p?.id === pid)
      if (!pos) {
        err('UNKNOWN_POSITION_REF', `Aufbau "${a?.id}": ohneSpalten verweist auf unbekannte Position "${pid}".`, 'aufbauten')
        continue
      }
      for (const key of keys)
        if (!(pos.spalten ?? []).some((s) => s?.key === key))
          err('UNKNOWN_SPALTE', `Aufbau "${a?.id}": ohneSpalten: Position "${pid}" hat keine Spalte "${key}".`, 'aufbauten')
    }
  }

  // ---- Kursvarianten -------------------------------------------------------
  const kurse = raw.kurse ?? []
  for (const [id, n] of duplicates(kurse, (k) => k?.id)) err('DUP_KURS_ID', `Kursvariante "${id}" ${n}× definiert.`, 'kurse')
  kurse.forEach((k, i) => {
    const where = `kurse[${i}]${k?.id ? ` (id: ${k.id})` : ''}`
    if (!k?.id || !k.name) err('MISSING_KURS_ID', 'Kursvariante ohne "id" oder "name".', where)
    for (const [klasse, datei] of Object.entries(k?.bilder ?? {})) {
      if (!VALID_KLASSEN.has(String(klasse))) err('BAD_KURS_KLASSE', `Unbekannte Klasse "${klasse}" in den Bildern von "${k?.id}".`, where)
      if (typeof datei !== 'string' || !/^[\w-]+$/.test(datei))
        err('BAD_KURS_BILD', `Bild "${datei}" (Klasse ${klasse}) in "${k?.id}" muss ein Dateiname ohne Endung sein.`, where)
    }
  })

  // ---- Aufbauten: Positions-Verweise --------------------------------------
  aufbauten.forEach((a, i) => {
    const where = `aufbauten[${i}]${a?.id ? ` (id: ${a.id})` : ''}`
    if (!a?.id) err('MISSING_AUFBAU_ID', 'Aufbau ohne "id".', where)
    if (a?.kurs !== undefined && !kurse.some((k) => k?.id === a.kurs))
      err('UNKNOWN_KURS', `Aufbau "${a?.id}" verweist auf die unbekannte Kursvariante "${a.kurs}".`, where)
    for (const e of a?.positionen ?? []) {
      if (typeof e !== 'string' && !gueltigerEintrag(e)) {
        err(
          'BAD_AUFBAU_EINTRAG',
          `Aufbau "${a?.id}": Eintrag ${JSON.stringify(e)} braucht eine "id" und darf nur "titel" und "zeiten" (${GERAETE.join(' | ')}) abwandeln.`,
          where,
        )
        continue
      }
      const pid = eintragId(e)
      if (!positionIds.has(pid))
        err('UNKNOWN_POSITION_REF', `Aufbau "${a?.id}" verweist auf unbekannte Position "${pid}".`, where)
    }
  })

  // Eine nummerierte ID (zeit-1 …) gilt in allen Aufbauten gleich. Wandeln zwei Aufbauten
  // sie verschieden ab, gälte nur die erste.
  const abwandlungen = new Map<string, { aufbau?: string; json: string }>()
  for (const a of aufbauten) {
    const eintraege = (a?.positionen ?? []).filter((e) => typeof e === 'string' || gueltigerEintrag(e))
    for (const { nid, variante } of nummerierung(eintraege)) {
      if (!nid) continue
      const json = JSON.stringify(variante ?? null)
      const bisher = abwandlungen.get(nid)
      if (!bisher) abwandlungen.set(nid, { aufbau: a?.id, json })
      else if (bisher.json !== json)
        err(
          'ABWANDLUNG_KONFLIKT',
          `"${nid}" ist in den Aufbauten "${bisher.aufbau}" und "${a?.id}" verschieden abgewandelt. Es gälte nur die erste.`,
          `aufbauten (id: ${a?.id})`,
        )
    }
  }

  // ---- Parallelslalom: Ein Blatt trägt alle Klassen ---------------------------
  // Die Listen des Parallelslaloms stehen klassenübergreifend in der Reihenfolge des Startplans
  // (lib/parallelBogen.ts). Ihre Spalten dürfen deshalb nicht von der Klasse abhängen: weder
  // die ganze Position noch eine einzelne Spalte darf auf Klassen beschränkt sein.
  for (const a of aufbauten) {
    if (a?.disziplin !== 'parallel') continue
    const where = `aufbauten (id: ${a.id})`
    for (const e of a.positionen ?? []) {
      if (typeof e !== 'string' && !gueltigerEintrag(e)) continue
      const pos = positionen.find((p) => p?.id === eintragId(e))
      if (!pos) continue
      if ((pos.klassen ?? []).length > 0)
        err('PARALLEL_KLASSEN', `Aufbau "${a.id}" (Parallelslalom): Die Position "${pos.id}" gilt nur für bestimmte Klassen. Auf einer Liste des Parallelslaloms stehen alle Klassen.`, where)
      for (const sp of pos.spalten ?? []) {
        if (((sp as { klassen?: unknown[] } | null)?.klassen ?? []).length > 0)
          err(
            'PARALLEL_KLASSEN',
            `Aufbau "${a.id}" (Parallelslalom): Die Spalte "${(sp as { key?: string }).key ?? '?'}" der Position "${pos.id}" gilt nur für bestimmte Klassen. Auf einer Liste des Parallelslaloms stehen alle Klassen.`,
            where,
          )
      }
    }
  }

  // ---- Listen, die das Regelwerk vorsieht: Sie müssen in jedem Aufbau wählbar sein ----
  // Je Disziplin: Knoten gehören zum Manövrieren, nicht zum Parallelslalom.
  if (raw.vorgabeListen !== undefined) {
    const jeDisziplin: unknown = raw.vorgabeListen
    if (!jeDisziplin || typeof jeDisziplin !== 'object' || Array.isArray(jeDisziplin))
      err('BAD_VORGABELISTEN', 'vorgabeListen muss je Disziplin eine Liste nennen, z. B. { manoevrieren: [knoten] }.', 'vorgabeListen')
    else {
      for (const [disziplin, liste] of Object.entries(jeDisziplin)) {
        const wo = `vorgabeListen.${disziplin}`
        if (!Array.isArray(liste)) {
          err('BAD_VORGABELISTEN', `vorgabeListen.${disziplin} muss eine Liste sein.`, wo)
          continue
        }
        if (raw.disziplinen && raw.disziplinen.length > 0 && !raw.disziplinen.some((d) => d?.id === disziplin)) err('UNKNOWN_VORGABE_DISZIPLIN', `vorgabeListen nennt die unbekannte Disziplin "${disziplin}".`, wo)
        for (const id of liste) {
          const pos = positionen.find((p) => p?.id === id)
          if (!pos) err('UNKNOWN_VORGABELISTE', `vorgabeListen nennt die unbekannte Position "${id}".`, wo)
          else if (pos.schnellauswahl !== true)
            err('VORGABELISTE_NICHT_WAEHLBAR', `Die Position "${id}" aus vorgabeListen braucht "schnellauswahl: true", sonst kommt sie in keinem Aufbau dazu.`, wo)
        }
        for (const [id, n] of duplicates(liste, (x) => x)) err('DUP_VORGABELISTE', `Position "${id}" ${n}× in vorgabeListen.${disziplin}.`, wo)
      }
    }
  }

  // ---- Läufe des Regelwerks: nur eine stimmige Angabe ergibt einen Hinweis ----
  if (raw.wertungslaeufe !== undefined) {
    const w: { laeufe?: unknown; streichlaeufe?: unknown; nurVorgabe?: unknown; nachRegel?: unknown } = raw.wertungslaeufe && typeof raw.wertungslaeufe === 'object' ? raw.wertungslaeufe : {}
    const ganz = (x: unknown): x is number => typeof x === 'number' && Number.isInteger(x)
    const streich = w.streichlaeufe ?? 0
    if (!ganz(w.laeufe) || !ganz(streich) || w.laeufe < 1 || streich < 0 || streich >= w.laeufe)
      err('BAD_WERTUNGSLAEUFE', 'wertungslaeufe braucht "laeufe" (mindestens 1) und weniger "streichlaeufe" als Läufe.', 'wertungslaeufe')
    else if (w.nurVorgabe !== undefined && typeof w.nurVorgabe !== 'boolean') err('BAD_WERTUNGSLAEUFE', 'wertungslaeufe.nurVorgabe muss true oder false sein.', 'wertungslaeufe')
    // Streichläufe „nach Regel“ je Zahl der Läufe: Es muss mindestens ein Lauf zählen.
    if (w.nachRegel !== undefined) {
      const eintraege = w.nachRegel && typeof w.nachRegel === 'object' && !Array.isArray(w.nachRegel) ? Object.entries(w.nachRegel) : null
      if (!eintraege || eintraege.some(([l, s]) => !/^[1-9]\d*$/.test(l) || !ganz(s) || s < 0 || s >= Number(l)))
        err('BAD_WERTUNGSLAEUFE', 'wertungslaeufe.nachRegel nennt je Zahl der Läufe (ab 1) weniger Streichläufe als Läufe, z. B. { 2: 1 }.', 'wertungslaeufe')
    }
  }

  // ---- Aushang und Läufe nacheinander: nur Ja/Nein ---------------------------
  if (raw.aushang !== undefined) {
    const a: Record<string, unknown> = raw.aushang && typeof raw.aushang === 'object' && !Array.isArray(raw.aushang) ? { ...raw.aushang } : { '': null }
    for (const [key, wert] of Object.entries(a)) {
      if ((key !== 'unterschrift' && key !== 'punkte') || typeof wert !== 'boolean')
        err('BAD_AUSHANG', 'aushang nennt nur "unterschrift" und "punkte", je true oder false.', 'aushang')
    }
    // Die Punkte der Gesamtliste kommen aus der Tabelle der Mannschaftswertung.
    const tabelle: unknown = raw.pokal?.uim?.punkte
    if (a.punkte === true && !(Array.isArray(tabelle) && tabelle.length > 0))
      err('AUSHANG_OHNE_PUNKTE', 'aushang.punkte braucht die Punktetabelle "pokal.uim.punkte" im selben Regelwerk.', 'aushang')
  }
  if (raw.versucheNacheinander !== undefined && typeof raw.versucheNacheinander !== 'boolean')
    err('BAD_VERSUCHE_NACHEINANDER', 'versucheNacheinander muss true oder false sein.', 'versucheNacheinander')

  // ---- Pokalauswertung: bekannte Varianten, brauchbare Punkte ------------------
  // Punkte je Platz: ganze Zahlen ab 0, von Platz zu Platz nicht steigend – ein schlechterer
  // Platz mit mehr Punkten wäre ein Tippfehler in der Datei.
  const punkteFehler = (x: unknown): string | undefined => {
    if (!Array.isArray(x) || x.length === 0) return 'braucht eine Liste von Punkten je Platz'
    if (!x.every((n) => typeof n === 'number' && Number.isInteger(n) && n >= 0)) return 'nennt nur ganze Punkte ab 0'
    if (x.some((n, i) => i > 0 && n > x[i - 1])) return 'darf von Platz zu Platz nicht steigen'
    return undefined
  }
  if (raw.pokal !== undefined) {
    const p: { vorgabe?: unknown; uim?: unknown; stichentscheid?: unknown } = raw.pokal && typeof raw.pokal === 'object' ? raw.pokal : {}
    if (p.stichentscheid !== undefined) {
      const st: { zaehlt?: unknown; plaetze?: unknown } = p.stichentscheid && typeof p.stichentscheid === 'object' ? p.stichentscheid : {}
      if (st.zaehlt !== 'anzahl' && st.zaehlt !== 'punkte') err('BAD_POKAL', 'pokal.stichentscheid.zaehlt muss "anzahl" oder "punkte" sein.', 'pokal.stichentscheid')
      if (st.plaetze !== undefined && !(typeof st.plaetze === 'number' && Number.isInteger(st.plaetze) && st.plaetze >= 1)) err('BAD_POKAL', 'pokal.stichentscheid.plaetze muss eine ganze Zahl ab 1 sein.', 'pokal.stichentscheid')
    }
    if (p.vorgabe !== undefined) {
      if (!Array.isArray(p.vorgabe)) err('BAD_POKAL', 'pokal.vorgabe muss eine Liste von Varianten sein.', 'pokal.vorgabe')
      else
        for (const v of p.vorgabe)
          if (!(POKAL_VARIANTEN as readonly unknown[]).includes(v)) err('UNKNOWN_POKAL_VARIANTE', `Unbekannte Variante "${v}" in pokal.vorgabe (erlaubt: ${POKAL_VARIANTEN.join(', ')}).`, 'pokal.vorgabe')
    }
    if (p.uim !== undefined) {
      const u: { punkte?: unknown; beste?: unknown; mindestens?: unknown } = p.uim && typeof p.uim === 'object' ? p.uim : {}
      const fehler = punkteFehler(u.punkte)
      if (fehler) err('BAD_POKAL', `pokal.uim.punkte ${fehler}.`, 'pokal.uim')
      for (const feld of ['beste', 'mindestens'] as const)
        if (u[feld] !== undefined && !(typeof u[feld] === 'number' && Number.isInteger(u[feld]) && u[feld] >= 1)) err('BAD_POKAL', `pokal.uim.${feld} muss eine ganze Zahl ab 1 sein.`, 'pokal.uim')
    }
  }
  if (raw.pokalPunkte !== undefined) {
    const je: unknown = raw.pokalPunkte
    if (!je || typeof je !== 'object' || Array.isArray(je)) err('BAD_POKAL', 'pokalPunkte nennt je Variante die Punkte je Platz, z. B. { plaetze3: [10, 7, 5] }.', 'pokalPunkte')
    else
      for (const [variante, punkte] of Object.entries(je)) {
        if (!(POKAL_PLATZ_VARIANTEN as readonly string[]).includes(variante)) err('UNKNOWN_POKAL_VARIANTE', `Unbekannte Variante "${variante}" in pokalPunkte (erlaubt: ${POKAL_PLATZ_VARIANTEN.join(', ')}).`, 'pokalPunkte')
        const fehler = punkteFehler(punkte)
        if (fehler) err('BAD_POKAL', `pokalPunkte.${variante} ${fehler}.`, 'pokalPunkte')
      }
  }

  // ---- Startabstände (Betrieb, Prognose): bekannte Klassen, ganze Sekunden in den Grenzen ----
  // Allgemein in einstellungen.yaml, je Klasse ersetzt vom Regelwerk (validateConfigTexts legt beide
  // zusammen wie den Laufzettel). Grenzen wie die eigenen Werte der Veranstaltung (schema.ts).
  if (raw.startabstaende !== undefined) {
    const je: unknown = raw.startabstaende
    if (!je || typeof je !== 'object' || Array.isArray(je)) err('BAD_STARTABSTAENDE', 'startabstaende nennt je Klasse den Startabstand in Sekunden, z. B. { E: 120, 1: 110 }.', 'startabstaende')
    else
      for (const [klasse, sekunden] of Object.entries(je)) {
        if (!VALID_KLASSEN.has(klasse)) err('UNKNOWN_STARTABSTAND_KLASSE', `startabstaende nennt die unbekannte Klasse "${klasse}".`, 'startabstaende')
        if (!(typeof sekunden === 'number' && Number.isInteger(sekunden) && sekunden >= STARTABSTAND_MIN && sekunden <= STARTABSTAND_MAX))
          err('BAD_STARTABSTAND', `startabstaende.${klasse} muss eine ganze Zahl von ${STARTABSTAND_MIN} bis ${STARTABSTAND_MAX} Sekunden sein.`, 'startabstaende')
      }
  }

  // ---- Startnummern-Bereiche (Westen nach Größe, 19.11.2026): bekannte Klassen, lesbare Nummern, ----
  // von ≤ bis, bekannte Größengruppe, keine Überschneidung innerhalb der Klasse. Gelesen wird wie bei
  // der Vergabe (domain/startnrBereiche.ts nummerDerKlasse) mit dem Präfix des Regelwerks.
  if (raw.startNrBereiche !== undefined) {
    const je: unknown = raw.startNrBereiche
    const praefixe = Object.fromEntries(Object.entries(raw.startNrPraefix ?? {}).map(([k, v]) => [k, String(v)]))
    if (!je || typeof je !== 'object' || Array.isArray(je)) err('BAD_STARTNR_BEREICHE', 'startNrBereiche nennt je Klasse eine Liste von Bereichen, z. B. { 5: [{ von: 501, bis: 510, gruppe: S-M }] }.', 'startNrBereiche')
    else
      for (const [klasse, liste] of Object.entries(je)) {
        const wo = `startNrBereiche.${klasse}`
        if (!VALID_KLASSEN.has(klasse)) {
          err('UNKNOWN_STARTNR_KLASSE', `startNrBereiche nennt die unbekannte Klasse "${klasse}".`, 'startNrBereiche')
          continue
        }
        if (!Array.isArray(liste)) {
          err('BAD_STARTNR_BEREICHE', `${wo} muss eine Liste von Bereichen sein.`, wo)
          continue
        }
        const gelesen: { von: number; bis: number }[] = []
        for (const b of liste as Array<Record<string, unknown>>) {
          const von = String(b?.von ?? '')
          const bis = String(b?.bis ?? '')
          if (!istGroessenGruppe(b?.gruppe)) err('BAD_STARTNR_GRUPPE', `${wo}: Größengruppe "${String(b?.gruppe)}" unbekannt (erlaubt: ${GROESSEN_GRUPPEN.join(', ')}).`, wo)
          const g = bereichsGrenzen({ von, bis, gruppe: 'S-M' }, klasse as ClassId, praefixe)
          if (!g) {
            err('BAD_STARTNR_BEREICH', `${wo}: Bereich ${von}–${bis} ist keine aufsteigende Folge von Startnummern der Klasse.`, wo)
            continue
          }
          if (gelesen.some((x) => g.von <= x.bis && x.von <= g.bis)) err('DUP_STARTNR_BEREICH', `${wo}: Bereich ${von}–${bis} überschneidet einen anderen.`, wo)
          gelesen.push(g)
        }
      }
  }

  // ---- Geburtstags-Grenzen (DM-Reglement C8, 24.11.2026): bekannte Klassen, ganze Jahre ----
  // `ab` und/oder `bis` (mindestens eins), 1 bis 99 Jahre, `ab` < `bis`. Wirken nur als Warnung.
  if (raw.geburtstagsGrenzen !== undefined) {
    const je: unknown = raw.geburtstagsGrenzen
    const jahre = (x: unknown) => typeof x === 'number' && Number.isInteger(x) && x >= 1 && x <= 99
    if (!je || typeof je !== 'object' || Array.isArray(je)) err('BAD_GEBURTSTAG', 'geburtstagsGrenzen nennt je Klasse ab und/oder bis in Jahren, z. B. { E: { ab: 6 }, 7: { bis: 27 } }.', 'geburtstagsGrenzen')
    else
      for (const [klasse, grenze] of Object.entries(je)) {
        const wo = `geburtstagsGrenzen.${klasse}`
        if (!VALID_KLASSEN.has(klasse)) err('UNKNOWN_GEBURTSTAG_KLASSE', `geburtstagsGrenzen nennt die unbekannte Klasse "${klasse}".`, 'geburtstagsGrenzen')
        const g = (grenze && typeof grenze === 'object' && !Array.isArray(grenze) ? grenze : {}) as Record<string, unknown>
        const fremd = Object.keys(g).filter((k) => k !== 'ab' && k !== 'bis')
        if ((g.ab === undefined && g.bis === undefined) || fremd.length > 0 || (g.ab !== undefined && !jahre(g.ab)) || (g.bis !== undefined && !jahre(g.bis)))
          err('BAD_GEBURTSTAG', `${wo} nennt ab und/oder bis als ganze Zahl von 1 bis 99 Jahren.`, wo)
        else if (typeof g.ab === 'number' && typeof g.bis === 'number' && g.ab >= g.bis) err('BAD_GEBURTSTAG', `${wo}: ab muss kleiner sein als bis.`, wo)
      }
  }

  // ---- Stichentscheid: nur Kriterien, die die Wertung kennt ------------------
  if (raw.stichentscheid !== undefined) {
    if (!Array.isArray(raw.stichentscheid)) err('BAD_STICHENTSCHEID', 'stichentscheid muss eine Liste sein.', 'stichentscheid')
    else {
      for (const k of raw.stichentscheid)
        if (!(STICH_KRITERIEN as readonly string[]).includes(k))
          err('UNKNOWN_STICHENTSCHEID', `Unbekanntes Kriterium "${k}" im Stichentscheid (erlaubt: ${STICH_KRITERIEN.join(', ')}).`, 'stichentscheid')
      for (const [k, n] of duplicates(raw.stichentscheid, (x) => x)) err('DUP_STICHENTSCHEID', `Kriterium "${k}" ${n}× im Stichentscheid.`, 'stichentscheid')
    }
  }

  // ---- Wertung je Disziplin: dieselben Angaben wie oben, je Disziplin -----------
  if (raw.wertungJeDisziplin !== undefined) {
    const wo = 'wertungJeDisziplin'
    const je = raw.wertungJeDisziplin
    if (!je || typeof je !== 'object' || Array.isArray(je)) err('BAD_WERTUNG_JE_DISZIPLIN', 'wertungJeDisziplin muss je Disziplin "stichentscheid" und/oder "wertungslaeufe" nennen.', wo)
    else {
      const ganz = (x: unknown): x is number => typeof x === 'number' && Number.isInteger(x)
      for (const [disziplin, angabe] of Object.entries(je as Record<string, unknown>)) {
        const hier = `${wo}.${disziplin}`
        if (raw.disziplinen && raw.disziplinen.length > 0 && !raw.disziplinen.some((d) => d?.id === disziplin)) err('UNKNOWN_WERTUNG_DISZIPLIN', `wertungJeDisziplin nennt die unbekannte Disziplin "${disziplin}".`, hier)
        if (!angabe || typeof angabe !== 'object' || Array.isArray(angabe)) {
          err('BAD_WERTUNG_JE_DISZIPLIN', `wertungJeDisziplin.${disziplin} muss "stichentscheid" und/oder "wertungslaeufe" nennen.`, hier)
          continue
        }
        const a = angabe as Record<string, unknown>
        for (const feld of Object.keys(a))
          if (feld !== 'stichentscheid' && feld !== 'wertungslaeufe') err('BAD_WERTUNG_JE_DISZIPLIN', `wertungJeDisziplin.${disziplin} kennt nur "stichentscheid" und "wertungslaeufe", nicht "${feld}".`, hier)
        if (a.stichentscheid !== undefined) {
          if (!Array.isArray(a.stichentscheid)) err('BAD_STICHENTSCHEID', 'stichentscheid muss eine Liste sein.', `${hier}.stichentscheid`)
          else {
            for (const k of a.stichentscheid)
              if (!(STICH_KRITERIEN as readonly string[]).includes(k))
                err('UNKNOWN_STICHENTSCHEID', `Unbekanntes Kriterium "${k}" im Stichentscheid (erlaubt: ${STICH_KRITERIEN.join(', ')}).`, `${hier}.stichentscheid`)
            for (const [k, n] of duplicates(a.stichentscheid as string[], (x) => x)) err('DUP_STICHENTSCHEID', `Kriterium "${k}" ${n}× im Stichentscheid.`, `${hier}.stichentscheid`)
          }
        }
        if (a.wertungslaeufe !== undefined) {
          const w: Record<string, unknown> = a.wertungslaeufe && typeof a.wertungslaeufe === 'object' && !Array.isArray(a.wertungslaeufe) ? (a.wertungslaeufe as Record<string, unknown>) : {}
          const streich = w.streichlaeufe ?? 0
          if (!ganz(w.laeufe) || !ganz(streich) || w.laeufe < 1 || streich < 0 || streich >= w.laeufe || Object.keys(w).some((f) => f !== 'laeufe' && f !== 'streichlaeufe'))
            err('BAD_WERTUNGSLAEUFE', `wertungJeDisziplin.${disziplin}.wertungslaeufe braucht "laeufe" (mindestens 1) und weniger "streichlaeufe" als Läufe – sonst nichts.`, `${hier}.wertungslaeufe`)
        }
      }
    }
  }

  // ---- Wertungslisten: Stehen alle Punkte einer Disziplin in ihren Spalten? --
  const disziplinen = raw.disziplinen ?? []
  if (disziplinen.length > 0) {
    const felderVon = (sp: Partial<RawErgebnisSpalte>) => [
      ...(sp.felder ?? []),
      ...(sp.unter ?? []).map((u) => (typeof u === 'string' ? u : u.feld)),
    ]
    const bekannt = new Set(
      positionen.flatMap((p) => (p?.spalten ?? []).flatMap((sp) => feldKennungen(sp, p?.katalog))),
    )
    for (const d of disziplinen)
      for (const feld of (d?.ergebnisspalten ?? []).flatMap(felderVon))
        if (!bekannt.has(feld))
          warn('UNKNOWN_ERGEBNIS_FELD', `Ergebnisspalte verweist auf unbekanntes Feld "${feld}".`, `Disziplin ${d?.id}`)
    aufbauten.forEach((a) => {
      const d = a?.disziplin ? disziplinen.find((x) => x?.id === a.disziplin) : disziplinen[0]
      if (!d) {
        err('UNKNOWN_DISZIPLIN', `Aufbau "${a?.id}" verweist auf unbekannte Disziplin "${a?.disziplin}".`, 'aufbauten')
        return
      }
      const inSpalten = new Set((d.ergebnisspalten ?? []).flatMap(felderVon))
      for (const pid of aufbauIds(a?.positionen)) {
        const pos = positionen.find((p) => p?.id === pid)
        if (!pos || pos.lauf === false) continue // Knoten stehen nur auf der Gesamtliste.
        for (const sp of pos.spalten ?? []) {
          if (sp.typ !== 'boje' && sp.typ !== 'code' && sp.typ !== 'punkte') continue
          for (const feld of feldKennungen(sp, pos.katalog))
            if (!inSpalten.has(feld))
              err('ERGEBNIS_LUECKE', `Feld "${feld}" (${pid}) fehlt in den Ergebnisspalten der Disziplin "${d.id}".`, `Aufbau ${a?.id}`)
        }
      }
    })
  }

  // ---- Verwaiste Positionen (in keinem Aufbau, nicht in der Schnellauswahl)
  // - nur Hinweis: sie wären nirgends wählbar.
  if (aufbauten.length > 0) {
    const used = new Set(aufbauten.flatMap((a) => aufbauIds(a?.positionen)))
    for (const p of positionen)
      if (p?.id && !used.has(p.id) && p.schnellauswahl !== true && !p.ersetzt?.length)
        warn(
          'ORPHAN_POSITION',
          `Position "${p.id}" steht in keinem Aufbau und hat kein "schnellauswahl: true" - sie ist nirgends wählbar.`,
          'positionen',
        )
  }

  // ---- Überwachung: Steht jede Boje und jede Aufgabe auf einer Liste? --------
  for (const l of ueberwachungsLuecken(raw)) {
    const alleKlassen = l.klassen.length === VALID_KLASSEN.size ? 'alle Klassen' : `Klasse ${l.klassen.join(', ')}`
    warn(
      'NICHT_UEBERWACHT',
      `${l.element}: von keiner Liste abgedeckt (${alleKlassen})${l.nurZusammengelegt ? ', nur mit zusammengelegter Tor-5-Liste' : ''}.`,
      `Aufbau ${l.aufbau}`,
    )
  }

  return issues
}

/** Parst eine YAML-Datei und meldet Syntaxfehler / doppelte Keys als Befund. */
export function parseYaml(text: string, file: string): { data: unknown; issues: ConfigIssue[] } {
  if (text.trim() === '') return { data: {}, issues: [] } // leere Datei = leere Konfiguration
  try {
    return { data: yamlLoad(text) ?? {}, issues: [] }
  } catch (e) {
    const msg = e instanceof YAMLException ? e.message.split('\n')[0] : String(e)
    return { data: null, issues: [{ severity: 'error', code: 'YAML_PARSE', message: msg, where: file }] }
  }
}

/** Die YAML-Texte der Konfiguration, wie sie im Ordner src/config liegen. */
export interface ConfigTexts {
  /** Inhalt von regelwerke.yaml. */
  liste: string
  /** Inhalt von regelwerke/<id>.yaml je Datei (Schlüssel = <id>). */
  regelwerke: Record<string, string>
  /** Inhalt von positionen.yaml. */
  positionen: string
}

/**
 * Parst die YAML-Texte und prüft die Positionen gegen jedes Regelwerk - wie
 * mergeAndBuild in active.ts, aber mit gesammelten Befunden statt stillem
 * Fallback. Rückgabe: alle Parse- + Validierungs-Befunde.
 */
export function validateConfigTexts(texte: ConfigTexts): ConfigIssue[] {
  const liste = parseYaml(texte.liste, 'regelwerke.yaml')
  const positionen = parseYaml(texte.positionen, 'positionen.yaml')
  const issues = [...liste.issues, ...positionen.issues]
  if (liste.data === null || positionen.data === null) return issues
  issues.push(...kurzformBefunde(positionen.data as RawQuelle))

  const ids = (liste.data as RawRegelwerkListe).regelwerke ?? []
  if (ids.length === 0)
    issues.push({ severity: 'error', code: 'NO_REGELWERK', message: 'regelwerke.yaml nennt kein Regelwerk.', where: 'regelwerke.yaml' })
  for (const [id, n] of duplicates(ids, (x) => x))
    issues.push({ severity: 'error', code: 'DUP_REGELWERK', message: `Regelwerk "${id}" ${n}× in der Liste.`, where: 'regelwerke.yaml' })
  for (const id of ids)
    if (texte.regelwerke[id] === undefined)
      issues.push({ severity: 'error', code: 'MISSING_REGELWERK', message: `Datei regelwerke/${id}.yaml fehlt.`, where: 'regelwerke.yaml' })
  for (const id of Object.keys(texte.regelwerke))
    if (!ids.includes(id))
      issues.push({ severity: 'warning', code: 'ORPHAN_REGELWERK', message: `regelwerke/${id}.yaml steht nicht in regelwerke.yaml - nicht wählbar.`, where: `regelwerke/${id}.yaml` })

  // Befunde, die nur die Positionen betreffen, würden sonst je Regelwerk einmal
  // erscheinen.
  const gesehen = new Set<string>()
  for (const [id, text] of Object.entries(texte.regelwerke)) {
    const file = `regelwerke/${id}.yaml`
    const parsed = parseYaml(text, file)
    issues.push(...parsed.issues)
    if (parsed.data === null) continue
    const rw = parsed.data as RawRegelwerk
    if (rw.id !== id)
      issues.push({ severity: 'error', code: 'BAD_REGELWERK_ID', message: `id "${rw.id}" passt nicht zum Dateinamen "${id}".`, where: file })
    if (!rw.name || rw.version === undefined)
      issues.push({ severity: 'error', code: 'MISSING_REGELWERK_NAME', message: 'Regelwerk ohne "name" oder "version".', where: file })
    const quelle = aufloesen(positionen.data as RawQuelle)
    // Startabstände: Das Regelwerk ersetzt je Klasse (config/catalog.ts startabstandVorgabe). Ist eine der
    // beiden Angaben kein Objekt, geht die des Regelwerks ungemischt in die Prüfung – sonst verdeckte das
    // Zusammenlegen ihren Fehler.
    const objekt = (x: unknown) => !!x && typeof x === 'object' && !Array.isArray(x)
    const startabstaende = rw.startabstaende === undefined ? quelle.startabstaende : objekt(rw.startabstaende) && objekt(quelle.startabstaende) ? { ...quelle.startabstaende, ...rw.startabstaende } : rw.startabstaende
    const raw: RawConfig = { ...rw, ...quelle, laufzettel: { ...quelle.laufzettel, ...rw.laufzettel }, startabstaende }
    for (const issue of validateRawConfig(raw)) {
      const schluessel = `${issue.code}|${issue.where}|${issue.message}`
      if (gesehen.has(schluessel)) continue
      gesehen.add(schluessel)
      issues.push({ ...issue, where: `${file}: ${issue.where}` })
    }
  }
  return issues
}
