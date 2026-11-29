# src/i18n – Texte der Oberfläche und der Listen

`de.ts`/`en.ts` (künftig jedes `<id>.ts`) setzen nur die Bereichsdateien aus `<id>/` zusammen. Vier Module (Plan
Sprachen 28.11.2026, docs/plan-sprachen.md, Scheiben A1 und A8; Auslegungen A-x in SPRACH_ANNAHMEN, seit 29.11.2026
fast alle bestätigt (Runde 15, „Bestätigt 29.11.2026 (R15-xx)“) – offen nur A-1, A-2, A-10, A-12, A-15, RTL5, die Folge
der Wahlen des Code-Aushangs und der Laufzettel, „keine Paare“ der Laufzettel):

- `sprachen.ts` – rein, ohne Kataloge: SPRACH_CODES (alle dreizehn: de, en, cs, et, ga, hr, lv, lt, hu, pl, sk, fi, ar –
  in der Folge der Sprachwahl, A-20, Arabisch hinter den lateinischen RTL6), SprachCode, istSprachCode, SPRACHDATEN je
  Sprache {endonym, staat, dezimal, datum punkt|iso, plural = Folge der Zahlformen, richtung ltr|rtl (Scheibe A9),
  schrift Latin|Arabic (Scheibe B1, Unicode-Script, für pruefung.ts)},
  sprachDatenVon(id) (unbekannt → Rückfall-Sprache, nie undefined),
  sprachName(sprache) (A-20, Scheibe A3: Eigenname, ein Paar „Čeština + English“ – die EINE Stelle für Sprachnamen),
  dezimalzeichen(sprache) (A-5, die EINE Stelle für Komma/Punkt – hier, damit domain/ es ohne Kataloge nimmt),
  SPRACH_ANNAHMEN (A-1…A-15, A-17…A-20, A-24, SP-06, SP-07, SP-09, SP-10, seit Scheibe A6 `wahlNurWennAngeboten`
  (Plan §2.1) und `tafelImmer` (SP-06, liest lib/listensprache.ts tafelSprachen); `readmeStartseite` liest lib/build.ts,
  `herkunftWieEingetragen` lib/origin.ts, seit Scheibe A5 `paareMit` (A-9) und `ablage` {grund de, inline en} (A-10)
  config/sprache.ts und config/validate.ts; seit Scheibe A7 `maskeAufDemGeraet` (A-16, WKR-Gerät nach Weg B, im
  Einzelnen wkr/annahmen.ts SG1–SG6) und `uebungInGeraetesprache` (A-21, wkr/uebung.ts uebungsRegelwerk); seit Scheibe
  A8 `stilDerUebersetzung` (A-22, was unübersetzt bleibt → pruefung.ts) und `silbentrennungMitLang` (A-23) – damit
  stehen A-1 … A-24 alle da; seit Scheibe A9 RTL1–RTL10, unten „Schreibrichtung“; seit Scheibe B2 `codesAushangVorgabe`
  (SP-01: Aushang der Codes in einer Landessprache wählbar, Nutzer 28.11.2026 – liest state/reducer/listen.ts und
  emptyState; Texte listopt.codes.sprache* in listenoptionen.ts); seit 29.11.2026 `laufzettelVorgabe` (R15-01: Laufzettel
  ohne Wahl in der Sprache der Oberfläche, wählbar jede Einzelsprache, keine Paare – Texte listopt.runsheet.sprache*)).
  Hier steht eine Sprache schon, bevor
  es ihren Katalog gibt. Seit Scheibe A9 (28.11.2026) auch: richtungVon(sprache) (Paar → erster Teil, die EINE Quelle
  für `dir`), mitRtlTeil, BIDI_ISOLIERT/bidiIsoliert (FSI … PDI), wertImText(sprache, wert) (ein Code/eine Zeit im
  Satz: rtl isoliert, sonst unverändert – RTL9), RICHTUNGS_MARKE/zeileInRichtung(sprache, zeile) (LRM/RLM vor einer
  Zeile, gelesen mit `unicode-bidi: plaintext` – Hinweise der Legende, RTL10), intlZahlKennung (`-u-nu-latn`, RTL3).
