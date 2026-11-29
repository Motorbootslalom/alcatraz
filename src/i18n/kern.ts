import de from './de'
import en from './en'
import cs from './cs'
import et from './et'
import ga from './ga'
import hr from './hr'
import lv from './lv'
import lt from './lt'
import hu from './hu'
import pl from './pl'
import sk from './sk'
import fi from './fi'
import ar from './ar'
import { sprachDatenVon, SPRACH_ANNAHMEN, SPRACHDATEN, type PluralKategorie, type SprachCode } from './sprachen'

/**
 * Kern der Mehrsprachigkeit – rein: kein Vue, kein Speicher, keine Nebenwirkung beim Laden (A-1,
 * SPRACH_ANNAHMEN.moduleGetrennt). Wer Texte in einer bestimmten Sprache braucht und nicht die Oberfläche ist
 * (betrieb/sicht.ts, betrieb/meldungen.ts, config/sprache.ts), importiert von hier; die Oberfläche nimmt
 * index.ts, das alles hier weiterreicht.
 *
 * Bewusst ein eigenes, winziges Modul statt einer Bibliothek: Die Kataloge sind schlichte Objekte, `de.ts` gibt die
 * Schlüssel vor, und jede weitere Sprache muss dieselben Schlüssel liefern – fehlt einer, schlägt der Typecheck fehl.
 */
export type MessageKey = keyof typeof de
export type Catalog = Record<MessageKey, string>

/**
 * Die Sprachen MIT Katalog – nur sie kann die Oberfläche sprechen. Alles, was sich ohne Katalog über eine Sprache sagen
 * lässt (Name, Flagge, Datum, Zahlformen), steht in SPRACHDATEN für alle Sprachen (sprachen.ts); eine Sprache kommt
 * erst mit ihrem vollständigen Katalog hierher (A-24).
 */
export const LOCALES = [
  { id: 'de', catalog: de },
  { id: 'en', catalog: en },
  // Scheibe B1 (28.11.2026): die Pilotsprache Tschechisch und Arabisch (WM 2027 in Fujairah, von rechts nach links).
  // Folge wie SPRACH_CODES (A-20).
  { id: 'cs', catalog: cs },
  // Scheibe B4 (29.11.2026): die übrigen neun Sprachen des Plans.
  { id: 'et', catalog: et },
  { id: 'ga', catalog: ga },
  { id: 'hr', catalog: hr },
  { id: 'lv', catalog: lv },
  { id: 'lt', catalog: lt },
  { id: 'hu', catalog: hu },
  { id: 'pl', catalog: pl },
  { id: 'sk', catalog: sk },
  { id: 'fi', catalog: fi },
  { id: 'ar', catalog: ar },
] as const satisfies readonly { id: SprachCode; catalog: Catalog }[]

export type Locale = (typeof LOCALES)[number]['id']

export function isLocale(value: unknown): value is Locale {
  return LOCALES.some((l) => l.id === value)
}

/** Kette nach der gewünschten Sprache (A-6): erst Englisch, dann Deutsch, dann der Schlüssel selbst. */
const RUECKFALL: readonly Locale[] = SPRACH_ANNAHMEN.rueckfall

/** Wohin eine unbekannte Sprache fällt (A-6) – auch für Geräte, deren Host eine neuere Sprache schickt. */
export const RUECKFALL_SPRACHE: Locale = SPRACH_ANNAHMEN.rueckfall[0]

function katalogVon(id: string): Catalog | undefined {
  return LOCALES.find((l) => l.id === id)?.catalog
}

/**
 * Katalog einer Sprache; eine unbekannte wirft nicht, sondern gibt den der Rückfall-Sprache (A-6). Vorher stand hier
 * `find(…)!` – ein Gerät mit älterem Programm, das eine neue Tafel-Sprache bekam, zeigte dann nichts.
 */
