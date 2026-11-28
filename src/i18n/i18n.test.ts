import { parcoursName, bogenTexte } from '../config/sprache'
import { geburtsdatumAufListe } from './index'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { initialLocale, LOCALES, setLocale, t, tn, formatDate, formatDateTime } from './index'
import { catalogOf, formatDateIn, formatDateTimeIn, isLocale, RUECKFALL_SPRACHE, tIn, tnIn, waehleForm, type Locale, type MessageKey } from './kern'
import { bidiIsoliert, dezimalzeichen, intlZahlKennung, istSprachCode, mitRtlTeil, richtungVon, SPRACH_ANNAHMEN, SPRACH_CODES, SPRACHDATEN, sprachDatenVon, sprachName, type PluralKategorie, type SprachCode } from './sprachen'
import { KOPIEN_HOECHSTENS, kopien, pruefeKatalog } from './pruefung'
import de from './de'
import en from './en'

beforeEach(() => setLocale('de'))
afterEach(() => setLocale('de'))

// Alle Teile aller Sprachordner über import.meta.glob, nicht über LOCALES (Plan Sprachen 28.11.2026, Scheiben A1/A8,
// A-24): So prüft der Test auch einen Ordner, der noch nicht eingetragen ist – eine Übersetzung (Phase B) ist fertig,
// wenn sie hier und in teile.test.ts grün ist, bevor jemand sie einträgt. Die Prüfungen selbst stehen in pruefung.ts
// (dieselben liest scripts/sprachen-bericht.ts).
const alleTeile = import.meta.glob<Record<string, string>>(['./*/*.ts', '!./*/*.test.ts'], { eager: true, import: 'default' })
/** Ordner → alle Texte seiner Teile (wie `<id>.ts` sie zusammensetzt). */
const ORDNER = new Map<string, Record<string, string>>()
for (const [pfad, teil] of Object.entries(alleTeile)) {
  const id = pfad.split('/')[1]
  ORDNER.set(id, { ...ORDNER.get(id), ...teil })
}

describe('Jeder Sprachordner src/i18n/<id>/ – auch ein noch nicht eingetragener (Scheibe A8)', () => {
  it('de/ und en/ sind dabei, jeder Ordner heißt nach einer Sprache aus SPRACHDATEN', () => {
    expect(ORDNER.has('de') && ORDNER.has('en')).toBe(true)
    for (const id of ORDNER.keys()) expect(istSprachCode(id), id).toBe(true)
  })

  for (const [id, texte] of ORDNER) {
    const plural = istSprachCode(id) ? SPRACHDATEN[id].plural : []
    const schrift = istSprachCode(id) ? SPRACHDATEN[id].schrift : 'Latin'
    it(`${id}/: jeder Schlüssel von de, nicht leer, dieselben Platzhalter, ${plural.length} Zahlformen (${plural.join(' | ')}), NFC, Schrift ${schrift} (+ Latein), Ziffern 0–9`, () => {
      expect(pruefeKatalog(texte, de, plural, schrift).map((b) => `${b.key}: ${b.detail}`)).toEqual([])
    })

    // Gegen Deutsch und Englisch, außer gegen sich selbst: en/ ist die Übersetzung von de/ und hält die Grenze auch.
    it(`${id}/: höchstens ${KOPIEN_HOECHSTENS * 100} % der Texte wörtlich wie im deutschen oder englischen Katalog`, () => {
      const vorlagen = (['de', 'en'] as const).filter((q) => q !== id).map((q) => ORDNER.get(q)!)
      const { kopiert, zaehlbar, anteil } = kopien(texte, vorlagen)
      expect(zaehlbar).toBeGreaterThan(Object.keys(de).length / 2)
      expect(anteil, `${kopiert.length} von ${zaehlbar} Texten kopiert statt übersetzt:\n${kopiert.map((k) => `${k}: ${texte[k]}`).join('\n')}`).toBeLessThanOrEqual(KOPIEN_HOECHSTENS)
    })
  }

  it('jede Sprache mit Katalog (LOCALES) ist genau ihr Ordner – <id>.ts setzt alle Teile zusammen', () => {
    for (const { id, catalog } of LOCALES) expect(catalog, id).toEqual(ORDNER.get(id))
    expect(catalogOf('de')).toBe(de)
  })
})

