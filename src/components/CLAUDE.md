# src/components – Blätter, Panels, Druck

Bildschirmansicht = Druckansicht; jede Liste teilt sich selbst in Seiten und zählt sie selbst (Wurzelkarte, Druck).
Logik in src/lib (CLAUDE.md dort), Zustand nur per dispatch (Actions: src/state/reducer/<bereich>.ts).

## Dateien (alle .vue, gruppiert)

- Rahmen: ListenDokument (misst, listenSeiten, Seitenzahl, data-druckseite), LeereRueckseite, HerkunftText, QrCode,
  KopfLogos (Logos links/rechts im Kopf; ohne Logo nur der Slot), AufbauBalken (21.11.2026: Ladebalken mit echtem Stand
  `data-teil="aufbau"`, Zeile `aufbau-zeile` als „Abspann“, erst nach AUFBAU.anzeigeAbMs; Satz `aufbau-druck` nur auf Papier).
- WKR-Bögen `bogen/`: BogenBlatt (misst erste Seite, bogenSeiten, meldet seiten/kapazitaet), BogenSeite, BogenKopf
  (schwebender QR), BogenLegende, BogenBild, BogenRueckseite (180° gedreht). Flache Zeichnung (`bild.streifen`,
  Parallelslalom-Fahrweg 23.11.2026): BogenSeite `.bogen--bild-streifen` + `.bogen-bild--streifen` – Raster Legende |
  Bild, das Bild absolut in seiner Zelle, Rahmen 100 mm (keine Höhe; einsprachig keine Zeile weniger, zweisprachig
  bricht die Legende um – Prüfbefund 23.11.2026; styles/bogen.css, Test styles/blatt.test.ts); auf der Rückseite unter
  der Legende in eigener Höhe. Namensnennung im Fuß: nachweisZeile(seite.texte.sprache) – Sprache des Bogens. Beschreibung je Seite über lib/bogen.ts seiteMitBeschreibung.
  ParallelWkrListen zeigt wie WkrListen darunter ParcoursNachweis (no-print), wenn ein Bogen ein Bild trägt (bogenMitBild). Reiter: WkrListen, ParallelWkrListen,
  WkrVorschau (nie gedruckt; UIM: auch Muster-Runde; Sprache zum Ansehen `vorschau-sprache` = merke `vorschau.sprache`,
  Wahlen wie WkrEinteilung, Vorgabe „wie eingeteilt“, lib/konfig.ts useSprachKonfig – Nutzer 29.11.2026), WkrEinteilung (Name + Sprache je Parcours/Racecourse × Liste,
  einteilungsZellen; Tabelle volle Breite, damit 2–3 Personen je Feld lesbar sind; Sprachen seit 28.11.2026 über
  lib/listensprache.ts angeboteneSprachen/waehlbar – nur die angebotenen, unter UIM seit B4 alle dreizehn Sprachen und die Paare „X+en“; je Zelle eine
  Auswahl mit Kürzeln `wkr-sprache|<parcours>|<liste>`, „Alle auf …“ eine Auswahl mit Eigennamen `wkr-sprache-alle` und
  Knopf `data-knopf="wkr-sprache-alle"` (aus, solange alle schon so stehen; Hinweis `wkr-sprache-alle-gleich`), Scheibe A6;
  eine gemerkte, nicht angebotene Sprache zeigt die Zelle als Vorgabe).
- Wertung: Blätter in `ergebnis/` (eigene Karte: Spalten, Fuß, schräge Zellen, UIM points); Reiter + Stapel:
  ErgebnisListen/…Stapel, ParallelErgebnisListen/…Stapel, EinzelwertungListen/…Stapel, NichtWertenWahl,
  RegelLaeufeHinweis. Mannschaft `pokal/`: PokalPlaetzeBlatt (quer), PokalUimBlatt (hoch); PokalListen, PokalStapel.
- Weitere Listen: StarterBlaetter (Starter-, Vorsteg-, Gewichtslisten), AusgleichListen (Kopffeld `coPilot`: Co-Pilot,
  darunter `<small data-rolle="ersatz">` + Ersatz, `data-co-pilot`, Ausgleichsgewicht `.co-pilot-ag` „(+3,5 kg)“ – R11-07,
  26.11.2026), TeamListen (Pkt. 3.7; Zelle `data-spalte="co-driver"` mit `.co-pilot-zeile` je Rolle, Ersatz mit
  `<small data-rolle="ersatz">`, fit-Klasse je Zeile ohne Vorsilbe gemessen – Prüfbefund 27.11.2026, app.css),
  CodesAushang (Sprache des Aushangs seit 28.11.2026 über lib/konfig.ts useCodesKonfig = AppState.codesSprache, SP-01;
  zweisprachig je Code „Landessprache / English“ aus der Konfiguration; `data-sprache`, `dir` nach der Sprache, `.lg-code`
  fest ltr, `.lg-quelle` nach ihrem Teil; in der Druckdatei derselbe Aushang), ParallelStartlisten (über ListenDokument),
  DruckdateiListen. Laufzettel: LaufzettelListen (Seitenzahlen
  aus unsichtbaren BogenBlatt-Instanzen), LaufzettelBlatt, ParallelLaufzettel (Zettel A und B), ParallelMessung. Sprache
  der Zettel seit 29.11.2026 (R15-01) über lib/konfig.ts useLaufzettelKonfig = AppState.laufzettelSprache (ohne Wahl die
  Oberfläche, soweit das Regelwerk sie anbietet): Namen der Listen und Schritte aus ihrer Konfiguration, Texte über
  texteIn(zettelSprache), Prop `sprache` → `dir`; welche Bögen es gibt und die Hinweise darüber weiter aus useKonfig.
- Erfassung `erfassung/`: ErfassungTabelle (dispatch SET_EINGABEN; Bojenzellen über sanitizeBuoy je Taste, ab fünf
  Zeichen `.erf-feld--boje-lang` 72 px („5, J, D“, R7-14 22.11.2026); AppDialog vor dem Löschen eines verdeckten X am
  Vorsteg, `frage` art `x`; W2.3 (21.11.2026, nur mit Host): Liste des Bogens über wkr/liste.ts listeVonBogen, Marken
  über wkr/lage.ts zeilenMarken (einmal je Bogen), ◆ über herkunftGilt (`data-raute`, Titel Liste · Gerät · Uhrzeit,
  X vom Gerät `.erf-zelle--x-geraet`), „Papier ansehen“ ▭ an der Nummer bzw. Zelle `.erf-zelle--papier`, Rückfrage „!“
  mit Verweis `#/betrieb/wkr/<bereich>`, Kopfzeile `data-teil="wkr-erfassung"`; v-memo mit `wkrVon(z).memo`; `frage`
  art `geraet` vor der ersten Änderung eines Gerätewerts, gilt bis focusout der Zelle und nur für diesen Gerätewert (Zeit
  des Herkunftseintrags); Zeitfelder: „Ersetzen“ schreibt nichts, nur Freigabe + Fokus zurück; Stile styles/erfassung.css),
  ZeitZelle, ScanHinweis.
- Starter/Verzahnung: ClassSection (Sortierköpfe + Zufall, drei Stufen ↑ A→Z, ↓ Z→A, ↕ aus (S-01) mit `th.sortier-aktiv`/`.sortier-kopf.aktiv`,
  merke `starter.sortierung.<klasse>`, `sortierung` (SortierWahl) von oben; „In Klasse X verschieben“, emit
  `oeffne`; Geburtstag seit R11-02 26.11.2026 in zwei Stufen: Marken `geburtstag-warnung-zahl` (rot) und
  `geburtstag-zahl` (gelb), Kästen in `data-hinweis="geburtstag"` mit `data-stufe` warnung|hinweis, „!“ mit `data-stufe`
  der stärksten Stufe; knapp, aber am ersten Tag schon außerhalb → Text `knappAbNochZuJung`/`knappBisSchonZuAlt` über
  import/klassenPruefung.ts knappAmErstenTagAusserhalb; Kopf `.class-toggle-btn` bricht um), ManualAddForm, ExcelPanel, DatumFeld (DatumFeld.test.ts durchsucht alle Vorlagen), StartNumberPanel (auch
  E/D), StarterSperre, ParcoursCard, TrackContainer, ClassChip, PauseChip, SlotCell, FlowPreview, SequenceTable,
  BoatPanel, HeatTable, ParallelRunden (je Klasse ein Knopf je `schritte`-Eintrag – nach dem Halbfinale Kleines Finale
  und Finale getrennt, 21.11.2026; „Alle Klassen weiter“ ab zwei verschiedenen KLASSEN, nicht Schritten).