export function catalogOf(id: string): Catalog {
  return katalogVon(id) ?? katalogVon(RUECKFALL_SPRACHE) ?? en
}

/** Text eines Schlüssels samt der Sprache, aus der er kam – die Zahlform richtet sich nach ihr, nicht nach dem Wunsch. */
function quelle(sprache: string, key: string): { text: string; sprache: Locale } | null {
  for (const id of [sprache, ...RUECKFALL]) {
    const katalog: Record<string, string> | undefined = katalogVon(id)
    // Nur eigene Einträge: Ein Schlüssel wie `constructor` fände sonst die Funktion des Prototyps.
    if (katalog && Object.hasOwn(katalog, key)) return { text: katalog[key], sprache: id as Locale }
  }
  return null
}

/** Werte für die Platzhalter; bewusst weit gefasst, damit auch Schnittstellen-Objekte passen. */
export type Params = object

function fill(text: string, params?: Params): string {
  if (!params) return text
  return text.replace(/\{(\w+)\}/g, (match, name: string) => (name in params ? String((params as Record<string, unknown>)[name]) : match))
}

/**
 * Übersetzter Text in einer bestimmten Sprache; `{name}` wird aus `params` ersetzt. Fehlt er: Kette aus A-6. Nimmt jede
 * Sprache aus SPRACH_CODES, auch eine ohne Katalog (dann gilt gleich die Kette) – so setzt config/sprache.ts die Teile
 * einer Listensprache zusammen, ohne vorher zu fragen, welche schon einen Katalog hat (Scheibe A5, 28.11.2026).
 */
export function tIn(sprache: SprachCode, key: MessageKey, params?: Params): string {
  return fill(quelle(sprache, key)?.text ?? key, params)
}

/** Intl.PluralRules je Sprache, einmal gebaut; `null` = nicht verfügbar oder die Sprache unbekannt. */
const regeln = new Map<string, Intl.PluralRules | null>()

function regelVon(intlId: string): Intl.PluralRules | null {
  if (!regeln.has(intlId)) {
    let regel: Intl.PluralRules | null = null
    try {
      // Nur eine Sprache, die Intl selbst kennt: Für eine unbekannte wirft `new Intl.PluralRules` nicht, sondern nimmt
      // still die Regeln der Umgebung (Browser auf Arabisch → zero/two/few …) – dann gilt der Rückfall unten wie ohne
      // Intl (Prüfbefund 28.11.2026; dieselbe Prüfung wie domain/staaten.ts staatNameVomBrowser, A-15).
      if (typeof Intl !== 'undefined' && typeof Intl.PluralRules === 'function' && Intl.PluralRules.supportedLocalesOf([intlId]).length > 0) {
        regel = new Intl.PluralRules(intlId)
      }
    } catch {
      // Ungültige Kennung – dann wie ohne Intl.
    }
    regeln.set(intlId, regel)
  }
  return regeln.get(intlId) ?? null
}

/**
 * Welche der Formen eines Katalogeintrags für `n` gilt (A-2): die Stelle der Intl-Kategorie in der Folge der Sprache.
 * Kommt die Kategorie in der Folge nicht vor (Bruchzahlen), gilt die letzte Form. Ohne Intl.PluralRules oder ohne die
 * Sprache darin (supportedLocalesOf) gilt 1 als `one`, alles andere als `other` (SPRACH_ANNAHMEN.zahlformenNachIntl). Rein, damit sich die Folgen neuer Sprachen
 * prüfen lassen, bevor es ihre Kataloge gibt.
 */
export function waehleForm(folge: readonly PluralKategorie[], intlId: string, n: number): number {
  const regel = regelVon(intlId)
  const kategorie = (regel ? regel.select(n) : n === 1 ? 'one' : 'other') as PluralKategorie
  const stelle = folge.indexOf(kategorie)
  return stelle >= 0 ? stelle : folge.length - 1
}

