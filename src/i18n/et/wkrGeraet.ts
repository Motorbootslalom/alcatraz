import type de from '../de/wkrGeraet'

/**
 * Estnisch zu de/wkrGeraet.ts – genau dieselben Schlüssel. Die WKR-Maske auf dem Handy (W3.3): Sprache der MASKE
 * (components/wkr/texte.ts useWkrText), nie t(). Paket P6 der Phase B (Plan Sprachen 28.11.2026, docs/plan-sprachen.md
 * §5.2): maschinell übersetzt ohne Muttersprachler, noch zu bestätigen (SP-12). Begriffe nach UIM Regel 960 über das
 * englische Gegenstück (race official, leaving/mooring am pontoon, pontoon entry, attempt, Disq.), estnisch nach
 * src/i18n/glossar/et.yaml: kohtunik, lahkumine/sildumine, pontoon, eelpontoon, katse, diskv. (Buchstaben bleiben),
 * trahv (penalty), trass (racecourse) gegenüber parkuur (course), värav, poi, klass, juhtarvuti (Bedienrechner,
 * „operator’s computer“), stardiluba, vorm (Maske), proov (Probe), harjutus (Übung), mustand (Entwurf). Die WKR-Liste
 * und der Bogen heißen beide „protokoll“ (Glossar race_official/sheet: „kohtunikuprotokoll“, am Gerät ebenso), der
 * Papierbogen „paberprotokoll“. Knöpfe im kurzen Imperativ Singular („Saada“, „Paranda“, „Tühista“ – nie „Loobu“, das
 * ist das Abmelden eines Starters), Sätze förmlich mit -ge/-ke bzw. unpersönlich. „Rückgängig“ heißt „Võta tagasi“,
 * der Rückweg immer ganz „Tagasisõit“ (nie nur „Tagasi“ = zurück). Nach einer Zahl ab 2 steht der Partitiv Singular
 * („2 rida“, „3 aega“) – darum gleichen sich manche Formen „Einzahl | Mehrzahl“. Estnisch kennt kein grammatisches
 * Geschlecht: `{punkt}` vorn („1. katse suletud ✓“) braucht keinen Doppelpunkt; nur wo ein Platzhalter gebeugt werden
 * müsste (`{liste}` im Elativ, „{punkt}“ im Genitiv), steht ein Doppelpunkt oder Gedankenstrich.
 */