- Betrieb (16.11.2026, lesen NUR die öffentliche Sicht, betrieb/sicht.ts): `anzeige/` AnzeigeTafel (Kopfzeile mit Logos,
  Bereiche neben-/untereinander nach Seitenverhältnis), AnzeigeBereich (Parcours, Klasse + Lauf, Startnummer, Name,
  Herkunft, davor, Meldung; Kopfzeile immer oben, Rest in `.anzeige-rumpf`; v-fit/v-fit-block, Hinweis v-fit-zeilen aus
  lib/fit.ts; styles/anzeige.css); `betrieb/` StartFreigabe (Lauf beginnen mit AppDialog, Nächster Start mit `vorher`,
  Zurückstellen, Zurück, Anderen Starter wählen, Meldung; Actions über Prop `sende`) mit E2-Teilen: BetriebsFolge (Wahl:
  nächste 12/ganze Folge/Suche, Zeigen, Zurückstellen, Menüknopf „Verschieben …“ mit Zielknöpfen), EinreihenListe
  (zurückgestellt, nachzuholen), KlassenAussetzen (Boot fehlt, Vorziehen, Folge als Plaketten), MeldungWahl (Vorlage
  wählen, „Übernehmen“ → Entwurf),
  EinsteigenAb (Lauf/Klasse → BETRIEB_AB); E3: StartListe (Startliste im Betrieb: ganze Folge nach Lauf, „ca. in“,
  „Zum Vorsteg“, seit m:ss; Ziehen = BETRIEB_VERSCHIEBEN {vor|nach}, Menü wie BetriebsFolge; Prop `jetzt`); texte.ts
  (punktText, startZeile, ganzeFolge, verschiebeZiele – Oberflächensprache; wartezeitText(sek, sprache)).
  `zuschauer/` ZuschauerListe (E3; liest NUR ZuschauerSicht + `jetzt`: Im Boot, Am Steg, Vor Steg, Danach, Boot fehlt;
  Klassenfilter merke `zuschauer.klasse`; Team-Filter (21.11.2026) `<details data-teil="team-filter">` mit Knöpfen
  `data-team` = Klartext der Herkunft, Mehrfachwahl, merke `zuschauer.teams` `dauerhaft` (localStorage, auch auf
  Lese-Link-Geräten); Texte tIn(sicht.sprache); styles/zuschauer.css, fürs Handy).
  E4 Parallelslalom (nur UIM): AnzeigeBereich zweigt bei `aktuell.paar` ab (Racecourse A/B, `.anzeige-bahn`,
  leere Seite `.leer` mit „–“; Lage nach `sicht.einst.parallelAnordnung` als Folge im DOM, `.anzeige-paar` mit
  `data-lage` und Klasse `untereinander` (Raster, waagerechte Linie) bzw. dazu `flach` (AnzeigeTafel `paarFlach`: je
  Seite Nummer neben den Angaben, Spalten per subgrid geteilt); „davor“ in der Folge der Seiten); StartFreigabe zeigt
  Paare je Seite, immer A vor B (`.betrieb-seite`, `data-racecourse`) und statt KlassenAussetzen den Hinweis `data-hinweis="parallel"`; BetriebsFolge/StartListe ohne „Verschieben …“ und Ziehen,
  StartListe Spalte „Versuch“, ohne Zahl; ZuschauerListe Paar-Karten (`.zuschauer-seite`). texte.ts: startZeile mit
  `seiten`/`nummern`/`ids`, tBereich/tnBereich (`….runde`-Texte im Parallelslalom), punktText über rundenName.
  E6 Gerätebetrieb (Bedienrechner, darf den Store lesen): `betrieb/` GeraeteRaum (Betrieb → Geräte: einschalten,
  Verbindung, Fingerabdruck, zwei LeseLink, erneuern/beenden mit AppDialog; Logik geraete/host.ts useGeraeteHost),
  LeseLink (QR über QrCode.vue mit der ganzen URL, Link zum Markieren, Kopieren mit Rückmeldung, Öffnen; Slot für
  „erneuern“; E7 auch art `koppeln`), GeraeteLage (Punkt + Wort je VerbindungsLage; auch in GeraetApp); texte.ts
  fingerabdruckText, uhrzeitText (E7, nie mm/dd; Datum nach SPRACHDATEN `datum` punkt „27.11.“ | iso, 28.11.2026, Test
  betrieb/texte.test.ts). E7: GeraeteKoppeln (Bereiche, QR-Code als Hauptweg
  `koppeln-hauptweg`; Geräte-Code und Koppel-Link nur im zugeklappten `<details data-teil="koppeln-weg-code">`, offen
  nach „Geräte-Code ausgeben“ – Befund 6, 21.11.2026; GeraetFreigabe zeigt ohne Token `data-teil="ohne-token"`),
  GeraeteListe (Name, Bereiche, entziehen) – beide in GeraeteRaum; GeraetFreigabe (auf dem Gerät, OHNE Store: koppeln,
  StartFreigabe `nur-dieser` je eigenem Bereich in `<fieldset disabled>` bis zur Quittung, entzogen, entkoppeln;
  styles/geraet.css).
  W2.2 (21.11.2026, digitale WKR-Erfassung, Bedienrechner – liest Store und Host): WkrMatrix (Bereichswahl, Spalten =
  wkr/lage.ts erfassungsLage, letzte 12/alle, Gerät mit Ampel → emit `geraete`, Zellzeichen + Legende, Stand, Karte
  einer Zelle mit Werten und ◆, `useUhr(5000)`; merke `betrieb.wkr.bereich|alle|bedienung`), WkrListeBedienung (Modus
  als drei Knöpfe, Pausieren/Abmelden/Weiter je Liste und Steg-Teil, „Papier ab“ = Auswahl + Knopf → WKR_PAPIER_AB +
  host.hinweis('papier'), „Bitte Nr. prüfen“, Abschlüsse mit „Abschluss lösen“ hinter AppDialog), WkrEingang
  (Rückfragen je Gerätezeile, je Zelle und „Alle:“, Grund als Satz, X vom Gerät `.wkr-x`; Vorschläge; Gerätename nur
  aus dem Register, sonst „entkoppeltes Gerät“; nach „Gerät übernehmen“/„Übernehmen“ host.merkeEntscheid für ◆). Stile `.wkr-*` in
  styles/app.css – Matrix eigene Klassen `.wkr-mtabelle`/`.wkr-mzelle`/`.wkr-warnt-text`, weil WkrEinteilung `.wkr-tabelle`/`.wkr-zelle`
  nutzt (Prüfbefund 21.11.2026). „Papier ab“/„Weiter“ geben am Steg den Teil an host.hinweis, im Parallelslalom die
  Nummer der eigenen Seite.
  W2.4 (21.11.2026): StartFreigabe Prop `erfassung?: FreigabeErfassung` (wkr/freigabe.ts, reine Daten, kein Store) und
  `erfassungOeffnen?` (nur Bedienrechner: Klick auf die Leiste bzw. Knopf `zur-erfassung` → Unterreiter `wkr`; kein `:type`/`<component>`-Knopf, DatumFeld.test.ts): Geräteleiste `data-teil="wkr-leiste"`
  je Liste (`data-liste`, `data-stand`, `data-ampel`, `data-rot` bei ✕/„!“, `data-neu` 4 s hervorgehoben, ohne Animation – blatt.test.ts liest app.css ohne @keyframes),
  Rückstandszeile `wkr-rueckstand` (ab R offenen, Vorgabe 1) und `.betrieb-naechster--rueckstand` (gelber Rand, Token `--rueckstand`) um „Als Nächstes“; bei
  `warnung === 'nachfragen'` und warnender Liste geht JEDES BETRIEB_ZEIGEN (Nächster Start, BetriebsFolge über
  `sendeGeprueft`, Einreihen-Listen) erst nach AppDialog `trotzdem-freigeben` hinaus – nie gesperrt (F4, A8, D5).
  GeraetFreigabe reicht `geraet.freigabe[b.id]` durch (Freigabe-Gruppe), i18n betrieb.freigabe.*.
  Feldtest 21.11.2026 (WKR_ANNAHMEN N8–N10): je Feld `data-erf` fertig|wartet|weg|papier mit großem Zeichen
  `.wkr-leiste-erf` (✓ ⧗ ✕ ▭; Vorrang papier/pausiert/abgemeldet → weg → wartet → fertig), Verbindung klein
  `.wkr-leiste-verbindung` (`data-teil="leiste-verbindung"`, ● ◐ ○ –; nicht bei Papier), „n im Gerät“
  `.wkr-leiste-imgeraet`; Legende als `title` der Leiste; Dialog „Trotzdem weiter?“ mit einem Satz je warnender Liste
  (`data-teil="frage-liste"`). Klassen der Leiste nie `wkr-verbindung` o. Ä. – die heißen in der Handy-Maske gleich.
  Parcours-Ampel (Nutzer 21.11.2026, P-03): StartFreigabe zeigt aus `erfassung` (fv 2) `data-teil="ampel"`
  (`data-ampel` gruen|rot|frei, nur wenn `ampelRef` = Start im Boot), Knöpfe `durchfahrt` / `durchfahrt-zurueck`
  (BETRIEB_DURCHFAHRT), Auto `data-teil="auto"` mit `auto-countdown` (eigene 250-ms-Uhr aus `autoIn`) und
  `auto-anhalten` (Prop `autoAnhalten(ref)`: BetriebView → host.halteAuto, GeraetFreigabe → Nachricht AUTO_HALT) bzw.
  `auto-aus`. Rückfrage nur über warnende Parcours-Listen (lage.ts). Stile `.betrieb-ampel*`, `.betrieb-auto` (app.css).
  Test components/betrieb/StartFreigabe.test.ts (falsche Uhr).
  Wiederholung nach Ausfall (Nutzer 26.11.2026, R11-11): StartFreigabe Prop `wiederholen(ref)` (BetriebView →
  WIEDERHOLUNG_AUSFALL; seit 27.11.2026, R13-01/R13-06, auch GeraetFreigabe → g.sende an den Host, abgelehnt mit Satz
  `geraete.ablehnung.nicht-gezeigt`/`abgemeldet`) → Knopf `data-action="ausfall"` → **AusfallWahl.vue** (`data-teil="ausfall"`, Suche
  `ausfall-suche`, Zeilen aus `bereich.gefahren`, `ausfall-waehlen`, AppDialog `ausfall` mit `ausfall-ja`/`-nein`;
  Prop `nicht` = Starter-IDs Abgemeldeter → ausgegraut mit `ausfall-abgemeldet`, 27.11.2026; StartFreigabe-Prop
  `ausfallGesperrt` aus BetriebView `state.abgemeldet`, auf dem Handy aus `freigabe[b.id].ausfallGesperrt`; seit 27.11.2026 (R13-02) auch im Parallelslalom: Paare,
  Hinweis `betrieb.ausfall.hint.runde` über tBereich, Dialog ohne `ausfall-ja`, stattdessen Knöpfe `ausfall-seite`
  `data-seite` a|b („Nur 101 (Parcours A)“, bei einem Boot „101 (Parcours A) wiederholen“) und `ausfall-beide`, keine
  Vorauswahl; abgemeldetes Boot: Knopf und „Beide“ gesperrt, Satz `ausfall-abgemeldet` `data-seite`; emit
  `wiederholen(key, nur, abbrueche)` → StartFreigabe-Prop `wiederholen(ref, nur, abbrueche)`; Prüfbefund 27.11.2026:
  `abbrueche` = SichtStart.abbrueche des gewählten Starts, die offene Rückfrage geht zu (bzw. folgt dem Start), sobald
  er nicht mehr mit derselben Zahl in `gefahren` steht; Handy-Ablehnung `geraete.ablehnung.konflikt`);
  EinreihenListe art `wiederholung` (überall, auch Handy und StartListe; `aufhebbar` → `wiederholung-aufheben` → Prop
  `aufheben(ref, abbrueche)` der StartFreigabe (Zahl aus `bereich.wiederholung`) → BetriebView bzw. GeraetFreigabe
  WIEDERHOLUNG_AUFHEBEN, holt die Werte zurück); Im Boot `data-teil="abgebrochen"`, „Zurück“ gesperrt;
  BetriebsFolge-Suche mit art `wiederholung`; texte.ts startZeile „· Wiederholung“. ErfassungTabelle: ↻
  `data-marke="wiederholung"` an der Nummer, `tr[data-wiederholung]` (betrieb/folge.ts wiederholteZellen, auch ohne
  Host), styles/erfassung.css `.erf-wiederholung-marke`.
  W3.2 (21.11.2026, Liste zuweisen): `betrieb/wkrListenWahl.ts` useListenWahl (gruppen nach Parcours bzw.
  „Parallelslalom · Racecourse A“, Titel in Oberflächensprache, `teilbar`, `ohneMaske`; listeText „Steg (Parcours 1,
  nur Ablegen)“); istHandyName (G3/J2) entfiel 21.11.2026 (Art aus dem Register, GF7). GeraeteKoppeln: `<select data-feld="koppeln-liste">` (Wahl, kein Befehl) +
  Teil-Knöpfe `data-wahl-teil` ganz|ab|an, Hinweis `ohne-maske`; Code/QR auch nur mit Liste. GeraeteListe: je Gerät
  `data-teil="geraet-listen"` (Teil-Knöpfe, `liste-entfernen`, `liste-dazu` = Auswahl + Knopf, Hinweise `listen-voll`,
  `handy-eine`, `pad-zwei`, `liste-maske`: seit W5.1 Maskenwahl, ohne Maske „Maske folgt – Papier“). WkrMatrix: `a[data-action="wkr-koppeln"]` an
  Listen ohne Gerät → `#/betrieb/geraete/<liste>`.
