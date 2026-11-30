# Alcatraz – Projektkarte

Statische Browser-App ohne eigenen Server, die die Excel-Auswertung für Motorbootslalom (Schlauchbootslalom) ersetzt:
Starter, Verzahnung, Verwiegung, WKR-Bögen, Laufzettel, Erfassung, Wertungs-, Einzel- und Mannschaftswertung, Druck;
am Wettkampftag Start-Freigabe, Anzeigetafel im zweiten Fenster, Startliste mit Wartezeiten und Zuschauerliste,
unter UIM auch für den Parallelslalom (Plan zur Übernahme der Tafel, 16.11.2026: E1–E4); E5–E7 = Gerätebetrieb:
Anzeigetafel und Zuschauerliste über Lese-Links (QR) auf anderen Geräten, Start-Freigabe vom gekoppelten Handy (E7),
verschlüsselt über einen fremden ntfy-Server.
Regelwerke: DM-Reglement (`dm-2027` seit 29.11.2026, `dm-2026` wählbar; neue Veranstaltung: deutsche Oberfläche DM 2027, sonst UIM, A-25) und UIM Regel 960 „Formula Future“ (`uim-2026`, mit Parallelslalom).
Sprachen: Oberfläche und Listen deutsch und englisch; elf weitere (Nationen der UIM-WM, dazu Irisch und Arabisch für
die WM 2027 in Fujairah) nach docs/plan-sprachen.md – Phase A (gebaut 28.11.2026): alles für N Sprachen, SPRACHDATEN
aller dreizehn, Kataloge erst in B; Scheibe A9: Schreibrichtung von rechts nach links vorbereitet (Feste Regeln).
Daten nur im Browser (localStorage + IndexedDB-Verlauf, Sicherung als Datei); GitHub Pages oder eine HTML-Datei.
Einzige Ausnahme: der bewusst eingeschaltete Gerätebetrieb (Betrieb → Geräte) – dann gehen Startnummer, Name nach
der öffentlichen Namensregel, Herkunft, Klasse, Startfolge und Meldungen verschlüsselt über den ntfy-Server (dazu nur
Ausgleichsgewicht und Co-Piloten mit Namen an die Steg-Liste und Abmeldungen gefahrener Starter an die Start-Freigabe,
geraete/CLAUDE.md); ohne Einschalten keine Verbindung (src/main.geraete.test.ts).

Technik: Vue 3 `<script setup lang="ts">`, TypeScript strict, Vite 7, Vitest + happy-dom, js-yaml; tweetnacl (geraete/).
Kein Router- und kein Store-Paket: Hash-Router `lib/router.ts`, eigener reiner Reducer `state/reducer.ts`.

## Befehle

```sh
npx vitest run src/lib/ergebnis src/lib/pokal   # gezielt: Pfadteile filtern; -t "Name" für einen Test
npm run test:geaendert                          # Tests zu nicht committeten Änderungen (vitest --changed)
npx vue-tsc -b                                  # Typen + im Code benutzte, in de.ts fehlende Schlüssel
npx vitest run src/i18n                         # je Sprachordner: Schlüssel, Platzhalter, Zahlformen, NFC, Schrift, Kopien; Wächter „de oder en“
npm run sprachen:bericht -- cs                  # Übersetzung durchsehen: Länge, Glossar, Uneinheitliches, Kopien (warnt nur; ohne Argument alle außer en)
npm run glossar:seiten                          # Glossar-Seiten src/i18n/glossar/<id>.md + Hinweis in README.<id>.md aus den YAML-Dateien
npx vitest run src/doku                         # README je Sprache, Sprachleisten, Bilder ≤ 250 KB, docs/bilder/<id>/ gleiche Namen
npx vitest run src/config/kurzform -u           # Snapshot nach gewollter Positionsänderung erneuern
npm run test:leise                              # volle Suite, nur Fehler + Zahlen – erst am Ende
npm run check                                   # vue-tsc + alle Tests (der Hook: dasselbe mit --reporter=minimal)
npm run build:all                               # dist/ (Pages, mit sw.js) und dist-single/ (eine Datei)
npm run dev:https                               # Handy-Test im WLAN mit HTTPS (selbst signiert; Wake Lock), docs/technik.md
```

Volle Suite: rund 230 Testdateien, etwa 3,5 min (28.11.2026: 205 s). Geänderte package.json/vite.config.ts lassen test:geaendert alles laufen.
Wackel-Tests (2 in GeraetWkr, `it.skipIf(WACKELTESTS_AUS)`, testHilfen.ts): mit `CI` aus, außer `ALCATRAZ_WACKELTESTS=1`
(GitHub: Actions → CI → Run workflow → Haken; deploy.yml nie); lokal und im Hook laufen sie (docs/technik.md „Tests“).
Mit CLAUDECODE/AI_AGENT gibt Vitest knapp aus wie test:leise. CI (.github/workflows/ci.yml): check + build:all, Node 24.

## Ordnerkarte (* = eigene CLAUDE.md im Ordner, wird beim Lesen dort geladen)

```
src/types.ts, types/  Sammelpunkt (SCHEMA_VERSION = 1, welcher Typ wo); types/zustand (AppState), starter, planung, wertung, einstellungen, bogen (SheetDef), wkr
src/main.ts, App.vue  Wurzel nach Adresse; Store anlegen, Offline starten; Kopf, Reiter (lib/adressen.ts VIEWS), Banner, Fuß
src/AnzeigeApp.vue    Wurzel der Anzeigetafel `#/anzeige[/<bereich>]`: Nur-Lese-Store, ohne Kopf/Scanner/Offline
src/ZuschauerApp.vue  Wurzel der Zuschauerliste `#/zuschauer[/<bereich>]` (E3): ebenso, liest nur sichtZuschauer
src/GeraetApp.vue     Wurzel eines Geräts `#/sehen/<paket>` (E6), `#/koppeln/<paket>`/`#/geraet` (E7), `#/uebung` (W3.4): OHNE Store
src/state/       *    Store, reiner Reducer (reducer.ts: Einstieg, Sperren; reducer/<bereich>.ts: die Actions), migrate(), Tor 5, zweiter Speicher
src/persistenz/       localStorage-Text, IndexedDB, Dateien Sicherung/Vorlage/Starter (backup.ts)
src/config/      *    YAML: Regelwerke, Aufbauten, Positionen, Laufzettel; configFor() löst auf; validate.ts
src/lib/         *    reine Logik: Wertung, Parallelslalom, Pokal, Bögen, Listen, Laufzettel, QR, Verlauf, Offline
src/betrieb/     *    Betrieb am Wettkampftag, rein: Folge (abgeleitet), Lage, Schritte, Sicht, Prognose, BETRIEB_ANNAHMEN
src/wkr/         *    Digitale WKR-Erfassung (W1–W5), rein: Listen (auch ohne Lauf am Tisch), Zeile prüfen, Schlange, Übernahme, Sicht der Liste, Lage, Freigabe-Sicht, Maske, Bojen, Bild, Tabelle, Anordnung, Maskenwahl, Übung, WKR_ANNAHMEN
src/geraete/     *    Gerätebetrieb über ntfy (E5 Kern, E6 Lese-Links, E7 Koppeln, W1 WKR): transport/, Themen, Führung, Fensterbus, Ablage (gerätelokal), paket, host (Bedienfenster), geraet/gekoppelt/erfassen (Gerät)
src/components/  *    Blätter und Panels: bogen/, ergebnis/ (eigene Karte), pokal/, erfassung/, anzeige/, betrieb/, zuschauer/, wkr/ (Handy- und Pad-Maske)
src/views/       *    Reiter: Event, Starters, Weighing, Verzahnung(+Parallel), Lists, Betrieb, Erfassung, Settings
src/domain/           Klassen, Startnummern, Kürzel, Staaten, Flaggen, Gewicht, Geschlecht, Beispielstarter
src/planung/          Verzahnung, Boote, laufende Nummern, Parallelslalom: Paarung, Runden, Re-run
src/import/           Excel/TSV-Import und -Export der Starter, Zusammenführen, Klassenprüfung
src/i18n/        *    sprachen.ts (SPRACHDATEN aller dreizehn Sprachen samt Schreibrichtung, SPRACH_ANNAHMEN), kern.ts (LOCALES = mit Katalog, tIn/tnIn,
                      Datum), index.ts (t(), reaktiv), pruefung.ts (Prüfregeln der Übersetzungen); de.ts (Quelle aller Schlüssel),
                      en.ts: setzen <id>/ nach Bereichen zusammen; t()/tIn()/texteIn(); glossar/ (Begriffe, nie gebündelt)
src/data/             Beispieldaten: erfundene Namen; Clubs teils an reale angelehnt (in Bildern nie Herkunft „Verein“)
src/flaggen/          Flaggenbilder: Staaten aus country-flag-icons, Bundesländer als SVG (LIESMICH.md)
src/assets/parcours/  Parcours-SVGs (Klassen + Parallel.svg), nur per `npm run parcours:sync` (QUELLE.json, CC BY-NC-SA 4.0; Vertrag lib/parcoursVertrag.ts)
src/styles/           CSS; blatt.css einzige Quelle der Listenfarben (--blatt-*), print.css Seitenränder; anzeige.css (--anzeige-*), zuschauer.css, wkr-geraet.css (--wkr-*)
src/testHilfen.ts     nur Tests: wechsleRegelwerk (trotz Werten), knotenHaken (Regel-960-Knoten), Testlogos
scripts/              Offline-Speicher (sw.js), parcours-sync, sprachen-bericht (Übersetzungen, warnt nur), Warnfilter der Tests
docs/                 funktionen, parallelslalom, betrieb (Ablauf am Wettkampftag), feldtest (E8), technik, stand (.md) + en/ (Englisch); nur deutsch: entscheidungen, plan-*, vorschlag-*; bilder/<id>/ (README, Doku); README.<id>.md im Wurzelordner je Sprache
```

## Datenfluss

```
Komponente dispatch({ type, … })    IDs und Zufall (saat) entstehen VOR dem dispatch
 → state/store.ts dispatch          setzt action.zeit und Kennung; speichert nur, wenn next !== vorher
 → state/reducer.ts reducer()       rein; Sperren; Nachbearbeitung: Vorlaufplan, Tor 5, Abmeldungen, listenStand
 → AppState (reaktiv)               localStorage + IndexedDB-Verlauf (lib/verlauf.ts)
 → config/konfig.ts configFor()     YAML → aufgelöste Konfiguration je Regelwerk, Sprache, Beschriftung
 → lib/*                            wkrListen/bogen, ergebnis, parallelErgebnis/Stage, einzelwertung, pokal, laufzettel
 → components/**/…Blatt.vue         ListenDokument/BogenBlatt messen Zeilen, lib/seiten.ts bzw. lib/paging.ts teilen
 → views/ListsView.vue print()      window.print(); Bildschirmansicht = Druckansicht, jede Liste zählt ihre Seiten
