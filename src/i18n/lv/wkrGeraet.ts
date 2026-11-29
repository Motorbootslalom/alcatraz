import type de from '../de/wkrGeraet'

/**
 * Lettisch zu de/wkrGeraet.ts – genau dieselben Schlüssel. Die WKR-Maske auf dem Handy (W3.3): Sprache der MASKE
 * (components/wkr/texte.ts useWkrText), nie t(). Begriffe nach UIM Regel 960 über das englische Gegenstück (race
 * official, leaving/mooring am pontoon, pontoon entry, attempt, Disq.), lettisch nach src/i18n/glossar/lv.yaml:
 * tiesnesis, atiešana/piestāšana, pontons, pontona ieeja, mēģinājums, Diskv. (nie „Disk.“), trase (racecourse)
 * gegenüber maršruts (course), vārti, boja, klase, vadības dators (Bedienrechner, „operator’s computer“), starta
 * atļauja, veidlapa (Maske), izmēģinājums (Probe), treniņš (Übung), melnraksts (Entwurf), protokols (Bogen, „sheet“).
 * Knöpfe im Infinitiv, Sätze förmlich (2. Person Plural), Rückfragen mit „vai“ und dem Infinitiv, Anführungszeichen
 * “…”. „Rückgängig“ heißt „Atsaukt“ (Glossar undo), „ATPAKAĻ“ ist der Rückweg. „Tippen“ heißt durchgehend „spiest“
 * („Spiediet …“, wie das Beispiel im Glossar) – „pieskarties“ wäre in den Kurztexten zu lang. „Zeile“ (eine gesendete
 * Zeile) heißt „ieraksts“, „Schlange“ heißt „rinda“, „offen“ (noch nicht erfasst) „atlikuš-“ (verbleibend).
 * Wo `{punkt}` oder `{liste}` vorn steht, folgt ein Doppelpunkt statt eines gebeugten Verbs; Namen in Platzhaltern
 * bleiben im Nominativ (Gedankenstrich oder Apposition „saraksts {liste}“, Glossar stil.namen). Zahlformen in der Folge
 * zero | one | other (SPRACHDATEN.lv.plural); Zahl und Nomen hinter ein Verb, das in Einzahl und Mehrzahl gleich ist
 * („gaida“, „būs“, „trūkst“). Maschinell übersetzt, noch zu bestätigen (Plan Sprachen 28.11.2026, SP-12).
 */