- WKR-Maske auf dem Handy `wkr/` (W3.3, 21.11.2026, Plan docs/plan-wkr-w3.md §5; OHNE Store, liest nur
  geraete/erfassen.ts ErfassungsQuelle – echte Erfassung oder Übung): WkrGeraet (Wurzel: Ansicht aus ablage.ts
  liesAnsicht → Wahl in `data-wahl` geraet|sonne|hell|dunkel (Vorgabe `geraet` = Wie Gerät, GF1 21.11.2026), wirksamer
  Modus in `data-modus` sonne|hell|dunkel, `data-hand`; Sprache der LISTE über texte.ts stelleWkrText/useWkrText
  (tIn, nie t()); Reiter je Liste, `nurListe`; entzogen → WkrRuhe mit Entwürfen), WkrMaske (je Liste: Steg-Teil,
  Schlange/gewählter Start, Entwurf je Tipp → merkeEntwurf, Takt wkr/maske.ts wechselTakt mit Blitz + vibrate, `inert`
  auf `.wkr-mitte`/`.wkr-unten` UND Prüfung in jedem Tipp, Korrektur mit AppDialog alt → neu, Rückgängig, Suche,
  verwaiste Entwürfe, Ruhe-Zustände), WkrKopf, WkrStarterKarte (nie der Name des Starters; einzige Namen: Co-Piloten am Steg aus der
  Besetzung seit 27.11.2026 – Props `coPiloten`/`coPilotPlatz` aus WkrMaske kartenCoPiloten/kartenCoPilotPlatz; Block
  `co-piloten` als eigene Zeile über die Kartenbreite (nicht in `.wkr-starterkarte-angaben`), darin `co-piloten-sichtbar`
  und je andere Klasse der Liste `co-pilot-platz` (aria-hidden, visibility hidden, dieselbe Rasterzelle: Höhe des
  höchsten Blocks, CP7), Zeilen `co-pilot` `data-rolle`, Klammer `co-pilot-ag` (nowrap) nur im Ablegen und nur, wenn die
  Karte den Start kennt (`zeige.bekannt`, nicht in der Korrektur eines Starts außerhalb der Schlange, CP5/CP6); Boot
  unter dem AG; Test WkrStarterKarte.test.ts, styles/wkr-geraet.test.ts „Besetzung am Steg“), WkrAusweichen (Ziffernfeld mit „E“),
  WkrKnoepfe, WkrStegReiter, WkrVorsteg, WkrDisq (zweiter Tipp setzt, X mit AppDialog), WkrFuss (Hauptknopf-Text,
  Linkshand `wkr-fuss--links`; „↩ Rückgängig“ mit gezeichnetem Pfeil `svg.wkr-pfeil` `pfeil-links`, nie ein Zeichen im
  Text – ↩ fehlt in den Schriften und käme als Emoji, R11-30 (2) 26.11.2026; Pfeil und Wort in EINEM `.wkr-mit-pfeil`,
  sonst bricht „Rückgängig“ auf dem Handy mitten im Wort, Prüfbefund 27.11.2026), WkrZuletzt (Leiste, Liste, Rückfrage-/Ablehnungs-Band, Rückgängig), WkrMehr
  (Bemerkung, Pausieren/Abmelden/Weiter), WkrRuhe (warte, leer, pausiert, abgemeldet, papier, abgeschlossen,
  entfaellt, spaeter, entzogen); texte.ts (stufeZeichen, zellenText). Stile styles/wkr-geraet.css (Tokens --wkr-*,
  Vorgabe Wie Gerät (System hell/dunkel, GF1), `data-ziel` gross ≥ 64 px / klein ≥ 48 px – JEDER `<button>` hier trägt `class="wkr-knopf…"` und
  `data-ziel`, styles/wkr-geraet.test.ts prüft das). Einbau: betrieb/GeraetFreigabe.vue (oeffneErfassung einmal je
  Gerät, Reiter `geraet-reiter` Freigabe/Liste). W3.4 (21.11.2026): WkrAbschluss („Liste abschließen“: Summe, Zeilen aus
  `pruefung` mit Tipp → Korrektur `pruef-korrigieren`, Name `wkr-name` Pflicht, `rest-papier` Pflicht bei offenen
  Starts, Ergebnis `abschluss-ergebnis` unterwegs|angenommen|abgelehnt; ersetzt in WkrMaske die Mitte; Band
  `abschluss-band` G16), WkrMehr (zusätzlich `abschliessen`, Ansicht `modus`/`linkshand`, Sprache seit 28.11.2026 als
  Raster `data-teil="sprachen"` (`.wkr-sprachen`) aller LOCALES unter Eigennamen, Knöpfe `sprache` `data-sprache`,
  `data-nur-bedien` + Titel bei Sprachen, die das Regelwerk nicht übersetzt (Prop `uebersetzbar` aus wkr/sprache.ts
  uebersetzbareSprachen, SG6), Satz `nur-bedientexte` bei gewählter solcher Sprache; bei einer Liste aus einem eigenen
  Aufbau `data-koepfe-bleiben` + Titel und gewählt Satz `eigene-koepfe` (Prop `koepfeBleiben` aus wkr/sprache.ts
  koepfeBleiben, SG3, Prüfbefund 28.11.2026), `probe`, `uebung-ende`; auch in
  Ruhe-Zuständen außer „warte“), WkrProbe (Start
  „P“, Schritte code → zurueck → haupt bzw. Vorsteg x → haupt, Takt mit Sperre, OHNE Quelle – sendet nie; WkrDisq/
  WkrVorsteg melden dafür `xNein`), WkrUebung (Wahl Regelwerk × Liste in Oberflächensprache t(), dann WkrGeraet mit
  oeffneUebung; in GeraetApp für `#/uebung`; seit 28.11.2026 Vorgabe-Regelwerk nach der Oberflächensprache
  (wkr/uebung.ts uebungsRegelwerk, A-21) bis zur eigenen Wahl, `sprache: locale` an oeffneUebung, SG5; jeder Wechsel
  des Regelwerks – auch der über die Sprachwahl – setzt eine dort fehlende Liste auf „Tor 5“, watch, Prüfbefund 28.11.2026).
  Sprache der Maske (Plan Sprachen, Scheibe A7, Weg B, 28.11.2026): WkrGeraet rechnet je Liste spracheVon (wkr/sprache.ts
  maskenSprache: Wahl → Liste „X+en“ → X → ohne Sicht `locale`) und sichtVon (sichtInSprache); WkrMaske/WkrPruefliste
  bekommen Prop `sprache` (statt `sprache-wahl` liste|andere) und übersetzen Sicht und Schlange selbst (startsInSprache);
  maskeFuer/probeMaske/bildTreffer/tabellenSpalten nehmen keine Sprache mehr. WkrGeraet: Ansicht über schreibeAnsicht, Probe je Raum+Liste (`raum`),
  Ereignis `uebungEnde`. GeraetFreigabe: Verweis `a[data-action="ueben"]` → `#/uebung`.
  Prüfbefunde W3 (21.11.2026): Korrektur aus `quelle.stand(z)` (nie aus `zellen` der Zeile), WkrDisq/WkrVorsteg mit
  `:key` je Start + `gesperrt`, gedaechtnis.ts („So lassen“/„behalten“ je Quelle und Liste), Ausweichen-Tasten aus den
  Buchstaben der Startnummern, `.wkr-unten` sticky (`.wkr-mit-reiter`), „Rückgängig“ in der Leisten-Zeile,
  „Keine Bestätigung“ `.wkr-kopf-ueber`; auch `<a>` braucht `.wkr-knopf` + `data-ziel`.
  Pad bis W5 (21.11.2026, WKR_ANNAHMEN T10: mittige 560-px-Spalte über padding-inline mit --wkr-umfeld) – entfallen mit
  W5.1 (22.11.2026, siehe unten).
  W5.1 Pad-Rahmen (22.11.2026, Plan docs/plan-wkr-w5.md §4, WKR_ANNAHMEN PD1–PD6, MW1–MW3): WkrGeraet rechnet die
  Anordnung über wkr/anordnung.ts aus systemModus.ts useFenster (innerWidth/innerHeight + `resize`; ersetzt useMedien)
  und `quelle.typ` (Art aus der Kopplung) → `data-anordnung` handy|padQuer|padHoch, `data-spalten`, Rundenband
  `data-teil="runden-band"` (PD4: A und B mit demselben nächsten Start), `data-teil="spalten"` (Raster über
  `--wkr-spalten`) mit `.wkr-spalte` je Liste (`data-liste`, am ganzen Steg `data-steg-teil` ab|an); Rest-Reiter teilen
  sich die letzte Spalte (Pad: `listen-reiter` oben in der Spalte, Handy: unten wie bisher); abgemeldete Liste je Spalte
  WkrRuhe; Probe von selbst je Spalte (`proben`, je Maske MW3). WkrMaske: Mitte ausgelagert in **WkrMitte.vue** (Wahl
  Vorsteg/DisqOrt/Disq/Bojen/Knöpfe, Bild (W5.2), Zeit (W5.4), Tabelle (W5.5) über `maske`; gleiche `:key` je Start), Inhalt in
  `.wkr-maske-haupt`, daneben/darunter **WkrSeite.vue** (`data-teil="seite"`: `seite-schlange` mit `seite-aktiv` und
  `seite-waehle`, `seite-suche` → WkrAusweichen.oeffne, `seite-eintraege-text` = texte.ts zellenText des Entwurfs + `seite-summe`
  Σ, `seite-zuletzt` mit `seite-korrigieren`, Parcours-Zeichnung PD6; `data-kompakt` ab zwei Spalten ohne Zuletzt/Zeichnung),
  `.wkr-unten` danach (Fuß über die volle Breite); Props `seite` rechts|unten|kompakt, `stegTeil` (Spalte fest, kein
  Wechsel, Abschluss-Band nur Ablegen), `ohneLauf`, `masken` → WkrMehr `masken-wahl` (Knöpfe `maske` `data-maske`,
  Bild seit W5.2, Tabelle seit W5.5 wählbar (auf dem Handy ausgegraut, `masken.aus`); fest → `maske-fest`), Ereignis `maske` → WkrGeraet (ablage.ts
  mitMaskenWahl). PD5: Band `attempt-wechsel` („23 · ATTEMPT 2“, `.wkr-attempt` invers) + Sperre attemptSperreMs.
  `data-maske` an `.wkr-maske`. Stile: `.wkr-geraet[data-anordnung=pad…]` (--wkr-ziel = --wkr-ziel-pad 72 px, volle
  Breite, Startnummer 96 px auch auf Bojen quer), `.wkr-spalten`, `.wkr-maske[data-seite='rechts']` (7fr/3fr, Fuß
  darunter), `.wkr-seite*`, `.wkr-attempt`, `.wkr-runden-band`; geraet.css gibt die Hülle nur bei Pad-Anordnung frei
  (Banner/Reiter 720 px mittig). Bedienrechner: GeraeteListe je Liste mit Maske `data-wahl-maske` + `maske-fest` →
  setzeAufgaben (Aufgabe.maske/fest; wkrListenWahl.ts ListenWahl.`bojen`).
  W5.3 Knoten-Prüfliste (22.11.2026, Plan docs/plan-wkr-w5.md §6, WKR_ANNAHMEN KN1–KN8): **WkrZiffern.vue** (Grundform,
  `data-teil="ziffern"`, v-model, Tasten `data-taste` 0–9 + Buchstaben der Startnummern + ⌫, alle `data-ziel="gross"`,
  Anzeige `ziffern-anzeige`; W5.4 baut die Zeit darauf) und **WkrPruefliste.vue** (statt WkrMaske, wenn die Sicht
  `bestand` trägt – WkrGeraet `istPruefliste`; `.wkr-pruefliste` mit `data-maske="pruefliste"`, `data-pad`): Kopf
  `pruef-nr`/`pruef-klasse`/`pruef-offen`, Knoten `pruef-knoten` (`data-feld`, `data-wahl` ok|fehler|offen, Knöpfe
  `pruef-ok`/`pruef-fehler`), Hauptknopf `haupt` seit 22.11.2026 (R8-31, KN10) aktiv ab gewählter Nummer: „✓ Alle
  richtig“ / „✓ Rest richtig · Σ n“ (wkr/maske.ts restRichtig, dann abschicken) / „Abschicken · Σ n“ bzw. Korrektur;
  Vorschlag `pruef-vorschlag` (`data-start`, KN9 wkr/tisch.ts naechsterOffener nach quelle.zuletzt) im leeren Feld, seit KN12 (Prüfbefund 22.11.2026) vorbelegt: `treffer` = Vorschlag, Kopf „Nr. 9“, Knoten + „Alle richtig“ sofort;
  Rückfrage `pruef-frage` (`pruef-frage-ja`/`-nein`, KN11) an Stelle der Knoten bei erledigter oder selbst
  geschickter Nummer, „Korrigieren“ aus WkrAbschluss gilt als Ja;
  Bänder `pruef-unbekannt`/`pruef-korrektur`/`pruef-erledigt`, Rückmeldung `pruef-letzte`; offene Nummern
  `pruef-offene` (`pruef-waehle`; Pad rechts, Handy `<details>`); `pruef-abschliessen` → WkrAbschluss mit Punkt `ohne`.
  Kein Takt, keine Probe, kein Overlay. Übung (R7-45, 22.11.2026, Y4): **WkrVorziehen.vue** (`uebung-vorziehen`,
  Knöpfe `data-action="uebung-vorziehen"` `data-klasse`) in WkrMehr (Prop `vorziehen`, Ereignis `vorziehen` →
  quelle.zieheKlasseVor, klappt zu) und in WkrPruefliste als `<details data-teil="pruef-vorziehen">`; Vorschlag nimmt
  quelle.vorgezogen. Test WkrPruefliste.test.ts „Klasse vorziehen“. Stile `.wkr-pruef-*`, `.wkr-ziffern-titel`. WkrUebung: Liste „Knoten (am
  Tisch)“. Bedienrechner: WkrMatrix-Block `wkr-tisch` (`wkr-tisch-offen`, Bedienung über WkrListeBedienung mit
  `bereich` null, ohne „Papier ab“; Abschluss „ganze Liste“), wkrListenWahl Gruppe „Am Tisch“ (ListenWahl.`tisch`),
  GeraeteListe `data-maske="pruefliste"` statt Maskenwahl. Tests: components/wkr/WkrPruefliste.test.ts,
  views/BetriebWkr.test.ts „Knoten am Tisch“, views/BetriebKoppeln.test.ts (Gruppe).
  W5.4 Zeit-Listen (22.11.2026, Plan docs/plan-wkr-w5.md §7, WKR_ANNAHMEN ZT1–ZT4): **WkrZiffern.vue** voll (Prop
  `zeit`: Taste „,“ (Zeichen der Liste aus texte.ts `dezimal` = i18n dezimalzeichen, englisch „.“, gespeichert „,“), Anzeige die Uhr „1:23,45“, `ziffern-deutung` „= 1 min 23,45 s“
  bzw. „so nicht lesbar“ als rote Fläche, `data-lesbar` ja|nein, `ziffern-getippt`); **WkrZeiten.vue** (`data-teil=
  "zeiten"`, `data-anordnung` reiter (Handy) | nebeneinander (Pad); Felder `zeit-feld` mit `data-feld`/`data-stand`
  offen|zeit|unlesbar|keine/`data-aktiv`, `.wkr-zeit-feld--aktiv` umrandet; EIN Ziffernblock fürs aktive Feld, springt
  seit 22.11.2026 (R8-35, ZT6) nach einer fertigen Zeit (wkr/maske.ts zeitVollstaendig) ins nächste Feld, nie im letzten; `keine-zeit` → `keine-zeit-grund` `data-grund`, Stand `keine-zeit-stand` mit `keine-zeit-weg`).
  WkrMitte: art `zeit` → WkrZeiten; Bojen mit `aufbau.zeiten` → WkrZeiten unter Bojen/Bild. WkrMaske: setzeZeitFeld/
  setzeKeineZeitFeld, haupt erst bei `fertig`, Zeile mit `kz` (Zeit-Listen immer), Korrektur mit quelle.keineZeit,
  Zuletzt/Seite/Korrektur-Dialog über texte.ts zellenText(…, keineZeit) (Uhr, „Zeit 3: keine Zeit“), Entwurf über
  entwurfZellen. WkrFuss Props `zeitenOffen` (gesperrt „noch 2 Zeiten“, `data-offen`) und `mitZeit` („Zeiten
  abschicken ✓“). WkrProbe Schritte `zeit` („Tippe bei „Zeit 1“ 83,45 ein“) → `zeitRest` (nach dem Sprung eine weitere Zeit oder
  „keine Zeit“ – freiwillig, ZT5) → haupt. WkrFuss „noch 1 Zeit“ zählt seit ZT5 nur das erste Feld + unlesbare. WkrUebung Liste
  „Zeit (Zeitnahme)“. Bedienrechner: WkrMatrix `mzelle-keine-zeit` + Grund im Titel und in der Karte, WkrEingang
  `wkr-keine-zeit` an Rückfrage und Vorschlag; ErfassungTabelle markiert über zeilenMarken von selbst. Stile
  `.wkr-zeiten*`, `.wkr-zeit-feld*`, `.wkr-ziffern-deutung*`. Test components/wkr/WkrZeiten.test.ts, views/BetriebWkr.test.ts
  „Keine Zeit“, GeraetWkr.test.ts „Liste mit Zeitfeldern (W5.4)“.
  W5.5 Maske „Tabelle“ (22.11.2026, Plan docs/plan-wkr-w5.md §8, WKR_ANNAHMEN TB1–TB5): **WkrTabelle.vue**
  (`data-teil="tabelle"`, `data-korrektur`, `data-fehler` = Zahl): Kopf `tabelle-kopf`/`tabelle-unter` (wkr/tabelle.ts
  kopfGruppen), Zeilen `tabelle-gesendet` (`data-z`, `data-stufe`, `tabelle-zeichen` ✓/↑/!/✗, Knopf
  `tabelle-korrigieren`), `tabelle-aktiv` (Eingaben je `data-feld`, `data-fehler` = Code nach dem Verlassen,
  Satz `tabelle-fehler`; in der Korrektur mit `data-z` an ihrem Platz), `tabelle-naechste` (`data-start`); Hinweis
  `tabelle-tasten`, `tabelle-fehlerzahl`. Enter = nächste Zelle, in der letzten = `abschicken` (bei Fehlern Fokus auf
  den ersten), ←/→ am Rand, Esc = `abbrechen` (nur Korrektur), Fokus in der ersten Zelle beim Aufbau und nach der
  Sperre. Gibt `entwurf` hinauf (WkrMaske aendere) und `fehler` (WkrMaske `tabellenFehler` → haupt gesperrt, WkrFuss
  `zellenFehler` „2 Zellen prüfen“); DISQ im Fuß entfällt. WkrMitte zeigt sie zuerst bei `maske === 'text'` mit Prop
  `tabelle` (nicht auf reinen Zeit-Listen). Typ TabellenGesendet in texte.ts. WkrGeraet: masken.`aus` (TB1), keine
  Probe bei Tabelle (TB2). WkrUebung: `uebung-maske` „Tabelle“ nur auf einem Pad. Bedienrechner GeraeteListe:
  `data-wahl-maske="text"` für ein Handy ausgegraut (title geraete.liste.maske.nurPad). Stile `.wkr-tabelle-*` (nicht
  `.wkr-tabelle` – die gehört WkrEinteilung in app.css). Test components/wkr/WkrTabelle.test.ts.
  W5.2 Maske „Bild“ (22.11.2026, Plan docs/plan-wkr-w5.md §5, WKR_ANNAHMEN BD1–BD7): **WkrBild.vue** (`data-teil="bild"`,
  `data-art` svg|schema, `data-weg`, `data-klasse`): Klassen-SVG inline über wkr/bild.ts inlineSvg (Präfix je Bild),
  Parallelslalom seit 22.11.2026 (R8-19) Parallel.svg inline (`bild-flaeche` mit `data-racecourse`; seit 23.11.2026
  ohne Titel und Namensnennung – Name „Racecourse A“ nur als `aria-label` der figure; seit 23.11.2026 (R9-05…07) eine
  Bahn ohne Steg, für A und B dieselbe mit denselben Treffern `A_Boje<n>`/`A_StartZiel_*`, nichts gedimmt), nur ohne Datei das Schema `bild-schema`
  (`data-racecourse`), Umschalter `bild-weg` (`data-weg` hin|rueck|rueck2, Zahl), Treffer
  `data-action="bild-boje"` mit `data-bild-id`/`data-feld`/`data-anzahl`/`data-disq` – als Kreise über der Lage
  (getBBox + getBoundingClientRect, ≥ 15 mm, schiebeAuseinander) oder ohne Lage (Test-DOM) als Liste `bild-ersatz`;
  Stand „✔ 5“/„2×“/„5 G“; Disq. `bild-disq-modus` → `bild-disq-tippe` → Tipp → WkrDisq (seit 22.11.2026 auch Langdruck auf den Treffer); Kataloge der Seite über
  WkrKnoepfe. WkrMitte zeigt es bei `maske === 'bild'` und vollständiger Zuordnung (Prop `bild`, sonst WkrBojen, BD2);
  WkrMaske rechnet `bildZuordnungJetzt` (bildTreffer), dann WkrSeite auch auf dem Handy kompakt (Einträge Pflicht),
  keine WkrParcoursBild dazu. WkrProbe Prop `bild`/`pad`: Schritte bild → zurueck → rueckweg → haupt (`data-maske`).
  WkrGeraet: probeBildVon (wkr/bild.ts probeBild). WkrUebung: `uebung-maske` (Knöpfe|Bild nur bei Bojen-Listen, Vorgabe
  nach Fenstergröße wie MW1) → ablage.ts mitMaskenWahl. Stile `.wkr-bild*` (Tokens --wkr-bild-*). Test WkrBild.test.ts.
  Prüfbefunde 22.11.2026: **WkrBildNachweis.vue** (`bild-nachweis`, Namensnennung CC BY-NC-SA, Lizenz als
  `<a class="wkr-knopf" data-ziel="klein">`) – seit 23.11.2026 (Nutzer: „nimmt kostbaren Platz weg“) nicht mehr unter
  WkrBild/WkrParcoursBild, sondern unter „Mehr“ (WkrMehr Prop `nachweis`, aus WkrMaske bei Zeichnung oder Bild); „Rück 2“ merkt WkrMitte je Start; Drehung über
  wkr/bild.ts wirksameDrehung + CSS max-height (--wkr-bild-rest), Kreis --wkr-bild-kreis ≥ --wkr-ziel; WkrTabelle
  fokussiert von selbst nur ohne Fokus in einer anderen `.wkr-spalte`; useFenster ignoriert reine Höhenänderungen bei
  Fokus in einem Eingabefeld (Tastatur, Test systemModus.test.ts); WkrMatrix `.wkr-tisch` in app.css.
  Test der Mehrfachwahl: components/wkr/WkrDisqOrt.test.ts (22.11.2026).
  Nutzer 24.11.2026 (WKR_ANNAHMEN BL1–BL7, UK2–UK7, Y5): WkrMehr `bild-lage` (Prop `bildLage` {art klasse|parallel, wahl,
  wirksam}; Knopf `bild-lage-auto` „Automatisch“ (Ereignis mit `null` = Eintrag weg, gedrückt ohne Wahl) und Knöpfe
  `bild-lage` `data-lage` 0|90|180|270 (gedrückt nur die Wahl; Texte `wkr.geraet.bild.lage.<art>.<seite von Start/Ziel>`,
  seit 26.11.2026 „Start/Ziel …“ statt „Steg …“, BL7), Satz `bild-lage-text`, ohne Wahl `bild-lage-vorgabe`;
  Ereignis `bildLage`) statt `bojen-ansicht`, sobald das Bild zu sehen ist (WkrMaske `mehrBojenFolge`/`mehrBildLage`;
  Bojen-Folge nur bei Bojen-Knöpfen); gemerkt in WkrGeraet (`bildLagen` → WkrMaske, `bild-lage` → WkrProbe) → WkrMitte
  `bildLage` → WkrBild Prop **`lageWahl`** (nicht `lage` – so heißt dort die Lage der Treffer), `data-lage`, Ereignis
  `drehung` (wirksam) → WkrMitte `bildDrehung`; Ziffern aufrecht über wkr/bild.ts aufrechtTransform (`data-aufrecht`).
  WkrMehr: WkrVorziehen ganz unten unter `uebung-ende`; WkrPruefliste: `pruef-vorziehen` unter dem Fuß. WkrMaske
  erklaerungAusDemBild (seit 26.11.2026, R11-14, UK7 – vorher kopfAusDemBild, der Kopf rollte mit): in der Übung nach
  haupt()/nichtGestartet() (nachDemAbschicken) und noch einmal, sobald die nächste
  Karte steht (`naechsteKarte`, UK5 – nicht am Overlay-Ende; bis dahin `halteStil` min-height = Höhe beim Abschicken)
  scrollIntoView auf systemModus.ts zielNachErklaerung: das Band `wach-hinweis`, wenn es steht (seit 27.11.2026 UNTER
  der Erklärung, bleibt stehen), sonst die `.wkr-spalte` der Maske (Kopf am Rand, nur die Erklärung darüber geht
  hinaus; ref `maskeRef`), nicht bei `seite` kompakt; WkrPruefliste ebenso nach abschicken() (UK6, ref `wurzelRef`). Rollen über
  systemModus.ts rolleAnDenRand (block start, ohne Gleiten bei „Bewegung reduzieren“). Beim Bild gibt WkrMaske WkrMitte
  `bojenFolgeWirksam` = Vorgabe (BL6: Ortswahl der Disq. nie in einer verborgenen Folge). Tests:
  components/wkr/WkrMehr.test.ts, WkrUebung.test.ts (Fake-Uhr mit folgeMs [2000, 2000]), WkrBild.test.ts, WkrPruefliste.test.ts.
  Langdruck (R7-21/R8-23, 22.11.2026, WKR_ANNAHMEN U3/BD7/LD1–LD4): **wkr/langdruck.ts** useLangdruck({kurz, lang,
  langMoeglich, gesperrt}) → `an(x)` für `v-on` (Tipp beim pointerup, Langdruck ab langdruckMs, Abbruch ab
  langdruckWegPx bzw. pointercancel, Loslassen solange ein Druck läuft auch am `window` (Capture; Knopf kann nach dem Langdruck aus dem DOM sein, Prüfbefund 22.11.2026), contextmenu weg, `click` ohne vorherige Berührung = Tastatur = kurz) und `fuellt`
  (→ `data-langdruck="fuellt"`, fester Ring --wkr-langdruck, keine Übergänge). WkrBojen (Prop `gesperrt`, Ereignis
  `disqBoje`) → WkrMitte `disqAnBoje` (Prop `disqBoje`) → WkrMaske/WkrProbe `oeffneDisqAnBoje` → WkrDisqOrt Prop `boje`
  (beginnt im Schritt `boje`); WkrBild öffnet seine Buchstabenwahl selbst (`langeAufBoje`). Boje ohne Buchstaben: auch
  ein langer Druck ist ein Tipp. WkrBild-Umschalter wechselt seit R8-20 nur von Hand (BD4). Test
  components/wkr/langdruck.test.ts (Fake-Uhr), WkrBild.test.ts, GeraetWkr.test.ts „Langdruck auf eine Boje“.
  Feldtest 21.11.2026 (N1–N7 in WKR_ANNAHMEN): WkrUebertragen (Overlay `data-teil="uebertragen"` über der ganzen Maske
  nach dem Abschicken, ohne Knöpfe, `data-phase` laeuft|beantwortet; auch in WkrProbe), WkrKopf `bestaetigungFolgt`
  (`.wkr-kopf-ueber`), WkrFuss „DISQ“ ↔ „FEHLER“ (nennt das Ziel), WkrDisq `titel` („Disq.“ über der offenen Liste),
  WkrAusweichen „Andere Startnummer …“ `.wkr-knopf--breit`, WkrProbe-Ende (`probe-ende`, `probe-wiederholen`, `uebung`),
  WkrGeraet `bildschirmKannAus` → Band `wach-hinweis` (Ausblenden: gedaechtnis.ts wachHinweisWeg; Prop von GeraetApp über
  GeraetFreigabe bzw. WkrUebung). Klassen der Maske NUR in styles/wkr-geraet.css (app.css lädt danach und gewann bei
  gleichen Namen – umbenannt: wkr-starterkarte*, wkr-zuletzt-leiste*, wkr-grau-text, wkr-feldgruppe; Test prüft alle
  Stylesheets); Code-Knopf: `.wkr-code-nr` + `.wkr-code-mitte` (Text + Punkte) + Zähler.
  Neuladen/Hinweis (21.11.2026, N11–N13): WkrKopf Prop `verbindung` verbinde|verbunden|getrennt (`data-lage`, Band
  `getrennt` nur bei `getrennt`, Zahl nur > 0); Hinweis `pruefen` mit `hinweis-oeffnen` („601 öffnen“) → WkrMaske
  oeffneHinweis (gesendet → Korrektur, offen → Eingabe, unbekannt → WkrAusweichen.oeffne(nr) bzw. `hinweis-unbekannt`).
  Prüfbefunde W4 (21.11.2026, S1–S5): „gesendet“ nur im laufenden Punkt; `hinweis-unbekannt` mit „Gesehen“
  (`hinweis-unbekannt-weg`), weg sobald ein Start erscheint; Hinweis im Kopf `.wkr-kopf-ueber.wkr-kopf-hinweis`;
  Bojen-Schalter mit Prellschutz (tippeBojeKnopf); WkrBojen Stand `.wkr-bojen-zahl` + `.wkr-bojen-max` (`boje-max`).
  W4.2 (21.11.2026, Bojen-Maske, Plan docs/plan-wkr-w4.md §5): WkrBojen (Mitte: Abschnitte in Fahrtfolge, je Halt
  `data-teil="halt"` mit `data-halt`/`data-weg`/`data-durchfahrt`, Knöpfe `data-action="boje"` `data-feld`
  `data-art` schalter|zaehler `data-anzahl`, zwei Spalten nach `boje.spalte` über gridColumn, volle Breite ohne
  Seite; Katalog-Abschnitte über WkrKnoepfe; ohne Umschalter Kopfzeilen `weg-kopf`), WkrWegUmschalter (`data-action=
  "weg"` `data-weg` hin|rueck, „HINWEG · n“, wechselt nie von selbst). WkrMaske: art `bojen`, Seite je Start und Teil
  in gedaechtnis.ts `wege` (Korrektur `k|z`, beginnt auf Hinweg), Klassenwechsel-Band `klassen-wechsel` in
  `.wkr-karten-platz` (absolut unter der Karte, klassenWechselMs), `.wkr-maske--bojen` (Nummer 80 px). WkrFuss art
  `bojen` wie Katalog. WkrProbe: Schritte boje → zurueck → zaehler → rueckweg → haupt (Q1). WkrUebung: Listen
  gate135/gate245/parcoursms, `parallel` nur unter UIM (hasParallel). texte.ts zellenText: Bojen „Tor 1 H L: 5“, in
  der Folge der Maske. Stile `.wkr-bojen*`, `.wkr-klassen-wechsel`, `.wkr-karten-platz` (nur --wkr-*).
  „Nicht gestartet · Disq. X“ (Nutzer 24.11.2026, WKR_ANNAHMEN NG1–NG7; ersetzt „Nicht vorbeigekommen“ W4.3 und dessen
  Disq. J): WkrMehr Prop `nicht-gestartet` (Startnummer oder null) → Knopf `data-action="nicht-gestartet"`, AppDialog
  `wkr-nicht-gestartet` („23 nicht gestartet?“ + Satz, was eingetragen wird; `nicht-gestartet-ja`/`-nein`), Ereignis
  `nichtGestartet`; WkrMaske `nichtGestartetNr` (jede Liste mit eigenem Disq.-Feld – wkr/maske.ts nichtGestartetZellen;
  nicht in der Korrektur) und `nichtGestartet()` (verwirft den Entwurf, schickt X allein im Disq.-Feld, Overlay wie
  beim Abschicken); `oeffneKorrektur` und `ladeEntwurf` (nach „Rückgängig“ einer wartenden X-Zeile, Prüfbefund
  24.11.2026) nehmen X aus dem Entwurf, wo die Knöpfe es nicht anbieten (wkr/maske.ts ohneFremdesX, NG5); Zuletzt,
  Korrektur-Dialog und Prüfansicht über texte.ts zellenText („nicht gestartet (Disq. X)“, istNichtGestartet); Tabelle
  zeigt X in der Disq.-Spalte.
  Nutzer 21.11.2026 (U1–U4), umgebaut nach W4-12 (21.11.2026, BZ1/BZ4): WkrBojen Knopf `boje-disq-modus`
  („Disq. an Boje …“) emittiert nur `disq` – derselbe Einstieg wie DISQ im Fuß (WkrFuss `mit-disq` auch ohne
  Disq.-Feld, sobald eine Boje Buchstaben annimmt). Beide öffnen WkrDisqOrt (`data-teil="disq-ort"`, `data-schritt`
  wo|boje|keine): Zeilen `disq-ort-halt` mit Knöpfen `disq-ort` (`data-feld`, `data-disq`), `disq-ort-keine`
  („Keine Boje / ganzer Parcours“ → WkrDisq des Disq.-Felds), dann WkrDisq mit den Buchstaben der Zelle (Titel
  „Disq. an Tor 3 · Rück R L“), `disq-ort-zurueck`; an einer Boje seit R7-14 (22.11.2026, BZ7) Mehrfachwahl: jeder
  Buchstabe an/aus, Knopf `disq-ort-fertig` („Fertig · J, D“, `data-anzahl`) → `fertig` → Bojen (ebenso in WkrBild;
  WkrProbe: Schritt `bojeDisq` erst nach „Fertig“). Boje `data-disq` („J, D“ in Katalogfolge, wkr/maske.ts
  bojenDisqVon) + Klasse `wkr-bojen-knopf--disq` zeigt Punkte UND „Disq. J, D“ (`boje-disq-stand`,
  `.wkr-bojen-disq-stand` bricht um), nimmt weiter Tipps; Bild-Stand in Zellform „5, J, D“. WkrMaske
  `setzeBojenDisq`, Fuß nennt Buchstaben an Bojen mit (`fussDisq`), `:key` je Start. Stile `.wkr-disq-ort*`. Bojen-Folge
  (Nutzer 22.11.2026, V3; „Wie der Parcours liegt“ samt Start oben/unten und Tauschen entfernt): Prop `folge`
  (wkr/maske.ts BojenFolge) an WkrBojen (`data-folge` gedreht|fahrt|untereinander, Zeilen über bojenAbschnitte,
  Umschalter über mitUmschalter), WkrDisqOrt (bojenAbschnitteAlle) und WkrProbe (Prop `bojenFolge`; Schritt `bojeDisq` =
  Punkt + Buchstabe über WkrDisqOrt an der ersten passenden Zeile des Rück-Reiters in SEINER Folge, FEHLER im Fuß nur
  bei offener Ortswahl; ohne `rueckweg` unter `untereinander`). WkrMehr `bojen-ansicht` (Knöpfe `bojen-folge` mit
  `data-folge`, Satz `bojen-folge-text`) → Ereignis `bojenFolge`; WkrGeraet reicht `ansicht.bojenFolge` an WkrMaske
  (`bojenFolgen`) und WkrProbe (`bojenFolge`).
  Parcours-Ampel/Abschluss (Nutzer 21.11.2026, P-03, R6-10, W3-40): WkrStarterKarte Prop `ampel` →
  `data-teil="karten-ampel"` (Punkt + Wort, Tokens --wkr-gruen/--wkr-ampel-rot); WkrMehr ohne `abschliessen` (nur das
  Band, mit `abschluss-zweck`, `data-laeuft` am Band); WkrAbschluss Prop `laeuft` → AppDialog `wkr-abschluss-laeuft`
  (`abschluss-laeuft-ja`/`-nein`) vor dem Senden.
  Nutzer 21.11.2026: WkrRuhe art `abmeldung` (Band `abmeldung-band` „Von Tor 5 abgemeldet“, `abmeldung-weg`, „Zuletzt“
  `zuletzt-lesend`, Entwürfe `entwuerfe-lesend`, kein „Weiter digital“); WkrGeraet führt abgemeldete Listen weiter als
  Reiter (quelle.abgemeldet), GeraetFreigabe ebenso; WkrMatrix Zelle `spaeter` „…“ (Steg-Anlegen kommt noch).
  Bedienrechner: ein X vom Gerät ist ✕ wie jedes X (Zelle `nv` ⊘, `wkr-nv`, `abschluss-nicht-vorbei` und VerlaufPanel
  `wkrNichtVorbei` entfielen 24.11.2026); WkrEingang-Marke „keine Zeit“ heißt `.wkr-eingang-marke` (app.css,
  --rueckstand-*).
  Gerät-Feinschliff (Nutzer 21.11.2026, WKR_ANNAHMEN GF1–GF11): `wkr/systemModus.ts` useSystemModus/useWirksamerModus
  (Ansicht „Wie Gerät“ = `modus: 'geraet'`, live über matchMedia; WkrGeraet `data-modus` wirksam, `data-wahl` die
  Wahl; WkrMehr Knopf `data-modus="geraet"`) und useMedien (Pad quer ≥ 1000 px, genau zwei Listen nebeneinander – seit
  W5.1 ersetzt durch useFenster + wkr/anordnung.ts); WkrKnoepfe (24.11.2026, CM3/CM4: `data-max`, `data-naechster`
  zaehlt|danach|nichts, `data-danach`, Zeile `code-grenze` „höchstens 1×“/„nächster = Disq. D“/„Disq. D gesetzt“,
  `.wkr-code-grenze`) `wkr-code--aus`
  (`data-aus`, `data-teil="code-aus"`, drückbar); WkrStegReiter `data-teil="steg-stand"` (✓ bzw. „· n“, `data-offen`);
  WkrGeraet Übung: `<details data-teil="uebung-erklaerung">` (gemerkt `uebungErklaerungZu`) und
  `data-action="uebung-beenden"` unter der Maske; WkrRuhe `warte` mit `neu-verbinden` (Prop `neuVerbinden`, WkrMaske
  nach verbindeKarenzSek, lädt die Seite neu); WkrMaske `soLassen` (Band weg + quelle.soLassen bei Rückfragen),
  Klassenwechsel-Band nur beim ersten Start der Klasse im Punkt (gedaechtnis.ts `klassenGesehen`), WkrParcoursBild
  (`data-teil="parcours-bild"` unter den Knöpfen, Sicht `bild`, Tokens --wkr-bild-*), „nicht vorbeigekommen“ als Disq. J
  (ersetzt 24.11.2026 durch „Nicht gestartet · Disq. X“, oben); betrieb/WkrEingang `data-teil="wkr-so-lassen"` (.wkr-so-lassen in app.css); WkrMatrix
  `data-teil="mzelle-disq"` (✓ mit Disq.); GeraeteListe Art `data-wahl-typ` handy|pad|rechner (host.setzeTyp), Hinweise
  `handy-eine`/`pad-zwei` nur über LISTEN_EMPFEHLUNG der Art (istHandyName entfällt); GeraeteKoppeln: Freigabe nie
  vorgewählt (W3-26).
  WKR-Name (Nutzer 21.11.2026, W3-13, WN1–WN3): WkrMehr Prop `wkrName` (WkrNameLage, null in der Übung) →
  `<fieldset data-teil="wkr-name">` mit `wkr-name-mehr`, `wkr-name-setzen`, `wkr-name-einteilung` (zurück), Sätze
  `wkr-name-einteilung|-abweichend|-eigen|-ohne`, Ereignis `wkrName` → WkrMaske quelle.setzeWkrName; WkrAbschluss
  vorbelegt mit quelle.wkrName(...).name, sonst G12; ein dort geänderter Name wird Name der Liste auf dem Gerät.
  Bedienrechner: GeraeteListe je Liste `liste-wkr-name` („WKR: …“) bzw. `wkr-name-abweichend` mit
  `wkr-name-uebernehmen` (SET_WKR_NAME, wkr/sicht.ts einteilungsParcours); WkrListeBedienung Zeile `wkr-name` ebenso
  je Gerät (`data-geraet`). Stil `.geraete-wkr-name` (app.css).
