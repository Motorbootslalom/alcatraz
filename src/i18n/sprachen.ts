// Die Sprachen der App mit allem, was sich ohne Katalog über sie sagen lässt – an EINER Stelle (Plan Sprachen vom
// 28.11.2026, docs/plan-sprachen.md §1.1, Auslegung A-1). Rein: kein Vue, keine Kataloge, kein Speicher. Darauf greifen
// domain/, config/, betrieb/ und kern.ts zu, ohne die Oberfläche zu laden.
//
// Hier stehen ALLE dreizehn Sprachen (Nationen der UIM-WM Formula Future 2025, dazu Irisch auf Wunsch des Nutzers vom
// 28.11.2026: „Bei Irland nimm bitte auch Irisch“, und Arabisch für die WM 2027 in Fujairah, NACHTRAG 2 des Plans –
// „Hier findet nächstes Jahr die WM statt“), auch solche, die noch keinen Katalog haben: Welche Sprache die
// Oberfläche wirklich spricht, sagt LOCALES in kern.ts. Die Daten werden früher gebraucht als die Kataloge – Zahlformen
// und Datum lassen sich prüfen, die Ländererkennung (A-15) kennt die Namen der Staaten in allen Sprachen.
//
// Die Auslegungen zu den Sprachen stehen unten in SPRACH_ANNAHMEN (Muster BETRIEB_ANNAHMEN). Was der Nutzer noch nicht
// gesehen hat, trägt „noch zu bestätigen“ (docs/entscheidungen.md „Offen“), was er bestätigt hat, „Bestätigt <Datum>
// (Frage)“ (Runde 15, 29.11.2026: R15-xx). Die Werte, die der Code liest, sind dort umstellbar; die übrigen Einträge
// halten fest, wie der Code gebaut ist.

/** Kategorien von Intl.PluralRules (CLDR) – nur ganze Zahlen kommen in den Folgen vor. */
export type PluralKategorie = 'zero' | 'one' | 'two' | 'few' | 'many' | 'other'

/** Schreibrichtung einer Sprache – die Werte von HTML `dir` (SPRACH_ANNAHMEN.richtungJeSprache, RTL1). */
export type Schreibrichtung = 'ltr' | 'rtl'

/** Schrift einer Sprache – der Name der Unicode-Eigenschaft `Script` (i18n/pruefung.ts fremdeZeichen). */
export type Schrift = 'Latin' | 'Arabic'

export interface SprachDaten {
  /** Eigenname der Sprache – so steht sie in jeder Sprachwahl, nie übersetzt (A-20). */
  endonym: string
  /** Staat der Flagge in der Sprachwahl (ISO 3166-1 alpha-2, wie flaggen/bilder.ts). */
  staat: string
  /** Dezimalzeichen in Texten der Sprache (A-5, kern.ts dezimalzeichen). */
  dezimal: ',' | '.'
  /** `punkt` = TT.MM.JJJJ, `iso` = JJJJ-MM-TT (A-3; nie mm/dd – Feste Regeln der Projektkarte). */
  datum: 'punkt' | 'iso'
  /**
   * Folge der Zahlformen im Katalog („Form 1 | Form 2 | …“, A-2): so viele Formen, wie die Folge Einträge hat, in
   * genau dieser Reihenfolge. Geprüft gegen Intl.PluralRules für 0…1000 (i18n.test.ts).
   */
  plural: readonly PluralKategorie[]
  /**
   * Schreibrichtung (Scheibe A9, 28.11.2026, RTL1): `rtl` spiegelt die Oberfläche, die Tafel, das Gerät und jede Liste in
   * dieser Sprache – nie, was am Parcours hängt (RTL2). Gelesen nur über {@link richtungVon}.
   */
  richtung: Schreibrichtung
  /**
   * Schrift der Übersetzung (Scheibe B1, 28.11.2026): Die Prüfung (i18n/pruefung.ts fremdeZeichen) erlaubt sie und
   * dazu immer Latein – Codes, „Dolphin“, „O.O.D.“, Eigennamen bleiben in jeder Sprache lateinisch (A-22). Ein
   * kyrillisches „с“ statt „c“ fällt so weiter auf, auch im arabischen Katalog.
   */
  schrift: Schrift
}

/**
 * Alle Sprachen in der Folge der Sprachwahl (A-20): Deutsch, English, dann nach Eigennamen – erst die lateinischen,
 * dahinter Arabisch (RTL6). Auch die Ländererkennung fragt in dieser Folge (de, en vor den neuen, A-15).
 */
export const SPRACH_CODES = ['de', 'en', 'cs', 'et', 'ga', 'hr', 'lv', 'lt', 'hu', 'pl', 'sk', 'fi', 'ar'] as const

export type SprachCode = (typeof SPRACH_CODES)[number]

export function istSprachCode(wert: unknown): wert is SprachCode {
  return (SPRACH_CODES as readonly unknown[]).includes(wert)
}

// Zahlformen geprüft mit Intl.PluralRules (Node 26, ganze Zahlen 0–1000, 28.11.2026). Bruchzahlen haben in cs, sk, lt
// `many`, in pl `other` – dafür gilt die letzte Form (A-2). Datum nach Vorschlag SP-04 (punkt bzw. iso), Irisch iso wie
// Englisch (Irland liest sonst TT/MM/JJJJ). Alles 28.11.2026 (Nachtrag des Plans);
// Datum und Dezimalzeichen bestätigt 29.11.2026 (R15-02), die Zahlformen noch zu bestätigen (A-2).
const EINS_SONST = ['one', 'other'] as const
const EINS_WENIGE_SONST = ['one', 'few', 'other'] as const

export const SPRACHDATEN: Record<SprachCode, SprachDaten> = {
  de: { endonym: 'Deutsch', staat: 'DE', dezimal: ',', datum: 'punkt', plural: EINS_SONST, richtung: 'ltr', schrift: 'Latin' },
  en: { endonym: 'English', staat: 'GB', dezimal: '.', datum: 'iso', plural: EINS_SONST, richtung: 'ltr', schrift: 'Latin' },
  cs: { endonym: 'Čeština', staat: 'CZ', dezimal: ',', datum: 'punkt', plural: EINS_WENIGE_SONST, richtung: 'ltr', schrift: 'Latin' },
  et: { endonym: 'Eesti', staat: 'EE', dezimal: ',', datum: 'punkt', plural: EINS_SONST, richtung: 'ltr', schrift: 'Latin' },
  // Irisch: fünf Formen – 1 one, 2 two, 3–6 few, 7–10 many, 0 und ab 11 other.
  ga: { endonym: 'Gaeilge', staat: 'IE', dezimal: '.', datum: 'iso', plural: ['one', 'two', 'few', 'many', 'other'], richtung: 'ltr', schrift: 'Latin' },
  hr: { endonym: 'Hrvatski', staat: 'HR', dezimal: ',', datum: 'punkt', plural: EINS_WENIGE_SONST, richtung: 'ltr', schrift: 'Latin' },
  // Lettisch: `zero` gilt für 0 und für 10–20 (auch 30, 40 …), `one` für 1, 21, 31 …
  lv: { endonym: 'Latviešu', staat: 'LV', dezimal: ',', datum: 'punkt', plural: ['zero', 'one', 'other'], richtung: 'ltr', schrift: 'Latin' },
  // Litauisch schreibt ohnehin ISO; Ungarisch das Jahr zuerst.
  lt: { endonym: 'Lietuvių', staat: 'LT', dezimal: ',', datum: 'iso', plural: EINS_WENIGE_SONST, richtung: 'ltr', schrift: 'Latin' },
  // Ungarisch: Nach einer Zahl steht das Nomen in der Einzahl – beide Formen sind dann meist gleich.
  hu: { endonym: 'Magyar', staat: 'HU', dezimal: ',', datum: 'iso', plural: EINS_SONST, richtung: 'ltr', schrift: 'Latin' },
  // Polnisch: `many` statt `other` für ganze Zahlen (5 startujących, 12, 25 …), `few` für 2–4, 22–24 …
  pl: { endonym: 'Polski', staat: 'PL', dezimal: ',', datum: 'punkt', plural: ['one', 'few', 'many'], richtung: 'ltr', schrift: 'Latin' },
  sk: { endonym: 'Slovenčina', staat: 'SK', dezimal: ',', datum: 'punkt', plural: EINS_WENIGE_SONST, richtung: 'ltr', schrift: 'Latin' },
  fi: { endonym: 'Suomi', staat: 'FI', dezimal: ',', datum: 'punkt', plural: EINS_SONST, richtung: 'ltr', schrift: 'Latin' },
  // Arabisch (Scheibe A9, 28.11.2026, NACHTRAG 2 des Plans; WM 2027 in Fujairah): Flagge der VAE, Ziffern 0–9 wie in den
  // VAE üblich (RTL3), Dezimalpunkt, Datum JJJJ-MM-TT – bleibt in einer Zeile von rechts nach links als Ganzes stehen
  // (Ziffern und „-“ dazwischen bilden einen Lauf von links nach rechts). Sechs Formen: 0 zero, 1 one, 2 two, 3–10 few,
  // 11–99 many, 100–102 other – und 103–110 wieder few, 111–199 many (nach Intl, i18n.test.ts 0…1000).
  ar: { endonym: 'العربية', staat: 'AE', dezimal: '.', datum: 'iso', plural: ['zero', 'one', 'two', 'few', 'many', 'other'], richtung: 'rtl', schrift: 'Arabic' },
}