- `kern.ts` – rein (kein Vue, kein Speicher): LOCALES = Sprachen MIT Katalog (seit Scheibe B4 alle dreizehn) → Locale ⊂ SprachCode,
  isLocale, catalogOf(id) (unbekannt → englischer Katalog, wirft nie), RUECKFALL_SPRACHE, tIn/tnIn (Kette Sprache → en →
  de → Schlüssel, SPRACH_ANNAHMEN.rueckfall; nehmen seit Scheibe A5 jeden SprachCode, auch ohne Katalog),
  waehleForm(folge, intlId, n) (Intl.PluralRules, Bruch → letzte Form, ohne Intl oder ohne die Sprache darin –
  supportedLocalesOf, sonst nähme Intl still die Regeln der Umgebung – 1 = one, sonst other),
  formatDateIn/formatDateTimeIn/geburtsdatumAufListe (nehmen jeden SprachCode),
  texteIn (Listensprache), MessageKey/Catalog/Params. Wer nicht die Oberfläche ist (betrieb/sicht.ts, meldungen.ts,
  geraete/geraet.ts, config/sprache.ts), importiert von HIER.
- `index.ts` – nur das Reaktive: locale, setLocale, t()/tn(), formatDate/formatDateTime der Oberfläche, initialLocale
  (gespeicherte Wahl → Browsersprache mit Katalog, ganzer Sprach-Subtag – „fil-PH“ ist nie fi – → en, SP-09),
  spracheDerSeite(sprache) (seit Scheibe A9 die EINE Stelle für `<html lang dir>`, auch für AnzeigeApp/ZuschauerApp/
  GeraetApp); reicht kern.ts und sprachen.ts weiter (`../i18n`).
- `pruefung.ts` (Scheibe A8, 28.11.2026) – rein, ohne Importe außer Typen (läuft auch unter `node`): die Regeln, nach
  denen Übersetzungen geprüft werden, an EINER Stelle – pruefeKatalog (Pflicht; Schrift je Sprache über `schrift`, seit
  B1 – fremdeZeichen erlaubt die Schrift der Sprache und immer Latein, Ziffern nur 0–9), kopien/KOPIEN_HOECHSTENS (5 %),
  GLEICH_IN_ALLEN_SPRACHEN/EINHEITEN (zählen nicht als Kopie), SCHRIFT_AUSNAHMEN (Σ), für den Bericht zuLang/
  laengenGrenze/KURZ_SCHLUESSEL, uneinheitlich, glossarLuecken (längerer Begriff geht vor, Kurzform gilt wie der
  Stamm) und glossarBegriffe (Glossar → Suchliste je Sprache). Leser: i18n.test.ts, glossar.test.ts und
  scripts/sprachen-bericht.ts.
- `glossar/` (Scheibe B0, 28.11.2026) – KEINE Sprache und nie gebündelt (nur YAML, keine .ts; kein Import, kein Glob –
  glossar.test.ts wacht): `begriffe.yaml` = die Begriffe der Übersetzungen einmal für alle Sprachen (id, de, en,
  formen, kurzEn, erklaerung, beleg Rulebook/Organisation/Bedienung, kurz, unuebersetzt; Format im Kopf der Datei),
  `<id>.yaml` je Sprache `stil` (Stilregeln, frei), `seite` (Texte der Glossar-Seite und des README-Hinweises in der
  Landessprache, 29.11.2026) und `begriffe.<id>: { text, stamm, kurz, hinweis }`; daneben die ERZEUGTEN Seiten `<id>.md`
  (glossarSeite.ts + scripts/glossar-seiten.ts, `npm run glossar:seiten`; Englisch aus `erklaerungEn`, nie Deutsch).