- Druck nach Modus (Nutzer 21.11.2026, WKR_ANNAHMEN Z1–Z7): `wkrDruck.ts` useWkrDruck() → {trotzdem (merke
  `listen.wkr.digitalDrucken`, ein Schalter für alle vier), teile(boegen) → {gedruckt, digital}} über wkr/druck.ts und das
  Register (useGeraeteHost, Steg je Teil); WkrListen, ParallelWkrListen, LaufzettelListen, ParallelLaufzettel zeigen und
  drucken nur `gedruckt` (Laufzettel: keine Kästchen, Zettel ohne Liste entfällt) und darüber WkrDigitalHinweis
  (`data-hinweis="nur-digital"`, no-print, Schalter `data-feld="digital-drucken"`). Test views/WkrDruck.test.ts.
- Panels: BeispieldatenPanel (EINZIGE Stelle für Beispiel-Knöpfe, 21.11.2026; Starter und saat entstehen hier:
  Gesamtzahl `beispiel-gesamt` nach Art (Vorschlag), `beispiel-gesamt-neu` „Vorschlag neu“, je Klasse Zahlfeld
  `beispiel-klasse|<k>` (R6-02), Summe `beispiel-summe`, merke `beispiel.klassen` {art, gesamt, klassen, hand}; Verteilung
  domain/generate.ts verteileAufKlassen (seit R7-51 22.11.2026 mit `fest` = Hand-Zahlen, markiert `data-hand` + ✎
  `beispiel-hand`, Knopf `beispiel-klassen-zuruecksetzen` nur mit Hand-Zahlen; BS3 umgebaut, BS4); Herkunft beispielHerkunft (Clubmeisterschaft keine, R6-01); Beispiel-Besetzung, -gewichte,
  -Boote, -Co-Piloten; confirm vor dem Ersetzen), BesetzungPanel (ohne Beispiel-Knöpfe; seit 26.11.2026 je Klasse
  `coPilot|<k>`, `coPilotKg|<k>`, `ersatz|<k>`, `ersatzKg|<k>`, Ausgleich `data-ag="<k>|<rolle>"` (Gewicht ohne Namen:
  „zählt erst mit Namen“, 27.11.2026), Satz + Verweis
  `co-pilot-ausgleich` → Einstellungen `?durchschnittsgewichte`), EigeneAufbautenPanel, LogosPanel (Logos der Listen, verkleinert beim Einlesen),
  AufbauAssistent + ZuordnungImBild (Rückgängig mit gezeichnetem Pfeil `svg.zib-pfeil`, 27.11.2026) + BlickErklaerung, VerlaufPanel, OfflinePanel, AppearancePanel, EingabenHinweis,
  HerkunftWahl (Listenform), SettingsNav. Klein: AppDialog, AppLogo, LocaleFlag (Bild aus flaggen/bilder.ts über
  SPRACHDATEN `staat`, für jede Sprache; seit 28.11.2026 ohne gezeichnete de/en), LocaleSelect (Eigennamen über i18n
  sprachName, Folge LOCALES, `data-teil="sprachwahl"`, Einträge `data-sprache`, Liste rollt; `geraet` = kleine Fassung
  auf Geräten (SP-10: Leiste von GeraetApp/GeraetFreigabe mit `oben`, Meldungen ohne Leiste `.geraet-sprache`, Wahl der
  Übung `.wkr-uebung-sprache`) – stellt nur die Oberfläche, nie Tafel/Zuschauer/Maske; Test LocaleSelect.test.ts), ThemeToggle, ToTop,
  ParcoursNachweis, FremdeBestandteile (Lizenzvermerke: Alcatraz selbst mit Repository-Link, Flaggen mit MIT-Text,
  tweetnacl, Parcours; neues Paket in `dependencies` → hier nennen, Test FremdeBestandteile.test.ts).