export default {
  'wkr.geraet.uebung': 'TRENIŅŠ',
  'wkr.geraet.listen': 'Šīs ierīces saraksti',
  'wkr.geraet.reiter.freigabe': 'Starta atļauja',
  'wkr.geraet.verbindung.ja': 'savienots',
  'wkr.geraet.verbindung.nein': 'atvienots',
  // Feldtest 21.11.2026 (N11): in den ersten Sekunden nach dem Öffnen/Neuladen neutral statt rot.
  'wkr.geraet.verbindung.aufbau': 'savienojas …',
  // „offline“ = „bezsaistē“ wie in lettischen Oberflächen, auch in „Trenēties bezsaistē“.
  'wkr.geraet.verbindung.uebung': 'bezsaistē (treniņš)',
  'wkr.geraet.wartend.titel':
    '{n} ierakstu gaida apstiprinājumu | {n} ieraksts gaida apstiprinājumu | {n} ieraksti gaida apstiprinājumu',
  'wkr.geraet.getrennt':
    'Nav savienojuma – turpiniet ievadīt, gaida {n} ierakstu | Nav savienojuma – turpiniet ievadīt, gaida {n} ieraksts | Nav savienojuma – turpiniet ievadīt, gaida {n} ieraksti',
  'wkr.geraet.getrennt.seit':
    'Nav savienojuma jau {min} min – turpiniet ievadīt, gaida {n} ierakstu | Nav savienojuma jau {min} min – turpiniet ievadīt, gaida {n} ieraksts | Nav savienojuma jau {min} min – turpiniet ievadīt, gaida {n} ieraksti',
  // N12: ohne wartende Zeile kein „gaida 0 ierakstu“.
  'wkr.geraet.getrennt.ohne': 'Nav savienojuma – turpiniet ievadīt',
  'wkr.geraet.getrennt.seitOhne': 'Nav savienojuma jau {min} min – turpiniet ievadīt',
  'wkr.geraet.getrennt.papier': 'Ilgāks pārtraukums? Papīra protokols no Nr. {nr}',
  'wkr.geraet.ohneQuittung': 'Nav apstiprinājuma – pārbaudiet savienojumu',
  // N13 (Feldtest 21.11.2026): mit Knopf „Atvērt 601“ – vorher kam man von der Meldung nicht in den Start.
  'wkr.geraet.hinweis.pruefen': 'Operators lūdz: pārbaudiet startu {nr}',
  'wkr.geraet.hinweis.oeffnen': 'Atvērt {nr}',
  'wkr.geraet.hinweis.papier': 'Vadības dators: no Nr. {nr} ir spēkā papīra protokols',
  'wkr.geraet.hinweis.unterbrochen': 'Vadības dators: savienojums tika pārtraukts – lūdzu, pārbaudiet no Nr. {nr}',
  'wkr.geraet.hinweis.weiter-digital': 'Vadības dators: šis saraksts atkal turpinās digitāli',
  'wkr.geraet.gesehen': 'Redzēts',

  'wkr.geraet.boot': 'Laiva {boot}',
  // Regel 960 Pkt. 3.7 „extra weight“ (24.11.2026, WKR_ANNAHMEN AG3): kurz neben der Startnummer „Papildsv.“ (Kurzform
  // des Glossars für papildsvars), das ganze Wort als Tooltip.
  'wkr.geraet.ausgleich.kg': 'Papildsv. {kg} kg',
  'wkr.geraet.ausgleich.kein': 'bez papildsvara',
  'wkr.geraet.ausgleich.fehlt': 'Papildsv.: nav nosvērts',
  'wkr.geraet.ausgleich.wort': 'Papildsvars',
  // Co-Piloten am Steg (27.11.2026, WKR_ANNAHMEN CP5/CP6): Regel 960 Pkt. 2 „co-driver“ = līdzbraucējs; Klammer wie auf
  // der Liste „Ausgleichsgewichte“ (lists.coPilot.*); „Aizvietotājs“ kurz, das ganze Wort als Tooltip.
  'wkr.geraet.coPilot.haupt': 'Līdzbraucējs {name}',
  'wkr.geraet.coPilot.ersatz': 'Aizvietotājs {name}',
  'wkr.geraet.coPilot.ersatzWort': 'Līdzbraucēja aizvietotājs',
  'wkr.geraet.coPilot.ag': '(+{kg} kg)',
  'wkr.geraet.coPilot.fehlt': '(nav nosvērts)',
  'wkr.geraet.gesendet': 'nosūtīts',
  'wkr.geraet.gesendetNr': 'Starts {nr} nosūtīts',
  'wkr.geraet.geschaetzt': 'aplēsts (nav savienojuma)',
  'wkr.geraet.vorab': 'vēl nav parādīts',
  'wkr.geraet.ausserDerReihe': 'ārpus kārtas',

  // Feldtest 21.11.2026, Befund 3: „Nr.“ war unklar – darum das ganze Wort.
  'wkr.geraet.suche': 'Cits starta numurs …',
  'wkr.geraet.sucheZu': 'Cits starta numurs – aizvērt',
  'wkr.geraet.sucheOk': 'Šo startu',
  'wkr.geraet.nichtGefunden': 'Nr. {nr} nav šī saraksta secībā.',
  'wkr.geraet.abbrechen': 'Atcelt',

  // Mit Gedankenstrich: Die Klasse kommt im Nominativ („Klase Dolphin“), eine gebeugte Fügung davor ginge nicht.
  'wkr.geraet.parcoursBild': 'Trase – {klasse}',
  'wkr.geraet.code.aus': 'saskaņā ar noteikumiem šajā klasē nav spēkā',
  // Höchstzahl je Code (Nutzer 24.11.2026, WKR_ANNAHMEN CM3/CM4): Zeile im Knopf am Höchstwert – kurz „maks.“
  // (maksimāli), „ne vairāk kā“ wäre für die Zeile im Knopf zu lang.
  'wkr.geraet.code.max': 'maks. {n}×',
  'wkr.geraet.code.danach': 'nākamais = Diskv. {disq}',
  'wkr.geraet.code.danachGesetzt': 'Diskv. {disq} atzīmēta',
  // „pen.“ der englischen Maske (penalty points) = „soda p.“ (soda punkti, Glossar penalty).
  'wkr.geraet.punkte': '{n} soda p.',
  'wkr.geraet.steg.ab': 'Atiešana',
  'wkr.geraet.steg.an': 'Piestāšana',
  'wkr.geraet.steg.fertig': 'Nekas nav atlicis',
  'wkr.geraet.steg.offen': 'atlikuši: {n}',
  'wkr.geraet.disq': 'Diskv.',
  'wkr.geraet.disqKnopf': 'DISKV.',
  // Befund 10 (21.11.2026): Der Umschaltknopf nennt das Ziel – bei offenen Disq.-Buchstaben zurück zu den Fehlern
  // (englisch PENALTY, lettisch sods nach dem Glossar).
  'wkr.geraet.fehlerKnopf': 'SODS',
  // N1/N2 (21.11.2026): Overlay nach dem Abschicken, Band ohne Antwort.
  'wkr.geraet.uebertragen.start': 'Starts {nr}',
  'wkr.geraet.uebertragen.laeuft': 'tiek sūtīts …',
  'wkr.geraet.uebertragen.wartet': 'nosūtīts – gaida apstiprinājumu …',
  'wkr.geraet.uebertragen.folgt': 'Starts {nr} nosūtīts – apstiprinājums sekos',
  // N7 (21.11.2026): Bildschirm kann ausgehen. Weg in den Einstellungen wie Android auf Lettisch.
  'wkr.geraet.wach.titel': 'Ekrāns var izslēgties.',
  'wkr.geraet.wach.tipp': 'Pagariniet tālrunī ekrāna noildzi (Iestatījumi → Displejs → Ekrāna noildze).',
  'wkr.geraet.wach.ohneHttps':
    'Bez https lapa nevar uzturēt ekrānu ieslēgtu – pagariniet tālrunī ekrāna noildzi (Iestatījumi → Displejs → Ekrāna noildze).',
  'wkr.geraet.wach.ausblenden': 'Paslēpt',
  'wkr.geraet.disq.gesetzt': 'atzīmēts',
  // Zeile im Code-Knopf (WkrDisq): kurz, Infinitiv wie ein Knopf.
  'wkr.geraet.disq.nochmal': 'spiest vēlreiz',
  // Rückfrage mit „vai“ (Stil knoepfe), wie wkr.geraet.nichtGestartet.frage „Vai {nr} nestartēja?“.
  'wkr.geraet.x.frage': 'Starts {nr}: vai nestartēja (X)?',
  'wkr.geraet.x.text': '“X” nozīmē: šis starts nenotika. Atzīmējiet to tikai tad, ja laiva tiešām nestartēja.',
  'wkr.geraet.x.ja': 'Jā, atzīmēt X',
  'wkr.geraet.vorsteg.hinweis': 'Attiecas uz visiem šī braucēja mēģinājumiem.',

  // Hauptknopf am Handy: höchstens etwa 10 Zeichen je Zeile (Probebild B1, 28.11.2026), kein Wort länger als 10 –
  // „Bez soda ✓“ (penalty = sods); „Piestāšana“ hat genau 10.
  'wkr.geraet.fehlerfrei': 'Bez soda ✓',
  'wkr.geraet.fehlerfrei.ab': 'Atiešana OK ✓',
  'wkr.geraet.fehlerfrei.an': 'Piestāšana OK ✓',
  'wkr.geraet.fehlerfreiText': 'bez soda',
  'wkr.geraet.inOrdnung': 'Kārtībā ✓',
  'wkr.geraet.abschicken': 'Nosūtīt · {was}',
  'wkr.geraet.abschicken.ab': 'Nosūtīt atiešanu · {was}',
  'wkr.geraet.abschicken.an': 'Nosūtīt piestāšanu · {was}',
  // Seit 26.11.2026 (R11-30 (2)) mit Pfeil nach links ↩, gezeichnet in WkrFuss.vue, nicht im Text (fehlt in den
  // Schriften). „Atsaukt“ (Undo) statt „Atpakaļ“: „ATPAKAĻ“ ist auf derselben Maske der Rückweg.
  'wkr.geraet.zurueck': 'Atsaukt',

  'wkr.geraet.zuletzt': 'Pēdējie',
  'wkr.geraet.entwuerfe': 'Melnraksti {n}',
  'wkr.geraet.entwurf': 'Melnraksts',
  'wkr.geraet.oeffnen': 'Atvērt',
  'wkr.geraet.korrigieren': 'Labot',
  'wkr.geraet.soLassen': 'Atstāt kā ir',
  'wkr.geraet.rueckgaengig': 'Atsaukt',
  'wkr.geraet.rueckfrage': 'Vadības dators: starts {nr} tur ierakstīts citādi ({steht})',
  'wkr.geraet.abgelehnt': 'Starts {nr} nav pieņemts: {grund}',
  'wkr.geraet.verworfen': 'Serveris noraidīja ziņojumu.',
  'wkr.geraet.stufe.uebernommen': 'pieņemts',
  'wkr.geraet.stufe.unterwegs': 'ceļā',
  'wkr.geraet.stufe.rueckfrage': 'jautājums',
  'wkr.geraet.stufe.abgelehnt': 'noraidīts',
  'wkr.geraet.stufe.vorschlag': 'priekšlikums',
  'wkr.geraet.verwaist': 'Starts {nr} vairs nav secībā (atlikts). Vai paturēt melnrakstu?',
  'wkr.geraet.behalten': 'Paturēt',
  'wkr.geraet.verwerfen': 'Atmest',

  'wkr.geraet.korrektur.titel': 'Starta {nr} labojums',
  'wkr.geraet.korrektur.vorschlagTitel': 'Starta {nr} labojums – tikai kā priekšlikums',
  'wkr.geraet.korrektur.abschicken': 'Nosūtīt labojumu',
  'wkr.geraet.korrektur.vorschlag': 'Nosūtīt kā priekšlikumu',
  'wkr.geraet.korrektur.abbrechen': 'Atcelt labojumu',
  'wkr.geraet.korrektur.frage': 'Vai labot startu {nr}?',
  'wkr.geraet.korrektur.frageVorschlag': 'Starts {nr}: vai nosūtīt labojumu kā priekšlikumu?',

  'wkr.geraet.mehr': 'Vairāk …',
  'wkr.geraet.mehr.zu': 'Mazāk',
  'wkr.geraet.bemerkung': 'Piezīmes',
  'wkr.geraet.pausieren': 'Pauzēt (papīrs)',
  // „Sign off“ = atteikties (das Gerät meldet sich ab), nie „izstāties“ (ein Starter zieht zurück, Glossar withdraw).
  'wkr.geraet.abmelden': 'Atteikties',
  'wkr.geraet.abmelden.frage': 'Vai atteikties no šī saraksta?',
  'wkr.geraet.abmelden.text':
    'No šī brīža ir spēkā papīra protokols; saraksts tiek noņemts no šīs ierīces. Vadības dators redz, no kura starta, un var to piešķirt no jauna.',
  'wkr.geraet.weiter': 'Turpināt digitāli',

  'wkr.geraet.ruhe.warte': 'Notiek savienošana ar vadības datoru …',
  'wkr.geraet.ruhe.warte.lange':
    'Tas ieilgst? “Atjaunot savienojumu” ielādē lapu no jauna – melnraksti un nosūtītie ieraksti saglabājas.',
  // „Reconnect“ nicht „Savienot vēlreiz“ (läse sich wie „Pair again“, Glossar pairing) – breiter Knopf in WkrRuhe.
  'wkr.geraet.neuVerbinden': 'Atjaunot savienojumu',
  'wkr.geraet.ruhe.leer': 'Maršrutā nav nevienas laivas.',
  'wkr.geraet.ruhe.naechster': 'Nākamais starts: {nr} ({klasse})',
  'wkr.geraet.ruhe.pausiert': 'Pauzēts – ir spēkā papīra protokols',
  // „Jūs atteicāties“ (2. Person Plural) ist in beiden Geschlechtern gleich – ein Partizip („atteicies“) wäre männlich.
  'wkr.geraet.ruhe.abgemeldet': 'Jūs atteicāties – ir spēkā papīra protokols',
  'wkr.geraet.ruhe.papier': 'Vadības dators šo sarakstu ir pārslēdzis uz papīru.',
  'wkr.geraet.ruhe.papier.hint': 'Lūdzu, ievadiet papīra protokolā – šeit nav nekā, kam pieskarties.',
  'wkr.geraet.ruhe.abgeschlossen': '{punkt}: noslēgts ✓',
  'wkr.geraet.ruhe.abgeschlossen.hint': 'Labojumi vadības datoram tiek nosūtīti tikai kā priekšlikums.',
  'wkr.geraet.ruhe.entfaellt': '{liste} – neattiecas ({klasse})',
  'wkr.geraet.ruhe.spaeter': 'Šim sarakstam veidlapas vēl nav – lūdzu, ievadiet papīra protokolā.',
  // „Withdrawn“ = die Liste wurde dem Gerät entzogen (atņemts), kein Rücktritt eines Starters (izstāšanās, Glossar withdraw).
  'wkr.geraet.ruhe.entzogen': 'Atņemts – šī ierīce vairs neievada datus.',
  'wkr.geraet.ruhe.abmeldung': 'Jūs atteicāties no saraksta {liste} – ir spēkā papīra protokols.',
  'wkr.geraet.ruhe.abmeldung.hint': 'Lai atkal ievadītu digitāli: vadības datorā piešķiriet sarakstu šai ierīcei no jauna.',
  'wkr.geraet.ruhe.abmeldung.zuletzt': 'Pēdējais nosūtītais no šejienes:',
  'wkr.geraet.ruhe.entzogen.entwuerfe': 'Nenosūtītie melnraksti – lūdzu, pārrakstiet tos papīra protokolā:',
  'wkr.geraet.ruhe.keineListe': 'Šai ierīcei nav piešķirts neviens saraksts.',
  // --- W3.4: Vairāk (Abschluss, Ansicht, Sprache, Probe), Liste abschließen, Probe, Übung ---
  'wkr.geraet.ansicht': 'Skats',
  // Wie theme.mode.auto/light/dark (allgemein.ts): „Kā ierīcē“, „Gaišs“, „Tumšs“ – dieselben Wörter.
  'wkr.geraet.ansicht.geraet': 'Kā ierīcē',
  'wkr.geraet.ansicht.sonne': 'Saulē',
  'wkr.geraet.ansicht.hell': 'Gaišs',
  'wkr.geraet.ansicht.dunkel': 'Tumšs',
  'wkr.geraet.ansicht.links': 'Kreiļiem',
  // Die Namen der Sprachen stehen nicht im Katalog: Eigennamen aus i18n/sprachen.ts sprachName (A-20, 28.11.2026).
  'wkr.geraet.sprache': 'Valoda',
  // Scheibe A7, SG6 (28.11.2026): Der Satz nennt den Grund für genau die gewählte Sprache.
  'wkr.geraet.sprache.nurBedien': 'Kodi un nosaukumi paliek saraksta valodā – noteikumos tie šajā valodā nav.',
  // Prüfbefund 28.11.2026 (WKR_ANNAHMEN SG3): Liste aus einem eigenen Aufbau (savs izvietojums) – nur Codes und
  // Disq.-Texte wechseln.
  'wkr.geraet.sprache.eigeneKoepfe':
    'Savs izvietojums: saraksta nosaukums un kolonnu un boju virsraksti paliek saraksta valodā, mainās tikai kodi un diskv. teksti.',
  'wkr.geraet.probe': 'Izmēģinājums',
  'wkr.geraet.uebung.ende': 'Iziet no treniņa',
  // Übung: andere Klasse vorziehen (Nutzer 22.11.2026, R7-45, WKR_ANNAHMEN Y4).
  'wkr.geraet.uebung.vorziehen': 'Pārcelt klasi uz priekšu',
  'wkr.geraet.uebung.vorziehenHint': 'Nākamais starts būs no šīs klases, pēc tam turpinās parastā secība.',
  'wkr.geraet.uebung.beenden': 'Beigt treniņu',
  'wkr.geraet.uebung.erklaerung.titel': 'Kā notiek treniņš',
  'wkr.geraet.uebung.erklaerung':
    'Starti 1–{n} bez vārdiem, noteikumu klasēs. Starti pienāk pa vienam, kā tos parāda starta atļauja. Apstiprinājums pienāk drīz pēc nosūtīšanas, dažreiz arī jautājums. Nekas netiek sūtīts uz vadības datoru.',

  'wkr.geraet.abschluss': 'Noslēgt sarakstu',
  'wkr.geraet.abschluss.titel': 'Noslēgt: {liste} · {punkt}',
  'wkr.geraet.abschluss.teil': 'Tikai jūsu daļa: {teil}',
  'wkr.geraet.abschluss.abgeschickt': 'nosūtīti: {n}',
  'wkr.geraet.abschluss.offen': 'atlikuši {n}: {nrs}',
  'wkr.geraet.abschluss.x': '{n} X: {nrs}',
  // 24.11.2026 (WKR_ANNAHMEN NG1): „Did not start · Disq. X“ unter „Vairāk“ – der Regelwerkstext von X (uim-2026.yaml);
  // „Nestartēja“ ist der feste Vermerk der Ergebnislisten (Glossar did_not_start), für beide Geschlechter gleich.
  'wkr.geraet.nichtGestartet': 'Nestartēja · Diskv. X',
  'wkr.geraet.nichtGestartet.frage': 'Vai {nr} nestartēja?',
  'wkr.geraet.nichtGestartet.hint':
    'Šī protokola diskv. kolonnā tiek ievadīts X (nestartēja) – nekas cits. Tādējādi starts šajā mēģinājumā izkrīt no visiem protokoliem un rezultātiem.',
  'wkr.geraet.nichtGestartet.text': 'nestartēja (diskv. X)',
  'wkr.geraet.abschluss.leer': '{punkt}: no jums vēl nav neviena ieraksta.',
  'wkr.geraet.name': 'Vārds (tiesnesis)',
  'wkr.geraet.name.einteilung': 'No sacensību tiesnešu norīkojuma. Ja šo protokolu kārto kāds cits, mainiet vārdu šeit.',
  'wkr.geraet.name.abweichend': 'Mainīts šajā ierīcē – norīkojumā norādīts: {name}. Vadības dators redz atšķirību.',
  'wkr.geraet.name.eigen': 'Ievadīts šajā ierīcē – sacensību tiesnešu norīkojumā neviens nav norādīts.',
  'wkr.geraet.name.ohne': 'Sacensību tiesnešu norīkojumā neviens nav norādīts. Vārds tiks prasīts, noslēdzot protokolu, vai ievadiet to šeit.',
  'wkr.geraet.name.setzen': 'Izmantot šo vārdu',
  'wkr.geraet.name.zurueck': 'Kā norīkojumā',
  'wkr.geraet.abschluss.name': 'Tiesneša vārds',
  'wkr.geraet.abschluss.namePflicht': 'Lūdzu, ievadiet vārdu – tas tiek uzskatīts par parakstu.',
  'wkr.geraet.abschluss.rest': 'Pārējais uz papīra',
  'wkr.geraet.abschluss.rest.hint': 'Atlikušie starti ir papīra protokolā.',
  'wkr.geraet.abschluss.restPflicht': 'Vēl ir atlikuši starti – atzīmējiet “Pārējais uz papīra”, citādi sarakstu nevar noslēgt.',
  'wkr.geraet.abschluss.unterwegs': 'Noslēgums tiek sūtīts …',
  'wkr.geraet.abschluss.angenommen': '{punkt}: noslēgts ✓',
  'wkr.geraet.abschluss.abgelehnt': 'Nav noslēgts: {grund}',
  'wkr.geraet.abschluss.zurueck': 'Atpakaļ uz veidlapu',
  'wkr.geraet.abschluss.band': '{punkt}: beidzies – vai noslēgt sarakstu?',
  // Nutzer 21.11.2026 (W3-40, AM10): Das Band nennt den Zweck; „Vairāk → Noslēgt sarakstu“ entfiel.
  'wkr.geraet.abschluss.zweck': 'Paraksts – {punkt}: visas šī mēģinājuma klases šajā sarakstā; aizstāj parakstu protokolā.',
  // R6-10: Rückfrage, solange der Lauf noch läuft.
  'wkr.geraet.abschluss.laeuft.titel': '{punkt}: vēl notiek',
  'wkr.geraet.abschluss.laeuft': '{punkt}: vēl notiek ({was}) – vai tomēr noslēgt?',
  'wkr.geraet.abschluss.laeuft.unterwegs': '{nrs} maršrutā',
  // „būs“ (es wird geben) ist in Einzahl und Mehrzahl gleich – nur das Hauptwort folgt der Zahl.
  'wkr.geraet.abschluss.laeuft.offen': 'vēl būs {n} startu | vēl būs {n} starts | vēl būs {n} starti',
  'wkr.geraet.abschluss.laeuft.ja': 'Tomēr noslēgt',
  'wkr.geraet.abschluss.laeuft.nein': 'Gaidīt',
  // Parcours-Ampel in der Starterkarte (Nutzer 21.11.2026, P-03, AM9).
  'wkr.geraet.ampel.gruen': 'var startēt',
  'wkr.geraet.ampel.rot': 'trasē',
  'wkr.geraet.ampel.frei': 'visi pabeiguši',
  // Ordnungszahl vorn wie „1. mēģinājums“ (Glossar attempt, stil.ordnungszahlen).
  'wkr.geraet.punkt.lauf': '{n}. mēģinājums',

  'wkr.geraet.probe.band': 'Izmēģinājums – nekas netiek sūtīts',
  'wkr.geraet.probe.bandFertig': 'Izmēģinājums pabeigts',
  'wkr.geraet.probe.ende': 'No šī brīža dati tiek sūtīti: šeit parādās katrs starts, ko parāda starta atļauja.',
  'wkr.geraet.probe.endeUebung': 'Turpiniet treniņu: šeit parādās katrs treniņa starts – nekas netiek sūtīts.',
  'wkr.geraet.probe.wiederholen': 'Atkārtot izmēģinājumu',
  // Name in der Starterkarte der Probe (WkrProbe, Startnummer „P“).
  'wkr.geraet.probe.titel': 'Izmēģinājums',
  'wkr.geraet.probe.ueberspringen': 'Izlaist',
  'wkr.geraet.probe.schritt': 'Solis {i} no {n}:',
  'wkr.geraet.probe.code': 'Spiediet kodu {code}.',
  'wkr.geraet.probe.zurueck': 'Spiediet “{knopf}”.',
  'wkr.geraet.probe.haupt': 'Spiediet “{knopf}” – veidlapa pāriet tālāk.',
  'wkr.geraet.probe.x': 'Divreiz spiediet X, tad “{knopf}”.',
  'wkr.geraet.probe.warte': 'Tā veidlapa pāriet tālāk: numurs brīdi paliek, tad uzzibsnī – 1 s tā nepieņem ievadi.',
  'wkr.geraet.probe.fertig': 'Izmēģinājums pabeigts.',
  'wkr.geraet.probe.los': 'Sākam',

  // Wahl der Übung: spricht die Oberflächensprache (t()).
  'wkr.geraet.uebung.titel': 'Trenēties bezsaistē',
  'wkr.geraet.uebung.hint': 'Izdomāti starti, nekas netiek sūtīts uz vadības datoru. Saglabāti tiek tikai skata iestatījumi.',
  'wkr.geraet.uebung.regelwerk': 'Noteikumi',
  'wkr.geraet.uebung.dm': 'DM noteikumi',
  'wkr.geraet.uebung.uim': 'UIM noteikums 960',
  'wkr.geraet.uebung.liste': 'Saraksts',
  'wkr.geraet.uebung.steg': 'Pontons',
  'wkr.geraet.uebung.stegAb': 'Pontons – tikai atiešana',
  'wkr.geraet.uebung.stegAn': 'Pontons – tikai piestāšana',
  'wkr.geraet.uebung.tor5': 'Vārti 5',
  'wkr.geraet.uebung.mueb': 'Cilvēks aiz borta',
  'wkr.geraet.uebung.vorsteg': 'Pontona ieeja',
  'wkr.geraet.uebung.start': 'Sākt treniņu',
  'wkr.geraet.uebung.link': 'Trenēties bezsaistē',
  'wkr.geraet.uebung.koppeln': 'Savienot šo ierīci pārī',
  // W4.2 Bojen-Maske (21.11.2026): Spaltenköpfe wie auf dem Bogen kommen aus der Sicht, hier nur Bedientexte.
  // Hin/Rück = TURP/ATPAKAĻ (Glossar outward/return_run, wie „turp un atpakaļ“).
  'wkr.geraet.bojen.weg': 'Virziens',
  'wkr.geraet.bojen.hinweg': 'TURP',
  'wkr.geraet.bojen.rueckweg': 'ATPAKAĻ',
  'wkr.geraet.bojen.gesetzt': '✔ {punkte}',
  'wkr.geraet.bojen.zaehler': '{n}× = {punkte}',
  'wkr.geraet.bojen.zaehlerLeer': '0×',
  'wkr.geraet.bojen.max': 'maks. {n}×',
  'wkr.geraet.bojen.beruehrt': 'Pieskāriens',
  'wkr.geraet.bojen.durchfahrt': '2. caurbrauciens (ātruma aplis)',
  'wkr.geraet.bojen.durchfahrtKurz': '(2. caurbr.)',
  'wkr.geraet.bojen.klassenWechsel': 'Uzmanību, klases maiņa! {klasse}',
  'wkr.geraet.probe.boje': 'Pie “{halt}” spiediet pogu “{knopf}”.',
  'wkr.geraet.probe.bojeZaehler': 'Pie “{halt}” divreiz spiediet “{knopf}” – tas skaitās 2 pieskārieni ({punkte}).',
  'wkr.geraet.probe.bojeRueckweg': 'Spiediet “{knopf}” – tur ir atpakaļceļa bojas.',
  'wkr.geraet.probe.bojeAbschicken': 'Nosūtīt',
  'wkr.geraet.probe.bojeDisq':
    'Pie “{halt}” spiediet “{boje}” (pieskāriens). Tad “{knopf}” un izvēlieties “{halt}” “{boje}” – vai turiet “{boje}” nospiestu. Divreiz spiediet “{code}”, tad “Gatavs” – punkti paliek, burts tiek pievienots.',
  'wkr.geraet.bojen.disqModus': 'Diskv. pie bojas …',
  // Gedankenstrich statt „pie {boje}“: Der Name der Boje bleibt im Nominativ.
  'wkr.geraet.bojen.disqTitel': 'Diskv. – {boje}',
  'wkr.geraet.bojen.disqHint':
    'Starta numurs {nr}: punkti pie šīs bojas paliek, burti tiek pievienoti. Iespējami vairāki – pēc tam “Gatavs”.',
  // Mehrfachwahl an einer Boje (BZ7, 22.11.2026 – R7-14): „Gatavs“ schließt die Wahl und zeigt wieder die Bojen.
  'wkr.geraet.bojen.disqFertig': 'Gatavs',
  'wkr.geraet.bojen.disqFertigMit': 'Gatavs · {codes}',
  'wkr.geraet.bojen.disqOrt': 'Diskv. – pie kuras bojas?',
  'wkr.geraet.bojen.disqOrtText':
    'Starta numurs {nr}: kur braucējs tika diskvalificēts? Bez vietas: “Bez bojas / visa trase”.',
  'wkr.geraet.bojen.disqKeineBoje': 'Bez bojas / visa trase',
  // Nutzer 24.11.2026: „← Zurück“ statt „← Andere Stelle“.
  'wkr.geraet.bojen.disqOrtZurueck': '← Atpakaļ',
  'wkr.geraet.bojen.disqGesetzt': 'Diskv. {code}',
  'wkr.geraet.bojen.hin': 'Turp',
  'wkr.geraet.bojen.rueck': 'Atpakaļ',
  'wkr.geraet.bojen.ansicht': 'Bojas',
  'wkr.geraet.bojen.ansicht.gedreht': 'Atpakaļceļš apgriezts',
  'wkr.geraet.bojen.ansicht.gedreht.text':
    'Turp un atpakaļ vienā secībā: katri vārti vai katra boja abās cilnēs ir tajā pašā vietā.',
  'wkr.geraet.bojen.ansicht.fahrt': 'Brauciena secība',
  'wkr.geraet.bojen.ansicht.fahrt.text': 'Abas cilnes tā, kā brauc laiva: atpakaļceļš no pagrieziena līdz finišam.',
  'wkr.geraet.bojen.ansicht.untereinander': 'Viss vienā sarakstā',
  'wkr.geraet.bojen.ansicht.untereinander.text': 'Viena cilne bez pārslēga: turp un atpakaļ viens zem otra, kā brauc laiva.',
  'wkr.geraet.uebung.liste.gate135': 'Vārti 1/3/5',
  'wkr.geraet.uebung.liste.knoten': 'Mezgli (pie galda)',
  'wkr.geraet.uebung.liste.zeit': 'Laiks (hronometrāža)',
  'wkr.geraet.uebung.liste.gate245': 'Vārti 2/4/5',
  'wkr.geraet.uebung.liste.parcoursms': 'Trase ar startu/finišu',
  'wkr.geraet.uebung.liste.parallel': 'Paralēlais slaloms, trase A',
  // W5.1 Pad-Rahmen und Maskenwahl (22.11.2026, Plan docs/plan-wkr-w5.md §4)
  'wkr.geraet.seite': 'Rinda un ieraksti',
  'wkr.geraet.seite.schlange': 'Rinda',
  'wkr.geraet.seite.aktiv': 'aktīvs',
  'wkr.geraet.seite.eintraege': 'Ieraksti – tas tiks nosūtīts',
  'wkr.geraet.seite.punkte': '{n} soda p.',
  // PD5: Band beim Wechsel des Laufs („23 · 2. MĒĢINĀJUMS“), Ordnungszahl vorn wie „1. mēģinājums“.
  'wkr.geraet.attempt': '{nr} · {n}. MĒĢINĀJUMS',
  'wkr.geraet.maske': 'Veidlapa',
  'wkr.geraet.maske.knoepfe': 'Pogas',
  'wkr.geraet.maske.bild': 'Attēls',
  'wkr.geraet.maske.text': 'Tabula',
  'wkr.geraet.maske.folgt': '{maske} – drīzumā',
  // W5.5 (22.11.2026): Maske „Tabula“ für Geübte (WkrTabelle, TB1–TB5).
  'wkr.geraet.maske.nurPad': '{maske} (tikai planšetdatorā)',
  // Spaltenkopf der Startnummer wie common.startNr (Glossar race_number, Kurzform „Nr.“).
  'wkr.geraet.tabelle.nr': 'Nr.',
  'wkr.geraet.tabelle.stand': 'Statuss',
  'wkr.geraet.tabelle.tasten': 'Tab/Enter: nākamā šūna · Enter pēdējā šūnā: nosūtīt',
  'wkr.geraet.tabelle.tastenKorrektur': 'Labojums: Enter pēdējā šūnā jautā “vecais → jaunais” · Esc: atcelt',
  'wkr.geraet.tabelle.fehlerZahl': 'pārbaudiet {n} šūnu | pārbaudiet {n} šūnu | pārbaudiet {n} šūnas',
  'wkr.geraet.tabelle.fehler.zeichen-fremd': 'Rakstzīme šeit nav derīga',
  'wkr.geraet.tabelle.fehler.code-unbekannt': 'Nav šī protokola soda kods',
  'wkr.geraet.tabelle.fehler.boje-punkte': 'Punkti neatbilst (5 par pieskārienu)',
  'wkr.geraet.tabelle.fehler.zeit-unlesbar': 'Laiku nevar nolasīt',
  'wkr.geraet.tabelle.fehler.zu-lang': 'Pārāk garš',
  'wkr.geraet.tabelle.fehler.nicht-darstellbar': 'Tā nav iespējams (burts divreiz vai nepareiza kolonna)',
  'wkr.geraet.tabelle.fehler.code-zu-oft': 'Pārāk bieži – šis sods vienā mēģinājumā nevar būt tik daudz reižu',
  // „attempt“ meint hier den nächsten Anlauf an demselben Fehler (deutsch „Versuch“) – im Lettischen dasselbe Wort
  // wie für den Lauf (Glossar attempt, Hinweis: „2. un 3. mēģinājums katrā elementā“).
  'wkr.geraet.tabelle.fehler.code-danach': 'Pārāk bieži – nākamais mēģinājums ir diskvalifikācija (kolonna Diskv.)',
  'wkr.geraet.maske.fest': 'Noteikts vadības datorā.',
  // W5.2 Maske „Attēls“ (22.11.2026, Plan docs/plan-wkr-w5.md §5)
  'wkr.geraet.bild': 'Trases attēls – {klasse}',
  'wkr.geraet.bild.racecourse': 'Trase {rc}',
  'wkr.geraet.bild.startZiel': 'Starts/finišs',
  'wkr.geraet.bild.weg': 'Brauciens',
  'wkr.geraet.bild.hin': 'TURP',
  'wkr.geraet.bild.rueck': 'ATPAKAĻ',
  'wkr.geraet.bild.rueck2': 'ATPAKAĻ 2 · ātruma aplis',
  'wkr.geraet.bild.ersatz': 'Šī saraksta bojas',
  // Namensnennung unter der Parcours-Zeichnung auf dem Gerät (Prüfbefund 22.11.2026, CC BY-NC-SA 4.0 Abschnitt 3(a))
  'wkr.geraet.nachweis':
    'Zīmējums: {urheber}, pielāgots lietotnei Alcatraz (pagriezts, aptumšots, iezīmēts). Avots: {quelle} (versija {commit}).',
  'wkr.geraet.nachweis.lizenz': 'Izplatīts ar licenci {lizenz}',
  'wkr.geraet.bild.disqTippe': 'Starta numurs {nr}: attēlā spiediet uz bojas, pie kuras braucējs tika diskvalificēts.',
  'wkr.geraet.bild.disqAbbrechen': 'Atcelt',
  'wkr.geraet.bild.schalter': '✔ {punkte}',
  'wkr.geraet.bild.zaehler': '{n}×',
  // Lage der Zeichnung unter „Vairāk → Skats“ (Nutzer 24.11.2026, BL1): seit 26.11.2026 (R11-13, BL7) auch die Klassen
  // nach Start/Ziel (nicht mehr nach dem Steg); der Satz nennt, wo die Wende liegt. Klassen „Starts/finišs …“,
  // Parallelslalom kurz „Starts …“: bestätigt 27.11.2026 (R12-18 (1)). „novietojums“ = Lage, nicht „postenis“ (position
  // eines WKR, Glossar position).
  'wkr.geraet.bild.lage': 'Zīmējuma novietojums',
  'wkr.geraet.bild.lage.klasse.links': 'Starts/finišs pa kreisi',
  'wkr.geraet.bild.lage.klasse.oben': 'Starts/finišs augšā',
  'wkr.geraet.bild.lage.klasse.rechts': 'Starts/finišs pa labi',
  'wkr.geraet.bild.lage.klasse.unten': 'Starts/finišs apakšā',
  'wkr.geraet.bild.lage.klasse.links.text': 'Starts/finišs pa kreisi, vārti 5 pa labi.',
  'wkr.geraet.bild.lage.klasse.oben.text': 'Starts/finišs augšā, vārti 5 apakšā.',
  'wkr.geraet.bild.lage.klasse.rechts.text': 'Starts/finišs pa labi, vārti 5 pa kreisi.',
  'wkr.geraet.bild.lage.klasse.unten.text': 'Starts/finišs apakšā, vārti 5 augšā.',
  'wkr.geraet.bild.lage.parallel.links': 'Starts pa kreisi',
  'wkr.geraet.bild.lage.parallel.oben': 'Starts augšā',
  'wkr.geraet.bild.lage.parallel.rechts': 'Starts pa labi',
  'wkr.geraet.bild.lage.parallel.unten': 'Starts apakšā',
  'wkr.geraet.bild.lage.parallel.links.text': 'Starts/finišs pa kreisi, boja 5 pa labi.',
  'wkr.geraet.bild.lage.parallel.oben.text': 'Starts/finišs augšā, boja 5 apakšā.',
  'wkr.geraet.bild.lage.parallel.rechts.text': 'Starts/finišs pa labi, boja 5 pa kreisi.',
  'wkr.geraet.bild.lage.parallel.unten.text': 'Starts/finišs apakšā, boja 5 augšā.',
  // Prüfbefund 24.11.2026 (BL1): „Automātiski“ = keine eigene Wahl, die Zeichnung liegt wie auf dem Bogen, soweit der
  // Platz es zulässt (wkr/bild.ts wirksameDrehung).
  'wkr.geraet.bild.lage.auto': 'Automātiski',
  'wkr.geraet.bild.lage.vorgabe':
    'Automātiski: zīmējums novietots kā protokolā, cik to atļauj vieta. Cits novietojums ir spēkā šajā ierīcē šim sarakstam.',
  'wkr.geraet.probe.bild': 'Attēlā pie “{halt}” spiediet uz bojas “{knopf}”.',
  'wkr.geraet.uebung.maske': 'Veidlapa',
  // W5.3 Knoten-Prüfliste am Tisch (22.11.2026, KN7/KN8)
  'wkr.geraet.ziffern.loeschen': 'Dzēst pēdējo ciparu',
  'wkr.geraet.pruef.nr': 'Nr.',
  'wkr.geraet.pruef.offen': 'atlikuši {n} / {m}',
  'wkr.geraet.pruef.tippen': 'Ievadiet starta numuru',
  'wkr.geraet.pruef.unbekannt': 'Nr. {nr} nav šajā sarakstā.',
  'wkr.geraet.pruef.korrektur': 'Nr. {nr} jūs jau nosūtījāt – tagad tas ir labojums.',
  'wkr.geraet.pruef.erledigt': 'Nr. {nr} jau ir ievadīts. Nosūtīt tomēr var – ja ir atšķirība, vadības dators jautās.',
  'wkr.geraet.pruef.letzte': 'Pēdējais: {nr} {stand}',
  'wkr.geraet.pruef.richtig': 'pareizi',
  'wkr.geraet.pruef.falsch': 'nepareizi · {n}',
  // KN9–KN11 (Nutzer 22.11.2026, R8-27/R8-31/R8-32): Vorschlag, „Visi pareizi“, Rückfrage bei erfasster Nummer
  'wkr.geraet.pruef.vorschlag': 'Nākamais: {nr} ({klasse})',
  'wkr.geraet.pruef.alleRichtig': '✓ Visi pareizi',
  'wkr.geraet.pruef.restRichtig': '✓ Pārējie pareizi · Σ {n}',
  'wkr.geraet.pruef.frage': 'Nr. {nr} jau ir ievadīts – vai labot?',
  'wkr.geraet.pruef.frageJa': 'Jā, labot',
  'wkr.geraet.pruef.frageNein': 'Nē',
  'wkr.geraet.pruef.frageOffen': 'Vispirms izvēlieties Jā vai Nē',
  'wkr.geraet.pruef.abschicken': 'Nosūtīt · Σ {n}',
  'wkr.geraet.pruef.korrigieren': 'Nosūtīt labojumu · Σ {n}',
  'wkr.geraet.pruef.offene': 'Atlikušie ({n})',
  'wkr.geraet.pruef.abgeschlossen': 'Saraksts noslēgts',
  // W5.4 Zeit-Listen mit Ziffernblock (22.11.2026, WKR_ANNAHMEN ZT1–ZT4): Taste mit dem Dezimalzeichen der Sprache
  // (lettisch Komma, SPRACHDATEN.lv.dezimal).
  'wkr.geraet.zeit.felder': 'Laika lauki',
  'wkr.geraet.zeit.komma': 'Decimālkomats',
  'wkr.geraet.zeit.deutung': '= {min} min {sek} s',
  'wkr.geraet.zeit.deutungSek': '= {sek} s',
  'wkr.geraet.zeit.unlesbar': 'tā nevar nolasīt',
  'wkr.geraet.zeit.getippt': '(ievadīts: {text})',
  // „trūkst“ ist in Einzahl und Mehrzahl gleich – nur das Hauptwort folgt der Zahl.
  'wkr.geraet.zeit.nochOffen': 'trūkst {n} laiku | trūkst {n} laiks | trūkst {n} laiki',
  'wkr.geraet.zeit.abschicken': 'Nosūtīt laikus ✓',
  'wkr.geraet.keineZeit.kurz': 'bez laika',
  'wkr.geraet.keineZeit.knopf': 'Bez laika laukam “{feld}” …',
  'wkr.geraet.keineZeit.frage': 'Kāpēc laukam “{feld}” nav laika?',
  'wkr.geraet.keineZeit.stand': '{feld}: bez laika – {grund}',
  'wkr.geraet.keineZeit.aufheben': 'Atsaukt',
  'wkr.geraet.keineZeit.grund.anlage': 'hronometrāžas sistēmas kļūme',
  'wkr.geraet.keineZeit.grund.nichtImZiel': 'nefinišēja',
  'wkr.geraet.keineZeit.grund.anderes': 'cits iemesls',
  'wkr.geraet.probe.zeit': 'Laukā “{feld}” ievadiet {zeit} – zem tā redzams, kā to nolasa vadības dators.',
  // Mit dem Dezimalzeichen der Sprache (Komma), wie die Taste es schreibt.
  'wkr.geraet.probe.zeitWert': '83,45',
  // „zur Probe“ (englisch „for practice“) = izmēģinājumam: Der Satz steht in der Probe, nicht in der Übung.
  'wkr.geraet.probe.zeitRest':
    'Ciparu bloks ir pārgājis uz nākamo lauku. Citi laiki nav obligāti – izmēģinājumam ievadiet šeit laiku vai izvēlieties “{knopf}”.',
} as const satisfies Record<keyof typeof de, string>
