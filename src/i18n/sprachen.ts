// Die Sprachen der App mit allem, was sich ohne Katalog über sie sagen lässt – an EINER Stelle (Plan Sprachen vom
// 28.11.2026, docs/plan-sprachen.md §1.1, Auslegung A-1). Rein: kein Vue, keine Kataloge, kein Speicher. Darauf greifen
// domain/, config/, betrieb/ und kern.ts zu, ohne die Oberfläche zu laden.
//
// Hier stehen ALLE zwölf Sprachen (Nationen der UIM-WM Formula Future 2025, dazu Irisch auf Wunsch des Nutzers vom
// 28.11.2026: „Bei Irland nimm bitte auch Irisch“), auch solche, die noch keinen Katalog haben: Welche Sprache die
// Oberfläche wirklich spricht, sagt LOCALES in kern.ts. Die Daten werden früher gebraucht als die Kataloge – Zahlformen
// und Datum lassen sich prüfen, die Ländererkennung (A-15) kennt die Namen der Staaten in allen Sprachen.
//
// Die Auslegungen zu den Sprachen stehen unten in SPRACH_ANNAHMEN (Muster BETRIEB_ANNAHMEN). Was der Nutzer noch nicht
// gesehen hat, trägt „noch zu bestätigen“ (docs/entscheidungen.md „Offen“). Die Werte, die der Code liest, sind dort
// umstellbar; die übrigen Einträge halten fest, wie der Code gebaut ist.

/** Kategorien von Intl.PluralRules (CLDR) – nur ganze Zahlen kommen in den Folgen vor. */
export type PluralKategorie = 'zero' | 'one' | 'two' | 'few' | 'many' | 'other'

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
}

/**
 * Alle Sprachen in der Folge der Sprachwahl (A-20): Deutsch, English, dann nach Eigennamen. Auch die Ländererkennung
 * fragt in dieser Folge (de, en vor den neuen, A-15).
 */
export const SPRACH_CODES = ['de', 'en', 'cs', 'et', 'ga', 'hr', 'lv', 'lt', 'hu', 'pl', 'sk', 'fi'] as const

export type SprachCode = (typeof SPRACH_CODES)[number]

export function istSprachCode(wert: unknown): wert is SprachCode {
  return (SPRACH_CODES as readonly unknown[]).includes(wert)
}

// Zahlformen geprüft mit Intl.PluralRules (Node 26, ganze Zahlen 0–1000, 28.11.2026). Bruchzahlen haben in cs, sk, lt
// `many`, in pl `other` – dafür gilt die letzte Form (A-2). Datum nach Vorschlag SP-04 (punkt bzw. iso), Irisch iso wie
// Englisch (Irland liest sonst TT/MM/JJJJ). Alles 28.11.2026, noch zu bestätigen (Nachtrag des Plans).
const EINS_SONST = ['one', 'other'] as const
const EINS_WENIGE_SONST = ['one', 'few', 'other'] as const