describe('t()', () => {
  it('setzt Platzhalter ein und wechselt die Sprache zur Laufzeit', () => {
    expect(t('common.class', { id: 'E' })).toBe('Klasse E')
    setLocale('en')
    expect(t('common.class', { id: 'E' })).toBe('Class E')
  })

  it('wählt die Zahlform', () => {
    setLocale('en')
    expect(tn('app.starters', 1)).toBe('1 driver')
    expect(tn('app.starters', 12)).toBe('12 drivers')
  })

  it('schreibt das Datum in der gewählten Sprache', () => {
    expect(formatDate('2015-03-09')).toBe('09.03.2015')
    expect(formatDate('kein Datum')).toBe('kein Datum')
    setLocale('en')
    expect(formatDate('2015-03-09')).toBe('2015-03-09')
    expect(formatDateTime(new Date(2026, 10, 12, 23, 2).toISOString())).toBe('2026-11-12 23:02')
    setLocale('de')
    expect(formatDateTime(new Date(2026, 10, 12, 23, 2).toISOString())).toBe('12.11.2026, 23:02')
    // Mit Sekunden: für den Stand der Wertungslisten.
    expect(formatDateTime(new Date(2026, 10, 12, 23, 2, 7).toISOString(), true)).toBe('12.11.2026, 23:02:07')
    setLocale('en')
    expect(formatDateTime(new Date(2026, 10, 12, 23, 2, 7).toISOString(), true)).toBe('2026-11-12 23:02:07')
    expect(formatDateTime('', true)).toBe('')
  })

  it('Geburtsdatum auf Listen: englisch Tag/Monat/Jahr (Regel 960 Pkt. 3.7), deutsch wie überall', () => {
    expect(geburtsdatumAufListe('en', '2015-03-09')).toBe('09/03/2015')
    expect(geburtsdatumAufListe('de', '2015-03-09')).toBe('09.03.2015')
    expect(geburtsdatumAufListe('en', 'kein Datum')).toBe('kein Datum')
  })

  it('der Vorgabename „Parcours n“ steht englisch als „Course n“; eigene Namen bleiben', () => {
    expect(parcoursName('Parcours 2', 'de')).toBe('Parcours 2')
    expect(parcoursName('Parcours 2', 'en')).toBe('Course 2')
    expect(parcoursName('Parcours 2', 'de+en')).toBe('Parcours 2 / Course 2')
    expect(parcoursName('Hafenbecken', 'en')).toBe('Hafenbecken')
    expect(bogenTexte('en').parcoursName('Parcours 1')).toBe('Course 1')
  })
})