export default {
  'wkr.geraet.uebung': 'HARJUTUS',
  'wkr.geraet.listen': 'Selle seadme protokollid',
  'wkr.geraet.reiter.freigabe': 'Stardiluba',
  'wkr.geraet.verbindung.ja': 'ühendatud',
  'wkr.geraet.verbindung.nein': 'ühenduseta',
  // Feldtest 21.11.2026 (N11): in den ersten Sekunden nach dem Öffnen/Neuladen neutral statt rot.
  'wkr.geraet.verbindung.aufbau': 'ühendab …',
  'wkr.geraet.verbindung.uebung': 'ilma võrguta (harjutus)',
  // „rida“ ist Nominativ und Partitiv zugleich: „1 rida ootab“, „5 rida ootab“ (Verb nach der Zahl im Singular).
  'wkr.geraet.wartend.titel': '{n} rida ootab kinnitust | {n} rida ootab kinnitust',
  'wkr.geraet.getrennt':
    'Ühendus puudub – sisestage edasi, {n} rida ootab | Ühendus puudub – sisestage edasi, {n} rida ootab',
  'wkr.geraet.getrennt.seit':
    'Ühendus puudub juba {min} min – sisestage edasi, {n} rida ootab | Ühendus puudub juba {min} min – sisestage edasi, {n} rida ootab',
  // N12: ohne wartende Zeile keine „0 rida ootab“.
  'wkr.geraet.getrennt.ohne': 'Ühendus puudub – sisestage edasi',
  'wkr.geraet.getrennt.seitOhne': 'Ühendus puudub juba {min} min – sisestage edasi',
  'wkr.geraet.getrennt.papier': 'Kauem ühenduseta? Paberprotokoll alates nr {nr}',
  'wkr.geraet.ohneQuittung': 'Kinnitust pole – kontrollige ühendust',
  // N13 (Feldtest 21.11.2026): mit Knopf „Ava 601“ – vorher kam man von der Meldung nicht in den Start.
  'wkr.geraet.hinweis.pruefen': 'Juhtarvuti palub: kontrollige starti {nr}',
  'wkr.geraet.hinweis.oeffnen': 'Ava {nr}',
  'wkr.geraet.hinweis.papier': 'Juhtarvuti: alates nr {nr} kehtib paberprotokoll',
  'wkr.geraet.hinweis.unterbrochen': 'Juhtarvuti: ühendus katkes – palun kontrollige alates nr {nr}',
  'wkr.geraet.hinweis.weiter-digital': 'Juhtarvuti: see protokoll jätkub taas digitaalselt',
  'wkr.geraet.gesehen': 'Nähtud',

  'wkr.geraet.boot': 'Paat {boot}',
  // Regel 960 Pkt. 3.7 „extra weight“ (24.11.2026, WKR_ANNAHMEN AG3): „lisakaal“ wie im Motorsport (Glossar
  // extra_weight) – kurz genug, um auch neben der Startnummer ganz zu stehen.
  'wkr.geraet.ausgleich.kg': 'Lisakaal {kg} kg',
  'wkr.geraet.ausgleich.kein': 'lisakaaluta',
  'wkr.geraet.ausgleich.fehlt': 'Lisakaal: kaalumata',
  'wkr.geraet.ausgleich.wort': 'Lisakaal',
  // Co-Piloten am Steg (27.11.2026, WKR_ANNAHMEN CP5/CP6): Regel 960 Pkt. 2 „co-driver“ = kaassõitja; Klammer wie auf
  // der Liste „Ausgleichsgewichte“ (lists.coPilot.*); „Asendaja“ kurz, das ganze Wort „asenduskaassõitja“ (Glossar
  // substitute) als Tooltip.
  'wkr.geraet.coPilot.haupt': 'Kaassõitja {name}',
  'wkr.geraet.coPilot.ersatz': 'Asendaja {name}',
  'wkr.geraet.coPilot.ersatzWort': 'Asenduskaassõitja',
  'wkr.geraet.coPilot.ag': '(+{kg} kg)',
  'wkr.geraet.coPilot.fehlt': '(kaalumata)',
  'wkr.geraet.gesendet': 'saadetud',
  'wkr.geraet.gesendetNr': 'Start {nr} saadetud',
  'wkr.geraet.geschaetzt': 'hinnanguline (ühenduseta)',
  'wkr.geraet.vorab': 'veel näitamata',
  'wkr.geraet.ausserDerReihe': 'järjekorraväline',

  // Feldtest 21.11.2026, Befund 3: „Nr.“ war unklar – darum das ganze Wort.
  'wkr.geraet.suche': 'Muu stardinumber …',
  'wkr.geraet.sucheZu': 'Muu stardinumber – sulge',
  'wkr.geraet.sucheOk': 'See start',
  'wkr.geraet.nichtGefunden': 'Nr {nr} ei ole selle protokolli järjekorras.',
  'wkr.geraet.abbrechen': 'Tühista',

  // Mit Gedankenstrich: Die Klasse kommt im Nominativ mit ihrem Wort („Klass Dolphin“) – „Trass Klass …“ läse sich wie
  // ein Fehler (Probebilder B1, glossar/et.yaml stil.probebilder (4)).
  'wkr.geraet.parcoursBild': 'Trass – {klasse}',
  'wkr.geraet.code.aus': 'reeglite järgi selles klassis ei kehti',
  // Höchstzahl je Code (Nutzer 24.11.2026, WKR_ANNAHMEN CM3/CM4): Zeile im Knopf am Höchstwert.
  'wkr.geraet.code.max': 'kuni {n}×',
  'wkr.geraet.code.danach': 'järgmine = diskv. {disq}',
  'wkr.geraet.code.danachGesetzt': 'Diskv. {disq} märgitud',
  // „pen.“ der englischen Maske (penalty points): „trahv“ ist schon kurz (Glossar penalty, ohne Abkürzung), nach der
  // Zahl im Partitiv – „10 trahvi“.
  'wkr.geraet.punkte': '{n} trahvi',
  'wkr.geraet.steg.ab': 'Lahkumine',
  'wkr.geraet.steg.an': 'Sildumine',
  'wkr.geraet.steg.fertig': 'Midagi pole ootel',
  'wkr.geraet.steg.offen': '{n} ootel',
  'wkr.geraet.disq': 'Diskv.',
  'wkr.geraet.disqKnopf': 'DISKV.',
  // Befund 10 (21.11.2026): Der Umschaltknopf nennt das Ziel – bei offenen Disq.-Buchstaben zurück zu den Fehlern
  // (englisch PENALTY, estnisch trahv nach dem Glossar).
  'wkr.geraet.fehlerKnopf': 'TRAHV',
  // N1/N2 (21.11.2026): Overlay nach dem Abschicken, Band ohne Antwort.
  'wkr.geraet.uebertragen.start': 'Start {nr}',
  'wkr.geraet.uebertragen.laeuft': 'saadetakse …',
  'wkr.geraet.uebertragen.wartet': 'saadetud – ootab kinnitust …',
  'wkr.geraet.uebertragen.folgt': 'Start {nr} saadetud – kinnitus tuleb',
  // N7 (21.11.2026): Bildschirm kann ausgehen. Der Weg in den Einstellungen steht, wie Android ihn auf Estnisch nennt
  // („Seaded → Ekraan → Ekraani ajalõpp“) – das Telefon heißt seine Einstellungen „Seaded“, auch wenn die App selbst
  // nach dem Glossar „Sätted“ sagt (settings; der Bericht meldet es, gewollt).
  'wkr.geraet.wach.titel': 'Ekraan võib kustuda.',
  'wkr.geraet.wach.tipp': 'Pikendage telefonis ekraani ajalõppu (Seaded → Ekraan → Ekraani ajalõpp).',
  'wkr.geraet.wach.ohneHttps':
    'Ilma https-ita ei saa leht ekraani sees hoida – pikendage telefonis ekraani ajalõppu (Seaded → Ekraan → Ekraani ajalõpp).',
  'wkr.geraet.wach.ausblenden': 'Peida',
  'wkr.geraet.disq.gesetzt': 'märgitud',
  // Zeile im Knopf (englisch 9 Zeichen, Grenze 15): Imperativ Singular wie auf Knöpfen – „puudutage uuesti“ wäre 16.
  'wkr.geraet.disq.nochmal': 'puuduta uuesti',
  'wkr.geraet.x.frage': 'Start {nr}: ei startinud (X)?',
  'wkr.geraet.x.text': '„X“ tähendab: see start ei toimunud. Märkige see ainult siis, kui paat tõesti ei startinud.',
  'wkr.geraet.x.ja': 'Jah, märgi X',
  'wkr.geraet.vorsteg.hinweis': 'Kehtib selle sõitja kõigi katsete kohta.',

  // Hauptknopf am Handy: höchstens etwa 10 Zeichen je Zeile (Probebild B1, 28.11.2026), kein Wort darüber –
  // „Trahvita“ (ohne Strafe, Abessiv) wie das deutsche „Fehlerfrei“; „Lahkumine“/„Sildumine“ haben je 9 Zeichen.
  'wkr.geraet.fehlerfrei': 'Trahvita ✓',
  'wkr.geraet.fehlerfrei.ab': 'Lahkumine OK ✓',
  'wkr.geraet.fehlerfrei.an': 'Sildumine OK ✓',
  'wkr.geraet.fehlerfreiText': 'trahvita',
  'wkr.geraet.inOrdnung': 'Korras ✓',
  'wkr.geraet.abschicken': 'Saada · {was}',
  'wkr.geraet.abschicken.ab': 'Saada lahkumine · {was}',
  'wkr.geraet.abschicken.an': 'Saada sildumine · {was}',
  // Seit 26.11.2026 (R11-30 (2)) mit Pfeil nach links ↩, gezeichnet in WkrFuss.vue, nicht im Text (fehlt in den
  // Schriften). „Võta tagasi“ wie Windows/Android (11 Zeichen, eins über der Grenze – Glossar undo, so lassen):
  // „Tagasi“ allein hieße „zurück“, und „TAGASISÕIT“ ist auf derselben Maske der Rückweg.
  'wkr.geraet.zurueck': 'Võta tagasi',

  'wkr.geraet.zuletzt': 'Viimased',
  'wkr.geraet.entwuerfe': 'Mustandid {n}',
  'wkr.geraet.entwurf': 'Mustand',
  'wkr.geraet.oeffnen': 'Ava',
  'wkr.geraet.korrigieren': 'Paranda',
  'wkr.geraet.soLassen': 'Jäta nii',
  'wkr.geraet.rueckgaengig': 'Võta tagasi',
  'wkr.geraet.rueckfrage': 'Juhtarvuti: start {nr} on seal kirjas teisiti ({steht})',
  'wkr.geraet.abgelehnt': 'Start {nr} pole vastu võetud: {grund}',
  // „message“ = „teade“ (Glossar message), hier die Nachricht an den ntfy-Server.
  'wkr.geraet.verworfen': 'Server lükkas teate tagasi.',
  'wkr.geraet.stufe.uebernommen': 'vastu võetud',
  'wkr.geraet.stufe.unterwegs': 'teel',
  'wkr.geraet.stufe.rueckfrage': 'päring',
  'wkr.geraet.stufe.abgelehnt': 'tagasi lükatud',
  'wkr.geraet.stufe.vorschlag': 'ettepanek',
  'wkr.geraet.verwaist': 'Start {nr} pole enam järjekorras (edasi lükatud). Kas jätta mustand alles?',
  'wkr.geraet.behalten': 'Jäta alles',
  // „Discard“ = „Hülga“, nie „Loobu“ (Glossar withdraw, stil.knoepfe).
  'wkr.geraet.verwerfen': 'Hülga',

  'wkr.geraet.korrektur.titel': 'Stardi {nr} parandus',
  'wkr.geraet.korrektur.vorschlagTitel': 'Stardi {nr} parandus – ainult ettepanekuna',
  'wkr.geraet.korrektur.abschicken': 'Saada parandus',
  // Hauptknopf: „Saada ettepanekuna“ hätte ein Wort mit 12 Zeichen (Probebild B1) – „Saada ettepanek“ (9).
  'wkr.geraet.korrektur.vorschlag': 'Saada ettepanek',
  'wkr.geraet.korrektur.abbrechen': 'Tühista parandus',
  'wkr.geraet.korrektur.frage': 'Kas parandada starti {nr}?',
  'wkr.geraet.korrektur.frageVorschlag': 'Start {nr}: kas saata parandus ettepanekuna?',

  'wkr.geraet.mehr': 'Veel …',
  'wkr.geraet.mehr.zu': 'Vähem',
  'wkr.geraet.bemerkung': 'Märkus',
  'wkr.geraet.pausieren': 'Peata (paber)',
  // „Sign off“ = „Logi välja“ (das Gerät meldet sich ab), nie „lahkub“ – „lahkumine“ ist das Ablegen am Pontoon, und
  // nie „loobuma“ (ein Starter wird abgemeldet, Glossar withdraw, stil.verwechslungen).
  'wkr.geraet.abmelden': 'Logi välja',
  'wkr.geraet.abmelden.frage': 'Kas logida sellest protokollist välja?',
  'wkr.geraet.abmelden.text':
    'Nüüdsest kehtib paberprotokoll; protokoll eemaldatakse sellest seadmest. Juhtarvuti näeb, millisest stardist alates, ja saab selle uuesti määrata.',
  'wkr.geraet.weiter': 'Jätka digitaalselt',

  'wkr.geraet.ruhe.warte': 'Ühendamine juhtarvutiga …',
  // „leht“ ist die Webseite, nicht die Druckseite „lehekülg“ (Glossar page) – der Bericht meldet es, gewollt.
  'wkr.geraet.ruhe.warte.lange':
    'Võtab kauem aega? „Ühenda uuesti“ laadib lehe uuesti – mustandid ja saadetud kanded säilivad.',
  'wkr.geraet.neuVerbinden': 'Ühenda uuesti',
  // „course“ des Englischen = „parkuur“ (Glossar course), wie „{nrs} on the course“ unten.
  'wkr.geraet.ruhe.leer': 'Parkuuril pole ühtegi paati.',
  'wkr.geraet.ruhe.naechster': 'Järgmine start: {nr} ({klasse})',
  'wkr.geraet.ruhe.pausiert': 'Peatatud – kehtib paberprotokoll',
  'wkr.geraet.ruhe.abgemeldet': 'Välja logitud – kehtib paberprotokoll',
  'wkr.geraet.ruhe.papier': 'Juhtarvuti on selle protokolli paberile viinud.',
  'wkr.geraet.ruhe.papier.hint': 'Palun sisestage paberprotokolli – siin pole midagi puudutada.',
  'wkr.geraet.ruhe.abgeschlossen': '{punkt} lõpetatud ✓',
  'wkr.geraet.ruhe.abgeschlossen.hint': 'Parandused lähevad juhtarvutisse ainult ettepanekuna.',
  'wkr.geraet.ruhe.entfaellt': '{liste} jääb ära ({klasse})',
  'wkr.geraet.ruhe.spaeter': 'Selle protokolli jaoks pole veel vormi – palun sisestage paberprotokolli.',
  // „Withdrawn“ = die Liste wurde dem Gerät entzogen („ära võetud“), kein Abmelden eines Starters („loobunud“, Glossar
  // withdraw) – der Bericht meldet es, gewollt.
  'wkr.geraet.ruhe.entzogen': 'Ära võetud – see seade enam ei sisesta.',
  // Doppelpunkt: „Von {liste} abgemeldet“ verlangte {liste} im Elativ („Värav 5-st“).
  'wkr.geraet.ruhe.abmeldung': '{liste}: välja logitud – kehtib paberprotokoll.',
  'wkr.geraet.ruhe.abmeldung.hint': 'Et uuesti digitaalselt sisestada: määrake juhtarvutis protokoll uuesti sellele seadmele.',
  'wkr.geraet.ruhe.abmeldung.zuletzt': 'Viimati siit saadetud:',
  'wkr.geraet.ruhe.entzogen.entwuerfe': 'Saatmata mustandid – palun kandke need paberprotokolli:',
  'wkr.geraet.ruhe.keineListe': 'Sellele seadmele pole protokolli määratud.',
  // --- W3.4: Veel (Abschluss, Ansicht, Sprache, Probe), Liste abschließen, Probe, Übung ---
  'wkr.geraet.ansicht': 'Vaade',
  'wkr.geraet.ansicht.geraet': 'Nagu seade',
  // Grenze 9 Zeichen (englisch „Sun“): „Päikese käes“ wäre 12 – „Päike“ als Name der Ansicht.
  'wkr.geraet.ansicht.sonne': 'Päike',
  // Wie theme.mode.light/dark (allgemein.ts): derselbe englische Text, dasselbe Wort (Hele/Tume wie Windows).
  'wkr.geraet.ansicht.hell': 'Hele',
  'wkr.geraet.ansicht.dunkel': 'Tume',
  'wkr.geraet.ansicht.links': 'Vasakukäeline',
  // Die Namen der Sprachen stehen nicht im Katalog: Eigennamen aus i18n/sprachen.ts sprachName (A-20, 28.11.2026).
  'wkr.geraet.sprache': 'Keel',
  // Scheibe A7, SG6 (28.11.2026): Der Satz nennt den Grund für genau die gewählte Sprache.
  'wkr.geraet.sprache.nurBedien': 'Koodid ja pealkirjad jäävad protokolli keelde – reeglitel neid selles keeles pole.',
  // Prüfbefund 28.11.2026 (WKR_ANNAHMEN SG3): Liste aus einem eigenen Aufbau (paigutus) – nur Codes und Disq.-Texte wechseln.
  'wkr.geraet.sprache.eigeneKoepfe':
    'Oma paigutus: protokolli nimi ning veergude ja poide pealkirjad jäävad protokolli keelde; muutuvad ainult koodid ja diskv. tekstid.',
  'wkr.geraet.probe': 'Proov',
  // „Välju“ (verlassen), nicht „Lahku“ – „lahkumine“ ist auf derselben Maske das Ablegen.
  'wkr.geraet.uebung.ende': 'Välju harjutusest',
  // Übung: andere Klasse vorziehen (Nutzer 22.11.2026, R7-45, WKR_ANNAHMEN Y4).
  'wkr.geraet.uebung.vorziehen': 'Too klass ettepoole',
  'wkr.geraet.uebung.vorziehenHint': 'Järgmine start tuleb sellest klassist, seejärel jätkub tavaline järjekord.',
  'wkr.geraet.uebung.beenden': 'Lõpeta harjutus',
  'wkr.geraet.uebung.erklaerung.titel': 'Kuidas harjutus käib',
  'wkr.geraet.uebung.erklaerung':
    'Stardid 1–{n} ilma nimedeta, reeglite klassides. Stardid saabuvad ükshaaval, nii nagu stardiluba neid näitab. Kinnitus tuleb vahetult pärast saatmist, aeg-ajalt ka päring. Juhtarvutisse ei lähe midagi.',

  // „Close the list“ = „Sulge protokoll“ wie das Schließen eines Vorgangs in estnischer Software („pilet suletud“);
  // durchgehend sulgema/suletud, „lõpetatud“ nur für „completed“ (ruhe.abgeschlossen).
  'wkr.geraet.abschluss': 'Sulge protokoll',
  'wkr.geraet.abschluss.titel': 'Sulge {liste} · {punkt}',
  'wkr.geraet.abschluss.teil': 'Ainult teie osa: {teil}',
  'wkr.geraet.abschluss.abgeschickt': '{n} saadetud',
  'wkr.geraet.abschluss.offen': '{n} ootel: {nrs}',
  'wkr.geraet.abschluss.x': '{n} X: {nrs}',
  // 24.11.2026 (WKR_ANNAHMEN NG1): „Did not start · Disq. X“ unter „Veel“ – der Regelwerkstext von X (uim-2026.yaml);
  // „ei startinud“ ist der feste Vermerk (Glossar did_not_start), kein „DNS“.
  'wkr.geraet.nichtGestartet': 'Ei startinud · diskv. X',
  'wkr.geraet.nichtGestartet.frage': '{nr} ei startinud?',
  'wkr.geraet.nichtGestartet.hint':
    'Selle protokolli diskv.-veergu sisestatakse X (ei startinud) – muud midagi. Sellega jääb start selles katses ära kõigis protokollides ja tulemustes.',
  'wkr.geraet.nichtGestartet.text': 'ei startinud (diskv. X)',
  'wkr.geraet.abschluss.leer': '{punkt}: teilt pole veel ühtegi rida.',
  'wkr.geraet.name': 'Nimi (kohtunik)',
  'wkr.geraet.name.einteilung': 'Võistluse kohtunike jaotusest. Muutke siin, kui protokolli peab keegi teine.',
  'wkr.geraet.name.abweichend': 'Selles seadmes muudetud – jaotuses on: {name}. Juhtarvuti näeb erinevust.',
  'wkr.geraet.name.eigen': 'Sisestatud selles seadmes – võistluse jaotuses pole kedagi.',
  'wkr.geraet.name.ohne': 'Võistluse jaotuses pole kedagi. Nime küsitakse protokolli sulgemisel või sisestage see siin.',
  'wkr.geraet.name.setzen': 'Kasuta seda nime',
  'wkr.geraet.name.zurueck': 'Nagu jaotuses',
  'wkr.geraet.abschluss.name': 'Kohtuniku nimi',
  'wkr.geraet.abschluss.namePflicht': 'Palun sisestage nimi – see kehtib allkirjana.',
  'wkr.geraet.abschluss.rest': 'Ülejäänu paberil',
  'wkr.geraet.abschluss.rest.hint': 'Ootel stardid on paberprotokollis.',
  'wkr.geraet.abschluss.restPflicht': 'Mõned stardid on veel ootel – märkige „Ülejäänu paberil“, muidu ei saa protokolli sulgeda.',
  'wkr.geraet.abschluss.unterwegs': 'Sulgemine on teel …',
  'wkr.geraet.abschluss.angenommen': '{punkt} suletud ✓',
  'wkr.geraet.abschluss.abgelehnt': 'Pole suletud: {grund}',
  'wkr.geraet.abschluss.zurueck': 'Tagasi vormi juurde',
  'wkr.geraet.abschluss.band': '{punkt} on läbi – kas sulgeda protokoll?',
  // Nutzer 21.11.2026 (W3-40, AM10): Das Band nennt den Zweck; „Veel → Sulge protokoll“ entfiel. Gedankenstrich statt
  // „{punkt} allkiri“ (verlangte {punkt} im Genitiv).
  'wkr.geraet.abschluss.zweck':
    'Allkiri – {punkt}: kõik selle katse klassid selles protokollis; asendab allkirja paberprotokollil.',
  // R6-10: Rückfrage, solange der Lauf noch läuft.
  'wkr.geraet.abschluss.laeuft.titel': '{punkt} on veel käimas',
  'wkr.geraet.abschluss.laeuft': '{punkt} on veel käimas ({was}) – kas sulgeda siiski?',
  'wkr.geraet.abschluss.laeuft.unterwegs': '{nrs} parkuuril',
  'wkr.geraet.abschluss.laeuft.offen': 'veel tuleb {n} start | veel tuleb {n} starti',
  'wkr.geraet.abschluss.laeuft.ja': 'Sulge siiski',
  'wkr.geraet.abschluss.laeuft.nein': 'Oota',
  // Parcours-Ampel in der Starterkarte (Nutzer 21.11.2026, P-03, AM9).
  'wkr.geraet.ampel.gruen': 'start vaba',
  'wkr.geraet.ampel.rot': 'trassil',
  'wkr.geraet.ampel.frei': 'kõik tehtud',
  // Ordnungszahl vorn wie „1. katse“ (glossar/et.yaml stil.dezimal, Glossar attempt).
  'wkr.geraet.punkt.lauf': '{n}. katse',

  'wkr.geraet.probe.band': 'Proov – midagi ei saadeta',
  'wkr.geraet.probe.bandFertig': 'Proov lõpetatud',
  'wkr.geraet.probe.ende': 'Nüüdsest saadetakse: iga start, mida stardiluba näitab, ilmub siia.',
  'wkr.geraet.probe.endeUebung': 'Harjutus jätkub: iga harjutusstart ilmub siia – midagi ei saadeta.',
  // „repeat“ ist hier das Verb, nicht die Wiederholung nach Ausfall („kordussõit“, Glossar repeat) – der Bericht
  // meldet es, gewollt.
  'wkr.geraet.probe.wiederholen': 'Korda proovi',
  'wkr.geraet.probe.titel': 'Proov',
  // Wie Android auf Estnisch (11 Zeichen, eins über der Grenze für „Skip“ – so lassen wie „Võta tagasi“).
  'wkr.geraet.probe.ueberspringen': 'Jäta vahele',
  'wkr.geraet.probe.schritt': 'Samm {i}/{n}:',
  // Anleitung förmlich („Puudutage“ – „tippen“ heißt auf Android estnisch „puudutama“), das Deutsche duzt.
  'wkr.geraet.probe.code': 'Puudutage koodi {code}.',
  'wkr.geraet.probe.zurueck': 'Puudutage „{knopf}“.',
  'wkr.geraet.probe.haupt': 'Puudutage „{knopf}“ – vorm liigub edasi.',
  'wkr.geraet.probe.x': 'Puudutage kaks korda X, seejärel „{knopf}“.',
  'wkr.geraet.probe.warte':
    'Nii liigub vorm edasi: number jääb hetkeks paigale, siis vilgatus – 1 s jooksul ei võta see midagi vastu.',
  'wkr.geraet.probe.fertig': 'Proov tehtud.',
  'wkr.geraet.probe.los': 'Alustame',

  // Wahl der Übung: spricht die Oberflächensprache (t()).
  'wkr.geraet.uebung.titel': 'Harjuta ühenduseta',
  'wkr.geraet.uebung.hint': 'Väljamõeldud stardid, juhtarvutisse ei lähe midagi. Salvestatakse ainult vaate sätted.',
  'wkr.geraet.uebung.regelwerk': 'Reeglid',
  // Kürzel mit Endung und Bindestrich (glossar/et.yaml stil.beugung): „DM-i“, „UIM-i“.
  'wkr.geraet.uebung.dm': 'DM-i reeglid',
  'wkr.geraet.uebung.uim': 'UIM-i reegel 960',
  'wkr.geraet.uebung.liste': 'Protokoll',
  // „pontoon“ bleibt nach dem Glossar (pontoon) – gleicht dem englischen Text, eine Kopie unter KOPIEN_HOECHSTENS.
  'wkr.geraet.uebung.steg': 'Pontoon',
  'wkr.geraet.uebung.stegAb': 'Pontoon – ainult lahkumine',
  'wkr.geraet.uebung.stegAn': 'Pontoon – ainult sildumine',
  'wkr.geraet.uebung.tor5': 'Värav 5',
  'wkr.geraet.uebung.mueb': 'Mees üle parda',
  'wkr.geraet.uebung.vorsteg': 'Eelpontoon',
  // „start“ ist hier das Verb („alustama“), kein Start der Folge – der Bericht meldet es, gewollt.
  'wkr.geraet.uebung.start': 'Alusta harjutust',
  'wkr.geraet.uebung.link': 'Harjuta ühenduseta',
  'wkr.geraet.uebung.koppeln': 'Seo see seade',
  // W4.2 Bojen-Maske (21.11.2026): Spaltenköpfe wie auf dem Bogen kommen aus der Sicht, hier nur Bedientexte.
  // Hin/Rück = SINNASÕIT/TAGASISÕIT (Glossar outward/return_run), nie nur „Tagasi“ (= zurück).
  'wkr.geraet.bojen.weg': 'Suund',
  'wkr.geraet.bojen.hinweg': 'SINNASÕIT',
  'wkr.geraet.bojen.rueckweg': 'TAGASISÕIT',
  'wkr.geraet.bojen.gesetzt': '✔ {punkte}',
  'wkr.geraet.bojen.zaehler': '{n}× = {punkte}',
  'wkr.geraet.bojen.zaehlerLeer': '0×',
  'wkr.geraet.bojen.max': 'kuni {n}×',
  'wkr.geraet.bojen.beruehrt': 'Puudutatud',
  'wkr.geraet.bojen.durchfahrt': '2. läbisõit (kiirusring)',
  'wkr.geraet.bojen.durchfahrtKurz': '(2. läbisõit)',
  'wkr.geraet.bojen.klassenWechsel': 'Tähelepanu, klassivahetus! {klasse}',
  'wkr.geraet.probe.boje': 'Puudutage „{halt}“ juures nuppu „{knopf}“.',
  'wkr.geraet.probe.bojeZaehler': 'Puudutage „{halt}“ juures kaks korda „{knopf}“ – see loeb 2 puudutust ({punkte}).',
  'wkr.geraet.probe.bojeRueckweg': 'Puudutage „{knopf}“ – seal on tagasisõidu poid.',
  'wkr.geraet.probe.bojeAbschicken': 'Saada',
  'wkr.geraet.probe.bojeDisq':
    'Puudutage „{halt}“ juures „{boje}“ (puudutus). Seejärel „{knopf}“ ja valige „{halt}“ „{boje}“ – või hoidke „{boje}“ all. Puudutage kaks korda „{code}“, seejärel „Valmis“ – punktid jäävad, täht lisandub.',
  'wkr.geraet.bojen.disqModus': 'Diskv. poi juures …',
  // Gedankenstrich: {boje} bringt sein Wort mit („Värav 3 · Tagasisõit R L“).
  'wkr.geraet.bojen.disqTitel': 'Diskv. – {boje}',
  'wkr.geraet.bojen.disqHint':
    'Stardinumber {nr}: selle poi punktid jäävad, tähed lisanduvad. Võimalik on mitu – seejärel „Valmis“.',
  // Mehrfachwahl an einer Boje (BZ7, 22.11.2026 – R7-14): „Valmis“ schließt die Wahl und zeigt wieder die Bojen.
  'wkr.geraet.bojen.disqFertig': 'Valmis',
  'wkr.geraet.bojen.disqFertigMit': 'Valmis · {codes}',
  'wkr.geraet.bojen.disqOrt': 'Diskv. – millise poi juures?',
  'wkr.geraet.bojen.disqOrtText':
    'Stardinumber {nr}: kus sõitja diskvalifitseeriti? Ilma kohata: „Poi puudub / kogu trass“.',
  'wkr.geraet.bojen.disqKeineBoje': 'Poi puudub / kogu trass',
  // Nutzer 24.11.2026: „← Zurück“ statt „← Andere Stelle“.
  'wkr.geraet.bojen.disqOrtZurueck': '← Tagasi',
  'wkr.geraet.bojen.disqGesetzt': 'Diskv. {code}',
  // Reiter Hin/Rück: das ganze Wort (je ≤ Grenze), „Tagasi“ hieße zurück (Glossar return_run).
  'wkr.geraet.bojen.hin': 'Sinnasõit',
  'wkr.geraet.bojen.rueck': 'Tagasisõit',
  'wkr.geraet.bojen.ansicht': 'Poid',
  'wkr.geraet.bojen.ansicht.gedreht': 'Tagasisõit pööratud',
  'wkr.geraet.bojen.ansicht.gedreht.text':
    'Sinnasõit ja tagasisõit samas järjestuses: iga värav või poi on mõlemal sakil samas kohas.',
  'wkr.geraet.bojen.ansicht.fahrt': 'Sõidu järjestus',
  'wkr.geraet.bojen.ansicht.fahrt.text': 'Mõlemad sakid nii, nagu paat sõidab: tagasisõit pöördest finišini.',
  // „All in one list“ meint die Anzeige untereinander, keine WKR-Liste – darum „üksteise all“ wie das Deutsche.
  'wkr.geraet.bojen.ansicht.untereinander': 'Kõik üksteise all',
  'wkr.geraet.bojen.ansicht.untereinander.text':
    'Üks sakk ilma lülitita: sinnasõit ja tagasisõit üksteise all, nii nagu paat sõidab.',
  'wkr.geraet.uebung.liste.gate135': 'Väravad 1/3/5',
  'wkr.geraet.uebung.liste.knoten': 'Sõlmed (laua juures)',
  'wkr.geraet.uebung.liste.zeit': 'Aeg (ajavõtt)',
  'wkr.geraet.uebung.liste.gate245': 'Väravad 2/4/5',
  'wkr.geraet.uebung.liste.parcoursms': 'Trass stardi ja finišiga',
  'wkr.geraet.uebung.liste.parallel': 'Paralleelslaalom, trass A',
  // W5.1 Pad-Rahmen und Maskenwahl (22.11.2026, Plan docs/plan-wkr-w5.md §4)
  'wkr.geraet.seite': 'Järjekord ja kanded',
  'wkr.geraet.seite.schlange': 'Järjekord',
  'wkr.geraet.seite.aktiv': 'aktiivne',
  'wkr.geraet.seite.eintraege': 'Kanded – see saadetakse',
  'wkr.geraet.seite.punkte': '{n} trahvi',
  // PD5: Band beim Wechsel des Laufs („23 · 2. KATSE“), Ordnungszahl vorn wie „1. katse“.
  'wkr.geraet.attempt': '{nr} · {n}. KATSE',
  'wkr.geraet.maske': 'Vorm',
  'wkr.geraet.maske.knoepfe': 'Nupud',
  'wkr.geraet.maske.bild': 'Pilt',
  'wkr.geraet.maske.text': 'Tabel',
  'wkr.geraet.maske.folgt': '{maske} – tulekul',
  // W5.5 (22.11.2026): Maske „Tabel“ für Geübte (WkrTabelle, TB1–TB5).
  'wkr.geraet.maske.nurPad': '{maske} (ainult tahvelarvuti)',
  // Spaltenkopf der Startnummer wie auf estnischen Listen: „Nr“ ohne Punkt (Glossar race_number).
  'wkr.geraet.tabelle.nr': 'Nr',
  'wkr.geraet.tabelle.stand': 'Olek',
  'wkr.geraet.tabelle.tasten': 'Tab/Enter: järgmine lahter · Enter viimases lahtris: saada',
  'wkr.geraet.tabelle.tastenKorrektur': 'Parandus: Enter viimases lahtris küsib „vana → uus“ · Esc: tühista',
  // Hauptknopf: „Kontrolli 1 lahter“ (Objekt im Nominativ beim Imperativ), ab 2 Partitiv „lahtrit“.
  'wkr.geraet.tabelle.fehlerZahl': 'Kontrolli {n} lahter | Kontrolli {n} lahtrit',
  'wkr.geraet.tabelle.fehler.zeichen-fremd': 'Märk ei kehti siin',
  'wkr.geraet.tabelle.fehler.code-unbekannt': 'Pole selle protokolli trahvikood',
  'wkr.geraet.tabelle.fehler.boje-punkte': 'Punktid ei sobi (5 puudutuse kohta)',
  'wkr.geraet.tabelle.fehler.zeit-unlesbar': 'Aeg pole loetav',
  'wkr.geraet.tabelle.fehler.zu-lang': 'Liiga pikk',
  'wkr.geraet.tabelle.fehler.nicht-darstellbar': 'Nii ei saa (täht kaks korda või vale veerg)',
  'wkr.geraet.tabelle.fehler.code-zu-oft': 'Liiga sageli – see trahv ei saa ühes katses nii mitu korda esineda',
  // „attempt“ meint hier den nächsten Anlauf an demselben Fehler, nicht den Lauf – estnisch ebenso „katse“ (Glossar
  // attempt, Hinweis „elemendi 2. ja 3. katse“).
  'wkr.geraet.tabelle.fehler.code-danach': 'Liiga sageli – järgmine katse on diskvalifikatsioon (veerg diskv.)',
  'wkr.geraet.maske.fest': 'Määratud juhtarvutis.',
  // W5.2 Maske „Pilt“ (22.11.2026, Plan docs/plan-wkr-w5.md §5)
  'wkr.geraet.bild': 'Trassi pilt – {klasse}',
  'wkr.geraet.bild.racecourse': 'Trass {rc}',
  'wkr.geraet.bild.startZiel': 'Start/finiš',
  'wkr.geraet.bild.weg': 'Sõit',
  'wkr.geraet.bild.hin': 'SINNASÕIT',
  'wkr.geraet.bild.rueck': 'TAGASISÕIT',
  'wkr.geraet.bild.rueck2': 'TAGASISÕIT 2 · kiirusring',
  'wkr.geraet.bild.ersatz': 'Selle protokolli poid',
  // Namensnennung unter der Parcours-Zeichnung auf dem Gerät (Prüfbefund 22.11.2026, CC BY-NC-SA 4.0 Abschnitt 3(a))
  'wkr.geraet.nachweis':
    'Joonis: {urheber}, Alcatrazi jaoks kohandatud (pööratud, tuhmistatud, märgistatud). Allikas: {quelle} (versioon {commit}).',
  'wkr.geraet.nachweis.lizenz': 'Litsents: {lizenz}',
  'wkr.geraet.bild.disqTippe': 'Stardinumber {nr}: puudutage pildil poid, mille juures sõitja diskvalifitseeriti.',
  'wkr.geraet.bild.disqAbbrechen': 'Tühista',
  'wkr.geraet.bild.schalter': '✔ {punkte}',
  'wkr.geraet.bild.zaehler': '{n}×',
  // Lage der Zeichnung unter „Veel → Vaade“ (Nutzer 24.11.2026, BL1): seit 26.11.2026 (R11-13, BL7) auch die Klassen
  // nach Start/Ziel (nicht mehr nach dem Steg); der Satz nennt, wo die Wende liegt. Klassen „Start/finiš …“,
  // Parallelslalom kurz „Start …“: bestätigt 27.11.2026 (R12-18 (1)). „asend“ = Lage, nicht „positsioon“ (Position
  // eines WKR, Glossar position) – der Bericht meldet „Position“, gewollt.
  'wkr.geraet.bild.lage': 'Joonise asend',
  'wkr.geraet.bild.lage.klasse.links': 'Start/finiš vasakul',
  'wkr.geraet.bild.lage.klasse.oben': 'Start/finiš üleval',
  'wkr.geraet.bild.lage.klasse.rechts': 'Start/finiš paremal',
  'wkr.geraet.bild.lage.klasse.unten': 'Start/finiš all',
  'wkr.geraet.bild.lage.klasse.links.text': 'Start/finiš vasakul, värav 5 paremal.',
  'wkr.geraet.bild.lage.klasse.oben.text': 'Start/finiš üleval, värav 5 all.',
  'wkr.geraet.bild.lage.klasse.rechts.text': 'Start/finiš paremal, värav 5 vasakul.',
  'wkr.geraet.bild.lage.klasse.unten.text': 'Start/finiš all, värav 5 üleval.',
  'wkr.geraet.bild.lage.parallel.links': 'Start vasakul',
  'wkr.geraet.bild.lage.parallel.oben': 'Start üleval',
  'wkr.geraet.bild.lage.parallel.rechts': 'Start paremal',
  'wkr.geraet.bild.lage.parallel.unten': 'Start all',
  'wkr.geraet.bild.lage.parallel.links.text': 'Start/finiš vasakul, poi 5 paremal.',
  'wkr.geraet.bild.lage.parallel.oben.text': 'Start/finiš üleval, poi 5 all.',
  'wkr.geraet.bild.lage.parallel.rechts.text': 'Start/finiš paremal, poi 5 vasakul.',
  'wkr.geraet.bild.lage.parallel.unten.text': 'Start/finiš all, poi 5 üleval.',
  // Prüfbefund 24.11.2026 (BL1): „Automaatne“ = keine eigene Wahl, die Zeichnung liegt wie auf dem Bogen, soweit der
  // Platz es zulässt (wkr/bild.ts wirksameDrehung).
  'wkr.geraet.bild.lage.auto': 'Automaatne',
  'wkr.geraet.bild.lage.vorgabe':
    'Automaatne: joonis on samas asendis nagu protokollil, kui ruumi jätkub. Muu asend kehtib selles seadmes selle protokolli kohta.',
  'wkr.geraet.probe.bild': 'Puudutage pildil „{halt}“ juures poid „{knopf}“.',
  'wkr.geraet.uebung.maske': 'Vorm',
  // W5.3 Knoten-Prüfliste am Tisch (22.11.2026, KN7/KN8)
  'wkr.geraet.ziffern.loeschen': 'Kustuta viimane number',
  'wkr.geraet.pruef.nr': 'Nr',
  'wkr.geraet.pruef.offen': 'ootel {n} / {m}',
  'wkr.geraet.pruef.tippen': 'Sisestage stardinumber',
  'wkr.geraet.pruef.unbekannt': 'Nr {nr} ei ole selles protokollis.',
  'wkr.geraet.pruef.korrektur': 'Nr {nr} on teil juba saadetud – see on parandus.',
  'wkr.geraet.pruef.erledigt':
    'Nr {nr} on juba sisestatud. Saata saab siiski – erinevuse korral küsib juhtarvuti üle.',
  'wkr.geraet.pruef.letzte': 'Viimane: {nr} {stand}',
  'wkr.geraet.pruef.richtig': 'õige',
  'wkr.geraet.pruef.falsch': 'vale · {n}',
  // KN9–KN11 (Nutzer 22.11.2026, R8-27/R8-31/R8-32): Vorschlag, „Kõik õiged“, Rückfrage bei erfasster Nummer
  'wkr.geraet.pruef.vorschlag': 'Järgmine: {nr} ({klasse})',
  'wkr.geraet.pruef.alleRichtig': '✓ Kõik õiged',
  'wkr.geraet.pruef.restRichtig': '✓ Ülejäänud õiged · Σ {n}',
  'wkr.geraet.pruef.frage': 'Nr {nr} on juba sisestatud – kas parandada?',
  'wkr.geraet.pruef.frageJa': 'Jah, paranda',
  'wkr.geraet.pruef.frageNein': 'Ei',
  'wkr.geraet.pruef.frageOffen': 'Valige kõigepealt Jah või Ei',
  'wkr.geraet.pruef.abschicken': 'Saada · Σ {n}',
  'wkr.geraet.pruef.korrigieren': 'Saada parandus · Σ {n}',
  'wkr.geraet.pruef.offene': 'Ootel ({n})',
  'wkr.geraet.pruef.abgeschlossen': 'Protokoll suletud',
  // W5.4 Zeit-Listen mit Ziffernblock (22.11.2026, WKR_ANNAHMEN ZT1–ZT4): Taste mit dem Dezimalzeichen der Sprache
  // (estnisch Komma, SPRACHDATEN.et.dezimal).
  'wkr.geraet.zeit.felder': 'Ajaväljad',
  'wkr.geraet.zeit.komma': 'Kümnendkoma',
  'wkr.geraet.zeit.deutung': '= {min} min {sek} s',
  'wkr.geraet.zeit.deutungSek': '= {sek} s',
  'wkr.geraet.zeit.unlesbar': 'nii ei saa lugeda',
  'wkr.geraet.zeit.getippt': '(sisestatud: {text})',
  // Hauptknopf: „puudu“ (fehlt) bleibt gleich, nach der Zahl ab 2 der Partitiv „aega“.
  'wkr.geraet.zeit.nochOffen': '{n} aeg puudu | {n} aega puudu',
  'wkr.geraet.zeit.abschicken': 'Saada ajad ✓',
  'wkr.geraet.keineZeit.kurz': 'aega pole',
  // „aega pole“ wie betrieb.wkr.zelle.keineZeit (derselbe englische Text „no time“). Doppelpunkt: „Keine Zeit für
  // {feld}“ verlangte {feld} im Genitiv („Aeg 1“ → „Aja 1 jaoks“).
  'wkr.geraet.keineZeit.knopf': '„{feld}“: aega pole …',
  'wkr.geraet.keineZeit.frage': '„{feld}“: miks aega pole?',
  'wkr.geraet.keineZeit.stand': '{feld}: aega pole – {grund}',
  'wkr.geraet.keineZeit.aufheben': 'Võta tagasi',
  'wkr.geraet.keineZeit.grund.anlage': 'ajavõtusüsteemi rike',
  'wkr.geraet.keineZeit.grund.nichtImZiel': 'ei jõudnud finišisse',
  'wkr.geraet.keineZeit.grund.anderes': 'muu põhjus',
  'wkr.geraet.probe.zeit': 'Sisestage väljale „{feld}“ {zeit} – allpool on näha, kuidas juhtarvuti seda loeb.',
  // Mit dem Dezimalzeichen der Sprache (Komma), wie die Taste es schreibt.
  'wkr.geraet.probe.zeitWert': '83,45',
  'wkr.geraet.probe.zeitRest':
    'Klahvistik liikus järgmisele väljale. Edasised ajad on vabatahtlikud – harjutamiseks sisestage siia aeg või valige „{knopf}“.',
} as const satisfies Record<keyof typeof de, string>
