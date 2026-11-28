/// <reference types="node" />
import { describe, expect, it } from 'vitest'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

// Wächter gegen versteckte Zweisprachigkeit (Plan Sprachen 28.11.2026, docs/plan-sprachen.md §1.3, Scheibe A2): Die App
// spricht künftig zwölf Sprachen. Jede Stelle, die zwischen genau Deutsch und Englisch entscheidet („=== 'de'“,
// „!== 'en'“, ein Typ `'de' | 'en'`, eine Schleife über `['de', 'en']`), wäre für eine dritte Sprache falsch, ohne dass
// es auffiele: Tschechisch bekäme still den englischen Dezimalpunkt oder das deutsche Datum. Was je Sprache gilt, steht
// in SPRACHDATEN (i18n/sprachen.ts); Listen von Sprachen kommen aus SPRACH_CODES bzw. LOCALES.
//
// Durchsucht wird der Code unter src/ (.ts, .vue, auch Vorlagen), nicht die Tests: Ein Test darf die beiden heutigen
// Kataloge beim Namen nennen. Zeilen, die nur Kommentar sind, zählen nicht.
//
// Erlaubt ist nur, was unten in AUSNAHMEN steht – je Datei mit der genauen Zahl der Zeilen, damit eine neue Stelle in
// einer schon genannten Datei ebenso auffällt wie eine umgestellte (dann den Eintrag kürzen oder streichen). Jede
// Ausnahme bleibt mit Grund (Auslegung im Plan). Bis Scheibe A7 gab es dazu Einträge mit `bis` (Stellen, die eine
// spätere Scheibe umstellte); seit A8 (28.11.2026) ist Phase A fertig, `bis` samt Typ ist weg – eine neue Stelle wird
// umgestellt oder begründet eingetragen, nie vorgemerkt.

interface Ausnahme {
  /** Zeilen dieser Datei mit dem Muster – genau so viele. */
  zeilen: number
  grund: string
}

/** Pfad ab src/ → Ausnahme. Stand 28.11.2026 nach Phase A (Scheibe A8). */
const AUSNAHMEN: Record<string, Ausnahme> = {
  // Bleibt (A-3): Regel 960 Pkt. 3.7 verlangt auf der Liste Tag/Monat/Jahr; nur die deutsche Liste (DM) behält TT.MM.JJJJ.
  // Die Ausnahme ist ausdrücklich die deutsche Liste, nicht „alle außer Englisch“.
  'i18n/kern.ts': { zeilen: 1, grund: 'geburtsdatumAufListe: außer der deutschen Liste TT/MM/JJJJ (Regel 960 Pkt. 3.7)' },

  // A3 (28.11.2026): components/LocaleFlag.vue nimmt die Flagge jeder Sprache aus flaggen/bilder.ts über
  // SPRACHDATEN[id].staat; die zwei gezeichneten (de, en) sind ohne Rückfall weg (SPRACH_ANNAHMEN.folgeDerSprachwahl).

  // A4 (28.11.2026): domain/flaggen.ts staatMap und domain/kuerzel.ts defaultMap fragen alle SPRACH_CODES (A-15);
  // flaggenName wählt die festen Namen über staaten.ts STAAT_NAMEN_FEST_STELLE und fällt über SPRACH_ANNAHMEN.rueckfall
  // zurück; lib/origin.ts übersetzt in jeder Sprache außer SPRACH_ANNAHMEN.herkunftWieEingetragen (SP-07).

  // A5 (28.11.2026): Typ Sprache aus SPRACH_CODES mit Paaren „X+en“ (types/bogen.ts), config/sprache.ts setzt jeden
  // Teil für sich zusammen (Kette A-6), config/build.ts wählt die Sprache über bietetSprache (A-17) und die Teile über
  // teileSprache, config/validate.ts prüft gegen SPRACH_CODES (A-12), lib/laufzettelText.ts nimmt jede Locale. Was
  // „deutsch“ (Wortlaut der YAML) und „englisch inline“ ist, steht als SPRACH_ANNAHMEN.ablage (A-10).

  // A6 (28.11.2026): AnzeigeSprache = 'regelwerk' | SprachCode (types/betrieb.ts), gespeichert jede aus SPRACH_CODES
  // (state/reducer/betrieb.ts); was die Tafel unter einem Regelwerk spricht, sagt lib/listensprache.ts tafelSprachen mit
  // SPRACH_ANNAHMEN.tafelImmer (SP-06), der Rückfall steht in betrieb/sicht.ts anzeigeSprache (A-17). Wählbarkeit der
  // Bögen über angeboteneSprachen/waehlbar/bietetAn statt bietetEnglisch.

  // A7 (28.11.2026): WKR-Gerät nach Weg B (A-16, WKR_ANNAHMEN SG1–SG6) – die Sicht trägt die Masken in einer Sprache
  // (config/sprache.ts hauptSprache, „X+en“ → X), das Gerät übersetzt in jede, die das Regelwerk anbietet
  // (wkr/sprache.ts); die gemerkte Sprache ist jede Locale (geraete/ablage.ts isLocale), „Mehr → Sprache“ ein Raster
  // über LOCALES (WkrMehr.vue).
}

