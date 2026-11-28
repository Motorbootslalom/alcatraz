// Prüfungen der Übersetzungen – an EINER Stelle (Plan Sprachen 28.11.2026, docs/plan-sprachen.md §5.4, Scheibe A8).
// Zwei Leser: i18n.test.ts (jeder Befund bricht den Test ab, für JEDEN Ordner src/i18n/<id>/, auch einen noch nicht
// eingetragenen) und scripts/sprachen-bericht.ts (warnt nur: Länge, Glossar, Uneinheitliches, Kopien im Einzelnen).
//
// Rein und ohne Importe außer Typen: Der Bericht läuft mit `node` ohne Bundler. Node streicht `import type`; einen
// gewöhnlichen Import ohne Endung `.ts` fände es nicht. Kataloge kommen als Parameter herein.

import type { PluralKategorie } from './sprachen'

/** Ein Katalog oder ein Teil davon: Schlüssel → Text. */
export type Texte = Readonly<Record<string, string>>

/** Platzhalter `{name}` eines Textes – sortiert, jeder einmal (die Folge darf je Sprache anders sein). */
export function platzhalter(text: string): string[] {
  return [...new Set([...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]))].sort()
}

/** Die Formen eines Textes mit Zahlform („Form 1 | Form 2 | …“, A-2); ohne Zahlform eine. */
export function formenVon(text: string): string[] {
  return text.split(' | ')
}

/**
 * Text in Unicode-NFC: „č“ als EIN Zeichen, nicht „c“ + Haken. Zerlegt sähe er gleich aus, wäre aber für Vergleiche,
 * Suche und die Längen der Knöpfe ein anderer Text (eingefügt aus manchen Programmen, macOS-Dateinamen).
 */
export function istNfc(text: string): boolean {
  return text === text.normalize('NFC')
}

/**
 * Zeichen außerhalb jeder Schrift sind erlaubt, wenn sie hier stehen. Σ (griechisch) ist das Summenzeichen der
 * Spaltenköpfe und Prüflisten (Σ = Summe), kein Wort.
 */
export const SCHRIFT_AUSNAHMEN: readonly string[] = ['Σ']

/**
 * Alle zwölf Sprachen schreiben lateinisch (Nachtrag des Plans vom 28.11.2026). Erlaubt sind darum Latein mit allen
 * Erweiterungen, die Zeichen jeder Schrift (Ziffern, Satzzeichen, Pfeile, ✓ …) und verbindende Zeichen. Ein
 * kyrillisches „с“ statt „c“ fiele sonst nicht auf – es sieht gleich aus, sortiert und sucht sich aber anders. Eine
 * Sprache in anderer Schrift (Arabisch, SP-13) bekäme ihre Schrift über SPRACHDATEN.
 */
const IN_DER_SCHRIFT = /[\p{Script=Latin}\p{Script=Common}\p{Script=Inherited}]/u

/** Zeichen eines Textes außerhalb der Schrift (siehe oben), jedes einmal. */
export function fremdeZeichen(text: string): string[] {
  return [...new Set([...text].filter((z) => !IN_DER_SCHRIFT.test(z) && !SCHRIFT_AUSNAHMEN.includes(z)))]
}

/**
 * Was in jeder Sprache gleich bleibt (Plan §5.3 „Unübersetzt“, §5.4 Ausnahmen der Kopien): Begriffe des Rulebooks ohne
 * Übersetzung („Start“ der Startliste, „Dummy“, die Klasse „Dolphin“, „O.O.D.“), Eigennamen von Geräten und Diensten
 * und das Dateiformat. Ein Text, der außer ihnen, Platzhaltern, Einheiten und Codes nichts enthält, zählt bei den
 * Kopien nicht mit. Das Glossar (B0, src/i18n/glossar.yaml) darf die Liste ergänzen – sie bleibt hier, weil der Test
 * sie ohne Glossar braucht. 28.11.2026, noch zu bestätigen.
 */
export const GLEICH_IN_ALLEN_SPRACHEN: readonly string[] = ['Start', 'Dummy', 'Dolphin', 'O.O.D.', 'iPhone', 'iPad', 'Mac', 'ntfy', 'YAML', 'GitHub', 'Alcatraz']

/** Einheiten (SI und Bildschirm) – international gleich geschrieben. */
export const EINHEITEN: readonly string[] = ['kg', 'g', 'min', 'h', 's', 'px', 'kB', 'MB', 'mm']

const WORT_GRENZE = '(?<![\\p{L}\\p{N}])'
const WORT_ENDE = '(?![\\p{L}\\p{N}])'
const ohneSonderzeichen = (wort: string) => wort.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const GLEICHES = new RegExp(`${WORT_GRENZE}(?:${[...GLEICH_IN_ALLEN_SPRACHEN, ...EINHEITEN].map(ohneSonderzeichen).join('|')})${WORT_ENDE}`, 'gu')
/** Ein einzelner Großbuchstabe ist ein Code oder Disq.-Buchstabe (A, B, …, X), die bleiben überall (§5.3). */
const CODE = new RegExp(`${WORT_GRENZE}\\p{Lu}${WORT_ENDE}`, 'gu')