describe('Sprachdaten (sprachen.ts)', () => {
  it('alle dreizehn Sprachen, die mit Katalog darunter; Folge: Deutsch, English, dann nach Eigennamen – lateinische vor Arabisch (A-20, RTL6)', () => {
    expect([...SPRACH_CODES].sort()).toEqual(['ar', 'cs', 'de', 'en', 'et', 'fi', 'ga', 'hr', 'hu', 'lt', 'lv', 'pl', 'sk'])
    expect(Object.keys(SPRACHDATEN).sort()).toEqual([...SPRACH_CODES].sort())
    for (const { id } of LOCALES) expect(SPRACH_CODES).toContain(id)
    expect(SPRACH_CODES.slice(0, 2)).toEqual(['de', 'en'])
    // Der Collator vergleicht nur innerhalb einer Schrift verlässlich: Welche Schrift vorn steht, hängt an seiner Sprache
    // (unter „ar“ stünde Arabisch zuerst). Darum gilt er nur für die lateinischen Eigennamen; die übrigen Schriften
    // stehen danach, fest in der Folge von SPRACH_CODES (RTL6, 28.11.2026: „ar nach den lateinischen Eigennamen“).
    const neue = SPRACH_CODES.slice(2).map((id) => SPRACHDATEN[id].endonym)
    const lateinisch = neue.filter((name) => /^\p{Script=Latin}/u.test(name))
    expect(neue.slice(0, lateinisch.length)).toEqual(lateinisch)
    expect(lateinisch).toEqual([...lateinisch].sort(new Intl.Collator('en').compare))
    expect(neue).toEqual(['Čeština', 'Eesti', 'Gaeilge', 'Hrvatski', 'Latviešu', 'Lietuvių', 'Magyar', 'Polski', 'Slovenčina', 'Suomi', 'العربية'])
  })

  it('Schreibrichtung (RTL1): nur Arabisch von rechts nach links; ein Paar nach seinem ersten Teil, Unbekanntes ltr', () => {
    expect(SPRACH_CODES.filter((id) => SPRACHDATEN[id].richtung === 'rtl')).toEqual(['ar'])
    // Gegen Intl: Die Richtung ist die, die Intl.Locale der Sprache selbst gibt (getTextInfo bzw. textInfo, Node 26).
    for (const id of SPRACH_CODES) {
      const loc = new Intl.Locale(id) as Intl.Locale & { getTextInfo?: () => { direction: string }; textInfo?: { direction: string } }
      const info = loc.getTextInfo?.() ?? loc.textInfo
      if (info) expect(SPRACHDATEN[id].richtung, id).toBe(info.direction)
    }
    expect(richtungVon('ar')).toBe('rtl')
    expect(richtungVon('ar+en')).toBe('rtl')
    expect(richtungVon('de+en')).toBe('ltr')
    expect(richtungVon('en')).toBe('ltr')
    expect(richtungVon('xx')).toBe('ltr')
    expect(mitRtlTeil('ar+en')).toBe(true)
    expect(mitRtlTeil('ar')).toBe(true)
    for (const id of ['de', 'en', 'de+en', 'cs+en', 'ga+en', 'xx']) expect(mitRtlTeil(id), id).toBe(false)
    expect(bidiIsoliert('Gate 1')).toBe('\u2068Gate 1\u2069')
  })

  it('Ziffern immer 0–9 (RTL3): intlZahlKennung hängt -u-nu-latn an – auch unter Arabisch, wo Intl sonst ١٢٣ schreiben kann', () => {
    expect(intlZahlKennung('ar')).toBe('ar-u-nu-latn')
    expect(intlZahlKennung('ar+en')).toBe('ar-u-nu-latn')
    const nurLatein = /^[0-9\s.,'’\u00a0\u202f\u200e\u200f\u061c/:\-–]+$/u
    const tag = new Date(2026, 10, 28, 14, 5)
    for (const id of [...SPRACH_CODES, 'ar-EG', 'ar-SA']) {
      const k = intlZahlKennung(id)
      expect((1234567.5).toLocaleString(k), id).toMatch(nurLatein)
      expect(new Intl.NumberFormat(k).format(12.5), id).toMatch(nurLatein)
      expect(new Intl.DateTimeFormat(k, { year: 'numeric', month: '2-digit', day: '2-digit' }).format(tag), id).toMatch(nurLatein)
      expect(new Intl.DateTimeFormat(k, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(tag), id).toMatch(nurLatein)
    }
    // Gegenprobe: Ohne den Zusatz schreibt Intl in Ägypten arabisch-indische Ziffern – der Test sähe es.
    expect(new Intl.NumberFormat('ar-EG').format(12)).not.toMatch(nurLatein)
  })

  it('der Eigenname ist der Name, den Intl der Sprache in ihr selbst gibt (bis auf den großen Anfangsbuchstaben)', () => {
    for (const id of SPRACH_CODES) {
      const eigen = new Intl.DisplayNames([id], { type: 'language' }).of(id)!
      expect(SPRACHDATEN[id].endonym, id).toBe(eigen.charAt(0).toLocaleUpperCase(id) + eigen.slice(1))
    }
  })

  it('Intl.PluralRules liefert für 0…1000 nur Kategorien aus der Folge der Sprache – und jede Kategorie der Folge kommt vor', () => {
    // Sichert die Tabelle gegen eine neue ICU-Fassung (Plan §1.2): Eine Kategorie außerhalb der Folge fiele still auf
    // die letzte Form.
    for (const id of SPRACH_CODES) {
      const regel = new Intl.PluralRules(id)
      const gesehen = new Set<string>()
      for (let n = 0; n <= 1000; n++) gesehen.add(regel.select(n))
      expect([...gesehen].sort(), id).toEqual([...SPRACHDATEN[id].plural].sort())
    }
  })

  it('sprachName: der Eigenname in jeder Oberfläche, ein Paar „X + English“ (A-20, A-9; Scheibe A3)', () => {
    for (const ui of LOCALES) {
      setLocale(ui.id)
      expect(sprachName('de')).toBe('Deutsch')
      expect(sprachName('en')).toBe('English')
    }
    expect(sprachName('cs')).toBe('Čeština')
    expect(sprachName('ga')).toBe('Gaeilge')
    expect(sprachName('de+en')).toBe('Deutsch + English')
    expect(sprachName('cs+en')).toBe('Čeština + English')
    // Unbekanntes bleibt stehen, statt still einen falschen Namen zu bekommen.
    expect(sprachName('fr')).toBe('fr')
    expect(sprachName('fr+en')).toBe('fr + English')
    // Die Namen stehen nur noch in SPRACHDATEN, nicht mehr je Sprache im Katalog.
    for (const key of Object.keys(de)) expect(key, key).not.toMatch(/^(listopt\.language|wkr\.geraet\.sprache)\.(de|en|de\+en)$/)
  })

  it('Datum und Dezimalzeichen nach dem Nachtrag vom 28.11.2026 (SP-04, Irisch wie Englisch)', () => {
    const punkt = SPRACH_CODES.filter((id) => SPRACHDATEN[id].datum === 'punkt')
    expect(punkt).toEqual(['de', 'cs', 'et', 'hr', 'lv', 'pl', 'sk', 'fi'])
    // Arabisch (Scheibe A9): Punkt wie in den VAE, Datum JJJJ-MM-TT.
    expect(SPRACH_CODES.filter((id) => SPRACHDATEN[id].dezimal === '.')).toEqual(['en', 'ga', 'ar'])
    expect(SPRACHDATEN.ar.datum).toBe('iso')
  })
})

describe('Zahlformen (A-2): waehleForm', () => {
  const form = (id: SprachCode, ...zahlen: number[]) => zahlen.map((n) => SPRACHDATEN[id].plural[waehleForm(SPRACHDATEN[id].plural, id, n)])

  it('wählt nach Intl.PluralRules in der Folge der Sprache', () => {
    expect(form('de', 0, 1, 2, 21)).toEqual(['other', 'one', 'other', 'other'])
    expect(form('en', 0, 1, 2)).toEqual(['other', 'one', 'other'])
    expect(form('cs', 1, 2, 5)).toEqual(['one', 'few', 'other'])
    expect(form('pl', 1, 2, 5, 12, 22, 25)).toEqual(['one', 'few', 'many', 'many', 'few', 'many'])
    expect(form('lv', 0, 1, 11, 21)).toEqual(['zero', 'one', 'zero', 'one'])
    expect(form('lt', 1, 2, 10, 21)).toEqual(['one', 'few', 'other', 'one'])
    expect(form('hr', 1, 2, 5, 11, 21)).toEqual(['one', 'few', 'other', 'other', 'one'])
    expect(form('ga', 0, 1, 2, 3, 6, 7, 10, 11)).toEqual(['other', 'one', 'two', 'few', 'few', 'many', 'many', 'other'])
    // Arabisch: 0 zero, 1 one, 2 two, 3–10 few, 11–99 many, 100–102 other, ab 103 wieder few (NACHTRAG 2 des Plans).
    expect(form('ar', 0, 1, 2, 3, 10, 11, 99, 100, 102, 103, 111)).toEqual(['zero', 'one', 'two', 'few', 'few', 'many', 'many', 'other', 'other', 'few', 'many'])
  })

  it('Bruchzahl, deren Kategorie die Folge nicht kennt: die letzte Form', () => {
    // cs: 1,5 ist `many`, pl: 1,5 ist `other` – beide nicht in der Folge.
    expect(waehleForm(SPRACHDATEN.cs.plural, 'cs', 1.5)).toBe(2)
    expect(waehleForm(SPRACHDATEN.pl.plural, 'pl', 1.5)).toBe(2)
    expect(waehleForm(SPRACHDATEN.de.plural, 'de', 1.5)).toBe(1)
  })

  it('ohne brauchbares Intl (ungültige Kennung): 1 ist `one`, alles andere `other` – auch in einer Folge, die mit `zero` beginnt', () => {
    const lv: readonly PluralKategorie[] = SPRACHDATEN.lv.plural
    expect([0, 1, 5].map((n) => waehleForm(lv, '_', n))).toEqual([2, 1, 2])
    expect([1, 5].map((n) => waehleForm(SPRACHDATEN.pl.plural, '_', n))).toEqual([0, 2])
  })

  it('kennt Intl die Sprache nicht (gekürzte ICU-Daten), gilt derselbe Rückfall – nie still die Regeln der Umgebung', () => {
    // `new Intl.PluralRules` wirft dann nicht, sondern nähme die Sprache des Browsers (Prüfbefund 28.11.2026). Hier
    // gespielt: Intl kennt das Irische nicht. Eine eigene Kennung, weil regelVon je Kennung einmal baut und merkt.
    const kennt = vi.spyOn(Intl.PluralRules, 'supportedLocalesOf').mockReturnValue([])
    try {
      const ga = SPRACHDATEN.ga.plural
      expect([0, 1, 2, 3, 7].map((n) => ga[waehleForm(ga, 'ga-IE', n)])).toEqual(['other', 'one', 'other', 'other', 'other'])
    } finally {
      kennt.mockRestore()
    }
    // Mit echtem Intl hat dieselbe Kennung ihre fünf Formen (Gegenprobe, andere Kennung – die obige ist gemerkt).
    const ga = SPRACHDATEN.ga.plural
    expect([1, 2, 3, 7].map((n) => ga[waehleForm(ga, 'ga-x-probe', n)])).toEqual(['one', 'two', 'few', 'many'])
  })

  it('tnIn: de und en wie bisher – 1 → erste Form, sonst die zweite', () => {
    for (const n of [0, 2, 12, 1.5]) expect(tnIn('en', 'app.starters', n)).toBe(`${n} drivers`)
    expect(tnIn('en', 'app.starters', 1)).toBe('1 driver')
    expect(tnIn('de', 'app.starters', 1)).toBe(de['app.starters'].split(' | ')[0].replace('{n}', '1'))
    expect(tnIn('de', 'app.starters', 3)).toBe(de['app.starters'].split(' | ')[1].replace('{n}', '3'))
  })
})

describe('Rückfall (A-6)', () => {
  it('catalogOf wirft bei einer unbekannten Sprache nicht, sondern gibt den englischen Katalog', () => {
    expect(() => catalogOf('xx')).not.toThrow()
    expect(catalogOf('xx')).toBe(en)
    // Jede Sprache aus SPRACHDATEN, die noch keinen Katalog hat (Phase A: alle außer de/en; nach B4 keine mehr).
    for (const c of SPRACH_CODES.filter((c) => !isLocale(c))) expect(catalogOf(c), c).toBe(en)
    expect(catalogOf('de')).toBe(de)
    expect(RUECKFALL_SPRACHE).toBe('en')
    expect(SPRACH_ANNAHMEN.rueckfall).toEqual(['en', 'de'])
  })

  it('tIn/tnIn einer Sprache ohne Katalog (Gerät mit älterem Programm): Englisch, mit englischer Zahlform', () => {
    // 'xx' statt einer echten Sprache: Es bekommt nie einen Katalog – mit 'cs' bräche der Test beim Eintragen (B1).
    const fremd = 'xx' as Locale
    expect(tIn(fremd, 'common.class', { id: 'E' })).toBe('Class E')
    expect(tnIn(fremd, 'app.starters', 3)).toBe('3 drivers')
    expect(tnIn('xx' as Locale, 'app.starters', 1)).toBe('1 driver')
    expect(isLocale('xx')).toBe(false)
    for (const c of SPRACH_CODES.filter((c) => !isLocale(c))) expect(tIn(c, 'common.class', { id: 'E' }), c).toBe('Class E')
  })

  it('ein Schlüssel, den kein Katalog kennt, steht selbst da – auch einer wie `constructor`', () => {
    expect(tIn('de', 'nicht.da' as MessageKey)).toBe('nicht.da')
    expect(tIn('en', 'constructor' as MessageKey)).toBe('constructor')
    expect(tnIn('de', 'nicht.da' as MessageKey, 2)).toBe('nicht.da')
  })

  it('Browsersprache ohne Katalog → Englisch (SP-09); eine bekannte gilt, eine gespeicherte Wahl geht vor', () => {
    localStorage.removeItem('alcatraz:ui-locale')
    vi.stubGlobal('navigator', { language: 'fr-FR', languages: ['fr-FR', 'it'] })
    try {
      expect(initialLocale()).toBe('en')
      vi.stubGlobal('navigator', { language: 'fr-FR', languages: ['fr-FR', 'de-AT'] })
      expect(initialLocale()).toBe('de')
      // Ganzer Sprach-Subtag (Prüfbefund 28.11.2026): „del“ (Delaware) ist kein Deutsch, „gag-MD“/„fil-PH“ weder
      // Irisch noch Finnisch – auch nicht, sobald ga und fi einen Katalog haben; „de_AT“ (Unterstrich) und „DE“ zählen.
      vi.stubGlobal('navigator', { language: 'del', languages: ['del', 'gag-MD', 'fil-PH', 'enm'] })
      expect(initialLocale()).toBe('en')
      vi.stubGlobal('navigator', { language: 'del', languages: ['del', 'DE_at'] })
      expect(initialLocale()).toBe('de')
      localStorage.setItem('alcatraz:ui-locale', 'en')
      expect(initialLocale()).toBe('en')
      // Eine gespeicherte Sprache ohne Katalog (neuere Fassung) zählt nicht.
      localStorage.setItem('alcatraz:ui-locale', 'xx')
      expect(initialLocale()).toBe('de')
    } finally {
      vi.unstubAllGlobals()
      localStorage.removeItem('alcatraz:ui-locale')
    }
  })
})

describe('Datum, Zeit, Dezimalzeichen je Form (A-3, A-5)', () => {
  const zeit = new Date(2026, 10, 12, 23, 2, 7).toISOString()

  it('punkt TT.MM.JJJJ, iso JJJJ-MM-TT – auch für Sprachen ohne Katalog', () => {
    expect(formatDateIn('cs', '2015-03-09')).toBe('09.03.2015')
    expect(formatDateIn('fi', '2015-03-09')).toBe('09.03.2015')
    expect(formatDateIn('hu', '2015-03-09')).toBe('2015-03-09')
    expect(formatDateIn('lt', '2015-03-09')).toBe('2015-03-09')
    expect(formatDateIn('ga', '2015-03-09')).toBe('2015-03-09')
    expect(formatDateIn('cs', 'kein Datum')).toBe('kein Datum')
  })

  it('Zeitstempel: deutsch mit Komma, die übrigen punkt-Sprachen ohne, iso mit Leerzeichen', () => {
    expect(formatDateTimeIn('de', zeit)).toBe('12.11.2026, 23:02')
    expect(formatDateTimeIn('cs', zeit)).toBe('12.11.2026 23:02')
    expect(formatDateTimeIn('pl', zeit, true)).toBe('12.11.2026 23:02:07')
    expect(formatDateTimeIn('en', zeit)).toBe('2026-11-12 23:02')
    expect(formatDateTimeIn('hu', zeit, true)).toBe('2026-11-12 23:02:07')
    expect(formatDateTimeIn('cs', '')).toBe('')
  })

  it('Geburtsdatum auf Listen: außer deutsch TT/MM/JJJJ (Regel 960 Pkt. 3.7)', () => {
    expect(geburtsdatumAufListe('cs', '2015-03-09')).toBe('09/03/2015')
    expect(geburtsdatumAufListe('hu', '2015-03-09')).toBe('09/03/2015')
    expect(geburtsdatumAufListe('de', '2015-03-09')).toBe('09.03.2015')
  })

  it('Dezimalzeichen: Komma in de und allen neuen Sprachen außer Irisch, Punkt in en und ga', () => {
    expect(dezimalzeichen('de')).toBe(',')
    expect(dezimalzeichen('en')).toBe('.')
    expect(dezimalzeichen('cs')).toBe(',')
    expect(dezimalzeichen('ga')).toBe('.')
    expect(dezimalzeichen('xx' as SprachCode)).toBe('.')
    // Jede Sprache hat ein Zeichen; die Daten einer unbekannten sind die der Rückfall-Sprache, nie undefined.
    for (const id of SPRACH_CODES) expect([',', '.'], id).toContain(dezimalzeichen(id))
    expect(sprachDatenVon('xx')).toBe(SPRACHDATEN.en)
    expect(sprachDatenVon('cs')).toBe(SPRACHDATEN.cs)
  })
})
