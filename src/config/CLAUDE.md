# src/config – Regelwerke, Aufbauten, Texte als YAML

Alle Regelwerks- und Aufbaudaten stehen als YAML im Repo, werden per `import.meta.glob(…, ?raw)` gebündelt, beim
Modulstart zusammengeführt und über die reine, memoisierte `configFor()` aufgelöst. Zur Laufzeit lädt nichts nach.

## Dateien

- YAML: `regelwerke.yaml` (IDs, erste = technische Vorgabe: dm-2027; neue Veranstaltung nach Oberflächensprache, lib/listensprache.ts regelwerkFuerSprache, A-25), `regelwerke/dm-2026.yaml` (Kopf beschreibt alle Felder; Länder nach
  IOC wie die UIM), `regelwerke/dm-2027.yaml` (Kopie, Kopf nennt die Unterschiede zu 2026 – nur Texte von MüB-Code 18 und H), `regelwerke/uim-2026.yaml` (en-Texte, IOC-Kürzel, wertungJeDisziplin.parallel, Aushang, Laufzettel,
  UIM points), `aufbauten.yaml` (Reihenfolge `dateien`, Parameterbeschreibung), `aufbauten/gemeinsam.yaml` (Disziplin
  manoevrieren, Positionen zeit/steg/vorsteg/knoten/tor5/mueb/parcours), `aufbauten/parallel.yaml`,
  `aufbauten/{alcatraz,frontal,berlin,bawue,moewe}.yaml` (Tor-Positionen in Kurzform), `einstellungen.yaml`
  (Bojen-Kürzel, Beschriftungen, Laufzettel-Vorgabe, pokalPunkte, startabstaende), `i18n/en.yaml` (Englisch nach
  deutschem Wortlaut; Kopf beschreibt auch das Format weiterer Sprachen `i18n/<id>.yaml` mit `regelwerke.<id>` nach
  Code – A-10, Plan Sprachen 28.11.2026; seit Scheibe B1 `i18n/cs.yaml` und `i18n/ar.yaml`, eingelesen über aufbauten.yaml
  `sprachen`; en.yaml hat seit B1 den Block `menue`, SP-08).
- `konfig.ts` – lädt YAML, ROH_REGELWERKE/ROH_QUELLE (eingefroren), baue(), `configFor(wahl)` mit Zugriffen
  (getSheetDef, getAufbau, getDisziplin, getLegende, getLaufzettelConfig …).
- `build.ts` – buildConfig: Roh → SheetDefs, Spalten, Legende, Laufzettel; regelwerkInfo(), RegelwerkInfo.
- `schema.ts` – Roh-Typen aller YAML; STICH_KRITERIEN, POKAL_VARIANTEN, POKAL_PLATZ_VARIANTEN, STARTABSTAND_MIN/MAX.
- `validate.ts` – Fachprüfung (validateRawConfig, validateConfigTexts), Fehlercodes BAD_*/DUP_*/MISSING_TEXT/UNKNOWN_TEXT
  (seit 28.11.2026 je Sprache mit `params.sprache`, vorher MISSING_EN; A-12); ConfigInput mit eigener loser Kopie
  UebersetzungInput.
- `catalog.ts` – schmale Sicht für Zustand/Planung: REGELWERKE, AUFBAUTEN, regelwerkOf, aufbauOf, hasParallel,
  sollgewichtOf, startabstandOf/startabstandVorgabe/STARTABSTAENDE (Betrieb, E3).