/** Nur für Tests – dürfen die beiden heutigen Kataloge nennen wie Testdateien. */
const NUR_TESTS = ['testHilfen.ts', 'test-setup.ts']

/**
 * Vergleich mit genau 'de' oder 'en' (=== !== == !=, beide Seiten), der Typ `'de' | 'en'` (beide Folgen) und die Liste
 * `['de', 'en']`. Nicht `'de+en'`: Das Paar bleibt (Nachtrag des Plans: Paare „X + English“ und weiter de+en).
 */
const MUSTER =
  /[!=]==?\s*['"](?:de|en)['"]|['"](?:de|en)['"]\s*[!=]==?|['"]de['"]\s*\|\s*['"]en['"]|['"]en['"]\s*\|\s*['"]de['"]|\[\s*['"]de['"]\s*,\s*['"]en['"]\s*\]/

const SRC = join(process.cwd(), 'src')

function quelldateien(ordner: string): string[] {
  return readdirSync(ordner).flatMap((name) => {
    const pfad = join(ordner, name)
    if (statSync(pfad).isDirectory()) return quelldateien(pfad)
    return /\.(ts|vue)$/.test(name) && !/\.test\.ts$/.test(name) && !/\.d\.ts$/.test(name) ? [pfad] : []
  })
}

/** Nur Kommentar: `//`, `/*`, ` *` am Anfang (JSDoc) oder ein HTML-Kommentar in der Vorlage. */
const nurKommentar = (zeile: string) => /^\s*(\/\/|\/\*|\*|<!--)/.test(zeile)

/** Pfad ab src/ → gefundene Zeilen „Nr: Text“. */
function funde(): Map<string, string[]> {
  const ergebnis = new Map<string, string[]>()
  for (const datei of quelldateien(SRC)) {
    const pfad = relative(SRC, datei).split('\\').join('/')
    if (NUR_TESTS.includes(pfad)) continue
    const zeilen = readFileSync(datei, 'utf8')
      .split('\n')
      .flatMap((z, i) => (!nurKommentar(z) && MUSTER.test(z) ? [`${i + 1}: ${z.trim()}`] : []))
    if (zeilen.length > 0) ergebnis.set(pfad, zeilen)
  }
  return ergebnis
}

describe('keine versteckte Zweisprachigkeit (Plan Sprachen, §1.3)', () => {
  it('das Muster trifft die Formen, die es finden soll, und nichts anderes', () => {
    for (const z of ["sprache === 'de'", "locale.value !== 'en' ? a : b", "if ('en' === s)", 'x == "de"', "Record<'de' | 'en', T>", "('en' | 'de')[]", "for (const s of ['de', 'en'])"])
      expect(MUSTER.test(z), z).toBe(true)
    for (const z of ["sprache === 'cs'", "s === 'de+en'", "type Sprache = 'de+en'", "geraet === 'den'", "kurz: 'DE'", "SPRACHDATEN['de']", "['de', 'en', 'cs']"])
      expect(MUSTER.test(z), z).toBe(false)
    expect(nurKommentar("  // sprache === 'de'")).toBe(true)
    expect(nurKommentar("   * `'de' | 'en'`")).toBe(true)
    expect(nurKommentar("  const x = s === 'de' // Kommentar")).toBe(false)
  })

  it('nur Stellen aus der Ausnahmeliste – je Datei genau so viele Zeilen', () => {
    const gefunden = funde()
    // Ohne Dateien wäre der Test still grün (falscher Pfad, anderes Arbeitsverzeichnis).
    expect(quelldateien(SRC).length).toBeGreaterThan(300)
    const fremd = [...gefunden].filter(([pfad]) => !AUSNAHMEN[pfad]).flatMap(([pfad, zeilen]) => zeilen.map((z) => `${pfad}:${z}`))
    expect(fremd, 'Stellen, die zwischen genau de und en entscheiden – SPRACHDATEN/SPRACH_CODES nehmen oder begründet eintragen').toEqual([])
    const zahl = (pfad: string) => gefunden.get(pfad)?.length ?? 0
    for (const [pfad, a] of Object.entries(AUSNAHMEN)) {
      expect(zahl(pfad), `${pfad} (${a.grund}):\n${(gefunden.get(pfad) ?? []).join('\n')}`).toBe(a.zeilen)
    }
  })

  it('jede Ausnahme hat einen Grund; die bleibenden sind wenige', () => {
    for (const [pfad, a] of Object.entries(AUSNAHMEN)) {
      expect(a.grund.trim().length, pfad).toBeGreaterThan(10)
      expect(a.zeilen, pfad).toBeGreaterThan(0)
    }
    // Nach Phase A bleibt nur, was eine Auslegung begründet (Plan: „kurze, begründete Ausnahmeliste“).
    expect(Object.keys(AUSNAHMEN).length).toBeLessThanOrEqual(5)
  })
})