/**
 * Übersetzter Text mit Zahlform in einer bestimmten Sprache. Der Katalogeintrag trägt die Formen getrennt durch ` | `
 * in der Folge SPRACHDATEN[id].plural (de/en: „Einzahl | Mehrzahl“); `{n}` steht für die Zahl.
 */
export function tnIn(sprache: SprachCode, key: MessageKey, n: number, params?: Params): string {
  const q = quelle(sprache, key)
  const forms = (q?.text ?? key).split(' | ')
  const stelle = q && forms.length > 1 ? waehleForm(SPRACHDATEN[q.sprache].plural, q.sprache, n) : 0
  return fill(forms[Math.min(stelle, forms.length - 1)], { n, ...params })
}

const two = (n: number) => String(n).padStart(2, '0')

/**
 * Datum (ISO `JJJJ-MM-TT`) in der Schreibweise einer Sprache (A-3): `punkt` `TT.MM.JJJJ` (deutsch und die meisten
 * neuen Sprachen), `iso` bewusst `JJJJ-MM-TT` (englisch, irisch, ungarisch, litauisch) – bei internationalen Wettkämpfen
 * ist das die einzige Schreibweise, die niemand falsch liest. Nimmt jede Sprache aus SPRACHDATEN, auch ohne Katalog.
 */
export function formatDateIn(sprache: SprachCode, iso: string): string {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!m) return iso
  return sprachDatenVon(sprache).datum === 'punkt' ? `${m[3]}.${m[2]}.${m[1]}` : `${m[1]}-${m[2]}-${m[3]}`
}

/**
 * Geburtsdatum auf den gedruckten Listen. Außer deutsch als Tag/Monat/Jahr: So beschreibt Regel 960 Pkt. 3.7 die
 * auszuhängende Liste („Date of birth (day/month/year)“). Die Oberfläche und alle Zeitstempel bleiben bei ihrer
 * Schreibweise – das ist nicht verwechselbar. Ausdrücklich `de` (A-3): die Ausnahme ist die deutsche Liste.
 */
export function geburtsdatumAufListe(sprache: SprachCode, iso: string): string {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  return m && sprache !== 'de' ? `${m[3]}/${m[2]}/${m[1]}` : formatDateIn(sprache, iso)
}

/**
 * Zeitpunkt (ISO) in Ortszeit (A-3): `iso` `JJJJ-MM-TT HH:MM`, `punkt` `TT.MM.JJJJ HH:MM`, deutsch mit Komma
 * `TT.MM.JJJJ, HH:MM` (SPRACH_ANNAHMEN.zeitstempelMitKomma). `sekunden`: mit Sekunden – für Angaben, an denen sich zwei
 * Fassungen unterscheiden lassen.
 */
export function formatDateTimeIn(sprache: SprachCode, iso: string | number, sekunden = false): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  const day = `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`
  const time = `${two(date.getHours())}:${two(date.getMinutes())}${sekunden ? `:${two(date.getSeconds())}` : ''}`
  if (sprachDatenVon(sprache).datum === 'iso') return `${day} ${time}`
  return `${formatDateIn(sprache, day)}${SPRACH_ANNAHMEN.zeitstempelMitKomma.includes(sprache) ? ',' : ''} ${time}`
}

/**
 * Dieselben Funktionen an eine Sprache gebunden, die nicht die der Oberfläche sein muss: Die gedruckten Listen haben
 * ihre eigene (lib/listensprache.ts). `sprache` wird bei jedem Aufruf gefragt, die Texte bleiben also reaktiv.
 */
export function texteIn(sprache: () => Locale) {
  return {
    t: (key: MessageKey, params?: Params) => tIn(sprache(), key, params),
    tn: (key: MessageKey, n: number, params?: Params) => tnIn(sprache(), key, n, params),
    formatDate: (iso: string) => formatDateIn(sprache(), iso),
    formatDateTime: (iso: string | number, sekunden = false) => formatDateTimeIn(sprache(), iso, sekunden),
  }
}