- `kurzform.ts` – FAHRWEG, Kurzform → Position, Ergebnisspalten und Überwachung aus dem Fahrweg, aufloesen().
- `merge-positionen.ts` (Dateireihenfolge, Listen anhängen), `eigene.ts` (eigene Aufbauten prüfen/einbauen,
  YAML-Austausch), `feld.ts` (Feld-Kennungen), `kombi.ts` (`ersetzt`), `zeitnahme.ts` (Zeitspalten je Gerät),
  `sprache.ts` (Scheibe A5, 28.11.2026: SPRACHEN = dreizehn Sprachen + zwölf Paare „X+en“ (A-9, seit Scheibe A9 mit
  „ar+en“), isSprache, teileSprache,
  hauptSprache (die eine Sprache, wo nur eine Platz hat: „X+en“ → X, WKR-Maske, Scheibe A7), parcoursNameIn(text, von,
  nach) (Vorgabename „Parcours n“ vom Blatt in eine andere Sprache, Eigennamen bleiben – für wkr/sprache.ts),
  bietetSprache/sprachenFuer (was ein Regelwerk anbietet; Einträge SprachEintrag {id, name, kurz} – nach dem Regelwerk
  gefragt über lib/listensprache.ts angeboteneSprachen/bietetAn, Scheibe A6), GRUNDSPRACHE de/INLINE_SPRACHE en (A-10), uebersetzt/
  uebersetztBlock(sprache, TextTabelle) = je Teil mit Kette A-6, bogenText(sprache, key) und bogenTexte() aus den
  i18n-Schlüsseln `bogen.*`, Rundennamen über rundenName/parallel.round.* – A-11; alle über `paar(sprache, text,
  trenner)`: hat das Paar einen Teil von rechts nach links („ar+en“), steht jeder Teil in Bidi-Isolierung FSI … PDI –
  Scheibe A9, SPRACH_ANNAHMEN RTL4; jedes andere Paar Zeichen für Zeichen wie vorher, Test sprache.test.ts
  „Gleichstand“; uebersetztBlock bei einem Teil von rechts nach links („ar“, „ar+en“) dagegen zeilenweise mit der
  Marke der Richtung ihrer Quelle statt Isolierung – Hinweise des Code-Aushangs, RTL10, Scheibe B2; wertAnhaengen(text, wert) hängt einen Wert in den letzten isolierten Teil – RTL9), `pokal.ts` (pokalRegeln, pokalWert).

## Abläufe

- YAML → Konfig: konfig.ts glob → quellDateien + mergePositionen → configFor(wahl) [Memo-Schlüssel = JSON von
  regelwerk, sprache, beschriftung, eigene; max. 32 (MAX_GEMERKT, seit 28.11.2026)] → eigene.ts brauchbareEigene →
  kurzform.ts aufloesen → baue() (Regelwerk + Positionen, laufzettel-Override) → build.ts buildConfig → Konfig.
- Stand → Bogen: lib/konfig.ts useBogenKonfig (Sprache je Parcours/Liste) → configFor → lib/wkrListen.ts → lib/bogen.ts.
- Regelwerk wählen (state/reducer/regelwerk.ts) → regelwerkOf → Läufe/Streichläufe, versucheNacheinander, Vorlaufplan.

## Wo ändere ich …

- Disq-Buchstabe: regelwerke/<id>.yaml `disqualifikationen: { code, text, en, bereiche }` (`en` nur bei `sprachen`;
  jede weitere Sprache in i18n/<id>.yaml `uebersetzungen.<id>.regelwerke.<regelwerk>.disqualifikationen.<Buchstabe>`);
  Großbuchstabe, nie O; Bereiche vorsteg|steg|parcours|mueb (Position: `disq:`); regelwerke.test.ts ergänzen (s. Tests).
- Fehlercode: `kataloge.<katalog>.fehler { code, text, en, punkte }` (über alle Kataloge eindeutig) oder `direktpunkte`.
  Gilt ein Code nur in manchen Klassen: `abKlasse` (in der Folge von `klassen`) oder `klassen` (W3-07, 21.11.2026;
  validate BAD_FEHLER_KLASSE, catalog.ts codeKlassenOf) – wirkt nur auf das WKR-Gerät (ausgegraut, drückbar).
  Höchstzahl je Lauf `max` und Buchstabe für den Tipp danach `danach` (24.11.2026; validate BAD_FEHLER_MAX/_DANACH,
  UNKNOWN_FEHLER_DANACH, BAD_FEHLER_DANACH_BEREICH = Buchstabe gilt auf einer Liste des Katalogs nicht) → build.ts
  ErrorDef → Sicht der Liste; ohne `max` gilt WKR_ANNAHMEN.codeMaxAllgemein (lib/codes.ts codeHoechstens).