/**
 * Gibt es in diesem Text etwas zu übersetzen? Nein, wenn nach Platzhaltern, den gleichbleibenden Wörtern, Einheiten
 * und Codes kein Buchstabe übrig ist („{n} min“, „(+{kg} kg)“, „—“, „Start {nr}“).
 */
export function zuUebersetzen(text: string): boolean {
  return /\p{L}/u.test(text.replace(/\{\w+\}/g, ' ').replace(GLEICHES, ' ').replace(CODE, ' '))
}

/**
 * Höchstens so viele der zu übersetzenden Texte dürfen wörtlich dem deutschen oder englischen gleichen (Plan §5.4). Ein
 * Katalog, der darüber liegt, ist zum Teil nicht übersetzt (kopiert statt übersetzt). Darunter bleiben echte
 * Gleichheiten möglich („Name“, „Team“, „Server“ in manchen Sprachen) – der Bericht nennt sie zum Nachsehen.
 * 28.11.2026, noch zu bestätigen.
 */
export const KOPIEN_HOECHSTENS = 0.05

export interface Kopien {
  /** Texte mit etwas zu übersetzen (zuUebersetzen). */
  zaehlbar: number
  /** Schlüssel, deren Text wörtlich dem einer Vorlage gleicht. */
  kopiert: string[]
  /** kopiert / zaehlbar (0 ohne zählbare Texte). */
  anteil: number
}

/** Welche Texte gleichen wörtlich einer Vorlage (dem deutschen bzw. englischen Katalog)? */
export function kopien(texte: Texte, vorlagen: readonly Texte[]): Kopien {
  let zaehlbar = 0
  const kopiert: string[] = []
  for (const [key, text] of Object.entries(texte)) {
    if (!zuUebersetzen(text)) continue
    zaehlbar++
    if (vorlagen.some((v) => v[key]?.trim() === text.trim())) kopiert.push(key)
  }
  return { zaehlbar, kopiert, anteil: zaehlbar === 0 ? 0 : kopiert.length / zaehlbar }
}

export type BefundArt = 'fehlt' | 'leer' | 'fremd' | 'platzhalter' | 'formen' | 'nfc' | 'zeichen'

export interface Befund {
  key: string
  art: BefundArt
  /** Was genau – für Menschen (Test-Meldung, Bericht). */
  detail: string
}

/**
 * Pflichtprüfung eines Katalogs gegen die Quelle der Schlüssel (de): jeder Schlüssel da und nicht leer, keiner zu viel,
 * dieselben Platzhalter, so viele Formen wie die Folge der Sprache (`plural`, A-2; ohne Zahlform genau eine), NFC und
 * nur Zeichen der Schrift. Leer heißt: alles in Ordnung.
 */
export function pruefeKatalog(texte: Texte, quelle: Texte, plural: readonly PluralKategorie[]): Befund[] {
  const befunde: Befund[] = []
  for (const [key, vorlage] of Object.entries(quelle)) {
    const text = texte[key]
    if (text === undefined) {
      befunde.push({ key, art: 'fehlt', detail: 'Schlüssel fehlt' })
      continue
    }
    if (text.trim() === '') befunde.push({ key, art: 'leer', detail: 'leerer Text' })
    const soll = platzhalter(vorlage).join(', ')
    const ist = platzhalter(text).join(', ')
    if (soll !== ist) befunde.push({ key, art: 'platzhalter', detail: `Platzhalter {${ist}} statt {${soll}}` })
    const formen = vorlage.includes(' | ') ? plural.length : 1
    const da = formenVon(text).length
    if (da !== formen) befunde.push({ key, art: 'formen', detail: `${da} Formen statt ${formen} (${plural.join(' | ')})` })
    if (!istNfc(text)) befunde.push({ key, art: 'nfc', detail: 'nicht in Unicode-NFC' })
    const fremd = fremdeZeichen(text)
    if (fremd.length > 0) befunde.push({ key, art: 'zeichen', detail: `Zeichen außerhalb der Schrift: ${fremd.map((z) => `${z} U+${z.codePointAt(0)!.toString(16).toUpperCase().padStart(4, '0')}`).join(', ')}` })
  }
  for (const key of Object.keys(texte)) if (!(key in quelle)) befunde.push({ key, art: 'fremd', detail: 'Schlüssel gibt es in der Quelle nicht' })
  return befunde
}

// ---------------------------------------------------------------------------------------------------------------------
// Nur der Bericht (warnt): Länge, Uneinheitliches, Glossar.