## Abläufe

- WKR-Bogen: WkrListen (wkrBoegenZumStand, useBogenKonfig(typeId, parcoursId)) → BogenBlatt (@layout →
  paging.rowsThatFit → bogen.bogenSeiten) → BogenSeite + BogenKopf + BogenLegende + BogenBild → opt. BogenRueckseite.
- Druckdatei: DruckdateiListen nutzt dieselben Stapel wie die Reiter; leere Rückseite über useLeereRueckseite nach
  ungerader Seitenzahl, nur wenn noch ein Dokument folgt.

## Wo ändere ich …

- Wertungslisten (Spaltenkopf, Spaltenfolge, „Qualified“/Finals schräg, Fuß): ergebnis/CLAUDE.md; auch für pokal/*.vue.
- Bogen-Texte (Nr., WKR, Seite n / m, Klasse, Lauf, Racecourse, Runde): i18n de/+en/bogen.ts (`bogen.*`, Runden
  `parallel.round.*`), zusammengesetzt in config/sprache.ts bogenTexte() (seit 28.11.2026, A-11).
- Seitenteilung übriger Listen: lib/seiten.ts (SEITEN_VORGABE, Fußhöhen), ListenDokument messen() (MESS_TOLERANZ_*);
  WKR: lib/paging.ts, lib/bogen.ts, Toleranzen in BogenBlatt onLayout; Fuß: ErgebnisFuss, ergebnisFussMm ↔ .erg-fuss.

## Fallen

- Schreibrichtung (Scheibe A9, 28.11.2026, SPRACH_ANNAHMEN RTL1/RTL2, RTL7–RTL9 in i18n/sprachen.ts): `dir` nie fest auf
  die Seite, sondern über i18n richtungVon der Sprache, in der ein Teil spricht – AnzeigeTafel/ZuschauerListe
  `sicht.sprache`, WkrGeraet und jede `.wkr-spalte` die Maskensprache, ListenDokument je Seite und BogenSeite/
  BogenRueckseite je Blatt die Listensprache (Kopf- und Fußzelle und die Zwischenüberschrift `bt-zwischen` des Bogens
  wieder nach ihr), LaufzettelBlatt und CodesAushang nach IHRER Sprache (ohne eigenes `dir` erbten sie die der
  Oberfläche; CodesAushang seit Scheibe B2 auch arabisch: Codes `.lg-code` fest ltr, Hinweise zeilenweise RTL10 über
  styles/aushang.css). Was am Parcours hängt oder Zahlen zeigt, trägt FEST `dir="ltr"` mit Kommentar: Bogen-Tabelle, BogenBild,
  ErfassungTabelle samt Rollrahmen `.erf-rahmen`, ZeitZelle, WkrTabelle samt `.wkr-tabelle-rahmen` (ein Rollrahmen von
  rechts nach links begänne am Ende der Tabelle), WkrBojen, WkrWegUmschalter, in WkrDisqOrt jede `.wkr-bojen-zeile`
  (Prüfbefund 28.11.2026; Überschrift, Satz und „Keine Boje“ in der Maskensprache; jedes Raster mit `gridColumn` aus
  `boje.spalte` gehört in ein `dir="ltr"`, Wächter), in WkrBild nur `figure.wkr-bild-figur`,
  `nav.wkr-bild-weg` und `.wkr-bild-ersatz` (Disq.-Wahl, Hinweise und Codes stehen in der Maskensprache), WkrParcoursBild
  (img), Ziffernblock in WkrZiffern/WkrAusweichen, Zeitwert in WkrZeiten/WkrZiffern, Startnummer in WkrStarterKarte/
  AnzeigeBereich, `.anzeige-paar` nur nebeneinander (Racecourse A/B wie auf dem Wasser; untereinander folgt es der Tafel,
  jede `.anzeige-bahn` nach der Sprache), WkrGeraet `.wkr-spalten` nur bei Steg-Teilen nebeneinander, QrCode,
  BlickErklaerung, ZuordnungImBild `.zib-bild`, jede `<input inputmode="decimal|numeric">`. Texte über die ganze Breite
  in einem solchen Teil bekommen die Maskensprache zurück (useWkrText `richtung`: WkrBojen-Kopf, Codes, Tastenhinweis
  der Tabelle). Pfeile in Vorlagen (→, ▸) in `<span class="pfeil-richtung">` – nie ‹ › « » (Unicode spiegelt sie selbst,
  mit der Klasse zeigten sie zurück; „›“ in WkrSeite steht ohne, Prüfbefund 28.11.2026); Wächter für beides in
  components/richtung.test.ts. Werte im Satz (Codes, Zeiten) über i18n wertImText (zellenText, WkrZuletzt stehtText,
  WkrEingang, WkrMatrix-Karte, ErfassungTabelle „Ersetzen?“). Hinweise der Legende (BogenLegende `.bl-note`) unter rtl
  je Zeile in der Richtung ihrer Quelle: Marke aus config/build.ts, `unicode-bidi: plaintext` in styles/bogen.css (RTL10). Der Fuß der WKR-Maske liegt nach der Hand, nicht nach der Sprache (RTL8). Neue
  Stelle → components/richtung.test.ts NIE_GESPIEGELT bzw. NACH_DER_SPRACHE. Für Deutsch und Englisch steht überall `ltr`.
- WkrListen/ParallelWkrListen hängen die Bögen schrittweise ein (lib/aufbau.ts useSchrittweise, `aufbau.sichtbar`):
  Bis `fertig` ist der Stapel `no-print` mit `data-aufbau="laeuft"`, `stand.fertig` false sperrt den Druckknopf und
  bindet keine Parallel-Runde (ListsView gedruckteRunden). Balken einhängen mit `!fertig || zeigen` (Mindestdauer
  AUFBAU.mindestensMs, Platz bis zum Erscheinen unsichtbar frei, klebt unter der Kopfleiste über --kopf-hoehe).
  Tests laufen ohne Schritte (src/test-setup.ts); wer den Aufbau prüft: setzeSchrittweise(true) (views/WkrAufbau.test.ts).
  Muster für weitere langsame Listen (Laufzettel ~1 s gemessen): Liste durch useSchrittweise, Balken, `fertig` melden.
- Auf gedruckten Blättern lt()/texteIn(sprache) aus useListenSprache(), nie t() (sonst Oberflächensprache).
- Feste mm an zwei Stellen gleich halten: SEITENZAHL_MM 5 ↔ app.css .listen-seitenzahl; ERGEBNIS_FUSS_MM 12 ↔
  .erg-fuss; ERGEBNIS_FUSS_UNTERSCHRIFT_MM 22 ↔ .erg-fuss--unterschrift; paging.ts PRINT_MARGIN_MM 8 ↔ @page.
- print.css: seitlich höchstens 12 mm (oben/unten 8 mm: Wurzelkarte). Farben nur --blatt-*; blatt.test.ts prüft das.
- Zeilenhöhe darf nicht von der Seite abhängen: Flaggen bleiben unter der Zeilenhöhe, QR im Bogenkopf schwebt.
- Gemeinsame Stapel zeichnen im Reiter UND in der Druckdatei – views/Druckdatei.test.ts mitlaufen lassen.
- Laufzettel-Kästchen folgen gemessenen Bogenseiten: Bogenlayout ändern ändert den Laufzettel.
- Doppelseitig: nur lib/doppelseitig.ts DOPPELSEITIG_ARTEN; eigene Seiten ohne ListenDokument brauchen
  data-druckseite und useLeereRueckseite selbst.
- Bedienauswahl über lib/merken.ts merke(); nicht mehr vorhandene Wahl gilt als 'alle'/Vorgabe (Muster WkrListen.vue).
- Sprache eines Bogens hängt an Parcours UND Liste: bogenKonfig(b.typeId, b.parcoursId), auch beim Messen (Laufzettel,
  ParallelMessung je Racecourse). Auswahlfelder über mehrere Parcours: useAuswahlKonfig (sonst Regelwerkssprache).
- Bogenkopf hat kein Namensfeld mehr: Namen nur in WkrEinteilung (Entscheidung 15.11.2026).
- ClassSection: Kopfspalten (v-for über lib/reihenfolge.ts sortierSpalten) und Zellen darunter in derselben Folge
  halten. `reorder()` setzt `resort` zurück, wenn der Reducer nichts ändert (sonst springt die nächste Eingabe).
- DatumFeld: v-model ist JJJJ-MM-TT. Mit `sofort` (Formular) geht jedes vollständige Datum schon beim Tippen hinaus,
  Unfertiges als ''; ohne (Tabellenzelle) erst beim Bestätigen, danach zeigt das Feld wieder den Stand – weist die
  Ansicht ab (Jahrgang), springt es zurück. Meldungen kommen als `fehler`, die Ansicht zeigt sie. Es folgt der Prop,
  nicht dem Store: ClassSection bekommt `starters` von außen, in Tests nach einem dispatch `setProps`.
- ISSUE_KEYS (own.issue.*) doppelt: EigeneAufbautenPanel, AufbauAssistent. PARALLEL_RUNDE_LOESEN heißt „Löschen“.
- Anzeigetafel: Farben nur --anzeige-* (styles/anzeige.css, nicht vom Farbschema), Schriften als Bruchteil von
  --anzeige-u; kein `<Transition>` (verdecktes Fenster bliebe stehen) – ein neuer Start ist ein neuer Block (`:key`).
  Texte per tIn(sicht.sprache), nie t(). StartFreigabe/AnzeigeTafel nie an den Store hängen: Sie laufen ab E6/E7 auf Geräten (auch `erfassung` kommt als Prop).
- Start-Freigabe (E2): alle Teile bekommen `sende` und `gesperrt` (= !bereich.fest) von StartFreigabe; Aufgeklapptes über
  merke(`betrieb.<teil>.<bereich>`) – Tests rufen vergissAlles(). Nur betriebliche Knöpfe; Einstellungen in SettingsView.
  Rückfrage nur vor „Lauf beginnen“ mit offenen Starts. Kennungen in `data-start` enthalten `"`: Selektor mit `'…'`.
  Befehle nie über `change` eines `<select>` (Chromium feuert ihn schon bei ↓ auf dem zugeklappten Feld): Menüknopf mit
  Zielknöpfen oder Auswahl + eigener Knopf. Schließt sich ein Teil per v-if, den Fokus zurücksetzen (StartFreigabe wahlZu).
- Neuer Listenkopf → KopfLogos drumherum (Bogen art=leiste, höchstens 12 mm; Laufzettel art=streifen); Logo-Maße fest in mm aus den
  Pixelmaßen, nie vom Laden; Messungen ohne ResizeObserver (LaufzettelBlatt.fit, DruckdateiListen.messeCodes) brauchen
  logoSchluessel im Watch.

## Tests

`npx vitest run src/components src/styles src/lib/seiten src/lib/paging` (Messen per getBoundingClientRect-Spy).
Anzeigetafel: components/anzeige/AnzeigeTafel.test.ts, src/AnzeigeApp.test.ts (zwei Fenster), views/Betrieb.test.ts;
Parallelslalom auf der Tafel (englisch, keine deutschen Wörter): components/anzeige/AnzeigeParallel.test.ts;
Zuschauerliste: src/ZuschauerApp.test.ts. Gerätebetrieb: views/BetriebGeraete.test.ts, src/GeraetApp.test.ts.
WKR-Maske: src/GeraetWkr.test.ts (Host + nachgebauter ntfy; Takt mit Fake-Uhr gegen die Übung; Hilfe `mitCode`
überspringt die Probe, `'lassen'` behält sie – ohne Probe nur die Knoten-Liste (seit W5.4 haben Zeit-Listen eine Maske);
„Bojen (W4.2)“ mit Klassen 4/7 auf Parcours 2, `bedienrechner(stand, bereich)`; seit W5.1 Handy-Fenster 390×844 im
beforeEach über `fenster(b, h)` (happyDOM.setViewport + `resize`), mitCode 5. Parameter = Art der Kopplung (Vorgabe
`handy`, `null` = erkannt); „Pad-Rahmen … (W5.1)“ mit `spaltenBereit`/`ohneProben`), styles/wkr-geraet.test.ts, src/main.uebung.test.ts (Übung ohne Netz).
Im Zusammenhang src/views/*.test.ts; UIM-Kopfzeilen: views/UimAushang.test.ts, Beispieldaten: views/EventView.test.ts.