- Neue Regelwerk-Angabe: YAML (Beleg als Kommentar) → schema.ts RawRegelwerk → validate.ts ConfigInput (eigene
  Kopie!) + Prüfung → build.ts RegelwerkInfo/regelwerkInfo() → catalog.ts Regelwerk/readRegelwerk(). Nur für
  Zustand/Planung (wie disziplinen, gewichte, coPilot): konfig.ts RohRegelwerk, in baue() herausnehmen.
- Neues Regelwerk: YAML kopieren (id = Dateiname), in regelwerke.yaml eintragen; braucht Kataloge tor5, mueb,
  stegAblegen, stegAnlegen; je Sprache in `sprachen` alle Texte (en inline, jede weitere in i18n/<id>.yaml).
- Neue Listensprache eines Regelwerks (Phase B des Plans Sprachen): `sprachen` im Regelwerk-YAML (Kennung aus
  i18n/sprachen.ts SPRACH_CODES), i18n/<id>.yaml mit `uebersetzungen.<id>` (texte, hinweise, bezeichnungen, menue,
  regelwerke.<regelwerk>), in aufbauten.yaml `sprachen` eintragen; die Paare „X+en“ entstehen von selbst. Feste
  Bogentexte kommen aus dem i18n-Katalog der Sprache (`<id>/bogen.ts`); ohne ihn Englisch.
- Neuer Aufbau/Kursvariante: aufbauten/<name>.yaml + aufbauten.yaml `dateien` (fehlt sie: Fehler beim Start; doppelte
  IDs: DUP_*); Titel in i18n/en.yaml; Bilder per `npm run parcours:sync`; Snapshot bewusst erneuern.
- WKR-Spaltenkopf: `positionen[].spalten[].label` bzw. kurzform.ts FAHRWEG; Englisch in i18n/en.yaml `texte`.
  Kopf der Unter-Spalten ≠ Kennung: `subKopf` (Start/Ziel nur „L“/„R“, `sub` bleibt „hin seiteB“); gewöhnliche
  Linie statt des gepunkteten Positions-Standards: `subTrenner: linie` (CSS bogen.css/erfassung.css `…-linie`).
- Laufzettel: einstellungen.yaml `laufzettel` bzw. Regelwerk `laufzettel` (ersetzt je Schlüssel titel/schritte/
  schritteLetzterLauf); Übersetzung lib/laufzettelText.ts SCHRITTE + runsheet.step.* in i18n de/+en/listen.ts.
- Mannschaftswertung: einstellungen.yaml pokalPunkte; Regelwerk `pokal`; neue Variante: schema, pokal.ts, validate.
- Startabstände (Prognose im Betrieb): einstellungen.yaml `startabstaende` (allgemein, Beleg dort), Regelwerk
  `startabstaende` ersetzt je Klasse; schema.ts STARTABSTAND_MIN/MAX (auch für AppState.anzeige.abstaende) →
  validate.ts (BAD_/UNKNOWN_STARTABSTAND…, validateConfigTexts legt beide zusammen) → catalog.ts startabstandOf
  (eigener Wert, Regelwerk, allgemein – beim Lesen aufgelöst, der Stand hält nur eigene); baue() nimmt beide heraus.

## Fallen

- Drei Textsysteme: Oberfläche/Listen in i18n/de/+en/ (Bereichsdateien); Regelwerk/Positionen in YAML (`en`, `titelEn`,
  `fehlerHinweisEn`, i18n/en.yaml nach deutschem Wortlaut, weitere Sprachen i18n/<id>.yaml – Regelwerk nach Code);
  feste Bogen-/Legendentexte seit 28.11.2026 in den i18n-Katalogen (`bogen.*`, i18n/de/bogen.ts), zusammengesetzt in
  sprache.ts. Nie „de oder en“ entscheiden: Teile über teileSprache, Sprache über bietetSprache (Wächter
  i18n/zweisprachig.test.ts). build.ts liest Texte nur über den `Leser` (rw/rwBlock/pos, jeTeil bringt die Kette mit).