Laden: persistenz/storage.ts bzw. backup.ts → state/migrate.ts migrate() → LOAD_STATE
```

## Wo ändere ich …

| Aufgabe | Stellen (Pfade ab src/) |
|---|---|
| Neue Einstellung (AppState) | types/zustand.ts → state/reducer/<bereich>.ts Action + case (emptyState: reducer/veranstaltung.ts), case-Zeile in reducer.ts → migrate.ts `stand` → SettingsView.vue |
| … Fortsetzung | i18n <id>/listenoptionen.ts (listopt.*); backup.ts nur bei Veranstaltungs-/Personendaten; lib/verlauf.ts ARTEN optional |
| … Sonderfälle | nur UIM: SettingsView `v-if="parallel"`, Muster parallelZebra; Wertung: lib/listenStand.ts WERTUNG |
| Bedientext | i18n/<id>/<bereich>.ts in JEDEM Sprachordner (eingetragen seit B4 alle dreizehn; Präfix → Datei: i18n/CLAUDE.md „Text ergänzen“); auf Listen useListenSprache()/texteIn(), nicht t() |
| Schreibrichtung (rtl, Arabisch; Scheibe A9, 28.11.2026): `dir`, nie gespiegelte Stellen, Bidi in Paaren, Ziffern 0–9 | i18n/sprachen.ts SPRACHDATEN `richtung`, richtungVon/mitRtlTeil/bidiIsoliert/zeileInRichtung/intlZahlKennung, SPRACH_ANNAHMEN RTL1–RTL10; i18n/index.ts spracheDerSeite (AnzeigeApp/ZuschauerApp/GeraetApp); `:dir` an AnzeigeTafel, ZuschauerListe, WkrGeraet (+ `.wkr-spalte`), ListenDokument, BogenSeite/BogenRueckseite, LaufzettelBlatt, CodesAushang; fest `dir="ltr"` laut components/CLAUDE.md „Fallen“; CSS logisch (margin-inline-*, inset-inline-*, text-align: start/end), was keine logische Form hat mit `:dir(rtl)`, Pfeile der Vorlagen `.pfeil-richtung` (styles/app.css, RTL7; nie um ‹ › « » – Unicode spiegelt sie selbst); Hand der WKR-Maske physisch (RTL8); Werte im Satz i18n wertImText, hinter einem Bogen-Paar config/sprache.ts wertAnhaengen (RTL9); Hinweise der Legende je Zeile in der Richtung ihrer Quelle (config/build.ts + styles/bogen.css `unicode-bidi: plaintext`, RTL10); config/sprache.ts paar + lib/parcoursNachweis.ts (FSI … PDI); domain/flaggen.ts flaggenSchluessel (arabische Namen); Tests components/richtung.test.ts (auch Wächter: Raster nach Blick, Pfeile), i18n/richtung.test.ts, config/sprache.test.ts „Bidi-Isolierung“, „Arabisch (RTL10)“ |
| Neue Sprache eintragen (Phase B, docs/plan-sprachen.md) | Schritt für Schritt: i18n/CLAUDE.md „Neue Sprache eintragen“ (SPRACHDATEN steht schon; Ordner <id>/ → Tests ohne Eintrag → config/i18n/<id>.yaml → README.<id>.md → <id>.ts + kern.ts LOCALES → Sprachleisten, `sv` → Probebilder, Erkenntnisse ins Glossar; Pilot B1 28.11.2026: cs, ar; B4 29.11.2026: die übrigen neun) |
| Übersetzung prüfen | i18n/pruefung.ts (Regeln an EINER Stelle) → i18n.test.ts je Ordner (Pflicht, Kopien ≤ KOPIEN_HOECHSTENS), scripts/sprachen-bericht.ts (Länge der Kurzschlüssel, Glossar src/i18n/glossar/ – begriffe.yaml + <id>.yaml, Test glossar.test.ts –, Uneinheitliches); Meldungsvorlagen ≤ MELDUNG_MAX betrieb/meldungen.test.ts je Ordner |
| Zahlform, Datum, Dezimalzeichen je Sprache | i18n/sprachen.ts SPRACHDATEN (`plural` = Folge der Formen im Katalog, `datum` punkt\|iso, `dezimal`) → kern.ts waehleForm/tnIn, formatDateIn/formatDateTimeIn, sprachen.ts dezimalzeichen (Nutzer: i18n/CLAUDE.md „Je Sprache“); Auslegungen SPRACH_ANNAHMEN (A-2 … A-5); Datum lesen lib/datum.ts liesDatum (A-4) |
| Sprachwahl, Sprachname, Flagge, Adressen, Anleitung | sprachen.ts sprachName/SPRACHDATEN.endonym/.staat (A-20), components/LocaleSelect.vue (`geraet` auf Geräten, SP-10), LocaleFlag.vue; lib/adressen.ts adressTabelle (A-7), lib/build.ts anleitungUrl (A-8) |
| Unterscheidung „de oder en“ gefunden (Wächter) | nie `=== 'de'`/`['de', 'en']`: Wert in SPRACHDATEN oder SPRACH_ANNAHMEN, Listen aus SPRACH_CODES/LOCALES; sonst begründet in i18n/zweisprachig.test.ts AUSNAHMEN (genaue Zeilenzahl) |
| Spaltenkopf Wertungsliste | i18n results.*, individual.col.* (<id>/wertung.ts); Fahrweg: config/kurzform.ts + ergebnisText SPALTEN |
| Spaltenfolge Wertungsliste | components/ergebnis/*Blatt.vue: colgroup, thead, tbody gleich ändern (+ `erg-gruppe`) |
| Spalte/Titel WKR-Bogen | config/aufbauten/gemeinsam+parallel.yaml `spalten[].label`; Tor-Spalten kurzform.ts FAHRWEG |
| … weitere Sprachen, feste Texte | config/i18n/<id>.yaml (Positionen nach deutschem Wortlaut, Regelwerk nach Code, A-10; en.yaml ohne Regelwerk – inline `en`); feste Bogen-/Legendentexte i18n `bogen.*` (<id>/bogen.ts) über config/sprache.ts bogenText/bogenTexte (A-11) |
| Disq-Buchstabe, Fehlercode | config/regelwerke/<id>.yaml `disqualifikationen`/`kataloge`; regelwerke.test.ts |
| Bojenzelle „5, J, D“ (Punkte + mehrere Disq., W4-12, R7-14 22.11.2026) | lib/disq.ts bojenZelle (EINE Schreibweise, Katalogfolge) + sanitizeBuoy (Abtippen), lib/scoring.ts bojenWert → {punkte, disq[]} (EINZIGER Leser); Gerät: wkr/maske.ts zellenAus/tippeBojenDisq (an/aus je Buchstabe), components/wkr/WkrDisqOrt.vue + WkrBild.vue (Mehrfachwahl, „Fertig“); Anzeige ErgebnisLaufBlatt fitZelle, erfassung.css `.erf-feld--boje-lang`; WKR_ANNAHMEN BZ1–BZ8, LISTEN_SICHT_FASSUNG |
| Läufe, Stichentscheid | Regelwerk-YAML `wertungslaeufe`/`stichentscheid`; lib/ergebnis.ts; STICH_KRITERIEN |
| Wertung Parallelslalom | lib/parallelErgebnis.ts PARALLEL_ANNAHMEN, parallelStage.ts; uim-2026.yaml |
| Runden nach dem Vorlauf: Verzahnung, „Alle Klassen weiter“ | planung/parallel.ts verzahne (auch Vorlauf), parallelRunden.ts verzahneRunde; lib/parallelStage.ts alleWeiter; state/reducer/parallel.ts (gebunden: erfasst ohne Abmelde-X/begonnen; rundenNeuGeordnet → Rückfrage); components/ParallelRunden.vue |
| Re-run: Wertung | lib/parallelErgebnis.ts qualifikation, mitWiederholung(en), rundenVermerke; „*“: durchWiederholung |
| Runde gedruckt (fest), „Druck lösen“ | AppState.parallelGedruckt; views/ListsView.vue `beforeprint` → PARALLEL_RUNDEN_GEDRUCKT; state/reducer/parallel.ts rundeGebunden; components/ParallelRunden.vue |
| Re-run: Runde, Name | planung/parallelRunden.ts rerunRunde/zerlegeRerun/rundenName (Bogen und Oberfläche lesen dieselben `parallel.round.*`, A-11; zweisprachig jede Sprache für sich); Runden pre/semi/small/final (lib/parallelSchluessel.ts PARALLEL_RUNDEN, Kleines Finale eigene Runde seit 21.11.2026) |
| Einzelwertung | lib/einzelwertung.ts EINZEL_FESTLEGUNGEN (Stichentscheid: letzte, dann vorletzte gefahrene Runde, gefahreneRunden, 24.11.2026; Liste zeigt sie in Klammern), lib/disziplinen.ts (nichtWerten) |
| Mannschaftswertung | config/einstellungen.yaml pokalPunkte; Regelwerk-YAML `pokal`; config/pokal.ts; lib/pokal.ts |
| Laufzettel-Schritte | config/einstellungen.yaml `laufzettel` (Regelwerk ersetzt je Schlüssel); lib/laufzettelText.ts |
| Laufzettel Parallelslalom | lib/parallelBogen.ts rundenZettel (Schritte nur auf A); ParallelLaufzettel.vue |
| Seiten der WKR-Bögen | lib/paging.ts, lib/bogen.ts bogenSeiten; Stand wkrZeilenJeSeite/wkrTeilenAb/wkrLeerzeilen* |
| Mehrere Klassen auf einem Bogen (Club): Blöcke oder Startfolge, Schraffur | AppState.wkrGemeinsamFolge (24.11.2026; SET_WKR_GEMEINSAM_FOLGE, SettingsView `wkr-gemeinsam-folge`, listopt.wkr.folge*) → lib/wkrListen.ts optionen (`klassenBloecke` bzw. `leerzeilenJeSeite` ohne Blöcke) → lib/bogen.ts bogenSeiten; Schraffur styles/bogen.css `td.bt-entfaellt` = Dummy (blatt.test.ts) |
| Seiten ausgleichen | lib/paging.ts gruppenSeiten/gruppenKapazitaet (Nutzer: bogen.ts, parallelBogen.ts) |
| Seiten der übrigen Listen | lib/seiten.ts listenSeiten (füllt auf, gleicht nicht aus; `gebunden`); ListenDokument.vue; mm ↔ CSS |
| Listenart unter „Listen“ | views/ListsView.vue KINDS; lib/adressen.ts; i18n lists.kind.* (<id>/listen.ts); lib/doppelseitig.ts |
| Sprache der WKR-Bögen | lib/listensprache.ts wkrSpracheFuer(stand, parcoursId, typeId) (gemerkte Wahl gilt nur, wenn angeboten), angeboteneSprachen/bietetAn/waehlbar (Einzelsprachen + Paare „X+en“ aus config/sprache.ts sprachenFuer); lib/konfig.ts useBogenKonfig; Rückfall Regelwerkssprache (A-17) |
| Beispielansicht der Bögen | components/WkrVorschau.vue (Name nur Anzeige); Parallel: lib/parallelBogen.ts musterRundenBoegen |
| Druckdatei | lib/druckdatei.ts DRUCKDATEI_TEILE/druckdateiFolge; components/DruckdateiListen.vue |
| Sprache des Code-Aushangs (Nutzer 28.11.2026, SP-01: „Englisch + Landesprache und nur in Landesprachen“) | AppState.codesSprache (`regelwerk` \| Sprache; SET_CODES_SPRACHE in state/reducer/listen.ts codesSpracheGueltig/-Wert, migrate) → lib/listensprache.ts codesSprachen (je Landessprache „L+en“, „L“)/codesSpracheFuer (Rückfall Regelwerkssprache) → lib/konfig.ts useCodesKonfig → components/CodesAushang.vue (auch in der Druckdatei; `data-sprache`, `dir`, `.lg-code` ltr, `.lg-quelle` nach dem letzten Teil); SettingsView `codes-sprache` (nur `waehlbar`), i18n listopt.codes.sprache*; rtl-Hinweise config/sprache.ts uebersetztBlock + styles/aushang.css (RTL10); SPRACH_ANNAHMEN.codesAushangVorgabe; Tests views/Listenoptionen.test.ts, SettingsView.test.ts, Druckdatei.test.ts |
| Sprache der Laufzettel (Nutzer 29.11.2026, R15-01: „in der default die UI Sprache … ansonsten auswählbar“) | AppState.laufzettelSprache (`oberflaeche` \| SprachCode; SET_LAUFZETTEL_SPRACHE in state/reducer/listen.ts laufzettelSpracheGueltig/-Wert, migrate) → lib/listensprache.ts laufzettelSprachen (Einzelsprachen des Regelwerks mit Katalog, keine Paare)/laufzettelSpracheFuer(stand, oberflaeche) (Wahl → Oberfläche, wenn angeboten → Regelwerkssprache) → lib/konfig.ts useLaufzettelKonfig (Namen, Schritte; Struktur weiter useKonfig) → LaufzettelListen/ParallelLaufzettel (texteIn) → LaufzettelBlatt `sprache`/`dir`; SettingsView `laufzettel-sprache` (nur `waehlbar`), i18n listopt.runsheet.sprache*; SPRACH_ANNAHMEN.laufzettelVorgabe; Druckdatei ohne Laufzettel; Tests views/Laufzettel.test.ts, ParallelListen.test.ts, SettingsView.test.ts, state/reducer.test.ts, migrate.test.ts |
| Neue Ansicht/Reiter | lib/adressen.ts VIEWS/ADRESSEN; App.vue `<main>`; i18n nav.* (<id>/allgemein.ts) |
| Länder, Kürzel, Flaggen | domain/staaten.ts (STAAT_NAMEN, staatNameVomBrowser), kuerzel.ts, flaggen.ts (Erkennung in allen SPRACH_CODES, A-15); flaggen/bilder.ts; YAML `laenderKuerzel`; Name auf Tafel/Listen in ihrer Sprache außer SPRACH_ANNAHMEN.herkunftWieEingetragen (lib/origin.ts, SP-07) |
| Starterfeld/Importspalte | types/starter.ts Starter → migrate.ts normalizeStarter → import/tsv.ts HEADER_ALIASES, Export |
| … Abgleich beim Import | import/starterMerge.ts FIELDS + Merge-Regel bei freiwilliger Spalte (Muster geschlecht) |
| Startnummern | domain/startnumbers.ts (parseClassNumber); YAML `startNrPraefix`; state/reducer/startnummern.ts assignStartNumbers |
| Reihenfolge im Starter-Reiter | lib/reihenfolge.ts (Spalten, stabil, mische; Stufen ↑ A→Z, ↓ Z→A, aus naechsteSortierung (S-01), SortierWahl mit Folge, 21.11.2026); ClassSection.vue, StartersView.vue; ORDER_/SHUFFLE_STARTERS in state/reducer/startnummern.ts |
| Ladebalken langer Listen (schrittweiser Aufbau) | lib/aufbau.ts useSchrittweise/AUFBAU (Messung im Kopfkommentar), components/AufbauBalken.vue; WkrListen/ParallelWkrListen `stand.fertig` → ListsView `imAufbau` (Knopf), Stapel `no-print` + `data-aufbau`; Tests aus über test-setup.ts setzeSchrittweise(false); i18n lists.aufbau.* |
| WKR-Bögen: Druckfolge (Position), Druck nach Modus | lib/wkrListen.ts WKR_DRUCKFOLGE (+ parallelBogen.ts); wkr/druck.ts (WKR_ANNAHMEN Z1–Z7) → components/wkrDruck.ts, WkrDigitalHinweis.vue |
| Gemeinsame WKR-Bögen mehrerer Klassen (Club immer, Meisterschaft auf Wunsch R11-03 26.11.2026), Papier sparen, Folge | lib/wkrListen.ts gemeinsameBoegen (EINE Stelle) + klassenGruppen/aufbauSignatur; AppState.wkrClubGemeinsam, wkrMeisterschaftGemeinsam (aus\|gleich\|alle), wkrGemeinsamFolge; SettingsView `wkr-meisterschaft-gemeinsam`; Laufzettel/Erfassung `jeParcours` = papierSparen |
| Druck erst nach Verzahnung | views/ListsView.vue vorVerzahnung → WkrListen/LaufzettelListen `druckGesperrt` (Stapel no-print) |
| Datumsfeld | components/DatumFeld.vue (Textfeld, `sofort` = Formular); lib/datum.ts liesDatum; Import: import/tsv.ts |
| Jahrgang passt nicht zur Klasse | import/klassenPruefung.ts (klassenFuerJahr, startendeJahrgaenge, pruefeKlassen); Vorschlag in ManualAddForm, ClassSection (MOVE_STARTER_TO_CLASS), ExcelPanel (klasseJeZeile); ständig in ClassSection (30.11.2026: `jahrgang-zahl`, Kasten `jahrgang` mit `jahrgang-verschieben`, Marke `data-jahrgang`) |
| Jahr ↔ Datum der Veranstaltung, Beispielstarter im Jahr (30.11.2026) | Datum bestimmt das Jahr: state/reducer/veranstaltung.ts SET_EVENT/SET_EVENT_DATUM → mitJahr (verschiebt Starter.beispiel um die Jahre, lib/datum.ts verschiebeJahre), migrate; EventView `event-jahr` gesperrt + `jahr-aus-datum`; Kennzeichen aus domain/generate.ts, IMPORT_STARTERS entfernt es |
| Starterlaubnis nach Geburtstag (DM C8, nur Warnung, 24.11.2026; zwei Stufen R11-02 26.11.2026) | Regelwerk-YAML `geburtstagsGrenzen` (schema → validate → catalog.ts); import/klassenPruefung.ts geburtstagsHinweise (alterAm, 29.02.; Stufe warnung/hinweis über geburtstagsArtMitDatum, Spannen 2/14 Tage NUR in GEBURTSTAG_FENSTER); Datum der Veranstaltung AppState.eventDatum (SET_EVENT_DATUM, EventView, lib/datum.ts istTag); Anzeige ClassSection (`geburtstag-*`, rot `--warnung`, `data-stufe`) |
| Querverweis mit Auswahl | lib/adressen.ts drittes Segment `wahl` → router.ts useReiter `beiWahl`, bleibt per `wahlFuerAdresse` (Muster: WeighingView → ListsView gewichtHerkunft) |
| Startnummern nach Westengröße, fehlende Westen | domain/startnrBereiche.ts (vergibKlasse, naechsteStartNr, verteileInBereichen); YAML `startNrBereiche` → config/catalog.ts startNrBereicheOf/startNrRegeln; AppState.startNrBereiche/fehlendeStartNr (state/reducer/startnummern.ts); components/StartNrBereichePanel.vue |
| Präfix E/D der Klasse E (seit 24.11.2026 auch DM) | AppState.dolphinPraefix (state/reducer/startnummern.ts) → config/catalog.ts startNrPraefixe; components/StartNumberPanel.vue; Bereiche folgen (domain/startnrBereiche.ts nummerMitPraefix, StartNrBereichePanel) |
| Herkunft der Veranstaltung | AppState.originMode, SET_ORIGIN_MODE (views/EventView.vue, state/reducer/veranstaltung.ts); Anzeige lib/origin.ts |
| Neues Regelwerk / neue Angabe | regelwerke/<id>.yaml + regelwerke.yaml; Angabe: schema → validate → build → catalog |
| Neuer Aufbau | config/aufbauten/<name>.yaml + aufbauten.yaml `dateien`; en.yaml; Snapshot erneuern |
| Co-Piloten: Ersatz, Gewicht, Ausgleichsgewicht (R11-07, 26.11.2026) | AppState.coPiloten/coPilotAusgleich (types/einstellungen.ts CoPiloten); lib/besetzung.ts, lib/ausgleich.ts coPilotAusgleichVon/coPilotZeilen; components/BesetzungPanel.vue, AusgleichListen.vue, TeamListen.vue; Wahl SettingsView `#gewichte` `co-pilot-ausgleich`; i18n crew.*, lists.coPilot*, listopt.coPilotAusgleich* |
| Beispieldaten | components/BeispieldatenPanel.vue (Herkunft generate.ts beispielHerkunft: wie Veranstaltung, Clubmeisterschaft keine; saat, Rückfragen); domain/generate.ts, data/*; Gesamtzahl (Vorschlag) und Zahl je Klasse (merke `beispiel.klassen` {art, gesamt, klassen, hand}): generate.ts BEISPIEL_STARTERZAHL, BEISPIEL_KLASSEN_ANTEILE, verteileAufKlassen(gesamt, klassen, fest) – Hand-Zahlen bleiben, „Zurücksetzen“ `beispiel-klassen-zuruecksetzen` (R7-51, BS3/BS4) |
| … Werte, Besetzung, Gewichte | lib/beispielwerte.ts; lib/beispieldaten.ts; Actions FILL_BEISPIEL* in state/reducer/erfassung.ts |
| … Boote, Co-Piloten (Beispiel) | data/boote.ts; lib/beispieldaten.ts beispielBoote/-CoPiloten, lib/besetzung.ts besetzungsKlassen/coPilotKlassen; Knöpfe lib/beispielBoote.ts (nur BeispieldatenPanel, 21.11.2026: Beispielwerte an EINER Stelle) |
| Sperre einer Action | state/reducer.ts VERZAHNUNG_ACTIONS / PLAN_ACTIONS / STARTERFELD_ACTIONS; klasseFest in reducer/starter.ts |
| Logos auf den Listen | lib/logo.ts (Grenzen, logoWert, Maße), lib/logoBild.ts (Verkleinern), lib/listenLogos.ts (useListenLogos); components/KopfLogos.vue in jedem Listenkopf, LogosPanel.vue; styles/logos.css |
| Offline, Update | scripts/offline-sw.js, scripts/offline-speicher.ts, lib/offline.ts, lib/update.ts |
| Verweis auf GitHub: Fußzeile „Anleitung auf GitHub“ (Ziel nach Oberflächensprache), Repository unter Lizenzen (24.11.2026) | lib/build.ts GITHUB_URL/anleitungUrl (README.<id>.md abgeleitet, deutsch `#readme`, A-8); App.vue `version-footer`, components/FremdeBestandteile.vue; i18n app.guide*, licences.programm; Tests App.test.ts, FremdeBestandteile.test.ts |
| Betrieb: Folge, Lauf beginnen, Nächster | betrieb/folge.ts (lage), state/reducer/betrieb.ts (BETRIEB_*); Auslegungen nur betrieb/annahmen.ts |
| … umstellen (zurückstellen, aussetzen, verschieben, einsteigen) | betrieb/schritte.ts (Schnappschuss, Abgleich, webeNeu); Actions in state/reducer/betrieb.ts |
| … was Tafel und Freigabe sehen | betrieb/sicht.ts sichtOeffentlich (EINE Stelle, Datenschutz; Form ändern → `sv`, sicht.test.ts) |
| Anzeigetafel: Aussehen, Schrift | components/anzeige/AnzeigeTafel.vue + AnzeigeBereich.vue, styles/anzeige.css (--anzeige-*), lib/fit.ts |
| … Fenster, Adresse, Rückfall file:// | AnzeigeApp.vue/ZuschauerApp.vue/GeraetApp.vue, main.ts (Wurzel), lib/adressen.ts VOLLBILDER/liesVollbild, lib/anzeigeFenster.ts; Vollbild/Mauszeiger lib/tafelFenster.ts |
| … Einstellung | SettingsView `#anzeigetafel`, `#betrieb` (Startfolge, Am/Vor Steg, Startabstände) → SET_ANZEIGE (normalisiereAnzeige); Texte listopt.anzeige.*, listopt.betrieb.*; Sprache der Tafel lib/listensprache.ts tafelSprachen (SP-06), Rückfall betrieb/sicht.ts anzeigeSprache (A-17) |
| Start-Freigabe (Bedienung) | views/BetriebView.vue, components/betrieb/ (StartFreigabe + BetriebsFolge, EinreihenListe, KlassenAussetzen, MeldungWahl, EinsteigenAb; texte.ts); i18n betrieb.* |
| Parcours-Ampel, „Durchs Start-Tor“, Auto-Modus (P-03; Zeit-Listen zählen seit R7-01) | wkr/liste.ts istParcoursListe, wkr/ampel.ts (parcoursAmpel, autoSchritt, laufLage), wkr/lage.ts durchfahrtVon; BETRIEB_DURCHFAHRT (state/reducer/betrieb.ts); Freigabe-Sicht fv 2 (wkr/freigabe.ts); Auto im Führungsfenster geraete/host.ts; components/betrieb/StartFreigabe.vue; Annahmen WKR_ANNAHMEN AM1–AM5/AM9/AM10, BETRIEB_ANNAHMEN AM6–AM8 |
| Wiederholung nach Ausfall (R11-11, 26.11.2026): Werte verwerfen, „Wiederholung offen“, von Hand einreihen; „Doch keine Wiederholung“ holt die Werte zurück (27.11.2026); auch im Parallelslalom, je Boot (R13-02, 27.11.2026) | state/reducer/erfassung.ts WIEDERHOLUNG_AUSFALL (Werte, wkrOhneVersuch in reducer/wkr.ts, gemerkt in WkrStand.verworfen) → reducer/betrieb.ts mitWiederholung, BETRIEB_EINREIHEN/ZEIGEN; WIEDERHOLUNG_AUFHEBEN (erfassung.ts) → betrieb.ts ohneWiederholung; GezeigterStart.abgebrochen + BereichBetrieb.wiederholung, betrieb/folge.ts lage `wiederholung`; Sicht sv 7 (`wiederholung`, Titel „· Wiederholung“), sv 8 `gefahren` in jeder Sicht (betrieb/folge.ts gefahreneStarts); Geräte-Kennung je Versuch wkr/versuch.ts (zeile.ts `versuch-abgebrochen`, WkrZeile.versuch, versuchVeraltetAuf: Vorsteg mit „Versuche nacheinander“ nie veraltet), Wiederholung auch in abgeschlossenem Punkt (wkr/schlange.ts rahmen); components/betrieb/AusfallWahl.vue, EinreihenListe `wiederholung`, ErfassungTabelle ↻; BETRIEB_ANNAHMEN WH1–WH10; Parallelslalom: Action `nur` (Boot), GezeigterStart.nur, betrieb/folge.ts abgebrochenAuf/wiederholtNur/gefahreneSeiten, Geräte je Racecourse wkr/versuch.ts listenSeite, AusfallWahl fragt die Boote, EINREIHEN nimmt planPartner mit, WHP1–WHP6; vom Freigabe-Handy (R13-01/R13-06, 27.11.2026): geraete/aufgaben.ts STARTFREIGABE_WIEDERHOLUNG/erlaubteWiederholung (betrieb/folge.ts ausfallGrund, Codes `nicht-gezeigt`/`abgemeldet`) → host.ts nimmAn, Abgemeldete über wkr/freigabe.ts `ausfallGesperrt` (fv 3), GeraetFreigabe.vue `wiederholen`/`aufheben`, WH11–WH13; gebunden an den gesehenen Versuch über `abbrueche` (SichtStart, Action, Code `konflikt`, WH14); ein Paar, dessen wiederholendes Boot nicht mehr fährt, entfällt (folge.ts faehrtNoch); Listen des anderen Racecourse über folge.ts giltAuf (Schlange, Ampel, „unterwegs“); Test betrieb/wiederholung.test.ts, wkr/wiederholung.test.ts, geraete/kopplung.test.ts, GeraetKoppeln.test.ts |
| Verspätete Starter (Lauf 1 am Ende von Lauf 2, Nutzer 29.11.2026): Zurückstellen/Einreihen, Gast wartet auf seinen Lauf, WKR-Gerät nach Abschluss → Vorschlag | betrieb/folge.ts lage (gastWartet), prognose.ts freieFolge (`offenZahl`); wkr/schlange.ts Gast/`zu` + abschluss.ts abgeschlossenSeit, imBoot, lage.ts Gast-Spalten (alle über BereichBetrieb.beginn = betrieb/folge.ts beginnVon/spaetereBeginne) (WkrMatrix gastTitel); geraete/erfassen.ts schicke (Punkt des Starts); BETRIEB_ANNAHMEN verspaeteteStarter/gastWartetAufSeinenBlock (VS1), WKR_ANNAHMEN VS2–VS4; Tests betrieb/verspaetet.test.ts, geraete/wkr.test.ts „Verspäteter Starter“; docs/betrieb.md „Verspätete Starter“ |
| Startliste, Wartezeiten („ca. in“, Zum Vorsteg) | betrieb/prognose.ts (Messung auf dem Stand, wartezeiten auf dem Bildschirm), components/betrieb/StartListe.vue, lib/uhr.ts; Vorgabe einstellungen.yaml `startabstaende` → config/catalog.ts startabstandOf |
| Zuschauerliste | betrieb/sicht.ts sichtZuschauer (Schlüssel-Test), components/zuschauer/ZuschauerListe.vue (Klassen- und Team-Filter, BETRIEB_ANNAHMEN.zuschauerTeamFilter; merke `dauerhaft`), styles/zuschauer.css; i18n zuschauer.* (Tafel-Sprache) |
| Parallelslalom im Betrieb (UIM) | betrieb/folge.ts parallelFolge (Ref aus fest.starts, leere Seite, `paar`), SichtStart.paar (sicht.ts), Schritte gesperrt/Paar als Einheit in state/reducer/betrieb.ts; AnzeigeBereich.vue (A/B); texte.ts tBereich (`….runde`-Texte) |
| Geräte: Nachrichten, Signatur, Leitung zu ntfy | geraete/transport/protokoll.ts (Arten, PROTOKOLL_FASSUNG), ntfy/wire.ts, ntfy/leitung.ts (NTFY_ZEITEN), ntfy/transport.ts (Host/Gerät); Tests mit ntfy/testNtfy.ts |
| … Themen, Vorgabe-Server | geraete/themen.ts (`NTFY_VORGABE` – einzige Stelle des Hostnamens) |
| … wo Raum/Schlüssel liegen | geraete/ablage.ts ABLAGE (`alcatraz.geraete.*`, `alcatraz.geraet.*`), nie AppState |
| … welches Fenster verbindet, wo Geräte-Actions angewandt werden | geraete/fuehrung.ts (Web Locks, Lease), geraete/fensterbus.ts (Schreibfenster, 1 s Rückfall) |
| … Bedienung (einschalten, Links, QR, erneuern, beenden, Verbindung) | components/betrieb/GeraeteRaum.vue (+ LeseLink.vue, GeraeteLage.vue), BetriebView `geraete`; Logik geraete/host.ts (useGeraeteHost); i18n geraete.* (betrieb.ts) |
| … Koppeln, Geräteliste (E7) | components/betrieb/GeraeteKoppeln.vue (QR = Hauptweg; Geräte-Code + Koppel-Link zugeklappt, BETRIEB_ANNAHMEN.koppelnWege), GeraeteListe.vue (Name, Bereiche, entziehen); host.ts gibCode/oeffneQr/setzeAufgaben/entziehe; Rechte geraete/aufgaben.ts (Positivliste) |
| … WKR-Liste einem Gerät zuweisen (W3.2) | components/betrieb/wkrListenWahl.ts (Listen, Titel, „Maske folgt“ über wkr/maske.ts listeMitMaske, istHandyName); GeraeteKoppeln.vue (merke `geraete.koppeln.liste`/`.teil`), GeraeteListe.vue (Teil, dazu, entfernen, ≤ LISTEN_JE_GERAET); WkrMatrix-Verweis `#/betrieb/geraete/<liste>` → BetriebView beiWahl; i18n geraete.koppeln.liste*, geraete.liste.liste* |
| … Start-Freigabe auf dem Handy (E7) | components/betrieb/GeraetFreigabe.vue (in GeraetApp für `#/koppeln`, `#/geraet`; StartFreigabe `nur-dieser`, Sperre bis Quittung); geraete/gekoppelt.ts; i18n geraete.freigabe.*, geraete.ablehnung.* |
| … Lese-Link, Gerät, Fassung (F7) | geraete/paket.ts (`#/sehen/<paket>`, leseLinkUrl, lib/build.ts PAGES_URL), geraete/geraet.ts, src/GeraetApp.vue; Selbst-Update lib/offline.ts holeNeueFassung |
| … Wake Lock, „Alle Geräte neu laden“, Kontingent (E8) | lib/wachBleiben.ts (GeraetApp-Hinweis `geraete.sehen.bildschirmKannAus`); host.ts ladeAlleNeu/neueFassung + geraet.ts NEULADEN_BEFEHL_GUELTIG_MS; geraete/kontingent.ts KONTINGENT; Oberfläche GeraeteRaum.vue; Bedienung docs/betrieb.md, Feldtest docs/feldtest.md |
| WKR-Maske „Bild“ (W5.2): Boje ↔ SVG-ID, Umschalter Hin/Rück/Rück 2, Parallel-Zeichnung (Parallel.svg = eine Bahn ohne Steg, IDs `A_…` aus dem Parcours-Repo, für A und B dieselbe – R9-05…07 23.11.2026; Schema nur Rückfall), Trefferkreise | wkr/bild.ts (BILD_BOJEN, bildTreffer, bildZiel, PARALLEL_BILD/parallelBildId, schemaParallel nur Rückfall, inlineSvg, schiebeAuseinander; innen/außen nur über config/kurzform.ts bildBojeId); components/wkr/WkrBild.vue (Einbau WkrMitte/WkrMaske `bildZuordnungJetzt`, WkrProbe, WkrUebung `uebung-maske`), Stile `.wkr-bild*` (--wkr-bild-*); Entwurf/Zellen nur wkr/maske.ts; Umschalter nur von Hand (BD4, R8-20); Parallel.svg: Sync scripts/parcours-sync.ts (Quelle ../Parcours dist/parallel/alcatraz_Parcours) + lib/parcoursVertrag.ts machParallel/parallelBefunde, PARALLEL_PFLICHT_IDS (BD8–BD10, Test lib/parcoursVertrag.test.ts); Parallel-WKR-Bögen: Zeichnung nur auf dem Fahrweg-Bogen über lib/parallelBogen.ts PARALLEL_BOGEN_BILD/parallelListeMitBild → BogenAuftrag.bild (lib/bogen.ts), vorn neben der Legende ohne Zeile weniger (`.bogen--bild-streifen` in styles/bogen.css, Test blatt.test.ts) (23.11.2026); Auslegungen BD1–BD10; Test wkr/bild.test.ts (alle Klassen-SVGs × Aufbauten × Klassen) |
| … Lage der Zeichnung nach Wahl („Automatisch“, Start/Ziel links/oben/rechts/unten seit R11-13 26.11.2026 – nie nach dem Steg; Parallel „Start …“), Ziffern aufrecht (24.11.2026) | wkr/bild.ts BildLage/BILD_LAGE_SEITE, wirksameDrehung `wahl` (vor Blick und Platz), aufrechtTransform; components/wkr/WkrMehr.vue `bild-lage` (statt Bojen-Folge beim Bild) → WkrGeraet `bildLagen` → WkrMaske/WkrProbe → WkrMitte → WkrBild Prop `lageWahl`, Ereignis `drehung`; gemerkt geraete/ablage.ts GeraetAnsicht.bildLage; i18n wkr.geraet.bild.lage.*; WKR_ANNAHMEN BL1–BL7 |
| WKR-Knoten am Tisch (W5.3): Liste ohne Lauf, Start = Starter, Bestand, Prüfliste ✓/✗; Vorschlag, „Alle richtig“, Rückfrage (22.11.2026) | wkr/tisch.ts naechsterOffener (KN9), wkr/liste.ts (TISCH_BEREICH, ohneLaufKennung, bestandOhneLauf, startAufListe `o`), zeile.ts, sicht.ts (`bestand`/`offen`, Fassung 9), lage.ts tischLage, abschluss.ts OHNE_PUNKT (types/wkr.ts WkrPunkt), maske.ts `pruefliste` (tippePruef, restRichtig KN10, fertig); Reducer state/reducer/wkr.ts (WKR_ABSCHLUSS `ohne`, normalisiereWkr); Gerät geraete/erfassen.ts `bestand`, geraete/uebung.ts; Oberfläche components/wkr/WkrPruefliste.vue + WkrZiffern.vue (Einbau WkrGeraet), WkrMatrix-Block `wkr-tisch`, wkrListenWahl „Am Tisch“; Auslegungen KN1–KN11 (KN11 Rückfrage in WkrPruefliste); Plan docs/plan-wkr-w5.md §6, docs/plan-antworten-runde7-8.md §6 |
| WKR-Zeit-Listen (W5.4): Ziffernblock, „keine Zeit“ mit Grund; nur erstes Feld Pflicht, Sprung nach fertiger Zeit (R8-35) | wkr/maske.ts (art `zeit`, Bojen + Zeit, setzeZeit/setzeKeineZeit, zeitPflicht/zeitenOffen (ZT5), zeitVollstaendig (ZT6), fertig, zellenAus = Roh-Eingabe wie ZeitZelle.vue, lib/time.ts), wkr/zeile.ts `kz`, wkr/keineZeit.ts (WkrStand.keineZeit, migrate), lage.ts ZellLage.keineZeit/zeilenMarken; Gerät geraete/erfassen.ts + uebung.ts (`kz`, keineZeit, korrigiere); Oberfläche components/wkr/WkrZeiten.vue + WkrZiffern.vue `zeit` (Einbau WkrMitte/WkrMaske/WkrProbe/WkrUebung), WkrMatrix/WkrEingang; Auslegungen ZT1–ZT6; Plan docs/plan-wkr-w5.md §7, docs/plan-antworten-runde7-8.md §2 |
| WKR-Maske „Tabelle“ für Geübte (W5.5): Spalten wie der Bogen, Eingabe über die Sanierer, Tab/Enter, Korrektur in der Tabelle | wkr/tabelle.ts (tabellenSpalten, zelleAusEingabe, zeileAusEingaben mit Rund-Probe über maske.ts entwurfAus → zellenAus, eingabenAus; Fehler als Codes); components/wkr/WkrTabelle.vue (Einbau WkrMitte `tabelle`, WkrMaske `tabelle`/`tabellenFehler`, WkrFuss `zellenFehler`); nur Pad/Rechner wkr/maskenWahl.ts maskeAufGeraet (WkrMehr/GeraeteListe ausgegraut, WkrUebung auf dem Pad); i18n wkr.geraet.tabelle.*; Auslegungen TB1–TB5; Plan docs/plan-wkr-w5.md §8 |
| Ausgleichsgewicht am Steg-Gerät (nur lesen, 24.11.2026) und auf der Papierliste | lib/ausgleich.ts ausgleichVon/ausgleichAmSteg (EINE Rechnung) → wkr/sicht.ts ListenStart.`ausgleich` (nur WKR_ANNAHMEN.ausgleichListen, Fassung 11), Übung wkr/uebung.ts uebungsAusgleich; Karte components/wkr/WkrStarterKarte.vue (WkrMaske `kartenAusgleich`, nur Teil „Ablegen“); Papier components/AusgleichListen.vue (Feld zum Nachtragen); WKR_ANNAHMEN AG1–AG4 |
| Boot und Co-Piloten am Steg-Gerät (27.11.2026, kippt R12-09 fürs Gerät; Bögen ohne) | lib/ausgleich.ts coPilotenAmSteg (nur benannte, Klammer nur > 0/'fehlt') → wkr/sicht.ts coPilotenJeKlasse → ListenSicht.`coPiloten` je Klasse (nur WKR_ANNAHMEN.coPilotListen, Fassung 14; Übung wkr/uebung.ts uebungsCoPiloten/uebungsBoot); WkrMaske `kartenCoPiloten` (Klammer nur coPilotAusgleichTeil 'ab' und bei bekanntem Start, `zeige.bekannt`)/`kartenCoPilotPlatz` (Blöcke der anderen Klassen) → WkrStarterKarte (`co-piloten` eigene Zeile über die Kartenbreite, `co-piloten-sichtbar` + `co-pilot-platz` in einer Rasterzelle, `co-pilot`, `co-pilot-ag`; styles/wkr-geraet.css); i18n wkr.geraet.coPilot.*; WKR_ANNAHMEN CP1–CP10; neue `lv` ⇒ auch betrieb/sicht.ts SICHT_FASSUNG (heute `lv` 16, `sv` 13; nur sv lädt alte Geräte neu, wkr/sicht.test.ts „Fassungen“) |
| Ausgleichsgewicht: Rundung, Abstufung („Ausgleichsgewicht in Stufen von“, 24.11.2026; 10 g genau bestätigt R11-29) | domain/gewicht.ts rundeAufStufe (EINE Rundung, in Gramm, ab der Hälfte aufwärts), ausgleichKg, ausgleichStufeWert/AUSGLEICH_STUFEN; AppState.ausgleichStufe (SET_AUSGLEICH_STUFE in state/reducer/starter.ts, migrate, Vorgabe 1 kg); alle Stellen über lib/ausgleich.ts ausgleichVon (Papier, Team-Liste lib/teamListe.ts, views/WeighingView.vue, Steg-Sicht); Beispielgewichte lib/beispieldaten.ts (mindestens eine halbe Stufe leichter); SettingsView `ausgleich-stufe` bei den Durchschnittsgewichten, i18n listopt.ausgleich.* |
| WKR-Erfassung am Gerät: Zeile, Schlange, Übernahme | wkr/ (zeile.ts pruefeZeile, schlange.ts, uebernahme.ts, annahmen.ts WKR_ANNAHMEN); Stand types/wkr.ts AppState.wkr, Actions state/reducer/wkr.ts; Haken lib/eingaben.ts istHaken/teilHaken |
| … was das WKR-Gerät sieht, was es darf | wkr/sicht.ts sichtListe (Feld für Feld, LISTEN_SICHT_FASSUNG, sicht.test.ts Schlüssel; Texte der Codes und Disq.-Buchstaben nicht auf der Leitung, das Gerät füllt sie aus seinem Programm: wkr/sichtTexte.ts, TX1; Programmfassung `pf` → Warnung in GeraetFreigabe, Gerät meldet seine in `hallo.pf` → Register → Hinweis in GeraeteListe, lib/build.ts programmPasst, TX2; Masken in einer Sprache, übersetzt auf dem Gerät über wkr/sprache.ts sichtInSprache, A-16, WKR_ANNAHMEN SG1–SG6); Rechte geraete/aufgaben.ts Aufgabe `liste`, WKR_ACTIONS, erlaubteWkr; Gruppe geraete/wkrGruppen.ts |
| WKR-Maske „Knöpfe“ (W3): Aufbau, Tipps → Zellwerte, Takt; Übung ohne Netz | wkr/maske.ts (maskeFuer, zellenAus über lib/codes.ts, wechselTakt; maske.test.ts: jede Tipp-Folge besteht wertGilt), wkr/sicht.ts maskenJeKlasse (Sprache der Maske: wkr/sprache.ts, „Mehr → Sprache“ jede, die das Regelwerk anbietet), wkr/uebung.ts; Gerätekern geraete/erfassen.ts (Schlange je Teil, Entwürfe, holeZurueck, pruefung, ErfassungsQuelle), geraete/uebung.ts oeffneUebung; Ansicht/Probe geraete/ablage.ts; Maskenvorgabe aufgaben.ts `maske`/`fest`; Auslegungen G1–G16/H1–H5 in WKR_ANNAHMEN; Plan docs/plan-wkr-w3.md |
| WKR-Bojen-Maske (W4): Halt einer Boje, Fahrtfolge, Seiten nach Blick, Schalter/Zähler | wkr/bojen.ts (bojenHalt, katalogFolge, PARALLEL_FAHRWEG ↔ parallel.yaml), wkr/sicht.ts MaskenFeld.boje (seit W4.1), wkr/maske.ts (art `bojen`, abschnitte, umschalter, tippeBoje); Oberfläche components/wkr/WkrBojen.vue + WkrWegUmschalter.vue (Einbau WkrMaske, Probe WkrProbe, Übung WkrUebung), Stile `.wkr-bojen*` in styles/wkr-geraet.css; Auslegungen P1–P17, Q1–Q7 in WKR_ANNAHMEN; Plan docs/plan-wkr-w4.md |
| WKR-Maske auf dem Pad (W5.1): Anordnung, Spalten, Seitenspalte, Steg ganz, Rundenband, Attempt-Wechsel, Maskenwahl | wkr/anordnung.ts (PD1–PD3, Fenster über components/wkr/systemModus.ts useFenster, Art aus geraete/gekoppelt.ts `typ`), wkr/maskenWahl.ts (MW1, MASKEN_GEBAUT, TB1 maskeAufGeraet); components/wkr/WkrGeraet.vue (Spalten, Reiter, Probe je Spalte, PD4), WkrMaske.vue (seite, stegTeil, PD5 wkr/maske.ts attemptWechsel), WkrMitte.vue (Wahl der Mitte), WkrSeite.vue (PD3/PD6); Stile styles/wkr-geraet.css `data-anordnung`, geraet.css Hülle; Vorgabe am Bedienrechner components/betrieb/GeraeteListe.vue (Aufgabe.maske/fest), Wahl auf dem Gerät geraete/ablage.ts `masken`, Probe je Maske; Auslegungen PD1–PD6, MW1–MW3; Plan docs/plan-wkr-w5.md |
| WKR-Maske „Knöpfe“: Höchstzahl je Code, dritter Tipp auf „2. und 3. Versuch“ = Disq. D (24.11.2026) | Regelwerk-YAML je Code `max`/`danach` (validate.ts, build.ts ErrorDef); lib/codes.ts codeHoechstens/codesUeberMax (allgemeine Grenze WKR_ANNAHMEN.codeMaxAllgemein); wkr/maske.ts tippe(e, aufbau, …)/codeStand, components/wkr/WkrKnoepfe.vue `code-grenze`; wkr/tabelle.ts `code-zu-oft`/`code-danach`, wkr/zeile.ts wertGilt; Abtippen lib/erfassung.ts `codeZuOft`/`codeDanach`; Prellschutz maske.ts codeTippPrellt; WKR_ANNAHMEN CM1–CM8 |
| WKR-Maske: langes Drücken auf eine Boje → Disq. dieser Boje (R7-21/R8-23, 22.11.2026) | components/wkr/langdruck.ts useLangdruck (Pointer-Events, Tipp beim Loslassen, Abbruch ab 10 px, `data-langdruck`), Nutzer WkrBojen (`disqBoje` → WkrMitte `disqAnBoje` → WkrMaske/WkrProbe oeffneDisqAnBoje → WkrDisqOrt Prop `boje`) und WkrBild (eigene Buchstabenwahl); Ring `.wkr-knopf[data-langdruck]` (--wkr-langdruck) in wkr-geraet.css; WKR_ANNAHMEN U3, BD7, LD1–LD4; Tests langdruck.test.ts, WkrBild.test.ts, GeraetWkr.test.ts „Langdruck“ |
| … Disq. an der Boje (21.11.2026), Bojen-Folge „Rückweg gedreht“/Fahrtfolge/untereinander (22.11.2026) | wkr/maske.ts tippeBojenDisq/bojenDisq (Zelle = Buchstabe, sanitizeBuoy), BojenFolge/mitUmschalter/bojenAbschnitte(Alle); WkrBojen.vue, WkrDisqOrt.vue, WkrProbe.vue (`folge`), WkrMehr.vue (Ansicht), Merken geraete/ablage.ts GeraetAnsicht.bojenFolge; WKR_ANNAHMEN U1–U4, V3 bojenFolge |
| … „Nicht gestartet · Disq. X“ unter „Mehr“ (24.11.2026, ersetzt „Nicht vorbeigekommen“ W4.3/⊘ und Disq. J) | Gerät: WkrMehr.vue (Rückfrage) → WkrMaske `nichtGestartet` → wkr/maske.ts nichtGestartetZellen (X allein im eigenen Disq.-Feld, jede Liste mit Disq.-Feld, auch Steg-Anlegen) → gewöhnliche Zeile über geraete/erfassen.ts `schicke` (uebung.ts ebenso); Prüfung wkr/zeile.ts pruefeZeile (X allein überall, neben anderem nur F5 `xListen`; am Steg ohne `vereinige`, wkr/uebernahme.ts: X nie still neben Buchstaben); Korrektur/Rückgängig ohne X: maske.ts ohneFremdesX; Text istNichtGestartet → components/wkr/texte.ts zellenText; Wirkung wie jedes X (lib/erfassung.ts nichtGestartet: Matrix ✕, Folge, Schlange, Ampel); kein Kennzeichen im Stand; LISTEN_SICHT_FASSUNG 13; Auslegungen WKR_ANNAHMEN NG1–NG8 |
| WKR-Geräte am Host (W1): Gruppen je Liste, stille Quittung, Annahme, Herkunft ◆, Hinweise | geraete/host.ts nimmWkrAn/verteileListen, geraete/wkrEingang.ts (Ablage `alcatraz.geraete.wkr`/`.herkunft`), aufgaben.ts erlaubteWkr, wkrGruppen.ts, wkr/sicht.ts; Protokoll 2 transport/protokoll.ts |
| WKR-Gerät (W1, ohne Maske): Ausgang, Bündeln, Stufen, Korrektur, Pause, Abschluss, Lebenszeichen | geraete/erfassen.ts oeffneErfassung (auf gekoppelt.ts `kanal`), Ablage `alcatraz.geraet.wkr` (ablage.ts geraetWkrAblage); Ende zu Ende geraete/wkr.test.ts; Masken: components/wkr/ (W3/W4) |
| WKR-Erfassung: Lage (Matrix, Ampel, Rückstand, „Papier ansehen“) | wkr/lage.ts (erfassungsLage, zeilenMarken, rueckstandZeile), Zahlen/Auslegungen wkr/annahmen.ts WKR_ANNAHMEN (W2 A1–A13); „Papier ab“ WKR_PAPIER_AB (state/reducer/wkr.ts, WkrPause.ab); R und warnen/nachfragen AppState.anzeige.wkrRueckstand/wkrWarnung (SettingsView `#betrieb`, listopt.betrieb.wkr*); Plan docs/plan-wkr-w2.md |
| WKR-Erfassung am Bedienrechner: Matrix, Bedienung je Liste, Rückfragen (W2.2) | components/betrieb/WkrMatrix.vue, WkrListeBedienung.vue, WkrEingang.vue (Betrieb → `wkr`); Lage wkr/lage.ts; host.ts `herkunft`/`eingang`, register.ts geraetAngaben; i18n betrieb.wkr.* (betrieb.ts); Auslegungen WKR_ANNAHMEN |
| WKR-Erfassung in der Start-Freigabe (Geräteleiste, Rückstand, „Trotzdem freigeben?“) und auf dem Freigabe-Handy (W2.4) | wkr/freigabe.ts sichtFreigabe/liesFreigabe (Positivliste, FREIGABE_SICHT_FASSUNG); components/betrieb/StartFreigabe.vue Prop `erfassung` (BetriebView aus erfassungsLage, GeraetFreigabe aus gekoppelt.ts `freigabe`); Gruppe geraete/wkrGruppen.ts gruppeDerFreigabe, host.ts verteileFreigabe/ergaenzeGruppen; i18n betrieb.freigabe.*; nie über ko/kz (F17) |
| WKR-Erfassung in der Erfassung (◆, „Papier ansehen“, Nachfrage beim Überschreiben) | components/erfassung/ErfassungTabelle.vue (listeVonBogen, zeilenMarken, herkunftGilt aus useGeraeteHost().herkunft); Regeln wkr/lage.ts, Auslegungen wkr/annahmen.ts (A5, A7, C1–C4); i18n capture.wkr.* (<id>/erfassung.ts); styles/erfassung.css |
| WKR-Maske auf dem Handy (W3.3) | components/wkr/ (WkrGeraet → WkrMaske → Kopf, Karte, Knöpfe, Fuß …), Logik wkr/maske.ts, Kern geraete/erfassen.ts ErfassungsQuelle; Einbau components/betrieb/GeraetFreigabe.vue; styles/wkr-geraet.css (--wkr-*, data-ziel); i18n wkr.geraet.* (<id>/wkrGeraet.ts, Sprache der Liste); Auslegungen WKR_ANNAHMEN G*, K*, N* (Feldtest 21.11.2026: Overlay WkrUebertragen, Klassen nur in wkr-geraet.css); breite Bildschirme bis W5: Spalte 560 px `@media (min-width: 700px)` in wkr-geraet.css + geraet.css (T10) |
| … Liste abschließen, Ansicht/Sprache, Probe (W3.4) | components/wkr/WkrAbschluss.vue (pruefung, schliesseAb, abschluesse; Band G16 in WkrMaske bandPunkt), WkrMehr.vue (Ansicht, Sprache, Probe), WkrGeraet.vue (schreibeAnsicht, Probe über ablage.ts probeErledigt/merkeProbe, `raum` aus GeraetFreigabe), WkrProbe.vue (wkr/maske.ts probeMaske, nichts gesendet); Auslegungen WKR_ANNAHMEN L1–L9 |
| … Übung ohne Verbindung (W3.4) | `#/uebung`: lib/adressen.ts VOLLBILDER `uebung`/UEBUNG_ADRESSE → main.ts wurzel → GeraetApp → components/wkr/WkrUebung.vue (Regelwerk × Liste) → WkrGeraet mit geraete/uebung.ts oeffneUebung (Übungstakt: nächster Start 2–6 s nach dem Abschicken, hin und wieder vorher – UEBUNG_FOLGE_MS/UEBUNG_FRUEH_JEDER, Y1–Y3; 30 s nur Rückfall); „Klasse vorziehen“ (R7-45, Y4): wkr/uebung.ts ziehVor → geraete/uebung.ts zieheKlasseVor (ErfassungsQuelle optional, am Tisch `vorgezogen` → wkr/tisch.ts naechsterOffener), Oberfläche components/wkr/WkrVorziehen.vue in WkrMehr bzw. WkrPruefliste; Verweis in GeraetFreigabe; Test src/main.uebung.test.ts (kein Store, kein Netz), geraete/uebung.test.ts „Übungstakt“, „Klasse vorziehen“ |
| … Übung: nach dem Abschicken rollt nur die Erklärung „So läuft die Übung“ aus dem Bild, der Kopf bleibt (R11-14, 26.11.2026); „Klasse vorziehen“ ganz unten (24.11.2026) | components/wkr/WkrMaske.vue erklaerungAusDemBild (Ziel `.wkr-spalte`, `naechsteKarte`, `halteStil`), WkrPruefliste.vue ebenso, Rollen components/wkr/systemModus.ts rolleAnDenRand; WkrVorziehen in WkrMehr unter `uebung-ende`, am Tisch `pruef-vorziehen`; WKR_ANNAHMEN UK2, UK4–UK7 (UK1/UK3 entfallen), Y5 |
| WKR-Erfassung: Schlange, Steg-Zeitversatz (Ablegen vorab, Anlegen nachlaufend), Rückstand | wkr/schlange.ts (vorabStarts, imBoot), wkr/lage.ts, wkr/sicht.ts; Auslegungen nur wkr/annahmen.ts WKR_ANNAHMEN (Karte wkr/CLAUDE.md) |
| … Abmelden am Gerät (= Liste entfernen) | geraete/host.ts nimmWkrAn, geraete/erfassen.ts `abgemeldet`, components/wkr/WkrRuhe.vue `abmeldung` |
| WKR-Gerät: Ansicht „Wie Gerät“, Pad nebeneinander, Parcours-Zeichnung | components/wkr/systemModus.ts, WkrGeraet.vue, WkrParcoursBild.vue (Sicht `bild`, wkr/sicht.ts maskenJeKlasse); geraete/ablage.ts liesAnsicht; WKR_ANNAHMEN GF1, GF8, GF9 |
| … Codes nur in manchen Klassen (ausgegraut) | Regelwerk-YAML `abKlasse`/`klassen` je Code → config/validate.ts, catalog.ts codeKlassenOf → Sicht `katalog[].aus` → WkrKnoepfe.vue |
| … Geräteart, Listen je Gerät, „So lassen“ | protokoll.ts `hallo.typ`, register.ts setzeTyp, aufgaben.ts LISTEN_JE_GERAET/LISTEN_EMPFEHLUNG, GeraeteListe.vue; WKR_SO_LASSEN (aufgaben.ts, reducer/wkr.ts, WkrEingang.vue) |
| … WKR-Name auf dem Gerät (aus der Einteilung, „Mehr → Name“, Hinweis am Bedienrechner) | wkr/sicht.ts `wkrName`/einteilungsName (nur eigene Liste); geraete/erfassen.ts wkrName/setzeWkrName, Lebenszeichen `namen` (protokoll.ts), register.ts `wkrNamen`; components/wkr/WkrMehr.vue, WkrAbschluss.vue; components/betrieb/GeraeteListe.vue, WkrListeBedienung.vue; WKR_ANNAHMEN WN1–WN3 |
| … Server (Einstellung) | AppState.geraeteServer (SET_GERAETE_SERVER, lib/serverAdresse.ts), SettingsView `#geraete`; i18n listopt.geraete.* |

## Feste Regeln

- Begriffe im Zweifel wie im Regelbuch (DM-Reglement, UIM Rulebook Regel 960), auch wenn das Gespräch andere
  Wörter nutzt. Englische Listen nach Rulebook: driver, race official, racecourse, attempt, preliminary heat,
  re-run, O.O.D. Deutsch: „Wertungslisten“, „Mannschaftswertung“, „Ausgleichsgewicht“.
- Listensprache folgt dem Regelwerk (DM deutsch, UIM englisch), nicht der Oberfläche; WKR-Bögen je Liste und Parcours
  (Racecourse), AppState.wkrSprachen wie die Einteilung; Erfassung = Oberfläche. Eine Landessprache (Plan Sprachen
  28.11.2026, bestätigt 29.11.2026, R15-01) nur für WKR-Bögen, WKR-Gerät, Anzeigetafel, Zuschauerliste (SP-01) und – Nutzer
  28.11.2026 – den Aushang der Codes (AppState.codesSprache, auch in der Druckdatei) und – Nutzer 29.11.2026, R15-01 –
  die Laufzettel (AppState.laufzettelSprache, Vorgabe = Oberfläche, soweit das Regelwerk sie anbietet); Wertungs-,
  Starter-, Gewichtslisten und die übrige Druckdatei bleiben unter UIM englisch. Bietet das Regelwerk eine
  Sprache nicht an, gilt seine (A-17). Zweisprachig nur Paare „X + English“, X zuerst (wie de+en), nie zwei
  Landessprachen (Nutzer 28.11.2026, A-9).
- Alle sichtbaren Texte über i18n: Schlüssel in JEDEM Katalog `<id>/<bereich>.ts` – alle Sprachordner unter src/i18n/
  (LOCALES seit Scheibe B4 alle dreizehn Sprachen; ein noch nicht eingetragener Ordner zählt mit) –, gleiche Platzhalter, Zahlformen in der
  Folge SPRACHDATEN[id].plural (de/en „Einzahl | Mehrzahl“, cs drei, ga fünf). Regelwerks- und Positionstexte in YAML
  (`en` inline, weitere Sprachen config/i18n/<id>.yaml), feste Bogentexte im Katalog (`bogen.*`).
- Nie zwischen genau Deutsch und Englisch entscheiden (`=== 'de'`, `['de', 'en']`, `'de' | 'en'`): Was je Sprache
  verschieden ist (Datum, Dezimalzeichen, Zahlformen, Name, Flagge, Schreibrichtung), steht in i18n/sprachen.ts
  SPRACHDATEN, Listen kommen aus SPRACH_CODES (alle dreizehn) bzw. LOCALES (mit Katalog). Wächter i18n/zweisprachig.test.ts.
- Schreibrichtung (Scheibe A9, 28.11.2026, Nutzer: WM 2027 in Fujairah; SPRACH_ANNAHMEN RTL1–RTL10): Ist eine Sprache
  von rechts nach links gewählt (heute nur `ar`, noch ohne Katalog), steht gespiegelt, was in ihr spricht – `dir` immer
  über i18n richtungVon: Seite (i18n/index.ts spracheDerSeite, EINE Stelle für `<html lang dir>`), Tafel und
  Zuschauerliste nach `sicht.sprache`, WKR-Gerät nach der Maskensprache, jede Liste/jeder Bogen nach SEINER Sprache.
  NIE gespiegelt (fest `dir="ltr"` mit Kommentar, je Stelle in components/richtung.test.ts): Parcours-Zeichnungen,
  Seiten der Bojen (links/rechts, Hin/Rück), Folge der Tor-/Bojen-Spalten auf Bögen, in der Erfassung und in
  WkrTabelle, Anordnung der WKR-Maske nach Blick (Bojen, Ortswahl der Disq., Bild, Steg-Teile nebeneinander; jedes
  Raster nach `boje.spalte` in einem `dir="ltr"`, Wächter), Racecourse A/B auf der Tafel, Zeiten und Zeitfelder,
  Ziffernblöcke und Ziffern-Eingaben, Startnummern, Codes („2x6, 20“, „5, J, D“), QR-Codes, Flaggen – dort dreht sich
  höchstens die Schrift einzelner Texte. Ziffern immer 0–9: Intl-Zahlen nur über
  intlZahlKennung (`-u-nu-latn`). Paare „ar+en“ isolieren jeden Teil (FSI … PDI, config/sprache.ts paar); für Deutsch
  und Englisch ändert sich kein Zeichen. CSS nur logisch (margin-inline-start, inset-inline-end, text-align: start …),
  physisch nur in einem `dir="ltr"` oder mit Kommentar; keine logische Form (box-shadow, env()) → Regel mit `:dir(rtl)`.
  Ein Wert in einem Satz (Code, Zeit) über i18n wertImText – auf dem Gerät UND am Bedienrechner; neue Pfeile in
  Vorlagen (→ ▸) mit `.pfeil-richtung`, nie Zeichen, die Unicode selbst spiegelt (‹ › « », Wächter).
- Reducer rein und deterministisch: kein Date.now(), Math.random(), uid() darin oder in dem, was er ruft.
  Zeit setzt der Store, IDs und `saat` kommen mit der Action. Unverändert → dieselbe Referenz zurückgeben.
- Neue Zustandsfelder explizit in migrate() (Objekt `stand`, mit Typprüfung und Rückfall), Starterfelder in
  normalizeStarter(). Sonst kommt Kaputtes ungeprüft durch bzw. das Starterfeld verschwindet beim Laden.
- Neue Einstellungen gehören in views/SettingsView.vue, nicht in die Fachansichten. Bedienauswahl (Reiter,
  Filter, aufgeklappt) nicht in den AppState, sondern lib/merken.ts.
- Datumsfelder nie als `<input type="date">` (zeigt je nach System mm/dd/yyyy – „darf es nie geben“), immer
  components/DatumFeld.vue: je Sprache nach SPRACHDATEN.datum – `punkt` TT.MM.JJJJ (de, cs, et, hr, lv, pl, sk, fi),
  `iso` JJJJ-MM-TT (en, ga, hu, lt, ar); Schrägstrich = Tag zuerst; gespeichert JJJJ-MM-TT.
- Kein Geburtsdatum auf Wertungslisten. Klasse E heißt unter DM „E“, unter UIM „Dolphin“, nie „ME“.
- Parallelslalom nur unter UIM; unter DM fehlt er auch in Texten und Hinweisen (config/catalog.ts hasParallel).
- Betrieb (16.11.2026): „Anzeigetafel“ (Code `anzeige`; „Tafel“ ist das Aushangbrett), „Start-Freigabe“. Tafel und
  Start-Freigabe lesen NUR die öffentliche Sicht (betrieb/sicht.ts) – nie Geburtsdatum, Gewicht, Geschlecht, Werte.
  Das Tafel-Fenster schreibt nie (state/leseStore.ts). Der Betrieb schreibt nie in `eingaben` – Ausnahme seit
  26.11.2026 (R11-11 Wiederholung nach Ausfall): Die Start-Freigabe (Bedienrechner oder seit 27.11.2026, R13-01, das
  gekoppelte Freigabe-Handy über den Host, eng geprüft in geraete/aufgaben.ts erlaubteWiederholung) löst
  WIEDERHOLUNG_AUSFALL aus, eine Action der ERFASSUNG (state/reducer/erfassung.ts), die die Werte des Versuchs verwirft
  und den Betrieb über reducer/betrieb.ts mitWiederholung führt; ebenso „Doch keine Wiederholung“ = WIEDERHOLUNG_AUFHEBEN
  (27.11.2026, holt die Werte zurück, ohneWiederholung). Keine Action des Betriebs schreibt oder leert Werte.
- Gerätebetrieb (ab E5): Raum, Schlüssel und Register nur gerätelokal (geraete/ablage.ts), nie im AppState, also nie
  in Sicherung, Vorlage oder Verlauf; nichts aus geraete/ im Reducer. Auf die Leitung nur Sichten, nie der AppState;
  Fehler als Codes. Den Server bekommt der Transport immer von außen (Vorgabe nur themen.ts NTFY_VORGABE).
  Ohne bewusst geöffneten Raum keine Verbindung (kein WebSocket, kein fetch) – neue Wege ins Netz nur hinter diesem
  Schalter, Test src/main.geraete.test.ts. Geräte (`#/sehen`) haben keinen Store und zeigen dieselben Komponenten.
- Druck: Seitenzahlen zählt jede Liste selbst, nie der Browser; Rand oben/unten höchstens 8 mm (sonst druckt
  Chromium Kopf- und Fußzeilen); Listenfarben nur über --blatt-* (styles/blatt.css).
- „X“ = nicht gestartet (lib/abmeldung.ts) muss in jedem Regelwerk stehen; „O“ wird nie vergeben.
- Annahmen nur an einer Stelle: PARALLEL_ANNAHMEN, EINZEL_FESTLEGUNGEN, BETRIEB_ANNAHMEN, WKR_ANNAHMEN, SPRACH_ANNAHMEN
  (i18n/sprachen.ts, A-x des Plans Sprachen). Belege und Entscheidungen mit Datum als Kommentar (YAML bzw. Code) mitpflegen.
- Datenschutz: Das Repo ist öffentlich. Keine echten Namen, Geburtsdaten oder Einzelergebnisse in Code, Tests,
  Fixtures, Doku, Bildern (Ausnahme: einzelne Vornamen in der Doku, 16.11.2026); keine Pfade zu privaten Dateien
  außerhalb des Repos. Tests mit erfundenen Daten (data/names.ts, data/clubs.ts, Muster `Vor1`/`Nach1`/'Musterclub'),
  Hilfen in src/testHilfen.ts.
- Doku (24.11.2026; Sprachen 28./29.11.2026, SP-03, noch zu bestätigen): README in dreizehn Sprachen – README.md (deutsch,
  Startseite), README.<id>.md für jede weitere – mit eigenen Bildern docs/bilder/<id>/; Änderungen an der README in
  allen dreizehn; docs/ bleibt zweisprachig: docs/<name>.md + docs/en/<name>.md (außer entscheidungen, plan-*,
  vorschlag-*); Änderungen dort immer in beiden Sprachen. Ganz oben je Datei die Sprachleiste (`Deutsch · [English](en/<name>.md)`; in den READMEs
  alle Sprachen mit Katalog in der Folge der Sprachwahl, die eigene ohne Link). Geprüft von src/doku.test.ts; Regeln für
  Doku und Bilder: docs/technik.md „Doku und Bilder“.
- Stil: keine Semikolons, einfache Anführungszeichen, 2 Leerzeichen, Kommentare auf Deutsch und mit dem Warum.
- Keine Abwärtskompatibilität nötig, solange die App in Entwicklung ist (alte Stände, Update-Übergänge).

## Arbeitsweise für Agenten

- Zuerst diese Karte und die CLAUDE.md des Bereichsordners, dann gezielt lesen: grep, Kopfkommentare, Read mit
  offset/limit. Groß: config/validate.ts, SettingsView.vue, docs/funktionen.md, docs/parallelslalom.md.
- Fachliche Fragen: docs/entscheidungen.md (auch „Entschieden, noch nicht umgesetzt“ und „Offen“). Bei Widerspruch
  zum Code nichts still ändern: datierten Code-Kommentar und docs/funktionen.md bzw. parallelslalom.md vergleichen,
  es gilt die jüngere Entscheidung; im Zweifel den Nutzer fragen und danach die Liste nachziehen.
- Gezielt testen; volle Suite (`npm run test:leise`) nur am Ende. Nach Typ- oder i18n-Änderungen `npx vue-tsc -b`.
- Neuer Text: in jeder Sprache mit Katalog (SP-11, nach Glossar und Stilregeln, src/i18n/glossar/), danach
  `npx vitest run src/i18n` und `npm run sprachen:bericht`.
- Bildschirmfotos klein halten (Ausschnitt, geringe Auflösung). Die READMEs bleiben kurz; Neues gehört
  nach docs/ (deutsch) und docs/en/ (englisch). Bilder für docs/bilder/de/ (DM „Hafenpokal“, Bundesland),
  docs/bilder/en/ (UIM „Harbour Cup“, Land, englische Oberfläche) und künftig docs/bilder/<id>/ (UIM, Oberfläche der
  Sprache, Plan Sprachen C2): Regeln in docs/technik.md „Doku und Bilder“
  (nur Beispieldaten, nie Herkunft „Verein“, ≤ 250 KB, ohne Fußzeile).