/**
 * Kurzschlüssel (Plan §5.4, §7.2): Texte mit wenig Platz – Reiter im Kopf und Unterreiter, Spaltenköpfe der
 * Wertungslisten, Kürzel, feste Texte der Bögen und die Knöpfe der WKR-Maske (festes Raster, 390 px). Bei der Maske
 * zählen nur kurze englische Texte (≤ KNOPF_HOECHSTENS Zeichen) als Knopf – längere sind Sätze mit Platz.
 */
export const KURZ_SCHLUESSEL: readonly RegExp[] = [/^nav\./, /\.reiter\./, /^results\.col\./, /^individual\.col\./, /^short\./, /^bogen\./]
export const KNOPF_PRAEFIX = 'wkr.geraet.'
export const KNOPF_HOECHSTENS = 16

/** Ist dieser Schlüssel ein Kurzschlüssel? `vorlage` ist der englische Text (für die Knöpfe der Maske). */
export function istKurz(key: string, vorlage: string): boolean {
  return KURZ_SCHLUESSEL.some((r) => r.test(key)) || (key.startsWith(KNOPF_PRAEFIX) && laenge(vorlage) <= KNOPF_HOECHSTENS)
}

/** Länge eines Textes in Zeichen (Codepunkte, nicht UTF-16), bei Zahlformen die längste Form. */
export function laenge(text: string): number {
  return Math.max(...formenVon(text).map((f) => [...f].length))
}

/** Höchstlänge eines Kurztextes: max(1,5 × englisch, englisch + 6) (Plan §5.4) – kurze Wörter dürfen mehr wachsen. */
export function laengenGrenze(vorlage: string): number {
  const n = laenge(vorlage)
  return Math.max(Math.floor(1.5 * n), n + 6)
}

export interface ZuLang {
  key: string
  text: string
  vorlage: string
  grenze: number
}

/** Kurztexte über der Grenze (nur Schlüssel, die es in beiden gibt). */
export function zuLang(texte: Texte, vorlage: Texte, kurz: (key: string, vorlage: string) => boolean = istKurz): ZuLang[] {
  const lang: ZuLang[] = []
  for (const [key, v] of Object.entries(vorlage)) {
    const text = texte[key]
    if (text === undefined || !kurz(key, v)) continue
    const grenze = laengenGrenze(v)
    if (laenge(text) > grenze) lang.push({ key, text, vorlage: v, grenze })
  }
  return lang
}

export interface Uneinheitlich {
  /** Der englische Text, der mehrfach vorkommt. */
  vorlage: string
  /** Übersetzung → Schlüssel mit ihr. */
  fassungen: Map<string, string[]>
}

/**
 * Derselbe englische Text in verschiedenen Schlüsseln, aber verschieden übersetzt (Plan §5.4) – oft gewollt (Fall,
 * Platz), manchmal ein Versehen („Gate“ einmal „Brána“, einmal „Branka“). Nur Texte mit etwas zu übersetzen.
 */
export function uneinheitlich(texte: Texte, vorlage: Texte): Uneinheitlich[] {
  const nachVorlage = new Map<string, Map<string, string[]>>()
  for (const [key, v] of Object.entries(vorlage)) {
    const text = texte[key]
    if (text === undefined || !zuUebersetzen(v)) continue
    const fassungen = nachVorlage.get(v) ?? new Map<string, string[]>()
    fassungen.set(text, [...(fassungen.get(text) ?? []), key])
    nachVorlage.set(v, fassungen)
  }
  return [...nachVorlage].filter(([, f]) => f.size > 1).map(([v, fassungen]) => ({ vorlage: v, fassungen }))
}

/** Ein Begriff des Glossars für eine Sprache: englisches Wort und der Stamm, den jede Form der Übersetzung enthält. */
export interface GlossarBegriff {
  en: string
  stamm: string
}

export interface GlossarLuecke {
  key: string
  begriff: GlossarBegriff
  text: string
}

/**
 * Schlüssel, deren englischer Text einen Begriff des Glossars enthält (ganzes Wort, Groß/klein egal), deren
 * Übersetzung aber nicht den Stamm des Glossars (Groß/klein egal, wegen der Fälle nur der Stamm, Plan §5.4).
 */
export function glossarLuecken(texte: Texte, vorlage: Texte, begriffe: readonly GlossarBegriff[], sprache: string): GlossarLuecke[] {
  const luecken: GlossarLuecke[] = []
  for (const begriff of begriffe) {
    const wort = new RegExp(`${WORT_GRENZE}${ohneSonderzeichen(begriff.en)}${WORT_ENDE}`, 'iu')
    const stamm = begriff.stamm.toLocaleLowerCase(sprache)
    for (const [key, v] of Object.entries(vorlage)) {
      const text = texte[key]
      if (text !== undefined && wort.test(v) && !text.toLocaleLowerCase(sprache).includes(stamm)) luecken.push({ key, begriff, text })
    }
  }
  return luecken
}