- Übersetzungen hängen am exakten deutschen Wortlaut (en.yaml, lib/ergebnisText.ts SPALTEN, laufzettelText.ts
  SCHRITTE). Deutschen Text ändern ⇒ Zuordnung mitziehen, sonst MISSING_TEXT oder Deutsch auf englischer Liste.
  Regelwerkstexte weiterer Sprachen hängen am Code, nicht am Wortlaut (A-10).
- Positionen werden gegen JEDES Regelwerk geprüft; eigene Aufbauten probeweise mit jedem gebaut (abgelehnteEigene).
- Für jede Sprache in `sprachen` außer Deutsch ist jede fehlende Übersetzung ein Fehler (MISSING_TEXT {sprache}), ein
  Eintrag unter `regelwerke.<id>` ohne Gegenstück ebenso (UNKNOWN_TEXT); bei eigenen nur EN_TITEL_FEHLT (nur Englisch,
  A-18). Menünamen (`menue`) prüft die Prüfung nur, wenn die Sprache einen Block `menue` hat (SP-08); ohne den Block
  gilt die Kette wie für jeden Text (A-6) – seit B1 hat Englisch ihn, eine Sprache ohne zeigt also englische Menünamen.
- Texte aus uebersetzt/bogenText können seit Scheibe A9 unsichtbare Bidi-Zeichen (U+2068/U+2069) tragen, sobald ein
  Teil rtl ist (RTL4): nur unter sich vergleichen (wie wkr/sprache.ts), nie zerlegen oder Zeichen zählen, ohne sie
  vorher herauszunehmen. Ein Wert hinter einem solchen Text („Klasse / Class 1“) nur über sprache.ts wertAnhaengen
  (RTL9): Er kommt in den letzten isolierten Teil, sonst stünde er von rechts nach links am anderen Ende der Zeile.
  Hinweise der Legende (legendNote, legendNoteSpalten, ohneCodes) tragen auf einem Blatt mit rtl-Teil vor jeder Zeile
  die Marke der Richtung ihrer Quelle (U+200E/U+200F, i18n zeileInRichtung – RTL10, Prüfbefund 28.11.2026); jedes
  andere Blatt keine (Test sprache.test.ts „Arabisch (RTL10)“).
- Bietet das Regelwerk eine gewünschte Sprache nicht an, gilt seine `listenSprache` (A-17, build.ts spracheFuer) –
  unter UIM englisch, nicht deutsch. `listenSprache` ist immer eine Locale (mit Katalog).
- Parallelslalom: Positionen/Spalten ohne `klassen` (PARALLEL_KLASSEN). configFor, ROH_* sind tief eingefroren –
  nie verändern; catalog.ts kennt keine eigenen Aufbauten.
- YAML-Kommentare tragen Belege (Reglement, Regel 960 Pkt.) und Nutzerentscheidungen mit Datum – mitpflegen. Veraltet
  (gibt es nicht): `npm run config:sync`/`config:check`, scripts/*-config.ts, public/config/; geprüft: validate.test.ts.
- Parcours-SVGs nie von Hand ändern (Quelle: Parcours-Repo, lib/parcoursVertrag.ts, lib/parcoursQuelle.test.ts).

## Tests

`npx vitest run src/config src/i18n` (validate.test.ts prüft die echten YAML und mit gebauter Eingabe eine angenommene
Sprache cs: MISSING_TEXT, UNKNOWN_TEXT, BAD_SPRACHE, Lader; sprache.test.ts Paare, Kette, eine Probe-Datei cs über
baue(), A-17; regelwerke.test.ts feste Codes und je
Position die volle Buchstabenliste, `buchstaben('steg')`; Snapshot `__snapshots__/kurzform.test.ts.snap`; erneuern und
Typen: Wurzelkarte). Bei Wertung/Texten zusätzlich src/lib/ergebnis, parallelErgebnis, einzelwertung, pokal, disq.