/**
 * Daten einer Sprache; eine unbekannte (ältere Fassung auf einem Gerät, Wert aus einer Datei) wie die erste Sprache der
 * Rückfall-Kette (A-6) – nie `undefined`, damit niemand dafür eigens zwischen Sprachen unterscheiden muss.
 */
export function sprachDatenVon(id: string): SprachDaten {
  return (SPRACHDATEN as Partial<Record<string, SprachDaten>>)[id] ?? SPRACHDATEN[SPRACH_ANNAHMEN.rueckfall[0]]
}

/**
 * Name einer Sprache, wie er in jeder Sprachwahl steht (A-20): der Eigenname, nie übersetzt – wer seine Sprache sucht,
 * sucht ihr eigenes Wort. Ein Paar der Bögen („de+en“, künftig „cs+en“, A-9) heißt „Deutsch + English“. Die EINE Stelle
 * für Sprachnamen: Kopf und Geräte (LocaleSelect), Einstellungen, WKR-Einteilung, „Mehr → Sprache“ der WKR-Maske,
 * config/sprache.ts SPRACHEN. Ein unbekannter Teil bleibt, wie er dasteht.
 */
export function sprachName(sprache: string): string {
  return sprache
    .split('+')
    .map((teil) => (istSprachCode(teil) ? SPRACHDATEN[teil].endonym : teil))
    .join(' + ')
}

/**
 * Dezimalzeichen einer Sprache (A-5) – die EINE Stelle, an der Texte zwischen Komma und Punkt wählen: Zeiten und Punkte
 * (lib/ergebnisText.ts), Gewichte (domain/gewicht.ts gewichtText), die WKR-Maske (components/wkr/texte.ts). Hier und
 * nicht in kern.ts, weil domain/ es braucht, ohne die Kataloge zu laden.
 */
export function dezimalzeichen(sprache: SprachCode): ',' | '.' {
  return sprachDatenVon(sprache).dezimal
}

/**
 * Schreibrichtung einer Sprache oder eines Paars der Bögen (RTL1): „ar+en“ → die des ersten Teils, der Landessprache –
 * die Liste steht in ihr, Englisch ist die Zugabe (A-9). Unbekanntes wie die Rückfall-Sprache (ltr). Die EINE Stelle,
 * an der `dir` entsteht: Seite (i18n/index.ts spracheDerSeite), Tafel, Zuschauerliste, Gerät, WKR-Maske, Listen, Bögen.
 */
export function richtungVon(sprache: string): Schreibrichtung {
  return sprachDatenVon(sprache.split('+')[0]).richtung
}

/** Schreibt ein Teil der Sprache (eine allein oder einer der beiden eines Paars) von rechts nach links? (RTL4) */
export function mitRtlTeil(sprache: string): boolean {
  return sprache.split('+').some((teil) => sprachDatenVon(teil).richtung === 'rtl')
}

/** U+2068 FIRST STRONG ISOLATE und U+2069 POP DIRECTIONAL ISOLATE (Unicode-Bidi, UAX #9) – unsichtbar, ohne Breite. */
export const BIDI_ISOLIERT = { anfang: '\u2068', ende: '\u2069' } as const

/**
 * Ein Text in Bidi-Isolierung (RTL4): Er richtet sich nach seinem ersten starken Zeichen und nimmt seine Nachbarn nicht
 * mit – „Tor 1 / بوابة 1“ bleibt so, statt dass die Zahlen und der Schrägstrich zwischen die Schriften rutschen.
 * Nur dort, wo eine Sprache von rechts nach links und eine von links nach rechts aneinanderstoßen (config/sprache.ts
 * paar, lib/parcoursNachweis.ts nachweisZeile) – für Deutsch und Englisch ändert sich kein Zeichen.
 */
export function bidiIsoliert(text: string): string {
  return `${BIDI_ISOLIERT.anfang}${text}${BIDI_ISOLIERT.ende}`
}

/** U+200E LEFT-TO-RIGHT MARK und U+200F RIGHT-TO-LEFT MARK – unsichtbar, ohne Breite, je ein starkes Zeichen. */
export const RICHTUNGS_MARKE = { ltr: '\u200E', rtl: '\u200F' } as const

/**
 * Eine Zeile mit der Marke der Richtung IHRER Sprache vorn (RTL10): Unter `unicode-bidi: plaintext` richtet sich jede
 * Zeile nach ihrem ersten starken Zeichen – mit der Marke ist das die Sprache, aus der die Zeile kommt, nicht ihr erster
 * Buchstabe. So steht eine englische Zeile auf einem arabischen Bogen von links nach rechts („Buoy designation
 * (unique):“, der Doppelpunkt am Ende) und eine arabische, die mit einem Kürzel beginnt („H = …“), trotzdem von rechts
 * nach links. Nur dort, wo ein Teil der Sprache des Blatts rtl ist (config/build.ts Hinweise der Legende).
 */
export function zeileInRichtung(sprache: string, zeile: string): string {
  return `${RICHTUNGS_MARKE[richtungVon(sprache)]}${zeile}`
}

/**
 * Ein Wert (Code, Bojenzelle, Zeit) mitten in einem Satz der Sprache (RTL9): von rechts nach links in Bidi-Isolierung –
 * „5, J, D“ stünde sonst als „J, D ,5“ da, weil Ziffern und Buchstaben zwischen die Satzrichtung geraten. Das erste
 * starke Zeichen eines Codes ist lateinisch (oder es gibt keines), die Isolierung steht also von links nach rechts.
 * Für jede Sprache von links nach rechts unverändert, Zeichen für Zeichen.
 */
export function wertImText(sprache: string, wert: string): string {
  return richtungVon(sprache) === 'rtl' ? bidiIsoliert(wert) : wert
}

/**
 * Die Kennung für Intl-Formate, die Zahlen schreiben (NumberFormat, DateTimeFormat, toLocaleString …): die Sprache mit
 * `-u-nu-latn`, also immer die Ziffern 0–9 (RTL3). Ohne den Zusatz schreiben Browser mit älteren ICU-Daten unter „ar“
 * arabisch-indische Ziffern (١٢٣) – in den VAE liest man 0–9, und Startnummern, Zeiten und Codes stehen überall gleich.
 * Die EINE Stelle dafür; ein Wächter in i18n/richtung.test.ts findet jeden Aufruf ohne sie. Ein Paar nimmt seinen ersten
 * Teil.
 */
export function intlZahlKennung(sprache: string): string {
  return `${sprache.split('+')[0]}-u-nu-latn`
}