export const SPRACHDATEN: Record<SprachCode, SprachDaten> = {
  de: { endonym: 'Deutsch', staat: 'DE', dezimal: ',', datum: 'punkt', plural: EINS_SONST },
  en: { endonym: 'English', staat: 'GB', dezimal: '.', datum: 'iso', plural: EINS_SONST },
  cs: { endonym: 'Čeština', staat: 'CZ', dezimal: ',', datum: 'punkt', plural: EINS_WENIGE_SONST },
  et: { endonym: 'Eesti', staat: 'EE', dezimal: ',', datum: 'punkt', plural: EINS_SONST },
  // Irisch: fünf Formen – 1 one, 2 two, 3–6 few, 7–10 many, 0 und ab 11 other.
  ga: { endonym: 'Gaeilge', staat: 'IE', dezimal: '.', datum: 'iso', plural: ['one', 'two', 'few', 'many', 'other'] },
  hr: { endonym: 'Hrvatski', staat: 'HR', dezimal: ',', datum: 'punkt', plural: EINS_WENIGE_SONST },
  // Lettisch: `zero` gilt für 0 und für 10–20 (auch 30, 40 …), `one` für 1, 21, 31 …
  lv: { endonym: 'Latviešu', staat: 'LV', dezimal: ',', datum: 'punkt', plural: ['zero', 'one', 'other'] },
  // Litauisch schreibt ohnehin ISO; Ungarisch das Jahr zuerst.
  lt: { endonym: 'Lietuvių', staat: 'LT', dezimal: ',', datum: 'iso', plural: EINS_WENIGE_SONST },
  // Ungarisch: Nach einer Zahl steht das Nomen in der Einzahl – beide Formen sind dann meist gleich.
  hu: { endonym: 'Magyar', staat: 'HU', dezimal: ',', datum: 'iso', plural: EINS_SONST },
  // Polnisch: `many` statt `other` für ganze Zahlen (5 startujących, 12, 25 …), `few` für 2–4, 22–24 …
  pl: { endonym: 'Polski', staat: 'PL', dezimal: ',', datum: 'punkt', plural: ['one', 'few', 'many'] },
  sk: { endonym: 'Slovenčina', staat: 'SK', dezimal: ',', datum: 'punkt', plural: EINS_WENIGE_SONST },
  fi: { endonym: 'Suomi', staat: 'FI', dezimal: ',', datum: 'punkt', plural: EINS_SONST },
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

export const SPRACH_ANNAHMEN = {
  /**
   * (A-1) Drei Module: `i18n/sprachen.ts` (diese Datei: Daten aller zwölf Sprachen, rein), `i18n/kern.ts` (Kataloge,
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
   * „2026-11-27 14:32“. 28.11.2026, noch zu bestätigen.
   */
  zeitstempelMitKomma: ['de'] as readonly SprachCode[],
  /**
   * (A-5) Dezimalzeichen aus SPRACHDATEN[id].dezimal über `dezimalzeichen` (oben) – Komma in allen neuen Sprachen
   * außer Irisch, Punkt in en und ga. Seit Scheibe A2 lesen es alle Stellen, die vorher zwischen de und en
   * unterschieden: lib/ergebnisText.ts (Zeiten, Punkte, Roh-Eingabe der Erfassung), domain/gewicht.ts gewichtText (alle
   * Listen, Verwiegung, Steg-Gerät), components/wkr/texte.ts `dezimal` (Zeit-Tasten, Uhr, „Zuletzt“). Gespeichert wird
   * weiter immer mit Komma bzw. als Zahl. UIM-Listen bleiben englisch und schreiben deshalb weiter einen Punkt.
   * 28.11.2026, noch zu bestätigen.
   */
  dezimalAusSprachdaten: true,
  /**
   * (A-4) Datum lesen (lib/datum.ts liesDatum) – in jeder Oberfläche dieselben Schreibweisen, unabhängig von der
   * Sprache: wie bisher JJJJ-MM-TT, TT.MM.JJJJ (auch mit Leerzeichen nach den Punkten, cs/sk „1. 12. 2019“) und
   * TT/MM/JJJJ; neu ein Punkt am Ende (hr/lv „01.12.2019.“) und das Jahr zuerst mit Punkten (hu „2019. 12. 01.“ –
   * steht das Jahr vorn, ist die Folge nie mehrdeutig). Ein Schrägstrich heißt weiter immer Tag zuerst, „2019/12/01“
   * bleibt unbekannt. Warum für alle: Eine Meldeliste aus einem anderen Land wird eingefügt, ohne dass jemand die
   * Oberfläche umstellt. 28.11.2026, noch zu bestätigen.
   */
  datumLesenAllerSprachen: true,
  /**
   * (A-13) Geschlecht und Excel: Eigene Kürzel hat nur Deutsch (M, W, D, k. A., domain/geschlecht.ts EIGENE_KUERZEL);
   * jede andere Sprache schreibt die englischen M, F, D, n/a – auf Listen, im Starter-Reiter und im Excel-Export
   * (import/tsv.ts formatStartersTsv). Eigene Buchstaben kippten den Import, der Deutsch und Englisch liest: litauisch
   * „M“ = moteris (Frau), ungarisch „F“ = férfi (Mann). Die Köpfe der Excel-Datei bleiben deutsch, wie der Import sie
   * liest; keine fremden Köpfe oder Aliase – eine Datei liest sich überall wieder ein. 28.11.2026, noch zu bestätigen.
   */
  geschlechtUndExcelOhneEigeneKuerzel: true,
  /**
   * (A-19) Dateinamen (persistenz/backup.ts slug): ł → l und đ → d – die einzigen Buchstaben der zwölf Sprachen, die
   * sich nicht in Grundbuchstabe und Akzent zerlegen und sonst zu „-“ würden („Łódź“ → „lodz“). ß → ss wie bisher.
   * 28.11.2026, noch zu bestätigen.
   */
  dateinamenOhneSonderzeichen: true,
  /**
   * (A-6) Rückfall fehlender Texte: tIn/tnIn fragen die Sprache, dann diese Kette, dann steht der Schlüssel da. Englisch
   * zuerst, weil es unter UIM die Sprache des Regelwerks ist: Ein Loch auf einer tschechischen Tafel zeigt Englisch,
   * nicht Deutsch. Eine unbekannte Sprache (Gerät mit älterem Programm bekommt eine neue Tafel-Sprache) fällt ebenso
   * zurück: catalogOf wirft nie, geraete/geraet.ts setzt eine unbekannte `sicht.sprache` auf die erste Sprache der
   * Kette – vorher blieben Tafel und Zuschauerliste dann leer. Die Kataloge selbst sind vollständig (A-24); der
   * Rückfall ist nur ein Netz für auseinanderlaufende Fassungen. 28.11.2026, noch zu bestätigen.
   */
  rueckfall: ['en', 'de'] as const,
  /**
   * (SP-09, zu A-6) Sprache der Oberfläche ohne gespeicherte Wahl: die erste Browsersprache mit Katalog, sonst diese –
   * Englisch statt wie bisher Deutsch, weil bei einer WM Geräte aus vielen Ländern kommen (ein italienisches Handy
   * versteht Englisch eher). Eine gespeicherte Wahl geht wie bisher vor. 28.11.2026, noch zu bestätigen.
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
   * 28.11.2026, noch zu bestätigen.
   */
  folgeDerSprachwahl: true,
  /**
   * (SP-10) Geräte ohne Store (`#/sehen`, `#/koppeln`, `#/geraet`, `#/uebung`) haben eine kleine Sprachwahl
   * (LocaleSelect `geraet`): in der Leiste unten, bei den Meldungen ohne Leiste und über der Wahl der Übung – vorher galt
   * dort nur die Browsersprache. Sie stellt nur die Oberfläche des Geräts (wie der Kopf am Bedienrechner, gemerkt im
   * Browser des Geräts), nie die Sprache der Tafel, der Zuschauerliste oder der WKR-Maske: Die kommen mit der Sicht
   * bzw. aus „Mehr → Sprache“ (L5). 28.11.2026, noch zu bestätigen.
   */
  geraeteMitSprachwahl: true,
  /**
   * (A-7) Adressen (`#/listen/wkr`, `#/lists/race-officials`): Eigene Wörter haben nur de und en (lib/adressen.ts
   * ADRESSEN). Jede weitere Sprache schreibt die englischen – abgeleitet über adressTabelle, nicht abgeschrieben –, und
   * gelesen wird jede. Warum: Links reisen zwischen den Nationen, die Wörter bleiben ASCII und lassen sich abtippen, und
   * es entsteht keine Mehrdeutigkeit (ein tschechisches „listy“ neben dem deutschen „listen“). Lese- und Koppel-Links
   * sind ohnehin in jeder Sprache gleich (sehen, koppeln, geraet, uebung). 28.11.2026, noch zu bestätigen.
   */
  adressenEnglischAbgeleitet: true,
  /**
   * (A-8) Anleitung („Anleitung auf GitHub“ in der Fußzeile, lib/build.ts anleitungUrl): die README der
   * Oberflächensprache, abgeleitet aus ihrer Kennung – `README.<id>.md` auf master (en wie bisher README.en.md). Nur die
   * Sprache hier hat die README auf der Startseite des Repositorys (`#readme`). Eine Sprache lässt sich damit erst mit
   * ihrer README eintragen: App.test.ts prüft die Datei je Sprache mit Katalog. 28.11.2026, noch zu bestätigen.
   */
  readmeStartseite: 'de' as SprachCode,
  /**
   * (A-14) Sortierung: Was der Reducer und die reinen Listen sortieren (lib/reihenfolge.ts, domain/startnumbers.ts,
   * lib/pokal.ts, domain/gewicht.ts, lib/starterlisten.ts), vergleicht fest nach Deutsch (`Intl.Collator('de')`,
   * `localeCompare(…, 'de')`) – nie nach der Oberfläche: Sonst stünden dieselben Starter in zwei Fenstern oder auf
   * zwei Geräten verschieden, und eine Sicherung ergäbe je nach Sprache eine andere Folge. Nur Sortierungen, die bloß
   * die Oberfläche zeigt, folgen ihrer Sprache, z. B. die Knöpfe des Team-Filters der Zuschauerliste nach
   * `sicht.sprache` (components/zuschauer/ZuschauerListe.vue). So gebaut, Scheibe A4 hält es nur fest (Plan §1.8).
   * 28.11.2026, noch zu bestätigen.
   */
  sortierungImReducerDeutsch: true,
  /**
   * (A-15) Ländererkennung über alle zwölf SPRACH_CODES, unabhängig von den Katalogen (LOCALES): domain/flaggen.ts
   * staatMap (Flagge) und domain/kuerzel.ts defaultMap (Kürzel) fragen die Namen der Staaten in jeder Sprache beim
   * Browser (domain/staaten.ts staatNameVomBrowser), in der Folge von SPRACH_CODES – de und en vor den neuen, der erste
   * Name gewinnt. Warum alle: Eine tschechische Mannschaft trägt sich als „Česko“ ein, auch wenn die Veranstaltung
   * deutsch läuft. Geprüft: Über alle zwölf Sprachen fällt kein Name zweier Staaten zusammen (flaggen.test.ts). Dazu,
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
   * wie bisher mit dem Code. 28.11.2026, noch zu bestätigen.
   */
  herkunftWieEingetragen: ['de'] as readonly SprachCode[],
  /**
   * (A-24) Jeder Katalog ist vollständig: Jeder Teil `<id>/<bereich>.ts` prüft seine Schlüssel per
   * `satisfies Record<keyof typeof de, string>` gegen den deutschen Teil (vue-tsc), teile.test.ts prüft JEDEN Ordner
   * unter src/i18n/ (auch einen noch nicht eingetragenen) auf Dateien, Schlüssel, Platzhalter und Zahl der Formen;
   * i18n.test.ts die eingetragenen Kataloge. Jeder neue Text kommt künftig in alle Sprachen mit Katalog (SP-11).
   * 28.11.2026, noch zu bestätigen.
   */
  katalogeVollstaendig: true,
  /**
   * (A-9, SP-02) Zweisprachig gibt es nur Paare „X + English“, X zuerst (wie bisher „de+en“) – für jede Landessprache X
   * eines, nie zwei Landessprachen zusammen. Der Nutzer am 28.11.2026: „Jeweils immer Landessprache/Englisch. Nicht
   * Landessprache A mit Landessprache B.“ Gilt überall, wo es Zweisprachigkeit gibt: WKR-Bögen und Legende (Typ
   * Sprache in types/bogen.ts, config/sprache.ts SPRACHEN: zwölf Sprachen und elf Paare, auch „ga+en“), künftig Tafel
   * und Gerät. Ein Paar heißt „Čeština + English“ (sprachName), kurz „CS+EN“. Der Wert ist die zweite Sprache jedes
   * Paars. Entschieden vom Nutzer 28.11.2026; Folge und Kurzform noch zu bestätigen.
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
   * Re-run“ (die einzige sichtbare Änderung der Scheibe A5 für Deutsch und Englisch). 28.11.2026, noch zu bestätigen.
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
   * und Englisch ändert sich nichts: Die DM spricht nur Deutsch, die UIM beide. 28.11.2026, noch zu bestätigen.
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
   * (state/migrate.ts alteWkrSprachen) übernehmen sie nur, wenn das Regelwerk sie anbietet. 28.11.2026, noch zu
   * bestätigen.
   */
  wahlNurWennAngeboten: true,
  /**
   * (SP-06) Eine Sprache der Anzeigetafel für alle Geräte – Tafel am Bedienrechner, Lese-Links, Zuschauerliste und die
   * Titel der Listen in der Start-Freigabe –, keine je Gerät. Zur Wahl (views/SettingsView.vue, lib/listensprache.ts
   * tafelSprachen): „wie die Listen“ (Vorgabe, BETRIEB_ANNAHMEN.spracheVorgabe), jede Einzelsprache, die das Regelwerk
   * anbietet, und unter jedem Regelwerk die Sprachen hier – Englisch für Gäste, auch bei der DM. Unter der DM bleibt es
   * damit bei „wie die Listen / Deutsch / English“, unter UIM kommen mit Phase B alle zwölf. Nur Sprachen mit Katalog
   * (kern.ts LOCALES): Die Texte der Tafel kommen aus ihm. Keine Paare: Die Tafel wird aus der Entfernung gelesen,
   * „Tor 1 / Gate 1“ verdoppelte jede Zeile, und zweisprachig war sie nie. Gespeichert wird jede Sprache aus SPRACH_CODES
   * (state/reducer/betrieb.ts normalisiereAnzeige) – ob sie gilt, entscheidet erst betrieb/sicht.ts anzeigeSprache
   * (Rückfall A-17); die Sicht trägt darum immer eine Sprache mit Katalog, `sv` bleibt. 28.11.2026, noch zu bestätigen.
   */
  tafelImmer: ['en'] as readonly SprachCode[],
  /**
   * (A-18) Eigene Aufbauten: Der Assistent fragt weiter nur den englischen Titel (`titelEn`, „Englischer Name“); auf
   * Listen jeder weiteren Sprache gilt für eine frei benannte Position die Kette `rueckfall` (Englisch, sonst
   * Deutsch). EN_TITEL_FEHLT bleibt ein Hinweis und nur für Englisch; für die übrigen Sprachen meldet die Prüfung bei
   * frei benannten Positionen nichts (`own.issue.EN_TITEL_FEHLT` sagt seit Scheibe A5 „auf Listen in anderen
   * Sprachen“ statt „auf englischen Listen“). 28.11.2026, noch zu bestätigen.
   */
  eigeneNurEnglischerTitel: true,
  /**
   * (A-16) WKR-Gerät nach „Weg B“ (Plan §3.2, Scheibe A7): Die Maske gibt es in jeder Sprache, die das Regelwerk
   * anbietet; übersetzt wird auf dem Gerät (wkr/sprache.ts sichtInSprache), die Sicht trägt dafür Regelwerk und
   * Beschriftung statt einer zweiten Sprache. Fassungen nach Plan §3.3: Listen-Sicht `lv` 15, Sicht `sv` 10. Im
   * Einzelnen WKR_ANNAHMEN SG1–SG6 (wkr/annahmen.ts). 28.11.2026, noch zu bestätigen.
   */
  maskeAufDemGeraet: true,
  /**
   * (A-21) Übung der WKR-Maske: Sprache = Gerätesprache (Oberfläche des Geräts), wenn das Regelwerk sie hat, sonst die
   * des Regelwerks; Vorgabe-Regelwerk der Wahl nach ihr – Deutsch → DM, sonst UIM, abgeleitet ohne Vergleich mit einer
   * festen Sprache (wkr/uebung.ts uebungsRegelwerk: zuerst das Regelwerk, dessen Listen in ihr stehen, dann eines, das
   * sie anbietet, dann die Kette `rueckfall`). Für eine englische Oberfläche heißt das neu: Die Übung beginnt bei der
   * UIM, nicht mehr bei der DM. WKR_ANNAHMEN SG5. 28.11.2026, noch zu bestätigen.
   */
  uebungInGeraetesprache: true,
  /**
   * (A-22) Stil der Übersetzungen: förmliche bzw. unpersönliche Anrede, Knöpfe nach der Gewohnheit der Plattform,
   * Anführungszeichen der Sprache; unübersetzt bleiben Codes und Disq.-Buchstaben (A, B, …, X), die Bojen-Kürzel,
   * „Dolphin“, „Start“ und „Dummy“ der Listen, „O.O.D.“, IOC-Kürzel, Eigennamen, Lizenznamen, URLs und Platzhalter.
   * Die Stilregeln je Sprache stehen ab Phase B0 im Glossar (src/i18n/glossar.yaml, nicht gebündelt). Was unübersetzt
   * bleibt, zählt seit Scheibe A8 beim Prüfen nicht als Kopie: i18n/pruefung.ts GLEICH_IN_ALLEN_SPRACHEN, EINHEITEN und
   * einzelne Großbuchstaben (Codes); höchstens KOPIEN_HOECHSTENS (5 %) der übrigen Texte dürfen wörtlich wie Deutsch
   * oder Englisch bleiben (i18n.test.ts je Sprachordner). 28.11.2026, noch zu bestätigen.
   */
  stilDerUebersetzung: true,
  /**
   * (A-23) Silbentrennung: `hyphens: auto` mit dem `lang` der Sprache, in der ein Text steht – nur an Fließtext und
   * Knopfbeschriftungen der WKR-Maske (styles/wkr-geraet.css `.wkr-geraet`, `lang` aus WkrGeraet.vue), nie an Zahlen
   * und Codes (Silbentrennung trennt keine Ziffern). `lang` tragen seit Scheibe A3 die Seite (i18n/index.ts setLocale,
   * auf Tafel, Zuschauerliste und Gerät die Sprache der Sicht), die Anzeigetafel und die Einträge der Sprachwahl –
   * Vorlesen und Trennung richten sich danach. Gedruckte Bögen tragen noch kein eigenes `lang`; das kommt, sobald ein
   * Bogen in einer Sprache mit langen Zusammensetzungen gedruckt wird (Phase B/C, Bilder prüfen). 28.11.2026, noch zu
   * bestätigen.
   */
  silbentrennungMitLang: true,
} as const