Nicht hier: Regelwerk-/Positionstexte (config/*.yaml, config/i18n/<id>.yaml). Die festen Texte der Bögen und der
Legende dagegen schon (seit Scheibe A5, A-11: Bereich `bogen.*`, zusammengesetzt in config/sprache.ts bogenText/
bogenTexte – zweisprachig je Teil „Nr. / No.“, Rundennamen über `parallel.round.*`).

## Je Sprache, nie „de oder en“ (Scheibe A2, 28.11.2026)

- Was je Sprache verschieden ist, kommt aus SPRACHDATEN: Komma/Punkt über `dezimalzeichen` (lib/ergebnisText.ts,
  domain/gewicht.ts gewichtText, components/wkr/texte.ts `dezimal`), Datum über `datum` (kern.ts, components/betrieb/
  texte.ts uhrzeitText), Zahlformen über `plural`. Sprachlisten aus SPRACH_CODES (alle) bzw. LOCALES (mit Katalog).
- Namen und Flaggen der Sprachen (Scheibe A3, 28.11.2026): nie im Katalog (die Schlüssel `listopt.language.de|en|de+en`
  und `wkr.geraet.sprache.de|en` sind weg), sondern sprachName/SPRACHDATEN `endonym` – LocaleSelect (Kopf; Geräte
  mit `geraet`, SP-10), SettingsView, WkrEinteilung, WkrMehr, config/sprache.ts SPRACHEN; Flagge components/LocaleFlag.vue
  über SPRACHDATEN `staat` aus flaggen/bilder.ts. Adressen (lib/adressen.ts adressTabelle, A-7) und Anleitung (lib/build.ts
  anleitungUrl, A-8) leiten sich aus der Kennung ab – eine neue Sprache in LOCALES braucht dort nichts, nur ihre README.
- Rein und ohne Vue (domain/, import/, config/) nimmt `../i18n/sprachen` und den Typ SprachCode – so lassen sich die
  neuen Sprachen schon vor ihrem Katalog prüfen (gewichtText(…, 'cs'), geschlechtKuerzel(…, 'lt')).
- Geschlecht (domain/geschlecht.ts) und Excel-Export (import/tsv.ts): eigene Kürzel nur Deutsch (EIGENE_KUERZEL), jede
  andere Sprache die englischen, Köpfe bleiben deutsch (A-13).
- Länder (Scheibe A4, 28.11.2026): Erkennung (domain/flaggen.ts staatMap, domain/kuerzel.ts defaultMap) über ALLE
  SPRACH_CODES, nicht LOCALES (A-15) – Namen vom Browser über domain/staaten.ts staatNameVomBrowser (nur Sprachen, die
  er hat), Eigennamen der dreizehn Staaten fest in STAAT_NAMEN (die VAE arabisch, RTL5). Namen der Staaten (flaggenName): feste nur de/en
  (STAAT_NAMEN_FEST_STELLE), sonst Browser, sonst SPRACH_ANNAHMEN.rueckfall; Tafel und Listen übersetzen außer in
  `herkunftWieEingetragen` (SP-07, lib/origin.ts). Eine neue Sprache in SPRACH_CODES braucht ihren Eigennamen in
  STAAT_NAMEN (flaggen.test.ts prüft es).
- Schreibrichtung (Scheibe A9, 28.11.2026, SPRACH_ANNAHMEN RTL1–RTL10, Nutzer: WM 2027 in Fujairah): `dir` nur über
  richtungVon – an der Seite (spracheDerSeite), an Tafel/Zuschauerliste (`sicht.sprache`), am WKR-Gerät (Maskensprache,
  WkrGeraet und `.wkr-spalte`), an jeder Seite einer Liste/eines Bogens (Listensprache: ListenDokument, BogenSeite,
  BogenRueckseite). NIE gespiegelt (fest `dir="ltr"`, Liste in components/richtung.test.ts NIE_GESPIEGELT, RTL2):
  Parcours-Zeichnungen, Tor-/Bojen-Spalten (Bogen-Tabelle, ErfassungTabelle, WkrTabelle), Maske nach Blick (WkrBojen,
  WkrWegUmschalter, Bojen-Zeilen der Ortswahl in WkrDisqOrt, Steg-Teile nebeneinander), Racecourse A/B auf der Tafel, Ziffernblöcke, Zeiten, jede Ziffern-Eingabe
  (`inputmode` decimal/numeric), Startnummern, QR-Codes. Paare mit rtl-Teil („ar+en“): jeder Teil in Bidi-Isolierung
  (config/sprache.ts paar, lib/parcoursNachweis.ts; RTL4) – Paare von links nach rechts bleiben Zeichen für Zeichen.
  Ziffern immer 0–9: Intl-Formate nur mit intlZahlKennung (RTL3, Wächter richtung.test.ts). Arabische Staatennamen:
  domain/flaggen.ts flaggenSchluessel (RTL5).
  Teil 2 (Sichtprüfung mit Probe-Katalog, 28.11.2026): CSS logisch, `:dir(rtl)` wo es keine logische Form gibt,
  `.pfeil-richtung` für Pfeile in Vorlagen, nie um ‹ › « » (Unicode spiegelt sie selbst, RTL7); Hand der WKR-Maske
  physisch (RTL8); Werte im Satz über wertImText – Gerät und Bedienrechner –, hinter einem Bogen-Paar config/sprache.ts
  wertAnhaengen (RTL9); Hinweise der Legende Zeile für Zeile in der Richtung ihrer Quelle (zeileInRichtung, RTL10).
  Für Phase B: Pfeile in Katalogtexten („← Back“, „Betrieb → Geräte“, „▶ ◀“) schreibt die arabische Übersetzung in
  ihrer Leserichtung – Unicode spiegelt sie nicht.
- Wächter `zweisprachig.test.ts`: durchsucht src/ (ohne Tests) nach `=== 'de'`, `!== 'en'`, `'de' | 'en'`,
  `['de', 'en']` …; erlaubt nur AUSNAHMEN (je Datei die genaue Zeilenzahl und ein Grund). Die Scheiben A3–A7 haben ihre
  Stellen umgestellt und gestrichen, seit A8 gibt es kein `bis` (vorgemerkte Stelle) mehr: eine neue Stelle wird
  umgestellt oder begründet eingetragen. Bleibend heute nur kern.ts geburtsdatumAufListe (Regel 960 Pkt. 3.7). Was
  „Wortlaut der YAML“ und „Englisch inline“ ist, steht als Wert in SPRACH_ANNAHMEN.ablage (config/sprache.ts
  GRUNDSPRACHE/INLINE_SPRACHE) – nie als Vergleich mit 'de'/'en'.

## Welcher Präfix in welcher Datei (jeder Sprachordner gleich geschnitten)

| Datei | Präfixe | Stichworte |
|---|---|---|
| allgemein.ts | app, nav, common, date, licences, settings, theme | Kopf/Fuß, Reiter, Datum, Lizenzen, Darstellung |
| veranstaltung.ts | event, demo, crew | Veranstaltung, Beispieldaten, Besetzung |
| starter.ts | starters, import, lock, weigh | Starter, Excel, Sperre des Starterfelds, Verwiegung |
| verzahnung.ts | numbers, running, vz, boats, parcours | Startnummern, laufende Nummern, Verzahnung, Boote |
| parallel.ts | parallel | Parallelslalom |
| erfassung.ts | capture, entries, scan | Erfassung, Verlust erfasster Werte, Scan |
| wertung.ts | individual, notScored, results, scoring, cup | Einzelwertung, nicht werten, Wertungslisten, Streichläufe, Mannschaft |
| listen.ts | lists, runsheet, booklet | Reiter „Listen“, Laufzettel, Druckdatei |
| listenoptionen.ts | wkr, preview, sheet, listopt, origin, short | WKR-Einteilung, Beispielansicht, Listenoptionen, Herkunft, Kürzel |
| aufbauten.ts | own, assist | eigene Aufbauten, Aufbau-Assistent |
| verlauf.ts | offline, files, history, backup | Offline/Update, Dateien, Verlauf, Zurücksetzen |
| betrieb.ts | betrieb, anzeige, meldung, zuschauer | Start-Freigabe und Startliste (Oberfläche, `betrieb.liste.*`), Anzeigetafel (Sprache der Tafel, tIn; Wartezeiten `anzeige.zeit.*`), Meldungsarten, Meldungsvorlagen (`meldung.vorlage.<id>` Tafel-Sprache, `….titel`/`meldung.gruppe.*` Oberfläche), Zuschauerliste (`zuschauer.*`, Tafel-Sprache); E4 Parallelslalom: `….runde`-Fassungen (texte.ts tBereich), `anzeige.parallel/racecourse/versuch`; E6 Gerätebetrieb `geraete.*` (Oberfläche: Betrieb → Geräte, `geraete.lage.*`, `geraete.fehler.<code>` je Fehlercode aus geraete/transport/typen.ts, Gerät `geraete.sehen.*` in der Sprache des Geräts) |
| bogen.ts | bogen | Feste Texte der gedruckten WKR-Bögen und der A4-Legende (Scheibe A5, 28.11.2026, A-11): Nr., WKR, Klasse (nur das Wort), Lauf `{n}`, Parcours `{n}`, Seite (nur das Wort), Racecourse `{kennung}`, Am Tisch, `bogen.legende.*`, `bogen.disq`; Sprache des BOGENS über config/sprache.ts bogenText, nie t(); Belege zum Englischen in en/bogen.ts; Rundennamen NICHT hier (parallel.round.*) |
| wkrGeraet.ts | wkr.geraet (Unterpräfix) | WKR-Maske auf dem Handy (W3.3/W3.4: Abschluss, Ansicht, Probe; die Wahl der Übung `wkr.geraet.uebung.*` und der Verweis in GeraetFreigabe sprechen die Oberflächensprache, t()): Sprache der MASKE (die der Liste oder unter „Mehr“ gewählt, wkr/sprache.ts maskenSprache, seit Scheibe A7) über components/wkr/texte.ts useWkrText (tIn), nie t(); Unterpräfix von `wkr` – teile.test.ts UNTERPRAEFIXE |

## Text ergänzen (in JEDEM Katalog)

- Schlüssel `<präfix>.<name>` in `<id>/<datei>.ts` JEDES Sprachordners unter src/i18n/ (Datei laut Tabelle), am besten
  an derselben Stelle – eingetragen (= LOCALES) seit B4 alle dreizehn Ordner (eine künftige Sprache zählt schon vor dem Eintrag mit). Fehlt er
  in einem Teil, meldet es vue-tsc (`satisfies Record<keyof typeof de, string>`); jeder neue Text kommt in alle
  Sprachen (SP-11, A-24), übersetzt nach Glossar und Stilregeln (src/i18n/glossar/begriffe.yaml und <id>.yaml).
- Gleiche Platzhalter `{name}` in jeder Sprache; Zahlform in allen oder in keiner (tn(), `{n}`): so viele Formen,
  getrennt durch ` | `, wie SPRACHDATEN[id].plural Einträge hat, in dieser Folge (de/en/hu/et/fi „Einzahl | Mehrzahl“;
  cs/sk/hr/lt one|few|other, pl one|few|many, lv zero|one|other, ga one|two|few|many|other, ar
  zero|one|two|few|many|other). Unicode-NFC, Schrift der Sprache (SPRACHDATEN `schrift`) und Latein (Codes, Namen),
  Ziffern, Satzzeichen, Zeichen wie → ✓, Σ – Ziffern nur 0–9, auch im Arabischen (RTL3; seit Scheibe B1 geprüft).
- Englisch nach dem Rulebook (driver, race official, racecourse, attempt, re-run) – es ist die Vorlage jeder weiteren
  Übersetzung; auf Listen texteIn(), nicht t().
  „Display board“, „start release“, „operation“ sind vorläufig (Plan vom 16.11.2026) – das Rulebook hat kein Wort dafür.
  Einstellungen der Anzeigetafel: listopt.anzeige.*, der Startfolge: listopt.betrieb.* (listenoptionen.ts, auch Am/Vor
  Steg und Startabstände), des Gerätebetriebs: listopt.geraete.* (Server); Reiter nav.betrieb (allgemein.ts),
  Unterreiter betrieb.reiter.*. Vorsteg = „pontoon entry“. Ein neuer Fehlercode des Transports braucht
  `geraete.fehler.<code>` in jeder Sprache (sonst schlägt vue-tsc an der Vorlage fehl).
- Kein Sprachname als Schlüssel (sprachName, A-20); Sätze nennen nie genau zwei Sprachen („deutsch, englisch,
  zweisprachig“), sondern sagen es allgemein („jede Sprache des Regelwerks, auch zweisprachig mit Englisch“).
- Neuer Präfix: in genau eine Datei, Tabelle nachtragen (ein Unterpräfix wie `wkr.geraet` mit eigener Datei braucht
  einen Eintrag in teile.test.ts UNTERPRAEFIXE). Neuer Bereich: Datei in jedem Sprachordner, in de.ts, en.ts (jedes
  `<id>.ts`) einhängen.
- Prüfen: `npx vue-tsc -b` (jeder Teil gegen den deutschen: fehlende/überzählige Schlüssel; im Code benutzte, fehlende
  Schlüssel), `npx vitest run src/i18n src/betrieb/meldungen` und `npm run sprachen:bericht` (siehe „Prüfwerkzeuge“).

## Prüfwerkzeuge (Scheibe A8, 28.11.2026)

Alle prüfen JEDEN Ordner `<id>/` – über `import.meta.glob` bzw. das Dateisystem, nicht über LOCALES –, also auch eine
Übersetzung, die noch nicht eingetragen ist (Phase B: Ein Paket ist fertig, wenn es hier grün ist).

- `i18n.test.ts` – je Ordner pruefeKatalog: jeder Schlüssel von de/, keiner zu viel, nicht leer, dieselben Platzhalter,
  Zahl der Formen = SPRACHDATEN[id].plural, NFC, Schrift nach SPRACHDATEN `schrift`, Ziffern 0–9; Kopien: höchstens KOPIEN_HOECHSTENS (5 %) der zu
  übersetzenden Texte wörtlich wie de/ oder en/ (Platzhalter, Einheiten, Codes und GLEICH_IN_ALLEN_SPRACHEN zählen
  nicht; en/ nur gegen de/). Dazu: jede Sprache aus LOCALES ist genau ihr Ordner (`<id>.ts` setzt alle Teile
  zusammen), waehleForm, Intl-Kategorien 0…1000 ⊂ Folge, Rückfall, Datum je Form.
- `teile.test.ts` – nur der Zuschnitt: jeder Ordner heißt nach einer Sprache, dieselben Dateien und Schlüssel je Teil
  wie de/, jeder Präfix in genau einem Teil.
- `pruefung.test.ts` – die Regeln an gebauten Katalogen (angenommenes Tschechisch mit drei Formen, zerlegtes „č“,
  kyrillisches „с“, Kopien knapp über/unter der Grenze, Länge, Glossar).
- `zweisprachig.test.ts` – Wächter gegen „de oder en“ (oben).
- `richtung.test.ts` (Scheibe A9) – `<html lang dir>` nur über spracheDerSeite, Ziffern 0–9 (jeder Intl-Aufruf, der
  Zahlen schreibt, mit intlZahlKennung); `../components/richtung.test.ts` – je Komponente `dir="ltr"` bzw. `:dir` nach
  der Sprache (Vorlage über vue/compiler-sfc) und gezeichnet (Bogen, Tafel, Zuschauerliste, ListenDokument mit „ar“).
- `../betrieb/meldungen.test.ts` – Meldungsvorlagen jeder Sprache mit Katalog (LOCALES) und jedes Ordners mit einem
  60 Zeichen langen Veranstaltungsnamen ≤ MELDUNG_MAX (fi, hu, et werden hier zuerst knapp).
- `../doku.test.ts` – README je Sprache mit Katalog (README.md bzw. README.<id>.md), Sprachleisten (READMEs seit B1:
  alle dreizehn Eigennamen in der Folge der Sprachwahl, verlinkt nur die eingetragenen, die eigene ohne Link), übrige Doku in de und en, jedes verlinkte Bild da
  und ≤ 250 KB, jeder relative Verweis führt zu einer Datei, docs/bilder/<id>/ mit denselben Dateinamen (Doku-Sprachen
  alle, jede andere genau die Bilder der README), kein Bild ungenutzt.
- `scripts/sprachen-bericht.ts` (`npm run sprachen:bericht [-- <id> … --alle]`, warnt nur, Node ohne Bundler) – je
  Ordner außer en/: Pflichtbefunde, alle Kopien zum Nachsehen, Kurztexte über max(1,5 × en, en + 6) (KURZ_SCHLUESSEL:
  nav, Reiter, results.col, individual.col, short, bogen, Knöpfe der WKR-Maske ≤ 16 Zeichen; dazu `texte` aus
  config/i18n/<id>.yaml), Lücken gegen das Glossar, derselbe englische Text verschieden übersetzt.
- Glossar `glossar/` (B0, 28.11.2026; nicht gebündelt, Format im Kopf von begriffe.yaml): Der Bericht meldet Schlüssel
  (Kataloge und `texte` aus config/i18n/<id>.yaml), deren englischer Text `en` oder eine der `formen` enthält (ganzes
  Wort; ein längerer Begriff geht vor), deren Übersetzung aber weder `stamm` (ohne: `text`) noch `kurz` aus
  glossar/<id>.yaml; ein Begriff mit `unuebersetzt` muss wörtlich bleiben. Deutsch prüft er nicht gegen das Glossar.
- `glossar.test.ts` – Aufbau von begriffe.yaml (Pflichtfelder, id ascii, Beleg, jedes englische Suchwort in genau
  einem Begriff) und jeder glossar/<id>.yaml (Sprache aus SPRACHDATEN außer de/en, Block `stil`, jeder übersetzte
  Begriff da, keine unbekannte id, `kurz` wo verlangt, Stamm im Text, NFC); dazu: kein Modul lädt den Ordner.

## Neue Sprache eintragen (Phase B des Plans, docs/plan-sprachen.md B1/B4)

1. Daten: SPRACHDATEN in sprachen.ts hat alle dreizehn schon (Eigenname, Flagge, Komma/Punkt, Datum, Folge der
   Zahlformen, Schreibrichtung). Eine vierzehnte Sprache käme zuerst dorthin (SPRACH_CODES in der Folge der Sprachwahl,
   i18n.test.ts prüft die Folge gegen Intl.Collator – lateinische Schrift – und die Zahlformen gegen Intl.PluralRules,
   die Richtung gegen Intl.Locale) und braucht den Eigennamen ihres Staates in domain/staaten.ts STAAT_NAMEN, ihr „und“
   in domain/flaggen.ts BINDEWOERTER (flaggen.test.ts) – eine andere Schrift dazu in flaggenSchluessel (wie Arabisch,
   RTL5) und ihre Schrift in SPRACHDATEN `schrift` (Name der Unicode-Eigenschaft Script; pruefung.ts SCHRIFT – heute
   Latin und Arabic, seit Scheibe B1).
2. Katalog ohne Eintrag: Ordner `<id>/` mit denselben Dateien wie de/, jeder Teil wie en/ (`import type de from
   '../de/<datei>'` … `satisfies Record<keyof typeof de, string>`), Kommentare mit Belegen aus en/ übernehmen; Zahlformen
   in der Folge SPRACHDATEN[id].plural; Datumsmuster `date.pattern` in der Sprache (z. B. cs `DD.MM.RRRR`).
3. Prüfen, solange nichts eingetragen ist: `npx vue-tsc -b`, `npx vitest run src/i18n src/betrieb/meldungen`,
   `npm run sprachen:bericht -- <id>` – und den Bericht abarbeiten (Länge, Glossar, Uneinheitliches, Kopien).
4. Regelwerk und Positionen: `config/i18n/<id>.yaml` mit `uebersetzungen.<id>` (texte, hinweise, bezeichnungen, menue,
   regelwerke.uim-2026 nach Code; Format im Kopf von config/i18n/en.yaml), dann `<id>` in config/aufbauten.yaml
   `sprachen` und in regelwerke/uim-2026.yaml `sprachen` (nur UIM; die DM bleibt deutsch). validate.test.ts meldet jede
   Lücke als MISSING_TEXT, regelwerke.test.ts nachziehen. Die Paare „<id>+en“ entstehen von selbst (A-9).
5. README: `README.<id>.md` im Wurzelordner – kurz wie README.en.md; den Hinweis „maschinell übersetzt, vorläufig“ in
   Landessprache und Englisch mit Links auf die Issue-Vorlage `.github/ISSUE_TEMPLATE/uebersetzung.yml` (SP-12, nur
   englisch; eine neue Sprache kommt dort in die Auswahl) und auf die Glossar-Seite setzt `npm run glossar:seiten`
   (Block `seite` in glossar/<id>.yaml, Nutzer 29.11.2026: nie Deutsch; beim ersten Mal ersetzt es die Zeile mit dem
   Link aufs Formular), „Mehr lesen“ auf docs/en/ (SP-03); erste Zeile die Sprachleiste (alle dreizehn
   Eigennamen, verlinkt die eingetragenen, die eigene ohne Link); Bilder bis Phase C aus docs/bilder/en/ (dieselben
   Dateinamen wie README.md). Eine Sprache von rechts nach links (ar): die Sprachleiste bleibt davor, der Text steht in
   `<div dir="rtl" lang="<id>">` … `</div>` mit Leerzeilen davor und danach (sonst rendert GitHub kein Markdown darin);
   Code, URLs, Pfade und Links mit Pfad als Text in `<span dir="ltr">…</span>` – ein Schrägstrich am Ende sprang sonst
   an den Anfang („/docs“). Die Zeile über die Sprachen der Oberfläche in JEDER README nachziehen.
6. Eintragen: `<id>.ts` wie en.ts (Teile zusammensetzen, Typ Catalog) und ein Eintrag in kern.ts LOCALES (Folge wie
   SPRACH_CODES). Dann in JEDER README den Link der neuen Sprache in der Sprachleiste setzen (doku.test.ts),
   SICHT_FASSUNG in betrieb/sicht.ts um eins erhöhen (neue Werte von `sicht.sprache`, Plan §3.3; samt types/betrieb.ts
   `sv` und der `sv`-Erwartungen in betrieb/sicht.test.ts, betrieb/wiederholung.test.ts, wkr/sicht.test.ts
   „Fassungen“). Seit B1 rechnen die Tests, die unter UIM einmal genau de/en erwarteten, aus dem Regelwerk bzw. LOCALES
   (config/regelwerke.test.ts „Sprachen“: UIM = LOCALES, views/SettingsView.test.ts „Sprache wie die Listen“,
   wkr/sprache.test.ts „DM nur Deutsch, UIM …“, views/Listenoptionen.test.ts „Sprache der Bögen“ – nicht angeboten =
   erstes Paar aus SPRACH_CODES, das die UIM noch nicht hat) – sie laufen ohne Änderung mit. Eine Sprache OHNE Katalog spielen Tests
   nur mit `'xx'` (bekommt nie einen) bzw. über `SPRACH_CODES.filter((c) => !isLocale(c))` – nie mit einer echten
   Kennung (Prüfbefund 28.11.2026: elf Tests nahmen `'cs'` dafür und wären beim Eintragen gebrochen; umgestellt in
   i18n.test.ts, config/sprache.test.ts, lib/bogen.test.ts, wkr/uebung.test.ts, wkr/sprache.test.ts,
   components/wkr/WkrStarterKarte.test.ts). Vor dem Eintragen prüfen: `grep -rn "'<id>'" src --include='*.test.ts'`.
7. Von selbst kommen dann: Sprachwahl im Kopf und auf Geräten (Eigenname, Flagge), Adressen (englische Wörter, A-7),
   Anleitung (README.<id>.md, A-8), Tafel- und Zuschauersprache unter UIM (SP-06), WKR-Einteilung „<ID>“ und
   „<ID>+EN“, „Mehr → Sprache“ am WKR-Gerät mit übersetzten Codes (A-16).
8. Probebilder (Scheibe B1, 28.11.2026), nicht ins Repo: eigener `npx vite --port <p> --strictPort` und headless
   Chromium über CDP (`--force-device-scale-factor=1`), Stand über Beispieldaten (UIM, Herkunft Land), dann je Sprache
   `alcatraz:ui-locale` setzen: Reiter Starter (1280), Übung `#/uebung` am Handy 390 × 844 (Bojen-Liste „Tore 1/3/5“
   mit Knöpfen, Steg mit Codes), Anzeigetafel `#/anzeige` (Tafel-Sprache, nach „Lauf beginnen“), WKR-Bogen „<id>+en“
   (Einteilung → Sprache). Gerätebetrieb nie öffnen. Ansehen: Überlauf (scrollWidth, Knöpfe), Trennung mitten im Wort
   in den Fußknöpfen, Nummern allein in einer Zeile, Richtung (rtl: gespiegelt, was spricht; ltr, was am Parcours
   hängt), deutsche/englische Reste. Ein Wort zu lang → kürzere Übersetzung; geht es nicht kürzer, CSS – und dann
   prüfen, dass de/en Zeichen für Zeichen gleich bleiben (Muster styles/bogen.css `text-wrap: balance`). Allgemeine
   Erkenntnisse in JEDES glossar/<id>.yaml (`stil.probebilder`), eigene der Sprache als `stil.probebilder<Id>`.
9. Zum Schluss `npm run check` und `npm run build:all`; die Bündelgröße gegen Risiko 7.1 des Plans messen (SP-16).