export const SPRACH_ANNAHMEN = {
  /**
   * (A-1) Drei Module: `i18n/sprachen.ts` (diese Datei: Daten aller dreizehn Sprachen, rein), `i18n/kern.ts` (Kataloge,
   * LOCALES, tIn/tnIn, Datum, Dezimalzeichen, texteIn – rein, ohne Vue und ohne Speicher) und `i18n/index.ts` (nur das
   * Reaktive: Sprache der Oberfläche, t()/tn(), Speichern der Wahl; reicht kern.ts und sprachen.ts weiter). Warum:
   * betrieb/sicht.ts und künftig config/sprache.ts brauchen Texte, dürfen aber `ref`/`watch` und das Lesen von
   * localStorage beim Laden nicht mitziehen. 28.11.2026, noch zu bestätigen.
   */
  moduleGetrennt: true,
  /**
   * (A-2) Zahlformen: im Katalog getrennt durch ` | `, je Sprache in der Folge SPRACHDATEN[id].plural (de/en zwei, cs
   * drei, ga fünf …). Gewählt wird über Intl.PluralRules (je Sprache zwischengespeichert, kern.ts waehleForm). Kommt
   * eine Kategorie nicht in der Folge vor (Bruchzahlen: cs/sk/lt `many`, pl `other`), gilt die letzte Form. Fehlt
   * Intl.PluralRules (sehr alte Browser) oder kennt es die Sprache nicht, gilt 1 als `one` und alles andere als
   * `other` – nicht „die erste Form“ wie im Plan (§1.2): Im Lettischen ist die erste Form `zero`, die Eins stünde
   * sonst in der Null-Form. Für de und en ändert sich nichts (1 → Form 1, sonst Form 2). 28.11.2026, noch zu
   * bestätigen.
   */
  zahlformenNachIntl: true,
  /**
   * (A-3) Datum schreiben nach SPRACHDATEN[id].datum: `punkt` TT.MM.JJJJ, `iso` JJJJ-MM-TT, nie mm/dd. Zeitstempel:
   * `iso` JJJJ-MM-TT HH:MM, `punkt` TT.MM.JJJJ HH:MM – mit Komma nach dem Datum nur in den Sprachen hier (Deutsch,
   * wie bisher „12.11.2026, 23:02“). Das Geburtsdatum auf Listen steht außer auf deutschen als TT/MM/JJJJ (Regel 960
   * Pkt. 3.7, kern.ts geburtsdatumAufListe). Die Kurzform im Betrieb (components/betrieb/texte.ts uhrzeitText: Uhrzeit,
   * an einem anderen Tag mit Datum davor) folgt seit Scheibe A2 derselben Tabelle: `punkt` „27.11. 14:32“, `iso`
   * „2026-11-27 14:32“. 28.11.2026. Bestätigt 29.11.2026 (R15-02).
   */
  zeitstempelMitKomma: ['de'] as readonly SprachCode[],
  /**
   * (A-5) Dezimalzeichen aus SPRACHDATEN[id].dezimal über `dezimalzeichen` (oben) – Komma in allen neuen Sprachen
   * außer Irisch, Punkt in en und ga. Seit Scheibe A2 lesen es alle Stellen, die vorher zwischen de und en
   * unterschieden: lib/ergebnisText.ts (Zeiten, Punkte, Roh-Eingabe der Erfassung), domain/gewicht.ts gewichtText (alle
   * Listen, Verwiegung, Steg-Gerät), components/wkr/texte.ts `dezimal` (Zeit-Tasten, Uhr, „Zuletzt“). Gespeichert wird
   * weiter immer mit Komma bzw. als Zahl. UIM-Listen bleiben englisch und schreiben deshalb weiter einen Punkt.
   * 28.11.2026. Bestätigt 29.11.2026 (R15-02).
   */
  dezimalAusSprachdaten: true,
  /**
   * (A-4) Datum lesen (lib/datum.ts liesDatum) – in jeder Oberfläche dieselben Schreibweisen, unabhängig von der
   * Sprache: wie bisher JJJJ-MM-TT, TT.MM.JJJJ (auch mit Leerzeichen nach den Punkten, cs/sk „1. 12. 2019“) und
   * TT/MM/JJJJ; neu ein Punkt am Ende (hr/lv „01.12.2019.“) und das Jahr zuerst mit Punkten (hu „2019. 12. 01.“ –
   * steht das Jahr vorn, ist die Folge nie mehrdeutig). Ein Schrägstrich heißt weiter immer Tag zuerst, „2019/12/01“
   * bleibt unbekannt. Warum für alle: Eine Meldeliste aus einem anderen Land wird eingefügt, ohne dass jemand die
   * Oberfläche umstellt. 28.11.2026. Bestätigt 29.11.2026 (R15-02).
   */
  datumLesenAllerSprachen: true,
  /**
   * (A-13) Geschlecht und Excel: Eigene Kürzel hat nur Deutsch (M, W, D, k. A., domain/geschlecht.ts EIGENE_KUERZEL);
   * jede andere Sprache schreibt die englischen M, F, D, n/a – auf Listen, im Starter-Reiter und im Excel-Export
   * (import/tsv.ts formatStartersTsv). Eigene Buchstaben kippten den Import, der Deutsch und Englisch liest: litauisch
   * „M“ = moteris (Frau), ungarisch „F“ = férfi (Mann). Die Köpfe der Excel-Datei bleiben deutsch, wie der Import sie
   * liest; keine fremden Köpfe oder Aliase – eine Datei liest sich überall wieder ein. 28.11.2026.
   * Bestätigt 29.11.2026 (R15-17).
   */
  geschlechtUndExcelOhneEigeneKuerzel: true,
  /**
   * (A-19) Dateinamen (persistenz/backup.ts slug): ł → l und đ → d – die einzigen Buchstaben der zwölf Sprachen, die
   * sich nicht in Grundbuchstabe und Akzent zerlegen und sonst zu „-“ würden („Łódź“ → „lodz“). ß → ss wie bisher.
   * 28.11.2026. Bestätigt 29.11.2026 (R15-18 (5)).
   */
  dateinamenOhneSonderzeichen: true,
  /**
   * (A-6) Rückfall fehlender Texte: tIn/tnIn fragen die Sprache, dann diese Kette, dann steht der Schlüssel da. Englisch
   * zuerst, weil es unter UIM die Sprache des Regelwerks ist: Ein Loch auf einer tschechischen Tafel zeigt Englisch,
   * nicht Deutsch. Eine unbekannte Sprache (Gerät mit älterem Programm bekommt eine neue Tafel-Sprache) fällt ebenso
   * zurück: catalogOf wirft nie, geraete/geraet.ts setzt eine unbekannte `sicht.sprache` auf die erste Sprache der
   * Kette – vorher blieben Tafel und Zuschauerliste dann leer. Die Kataloge selbst sind vollständig (A-24); der
   * Rückfall ist nur ein Netz für auseinanderlaufende Fassungen. 28.11.2026. Bestätigt 29.11.2026 (R15-05).
   */
  rueckfall: ['en', 'de'] as const,
  /**
   * (SP-09, zu A-6) Sprache der Oberfläche ohne gespeicherte Wahl: die erste Browsersprache mit Katalog, sonst diese –
   * Englisch statt wie bisher Deutsch, weil bei einer WM Geräte aus vielen Ländern kommen (ein italienisches Handy
   * versteht Englisch eher). Eine gespeicherte Wahl geht wie bisher vor. 28.11.2026. Bestätigt
   * 29.11.2026 (R15-05).
   */
  browserRueckfall: 'en' as const,
  /**
   * (A-20) Sprachwahl: Folge SPRACH_CODES – Deutsch, English, dann nach Eigennamen (Čeština, Eesti, Gaeilge, Hrvatski,
   * Latviešu, Lietuvių, Magyar, Polski, Slovenčina, Suomi; Test gegen Intl.Collator). Jede Sprache heißt überall mit
   * ihrem Eigennamen (sprachName oben), ein Paar „Čeština + English“; die Schlüssel `listopt.language.de|en|de+en` und
   * `wkr.geraet.sprache.de|en` sind seit Scheibe A3 weg. Die Flagge kommt für jede Sprache aus country-flag-icons
   * (flaggen/bilder.ts) über SPRACHDATEN.staat (components/LocaleFlag.vue). Die zwei vorher gezeichneten Flaggen (de, en)
   * bleiben NICHT als Rückfall (Abweichung vom Plan §1.5): Ein Test sichert für jede Sprache ein Bild
   * (LocaleSelect.test.ts), und ein Rückfall nur für zwei von zwölf wäre selbst eine Unterscheidung „de oder en“ –
   * ohne Bild steht nur der Name. Die Liste rollt, wenn sie höher als der Bildschirm würde (`.lang-list` max-height).
   * 28.11.2026. Bestätigt 29.11.2026 (R15-18 (1)).
   */
  folgeDerSprachwahl: true,
  /**
   * (SP-10) Geräte ohne Store (`#/sehen`, `#/koppeln`, `#/geraet`, `#/uebung`) haben eine kleine Sprachwahl
   * (LocaleSelect `geraet`): in der Leiste unten, bei den Meldungen ohne Leiste und über der Wahl der Übung – vorher galt
   * dort nur die Browsersprache. Sie stellt nur die Oberfläche des Geräts (wie der Kopf am Bedienrechner, gemerkt im
   * Browser des Geräts), nie die Sprache der Tafel, der Zuschauerliste oder der WKR-Maske: Die kommen mit der Sicht
   * bzw. aus „Mehr → Sprache“ (L5). 28.11.2026. Bestätigt 29.11.2026 (R15-05).
   */
  geraeteMitSprachwahl: true,
  /**
   * (A-7) Adressen (`#/listen/wkr`, `#/lists/race-officials`): Eigene Wörter haben nur de und en (lib/adressen.ts
   * ADRESSEN). Jede weitere Sprache schreibt die englischen – abgeleitet über adressTabelle, nicht abgeschrieben –, und
   * gelesen wird jede. Warum: Links reisen zwischen den Nationen, die Wörter bleiben ASCII und lassen sich abtippen, und
   * es entsteht keine Mehrdeutigkeit (ein tschechisches „listy“ neben dem deutschen „listen“). Lese- und Koppel-Links
   * sind ohnehin in jeder Sprache gleich (sehen, koppeln, geraet, uebung). 28.11.2026.
   * Bestätigt 29.11.2026 (R15-18 (2)).
   */
  adressenEnglischAbgeleitet: true,
  /**
   * (A-8) Anleitung („Anleitung auf GitHub“ in der Fußzeile, lib/build.ts anleitungUrl): die README der
   * Oberflächensprache, abgeleitet aus ihrer Kennung – `README.<id>.md` auf master (en wie bisher README.en.md). Nur die
   * Sprache hier hat die README auf der Startseite des Repositorys (`#readme`). Eine Sprache lässt sich damit erst mit
   * ihrer README eintragen: App.test.ts prüft die Datei je Sprache mit Katalog. 28.11.2026.
   * Bestätigt 29.11.2026 (R15-18 (4)).
   */
  readmeStartseite: 'de' as SprachCode,
  /**
   * (A-14) Sortierung: Was der Reducer und die reinen Listen sortieren (lib/reihenfolge.ts, domain/startnumbers.ts,
   * lib/pokal.ts, domain/gewicht.ts, lib/starterlisten.ts), vergleicht fest nach Deutsch (`Intl.Collator('de')`,
   * `localeCompare(…, 'de')`) – nie nach der Oberfläche: Sonst stünden dieselben Starter in zwei Fenstern oder auf
   * zwei Geräten verschieden, und eine Sicherung ergäbe je nach Sprache eine andere Folge. Nur Sortierungen, die bloß
   * die Oberfläche zeigt, folgen ihrer Sprache, z. B. die Knöpfe des Team-Filters der Zuschauerliste nach
   * `sicht.sprache` (components/zuschauer/ZuschauerListe.vue). So gebaut, Scheibe A4 hält es nur fest (Plan §1.8).
   * 28.11.2026. Bestätigt 29.11.2026 (R15-18 (3)).
   */
  sortierungImReducerDeutsch: true,
  /**
   * (A-15) Ländererkennung über alle SPRACH_CODES (seit Scheibe A9 dreizehn, mit Arabisch – RTL5), unabhängig von den Katalogen (LOCALES): domain/flaggen.ts
   * staatMap (Flagge) und domain/kuerzel.ts defaultMap (Kürzel) fragen die Namen der Staaten in jeder Sprache beim
   * Browser (domain/staaten.ts staatNameVomBrowser), in der Folge von SPRACH_CODES – de und en vor den neuen, der erste
   * Name gewinnt. Warum alle: Eine tschechische Mannschaft trägt sich als „Česko“ ein, auch wenn die Veranstaltung
   * deutsch läuft. Geprüft: Über alle Sprachen fällt kein Name zweier Staaten zusammen (flaggen.test.ts). Dazu,
   * über den Plan hinaus: die Eigennamen der Staaten der zwölf Sprachen stehen fest in STAAT_NAMEN (auch ohne Intl im
   * Browser erkannt, samt „Česká republika“, „Slovenská republika“); der Schlüssel macht ł → l und đ → d (wie A-19),
   * und „und“ zählt in jeder der zwölf Sprachen als Bindewort („Bosna i Hercegovina“ = „Bosna & Hercegovina“). Eine
   * Sprache, die der Browser nicht hat, liefert keine Namen (nicht still die der Browsersprache). 28.11.2026, noch zu
   * bestätigen.
   */
  laenderInAllenSprachen: true,
  /**
   * (SP-07) Staatennamen auf Anzeigetafel und Zuschauerliste – und auf jeder Liste in einer solchen Sprache – stehen in
   * der Sprache der Sicht: Ein erkannter Staat heißt auf einer tschechischen Tafel „Německo“, gleich ob „Deutschland“,
   * „Germany“ oder „GER“ eingetragen ist (lib/origin.ts herkunftAnzeige, wie bisher auf englischen Listen seit der
   * Entscheidung vom 15.11.2026 „Nationen sind international“). Nur in den Sprachen hier steht er, wie er eingetragen
   * ist: Auf Deutsch wird eingetragen (DM), und die deutsche Liste zeigt es so (Entscheidung vom 15.11.2026).
   * Wertungslisten bleiben unter UIM englisch (SP-01) bzw. beim IOC-Kürzel (Regel 209). Der Name kommt aus
   * domain/flaggen.ts flaggenName: feste Namen (de, en), sonst der Browser, sonst die Kette `rueckfall` (englisch) –
   * so auch die eigenen Kennungen ohne Staat (GB-ENG/SCT/WLS/NIR, EU), die außerhalb von de/en englisch heißen statt
   * wie bisher mit dem Code. 28.11.2026. Bestätigt 29.11.2026 (R15-04).
   */
  herkunftWieEingetragen: ['de'] as readonly SprachCode[],
  /**
   * (A-24) Jeder Katalog ist vollständig: Jeder Teil `<id>/<bereich>.ts` prüft seine Schlüssel per
   * `satisfies Record<keyof typeof de, string>` gegen den deutschen Teil (vue-tsc), teile.test.ts prüft JEDEN Ordner
   * unter src/i18n/ (auch einen noch nicht eingetragenen) auf Dateien, Schlüssel, Platzhalter und Zahl der Formen;
   * i18n.test.ts die eingetragenen Kataloge. Jeder neue Text kommt künftig in alle Sprachen mit Katalog (SP-11).
   * 28.11.2026. Bestätigt 29.11.2026 (R15-06).
   */
  katalogeVollstaendig: true,
  /**
   * (A-9, SP-02) Zweisprachig gibt es nur Paare „X + English“, X zuerst (wie bisher „de+en“) – für jede Landessprache X
   * eines, nie zwei Landessprachen zusammen. Der Nutzer am 28.11.2026: „Jeweils immer Landessprache/Englisch. Nicht
   * Landessprache A mit Landessprache B.“ Gilt überall, wo es Zweisprachigkeit gibt: WKR-Bögen und Legende (Typ
   * Sprache in types/bogen.ts, config/sprache.ts SPRACHEN: seit Scheibe A9 dreizehn Sprachen und zwölf Paare, auch „ga+en“ und „ar+en“ – dieses mit Bidi-Isolierung je Teil, RTL4), künftig Tafel
   * und Gerät. Ein Paar heißt „Čeština + English“ (sprachName), kurz „CS+EN“. Der Wert ist die zweite Sprache jedes
   * Paars. Entschieden vom Nutzer 28.11.2026; Folge und Kurzform (R15-01, Hintergrund)
   * bestätigt 29.11.2026 – die Antwort „anders“ betraf nur die Laufzettel.
   */
  paareMit: 'en' as const,
  /**
   * (A-10) Ablage der Übersetzungen von Regelwerk und Positionen: je Sprache eine Datei `config/i18n/<id>.yaml`,
   * eingelesen über aufbauten.yaml `sprachen`. Darin `uebersetzungen.<id>`: `texte`, `hinweise`, `bezeichnungen` und
   * `menue` nach deutschem Wortlaut wie bisher en.yaml, dazu `regelwerke.<regelwerk>` (quelle, einheit, fehlerHinweis,
   * disqualifikationen, kataloge, direktpunkte, legendeHinweise) nach Buchstabe, Katalog-ID und Code – nicht nach
   * deutschem Wortlaut, damit eine geänderte deutsche Formulierung die Übersetzung nicht abreißt; Fehler ohne Code
   * (direktpunkte) nach ihrem deutschen Titel, legendeHinweise in der Folge des Regelwerks. `grund` ist die Sprache der
   * YAML-Texte selbst (text, titel …), `inline` die Sprache, die im Regelwerk (`en`, `titelEn`, `fehlerHinweisEn` …,
   * wörtlich nach dem Rulebook mit Beleg) und in en.yaml steht – sie bleibt dort, nichts wird umgebaut. Abweichung vom
   * Plan §2.2: Die Regelwerkstexte stehen UNTER der Sprache (`uebersetzungen.<id>.regelwerke`), nicht in einem eigenen
   * Abschnitt `regelwerke:` daneben – config/merge-positionen.ts legt Abschnitte nur eine Ebene tief zusammen, zwei
   * Sprachen überschrieben sich sonst gegenseitig. 28.11.2026, noch zu bestätigen.
   */
  ablage: { grund: 'de', inline: 'en' } as const,
  /**
   * (A-11) Feste Texte der Bögen und der Legende (Nr., WKR, Klasse, Lauf, Seite, Racecourse, Am Tisch, Überschriften
   * der Legende, Disqualifikation) stehen in den i18n-Katalogen unter `bogen.*` (i18n/de/bogen.ts, en/bogen.ts) statt
   * als Paare in config/sprache.ts und config/build.ts – in jedem vollständigen Katalog also von selbst da (A-24). Die
   * Rundennamen der Bögen lesen dieselben Schlüssel wie die Oberfläche (`parallel.round.*` über
   * planung/parallelRunden.ts rundenName); vorher standen sie doppelt. Ein zweisprachiger Text setzt jede Sprache für
   * sich zusammen und verbindet dann („Nr. / No.“) – darum heißt eine Wiederholung auf einem zweisprachigen Bogen
   * jetzt „Vorlauf – Wiederholung / Preliminary heat – Re-run“ statt „Vorlauf / Preliminary heat – Wiederholung /
   * Re-run“ (die einzige sichtbare Änderung der Scheibe A5 für Deutsch und Englisch). 28.11.2026.
   * Bestätigt 29.11.2026 (R15-18 (6)).
   */
  bogenTexteImKatalog: true,
  /**
   * (A-12) Prüfung (config/validate.ts): BAD_SPRACHE für jede Sprache in `sprachen` und jede unter `uebersetzungen`,
   * die nicht in SPRACH_CODES steht. MISSING_TEXT {sprache} (vorher MISSING_EN) für jede Sprache aus `sprachen` außer
   * der Grundsprache: Disq., Kataloge, Direktpunkte, Einheit, Quelle, fehlerHinweis, legendeHinweise, Titel, Hinweise,
   * Spalten, Bezeichnungs-Schemata – für die Inline-Sprache aus dem Regelwerk und en.yaml, für jede andere aus ihrer
   * Datei; Menünamen nur, wenn die Sprache sie übersetzt (Block `menue`, SP-08). UNKNOWN_TEXT: ein Eintrag unter
   * `regelwerke.<id>` ohne Gegenstück im Regelwerk (Tippfehler im Buchstaben, Katalog oder Code; mehr legendeHinweise
   * als das Regelwerk; ein Block für die Inline-Sprache). Die nach deutschem Wortlaut geschlüsselten Positionstexte
   * prüft UNKNOWN_TEXT nicht: Sie gelten für jedes Regelwerk und jede Auswahl an Aufbauten, ein unbenutzter Eintrag
   * schadet nicht. 28.11.2026, noch zu bestätigen.
   */
  pruefungJeSprache: true,
  /**
   * (A-17) Bietet das Regelwerk eine gewünschte Sprache nicht an (jeder Teil eines Paars muss in `sprachen` stehen),
   * gilt seine Sprache (`listenSprache`, unter UIM Englisch) – nicht wie bisher Deutsch (config/build.ts buildConfig).
   * Das trifft jeden Bogen und die Erfassung (lib/konfig.ts useKonfig mit `oberflaeche`: eine tschechische Oberfläche
   * erfasst unter UIM mit englischen Spaltenköpfen, solange das Regelwerk kein Tschechisch hat) und seit Scheibe A6
   * die Anzeigetafel (betrieb/sicht.ts anzeigeSprache: eine gemerkte Tafel-Sprache, die das Regelwerk nicht mehr
   * anbietet – `cs` nach einem Wechsel UIM → DM –, zeigt die Sprache des Regelwerks, siehe `tafelImmer`). Für Deutsch
   * und Englisch ändert sich nichts: Die DM spricht nur Deutsch, die UIM beide. 28.11.2026.
   * Bestätigt 29.11.2026 (R15-01, R15-04).
   */
  rueckfallRegelwerkssprache: true,
  /**
   * (Plan §2.1, zu A-9 und A-17, Scheibe A6) Gewählt wird nur, was das Regelwerk anbietet: lib/listensprache.ts
   * angeboteneSprachen (seine Einzelsprachen aus `sprachen` und jedes Paar „X + English“, dessen beide Teile es hat),
   * `waehlbar` = mehr als eine. Die WKR-Einteilung zeigt in jeder Zelle genau diese, „Alle auf …“ ist eine Auswahl mit
   * Knopf (bei bis zu 23 Einträgen passt keine Knopfreihe mehr). Eine gemerkte Wahl – Sprache eines WKR-Bogens
   * (AppState.wkrSprachen) oder der Anzeigetafel (`anzeige.sprache`) – bleibt im Stand, auch wenn das Regelwerk sie
   * nicht (mehr) anbietet (Wechsel des Regelwerks, Vorlage, Sicherung), gilt dann aber nicht: Es gilt die Sprache des
   * Regelwerks (A-17), und die Auswahl zeigt sie. Kommt das Regelwerk zurück, gilt die Wahl wieder – wie bisher
   * „Deutsch + English“ nach einem Abstecher zur DM. Gespeichert wird, was es als Sprache gibt (config/sprache.ts
   * isSprache bzw. SPRACH_CODES), sonst nichts („fr“ fällt weg). Alte Stände mit der einen „Sprache der Listen“
   * (state/migrate.ts alteWkrSprachen) übernehmen sie nur, wenn das Regelwerk sie anbietet. 28.11.2026. Bestätigt
   * 29.11.2026 (R15-01, R15-04).
   */
  wahlNurWennAngeboten: true,
  /**
   * (SP-06) Eine Sprache der Anzeigetafel für alle Geräte – Tafel am Bedienrechner, Lese-Links, Zuschauerliste und die
   * Titel der Listen in der Start-Freigabe –, keine je Gerät. Zur Wahl (views/SettingsView.vue, lib/listensprache.ts
   * tafelSprachen): „wie die Listen“ (Vorgabe, BETRIEB_ANNAHMEN.spracheVorgabe), jede Einzelsprache, die das Regelwerk
   * anbietet, und unter jedem Regelwerk die Sprachen hier – Englisch für Gäste, auch bei der DM. Unter der DM bleibt es
   * damit bei „wie die Listen / Deutsch / English“, unter UIM kommen mit Phase B alle dreizehn. Nur Sprachen mit Katalog
   * (kern.ts LOCALES): Die Texte der Tafel kommen aus ihm. Keine Paare: Die Tafel wird aus der Entfernung gelesen,
   * „Tor 1 / Gate 1“ verdoppelte jede Zeile, und zweisprachig war sie nie. Gespeichert wird jede Sprache aus SPRACH_CODES
   * (state/reducer/betrieb.ts normalisiereAnzeige) – ob sie gilt, entscheidet erst betrieb/sicht.ts anzeigeSprache
   * (Rückfall A-17); die Sicht trägt darum immer eine Sprache mit Katalog, `sv` bleibt. 28.11.2026.
   * Bestätigt 29.11.2026 (R15-04).
   */
  tafelImmer: ['en'] as readonly SprachCode[],
  /**
   * (SP-01) Welche Listen unter UIM in einer Landessprache stehen. Vorschlag vom 28.11.2026: wählbar nur WKR-Bögen,
   * WKR-Gerät, Anzeigetafel und Zuschauerliste; alle übrigen in der Sprache des Regelwerks. Geändert für den Aushang
   * der Codes vom Nutzer am 28.11.2026: „Der Code Aushang sollte möglichst auch in anderen Sprachen verfügbar sein. Also
   * Englisch + Landesprache und nur in Landesprachen.“ – also EINE Wahl für den Aushang (AppState.codesSprache; im
   * Reiter „Listen“ und in der Druckdatei, die ihn zeichnet): „wie das Regelwerk“ (der Wert hier, die Vorgabe – unter
   * UIM English, unter der DM Deutsch wie bisher) und je Landessprache L des Regelwerks (jede Einzelsprache außer
   * `paareMit`, auch Deutsch) „L + English“ und „L“ allein (lib/listensprache.ts codesSprachen; Paare wie A-9, Namen über
   * sprachName). Zu sehen nur, wo das Regelwerk mehr als eine Sprache anbietet (views/SettingsView.vue, wie `waehlbar`) –
   * unter der DM nie. Eine gemerkte Sprache, die das Regelwerk nicht (mehr) anbietet, gilt nicht (codesSpracheFuer, wie
   * `wahlNurWennAngeboten`). Zweisprachig steht je Code und Überschrift „Landessprache / English“ auf einer Zeile, Sätze
   * untereinander – wie die Legende der zweisprachigen Bögen; von rechts nach links mit Codes von links nach rechts und
   * jeder Zeile der Hinweise in der Richtung ihrer Sprache (RTL10). Wertungs-, Starter-, Gewichts-, Team- und
   * Ausgleichslisten bleiben in der Sprache des Regelwerks (Regel 209: Nationalität englisch bzw. IOC-Kürzel); die
   * Laufzettel haben seit 29.11.2026 eine eigene Wahl (`laufzettelVorgabe`). Gebaut 28.11.2026, die Wahl des Aushangs
   * entschieden; bestätigt 29.11.2026 (R15-01; „anders“ nur zu den Laufzetteln). Die Folge der Wahlen („L + English“
   * vor „L“) war nicht eigens gefragt – noch zu bestätigen.
   */
  codesAushangVorgabe: 'regelwerk' as const,
  /**
   * (R15-01) Sprache der Laufzettel. Der Nutzer am 29.11.2026 (Antwort „anders“ auf den Vorschlag, sie wie die übrigen
   * Listen in der Sprache des Regelwerks zu lassen): „Die Laufzettel würde ich in der default die UI Sprache nehmen und
   * ansonsten auswählbar.“ – also EINE Wahl für die Veranstaltung (AppState.laufzettelSprache, views/SettingsView.vue
   * `laufzettel-sprache` bei den Listensprachen): „wie die Oberfläche“ (der Wert hier, die Vorgabe) = die Sprache der
   * Oberfläche dessen, der druckt, wenn das Regelwerk sie als Einzelsprache anbietet, sonst die des Regelwerks – unter
   * der DM also immer Deutsch, unter UIM bei englischer Oberfläche wie bisher Englisch –, und jede Einzelsprache des
   * Regelwerks mit Katalog, auch seine eigene (lib/listensprache.ts laufzettelSprachen, Folge der Sprachwahl). Der
   * Laufzettel wird nicht ausgehängt: Er bleibt bei der Auswertung, die ihn mit dem Programm zusammen liest – darum
   * darf er, anders als die Aushänge (`codesAushangVorgabe`), von der Oberfläche abhängen; zwei Rechner mit
   * verschiedener Oberfläche drucken ohne Wahl verschiedene Zettel. Keine Paare „L + English“: Die Texte des Zettels
   * kommen aus EINEM Katalog (i18n texteIn, LaufzettelBlatt Prop `sprache: Locale`), die Namen der Listen aus configFor
   * – ein Paar hieße jeden Text je Teil zusammensetzen (wie config/sprache.ts bogenText) und brauchte den doppelten
   * Platz auf der A5-Hälfte, die gemessen und verdichtet wird; das wäre ein Umbau. Zu sehen nur, wo das Regelwerk mehr
   * als eine Sprache anbietet (wie `waehlbar`) – unter der DM nie. Eine gemerkte Sprache, die das Regelwerk nicht
   * (mehr) anbietet, gilt nicht: Es gilt die Vorgabe (laufzettelSpracheFuer, wie `wahlNurWennAngeboten`). Es wechseln
   * Titel, Rücken, Listennamen, Arbeitsschritte (lib/laufzettelText.ts schrittIn) und die Richtung (rtl bei „ar“,
   * RTL1); QR-Code, gemessene Seitenzahlen der Bögen (jeder in SEINER Sprache) und die Bedienung darüber bleiben. Die
   * Druckdatei enthält keine Laufzettel (lib/druckdatei.ts DRUCKDATEI_TEILE). Entschieden vom Nutzer 29.11.2026
   * (Vorgabe Oberfläche, wählbar); „keine Paare“ und die Folge der Wahlen noch zu bestätigen.
   */
  laufzettelVorgabe: 'oberflaeche' as const,
  /**
   * (A-18) Eigene Aufbauten: Der Assistent fragt weiter nur den englischen Titel (`titelEn`, „Englischer Name“); auf
   * Listen jeder weiteren Sprache gilt für eine frei benannte Position die Kette `rueckfall` (Englisch, sonst
   * Deutsch). EN_TITEL_FEHLT bleibt ein Hinweis und nur für Englisch; für die übrigen Sprachen meldet die Prüfung bei
   * frei benannten Positionen nichts (`own.issue.EN_TITEL_FEHLT` sagt seit Scheibe A5 „auf Listen in anderen
   * Sprachen“ statt „auf englischen Listen“). 28.11.2026. Bestätigt 29.11.2026 (R15-13).
   */
  eigeneNurEnglischerTitel: true,
  /**
   * (A-16) WKR-Gerät nach „Weg B“ (Plan §3.2, Scheibe A7): Die Maske gibt es in jeder Sprache, die das Regelwerk
   * anbietet; übersetzt wird auf dem Gerät (wkr/sprache.ts sichtInSprache), die Sicht trägt dafür Regelwerk und
   * Beschriftung statt einer zweiten Sprache. Fassungen nach Plan §3.3: Listen-Sicht `lv` 15, Sicht `sv` 10 (11 seit
   * Scheibe B1, neue Sprachen). Im Einzelnen WKR_ANNAHMEN SG1–SG6 (wkr/annahmen.ts). 28.11.2026.
   * Bestätigt 29.11.2026 (R15-03, R15-13, R15-14).
   */
  maskeAufDemGeraet: true,
  /**
   * (A-21) Übung der WKR-Maske: Sprache = Gerätesprache (Oberfläche des Geräts), wenn das Regelwerk sie hat, sonst die
   * des Regelwerks; Vorgabe-Regelwerk der Wahl nach ihr – Deutsch → DM, sonst UIM, abgeleitet ohne Vergleich mit einer
   * festen Sprache (wkr/uebung.ts uebungsRegelwerk: zuerst das Regelwerk, dessen Listen in ihr stehen, dann eines, das
   * sie anbietet, dann die Kette `rueckfall`). Für eine englische Oberfläche heißt das neu: Die Übung beginnt bei der
   * UIM, nicht mehr bei der DM. WKR_ANNAHMEN SG5. 28.11.2026. Bestätigt 29.11.2026 (R15-14).
   */
  uebungInGeraetesprache: true,
  /**
   * (A-25) Regelwerk einer neuen Veranstaltung nach der Oberflächensprache – beim ersten Start ohne gespeicherten Stand
   * und bei „Alles zurücksetzen“: Deutsch → DM 2027, jede andere Sprache → UIM. Dieselbe Ableitung wie A-21 (lib/
   * listensprache.ts regelwerkFuerSprache, ohne Vergleich mit einer festen Sprache), gefragt über main.ts →
   * state/store.ts `regelwerk` → emptyState; der Reducer kennt die Sprache nicht. Ein späterer Wechsel der Sprache
   * ändert das Regelwerk nicht, ein gespeicherter Stand behält seines. Nutzer 29.11.2026: „DM 2027 ist die neue
   * Vorgabe, wenn jemand mit Deutschen Spracheinstellungen die App öffnet und UIM bei den anderen Sprachen.“
   */
  regelwerkNachOberflaeche: true,
  /**
   * (A-22) Stil der Übersetzungen: förmliche bzw. unpersönliche Anrede, Knöpfe nach der Gewohnheit der Plattform,
   * Anführungszeichen der Sprache; unübersetzt bleiben Codes und Disq.-Buchstaben (A, B, …, X), die Bojen-Kürzel,
   * „Dolphin“, „Start“ und „Dummy“ der Listen, „O.O.D.“, IOC-Kürzel, Eigennamen, Lizenznamen, URLs und Platzhalter.
   * Die Stilregeln je Sprache stehen ab Phase B0 im Glossar (src/i18n/glossar/<id>.yaml `stil`, die Begriffe in
   * glossar/begriffe.yaml mit `unuebersetzt`; nicht gebündelt). Was unübersetzt
   * bleibt, zählt seit Scheibe A8 beim Prüfen nicht als Kopie: i18n/pruefung.ts GLEICH_IN_ALLEN_SPRACHEN, EINHEITEN und
   * einzelne Großbuchstaben (Codes); höchstens KOPIEN_HOECHSTENS (5 %) der übrigen Texte dürfen wörtlich wie Deutsch
   * oder Englisch bleiben (i18n.test.ts je Sprachordner). 28.11.2026. Bestätigt 29.11.2026 (R15-06,
   * R15-07).
   * „Start bleibt Start“ gilt nur für lateinische Schriften (Entscheidung Claude 28.11.2026, bestätigt R15-11):
   * Arabisch schreibt den Spaltenkopf „الانطلاق“ (glossar/ar.yaml start, kurz) – lateinisch stand er im arabischen Bild
   * fremd neben „النهاية“ (Probebilder B1). Codes, „Dolphin“, „Dummy“, „O.O.D.“ bleiben auch dort lateinisch.
   */
  stilDerUebersetzung: true,
  /**
   * (A-23) Silbentrennung: `hyphens: auto` mit dem `lang` der Sprache, in der ein Text steht – nur an Fließtext und
   * Knopfbeschriftungen der WKR-Maske (styles/wkr-geraet.css `.wkr-geraet`, `lang` aus WkrGeraet.vue), nie an Zahlen
   * und Codes (Silbentrennung trennt keine Ziffern). `lang` tragen seit Scheibe A3 die Seite (i18n/index.ts setLocale,
   * auf Tafel, Zuschauerliste und Gerät die Sprache der Sicht), die Anzeigetafel und die Einträge der Sprachwahl –
   * Vorlesen und Trennung richten sich danach. Gedruckte Bögen tragen noch kein eigenes `lang`; das kommt, sobald ein
   * Bogen in einer Sprache mit langen Zusammensetzungen gedruckt wird (Phase B/C, Bilder prüfen). 28.11.2026. Bestätigt
   * 29.11.2026 (R15-18 (7)).
   */
  silbentrennungMitLang: true,
  /**
   * (RTL1, Scheibe A9) Schreibrichtung je Sprache in SPRACHDATEN `richtung` (alle `ltr`, Arabisch `rtl`), gelesen nur
   * über richtungVon (ein Paar „ar+en“ nach seinem ersten Teil, der Landessprache – A-9). Ist eine Sprache von rechts
   * nach links gewählt, steht gespiegelt, was in ihr spricht: die Seite (`<html dir>` über i18n/index.ts spracheDerSeite
   * – nach der Oberfläche, in AnzeigeApp/ZuschauerApp nach der Tafel-Sprache, in GeraetApp nach der Sicht), die
   * Anzeigetafel und die Zuschauerliste (Wurzel nach `sicht.sprache`, auch eingebettet), das WKR-Gerät (WkrGeraet und
   * jede `.wkr-spalte` nach ihrer Maskensprache) und jede gedruckte Liste nach IHRER Sprache (ListenDokument je Seite,
   * BogenSeite/BogenRueckseite je Blatt nach `texte.sprache`), nicht nach der Oberfläche. Für Deutsch und Englisch steht
   * überall `ltr`, sichtbar ändert sich nichts. Arabisch hat seit Scheibe B1 (28.11.2026) seinen Katalog – die
   * Oberfläche selbst kann es seitdem sprechen. Nutzer 28.11.2026 (WM 2027 in Fujairah): „Ist eine
   * rtl-Sprache gewählt, steht die Oberfläche gespiegelt.“ Gebaut 28.11.2026, bestätigt 29.11.2026 (R15-08).
   */
  richtungJeSprache: true,
  /**
   * (RTL2) Nie gespiegelt wird, was am Parcours hängt oder Zahlen zeigt – dort steht fest `dir="ltr"`, nur die Schrift
   * einzelner Texte läuft in ihrer Richtung (Nutzer 28.11.2026): Parcours-Zeichnungen (bogen/BogenBild, wkr/WkrBild,
   * wkr/WkrParcoursBild, ZuordnungImBild, BlickErklaerung), die Folge der Tor- und Bojen-Spalten (Tabelle des WKR-Bogens
   * in BogenSeite – Kopf und Fuß darin wieder nach der Sprache –, erfassung/ErfassungTabelle, wkr/WkrTabelle), die
   * Anordnung der WKR-Maske nach Blick (wkr/WkrBojen, wkr/WkrWegUmschalter, die Zeilen der Bojen in der Ortswahl der
   * Disq. wkr/WkrDisqOrt – Prüfbefund 28.11.2026: sie erbten die Richtung der Maske, links und rechts tauschten –,
   * Ablegen und Anlegen nebeneinander in WkrGeraet `.wkr-spalten`), Racecourse A und B auf der Tafel, wie sie auf dem Wasser liegen (AnzeigeBereich
   * `.anzeige-paar`, jede Bahn innen wieder nach der Sprache), Ziffernblöcke (WkrZiffern, WkrAusweichen), Zeiten und
   * Zeitfelder (erfassung/ZeitZelle, Wert in WkrZeiten und WkrZiffern), jede Ziffern-Eingabe (`inputmode` decimal/numeric),
   * Startnummern (AnzeigeBereich, WkrStarterKarte), Codes („2x6, 20“, „5, J, D“ – stehen in den Tabellen oben), QR-Codes
   * (QrCode). Flaggen sind Bilder und spiegeln sich mit `dir` ohnehin nicht. Geprüft je Stelle in
   * components/richtung.test.ts (NIE_GESPIEGELT; dazu ein Wächter: jedes Raster nach `boje.spalte` – gridColumn – liegt
   * in einem `dir="ltr"`). Gebaut 28.11.2026, bestätigt 29.11.2026 (R15-08, R15-10).
   */
  nieGespiegelt: true,
  /**
   * (RTL3) Ziffern immer 0–9, auch unter Arabisch – so liest man in den VAE (Intl schreibt unter „ar-AE“ selbst so),
   * und Startnummern, Zeiten und Codes sehen auf jedem Gerät gleich aus. Wer Intl Zahlen schreiben lässt
   * (NumberFormat, DateTimeFormat, toLocaleString …), nimmt die Kennung aus intlZahlKennung (`-u-nu-latn`, EINE
   * Stelle; Wächter in i18n/richtung.test.ts). Heute die einzige solche Stelle: components/betrieb/GeraeteRaum.vue
   * (Kontingent). Datum und Uhrzeit schreibt die App ohnehin von Hand (kern.ts formatDateIn, components/betrieb/texte.ts).
   * localeCompare, Intl.Collator, Intl.PluralRules und Intl.DisplayNames schreiben keine Ziffern. Der Wert ist das
   * Zahlensystem. Gebaut 28.11.2026, bestätigt 29.11.2026 (R15-08).
   */
  ziffern: 'latn' as const,
  /**
   * (RTL4) Paare „X + English“ mit einer Sprache von rechts nach links („ar+en“): jeder Teil in Bidi-Isolierung
   * (U+2068 FSI … U+2069 PDI, bidiIsoliert) – in config/sprache.ts `paar` (uebersetzt, uebersetztBlock, bogenText, Runden)
   * und in lib/parcoursNachweis.ts jedes Stück der Namensnennung (Adresse und Lizenz sind lateinisch). Nur dort, wo ein
   * Teil rtl ist: Jedes Paar von links nach rechts bleibt Zeichen für Zeichen, wie es war (Gleichstand-Test in
   * config/sprache.test.ts). Die Zeichen sind unsichtbar und ohne Breite; nachgesehen am 28.11.2026: lib/fit.ts misst
   * Pixel, lib/seiten.ts und lib/paging.ts zählen Zeilen, MELDUNG_MAX gilt für Meldungen der Tafel, die nie Paare sind
   * (SP-06) – keine Messung zählt Zeichen eines Paars. Wer künftig Zeichen eines übersetzten Textes zählt oder ihn
   * zerlegt, nimmt die Zeichen vorher heraus. Gebaut 28.11.2026, bestätigt 29.11.2026 (R15-09).
   */
  bidiIsolierungNurBeiRtl: true,
  /**
   * (RTL5, zu A-15) Ländererkennung auch an arabischen Namen: domain/flaggen.ts flaggenSchluessel behält arabische
   * Buchstaben und gleicht an, wie man von Hand schreibt (ohne Vokalzeichen und Tatweel, أ إ آ ٱ → ا, ى → ي, ة → ه);
   * die Namen kommen wie in jeder Sprache vom Browser (Intl.DisplayNames 'ar'), fest in domain/staaten.ts STAAT_NAMEN nur
   * die der VAE („الإمارات العربية المتحدة“, kurz „الإمارات“). „و“ (und) hängt am nächsten Wort und braucht keinen Eintrag
   * in BINDEWOERTER. Geprüft über alle dreizehn Sprachen: kein Name zweier Staaten fällt zusammen (flaggen.test.ts,
   * kuerzel.test.ts). Gebaut 28.11.2026, noch zu bestätigen.
   */
  laenderArabisch: true,
  /**
   * (RTL6, zu A-20) Folge der Sprachwahl: Deutsch, English, die lateinischen Eigennamen nach dem Alphabet, dann Arabisch
   * („العربية“) – eine Sortierung über Schriften hinweg hinge an der Sprache des Vergleichs (unter „ar“ stünde Arabisch
   * vorn). Nachtrag 2 des Plans: „ar nach den lateinischen Eigennamen“. Gebaut 28.11.2026,
   * bestätigt 29.11.2026 (R15-18 (1)).
   */
  folgeLateinVorArabisch: true,
  /**
   * (RTL7, Scheibe A9 Teil 2, Sichtprüfung 28.11.2026 mit einem Probe-Katalog) Wie sich die Oberfläche spiegelt: Ränder,
   * Innenabstände, Kanten, Lage und Bündigkeit in styles/*.css stehen logisch (margin-inline-start, inset-inline-end,
   * text-align: start/end …) – unter ltr gleich den physischen, für Deutsch und Englisch Pixel für Pixel unverändert
   * (verglichen an 15 Ansichten). Physisch bleibt mit Kommentar, was in einem `dir="ltr"` liegt (Tor-Trenner der
   * Bögen, Erfassungstabelle) oder zu einer Mechanik gehört (Verkleinern der Bögen und Laufzettel). Was keine logische
   * Form hat, bekommt eine Regel mit :dir(rtl): Streifen aus box-shadow, „Nach oben“ unten links, die Nummern der
   * flachen Parallel-Tafel. Pfeile und Spitzen der Vorlagen (→ in „Veranstaltung → Besetzung“, ▸, der gezeichnete
   * Zurück-Pfeil) spiegeln sich über `.pfeil-richtung` bzw. .wkr-pfeil/.zib-pfeil – nie Zeichen, die Unicode schon
   * selbst spiegelt (Bidi_Mirrored: ‹ › « », Klammern; „›“ vor dem aktiven Start in WkrSeite zeigte doppelt gespiegelt
   * vom Start weg, Prüfbefund 28.11.2026); ein Wächter in components/richtung.test.ts findet → ▸ ◂ ▶ ◀ ← außerhalb
   * von .pfeil-richtung und `dir="ltr"` (so fehlten fünf in SettingsView). Pfeile IN Katalogtexten („← Back“,
   * „Betrieb → Geräte“) setzt die Übersetzung in Leserichtung (Phase B). Rollrahmen breiter Tabellen (Erfassung, Maske
   * „Tabelle“) stehen selbst ltr, sonst begänne die Tabelle am Ende. Racecourse A/B untereinander haben kein Links und
   * Rechts: das Paar folgt dort der Tafel. Laufzettel und Aushang tragen ihre eigene Richtung (sonst erbten sie die der
   * Oberfläche). Der Kopf des WKR-Bogens spiegelt sich mit (QR-Code oben links, Zeichnung neben der Legende links).
   * Gebaut 28.11.2026, bestätigt 29.11.2026 (R15-08).
   */
  spiegelnLogisch: true,
  /**
   * (RTL8) Die Hand ist körperlich: Auch unter einer Maskensprache von rechts nach links liegt der Hauptknopf der
   * WKR-Maske rechts unter dem Daumen, mit „Linkshand“ links (styles/wkr-geraet.css .wkr-fuss:dir(rtl)) – sonst stünde
   * er bei „Rechtshand“ links. Texte und Pfeile auf den Knöpfen laufen in ihrer Richtung. Gebaut 28.11.2026, bestätigt
   * 29.11.2026 (R15-08).
   */
  handKoerperlich: true,
  /**
   * (RTL9) Werte mitten in einem Satz von rechts nach links stehen isoliert (wertImText): Codes und Bojenzellen
   * („5, J, D“, „2x6, 20“) und Zeiten in „Zuletzt“, Rückfragen und Korrekturen der Maske (components/wkr/texte.ts
   * zellenText; das Rückfrage-Band WkrZuletzt `stehtText` je Zelle) und am Bedienrechner in den Rückfragen (WkrEingang),
   * der Karte der Matrix (WkrMatrix, neben ◆) und der Frage „Wert vom Gerät ersetzen?“ der Erfassung (ErfassungTabelle)
   * – Prüfbefund 28.11.2026: die letzten drei fehlten – ohne Isolierung stünde „J, D ,5“ da. Ein Wert
   * hinter einem Paar des Bogens („Klasse / Class 1“, „Seite / Page 1 / 2“, „WKR / Race official:“, Disq.-Titel mit
   * Regelwerk) kommt in dessen letzten, isolierten Teil (config/sprache.ts wertAnhaengen) – sonst läse sich der
   * englische Teil „1 Class“. Jede Sprache von links nach rechts bleibt Zeichen für Zeichen. Gebaut 28.11.2026,
   * bestätigt 29.11.2026 (R15-09).
   */
  werteIsoliert: true,
  /**
   * (RTL10, Prüfbefund 28.11.2026) Hinweise der Legende eines Bogens von rechts nach links („ar“, „ar+en“) Zeile für
   * Zeile in der Richtung ihrer Sprache: config/build.ts setzt vor jede Zeile die Marke der Richtung ihrer Quelle
   * (zeileInRichtung, U+200E/U+200F – die Quelle nach der Kette A-6, also auch Englisch als Rückfall), styles/bogen.css
   * `.bl-note:dir(rtl)` liest sie mit `unicode-bidi: plaintext` je Zeile. Eine englische Zeile steht so von links nach
   * rechts und links bündig („Buoy designation (unique):“), eine arabische von rechts nach links und rechts bündig –
   * auch wenn sie mit einem Kürzel beginnt („H = …“). Vorher stand jede englische Zeile im Absatz von rechts nach
   * links, der Doppelpunkt sprang an den Anfang („:Buoy designation (unique)“). Bidi-Isolierung je Zeile (wie RTL4)
   * hätte die Reihenfolge gerettet, die Zeile aber rechts bündig gelassen und eine arabische Zeile mit lateinischem
   * Anfang von links nach rechts gesetzt. Eigene Aufbauten tragen den Hinweis in ihrem Wortlaut (Quelle Grundsprache,
   * also ltr). Jedes Blatt von links nach rechts bleibt Zeichen für Zeichen und Pixel für Pixel. Gebaut 28.11.2026,
   * bestätigt 29.11.2026 (R15-09).
   */
  legendeZeilenweise: true,
} as const
