import type de from '../de/wkrGeraet'

/**
 * Litauisch zu de/wkrGeraet.ts – genau dieselben Schlüssel. Die WKR-Maske auf dem Handy (W3.3): Sprache der MASKE
 * (components/wkr/texte.ts useWkrText), nie t(). Begriffe nach UIM Regel 960 über das englische Gegenstück (race
 * official, leaving/mooring am pontoon, pontoon entry, attempt, Disq.), litauisch nach src/i18n/glossar/lt.yaml:
 * teisėjas, atsišvartavimas/prisišvartavimas (auf Knöpfen die Kurzformen Atsišv./Prisišv.), lieptas, laukimo zona,
 * bandymas, Diskv. (nie „Disk.“), trasa (racecourse) gegenüber distancija (course), vartai (nur Mehrzahl, „Vartai 5“,
 * nie „5 vartai“), plūduras, klasė, valdymo kompiuteris (Bedienrechner, „operator’s computer“), starto leidimas, forma
 * (Maske), repeticija (Probe, nie „bandymas“ – das ist der Versuch), pratybos (Übung), juodraštis (Entwurf), protokolas
 * (Bogen; popierinis protokolas = Papierbogen). Knöpfe im Infinitiv, Anweisungen im Imperativ Plural (förmlich „jūs“),
 * auf dem Handy „Palieskite“ (tippen) wie Android lt. „Rückgängig“ heißt „Anuliuoti“, nie „Atgal“ – „ATGAL“ ist der
 * Rückweg auf derselben Maske (Glossar return_run/undo). „Abmelden“ des Geräts heißt „atsijungti“, nie
 * „išregistruoti“ – das ist das Abmelden eines Starters (Glossar withdraw); darum heißt „getrennt“ (Verbindung) „nėra
 * ryšio“, nicht „atsijungta“. Wo `{punkt}`, `{liste}` oder `{klasse}` vorn bzw. allein steht, folgt ein Doppelpunkt oder
 * Gedankenstrich statt einer Fügung mit Fall: Die App beugt Platzhalter nicht (Glossar stil.platzhalter).
 * Maschinell übersetzt, noch zu bestätigen (Plan Sprachen 28.11.2026, SP-12).
 */
export default {
  'wkr.geraet.uebung': 'PRATYBOS',
  'wkr.geraet.listen': 'Šio įrenginio sąrašai',
  'wkr.geraet.reiter.freigabe': 'Starto leidimas',
  'wkr.geraet.verbindung.ja': 'prisijungta',
  'wkr.geraet.verbindung.nein': 'nėra ryšio',
  // Feldtest 21.11.2026 (N11): in den ersten Sekunden nach dem Öffnen/Neuladen neutral statt rot.
  'wkr.geraet.verbindung.aufbau': 'jungiamasi …',
  'wkr.geraet.verbindung.uebung': 'be tinklo (pratybos)',
  'wkr.geraet.wartend.titel':
    '{n} eilutė laukia patvirtinimo | {n} eilutės laukia patvirtinimo | {n} eilučių laukia patvirtinimo',
  'wkr.geraet.getrennt':
    'Nėra ryšio – įveskite toliau, {n} eilutė laukia | Nėra ryšio – įveskite toliau, {n} eilutės laukia | Nėra ryšio – įveskite toliau, {n} eilučių laukia',
  'wkr.geraet.getrennt.seit':
    'Nėra ryšio jau {min} min – įveskite toliau, {n} eilutė laukia | Nėra ryšio jau {min} min – įveskite toliau, {n} eilutės laukia | Nėra ryšio jau {min} min – įveskite toliau, {n} eilučių laukia',
  // N12: ohne wartende Zeile keine „0 eilučių laukia“.
  'wkr.geraet.getrennt.ohne': 'Nėra ryšio – įveskite toliau',
  'wkr.geraet.getrennt.seitOhne': 'Nėra ryšio jau {min} min – įveskite toliau',
  'wkr.geraet.getrennt.papier': 'Ryšio ilgai nėra? Popierinis protokolas nuo Nr. {nr}',
  'wkr.geraet.ohneQuittung': 'Nėra patvirtinimo – patikrinkite ryšį',
  // N13 (Feldtest 21.11.2026): mit Knopf „Atidaryti 601“ – vorher kam man von der Meldung nicht in den Start.
  'wkr.geraet.hinweis.pruefen': 'Operatorius prašo: patikrinkite startą {nr}',
  'wkr.geraet.hinweis.oeffnen': 'Atidaryti {nr}',
  'wkr.geraet.hinweis.papier': 'Valdymo kompiuteris: nuo Nr. {nr} galioja popierinis protokolas',
  'wkr.geraet.hinweis.unterbrochen': 'Valdymo kompiuteris: ryšys buvo nutrūkęs – patikrinkite nuo Nr. {nr}',
  'wkr.geraet.hinweis.weiter-digital': 'Valdymo kompiuteris: šis sąrašas vėl pildomas skaitmeniniu būdu',
  'wkr.geraet.gesehen': 'Matyta',

  'wkr.geraet.boot': 'Valtis {boot}',
  // Regel 960 Pkt. 3.7 „extra weight“ (24.11.2026, WKR_ANNAHMEN AG3): „balastas“ nach dem Glossar (extra_weight), kurz
  // genug für den Platz neben der Startnummer; das ganze Wort als Tooltip ist dasselbe.
  'wkr.geraet.ausgleich.kg': 'Balastas {kg} kg',
  'wkr.geraet.ausgleich.kein': 'be balasto',
  // „nepasverta“ (nicht gewogen, wie englisch „not weighed“) – „nėra svorio“ läse sich als „ohne Gewicht“.
  'wkr.geraet.ausgleich.fehlt': 'Balastas: nepasverta',
  'wkr.geraet.ausgleich.wort': 'Balastas',
  // Co-Piloten am Steg (27.11.2026, WKR_ANNAHMEN CP5/CP6): Regel 960 Pkt. 2 „co-driver“ = kopilotas; Klammer wie auf
  // der Liste „Ausgleichsgewichte“ (lists.coPilot.*); „Pakaitinis“ kurz, das ganze Wort als Tooltip.
  'wkr.geraet.coPilot.haupt': 'Kopilotas {name}',
  'wkr.geraet.coPilot.ersatz': 'Pakaitinis {name}',
  'wkr.geraet.coPilot.ersatzWort': 'Pakaitinis kopilotas',
  'wkr.geraet.coPilot.ag': '(+{kg} kg)',
  'wkr.geraet.coPilot.fehlt': '(nepasvertas)',
  'wkr.geraet.gesendet': 'išsiųsta',
  'wkr.geraet.gesendetNr': 'Startas {nr} išsiųstas',
  'wkr.geraet.geschaetzt': 'apytiksliai (nėra ryšio)',
  'wkr.geraet.vorab': 'dar nerodytas',
  'wkr.geraet.ausserDerReihe': 'ne eilės tvarka',

  // Feldtest 21.11.2026, Befund 3: „Nr.“ war unklar – darum das ganze Wort.
  'wkr.geraet.suche': 'Kitas starto numeris …',
  'wkr.geraet.sucheZu': 'Kitas starto numeris – uždaryti',
  'wkr.geraet.sucheOk': 'Šį startą',
  'wkr.geraet.nichtGefunden': 'Nr. {nr} nėra šio sąrašo starto tvarkoje.',
  'wkr.geraet.abbrechen': 'Atšaukti',

  // Mit Gedankenstrich: Die Klasse kommt fertig im Nominativ („1 klasė“, „Dolphin klasė“), „Trasa 1 klasė“ läse sich
  // wie ein Fehler (Probebild B1, Glossar stil.probebilder (4)).
  'wkr.geraet.parcoursBild': 'Trasa – {klasse}',
  'wkr.geraet.code.aus': 'pagal taisykles šioje klasėje negalioja',
  // Höchstzahl je Code (Nutzer 24.11.2026, WKR_ANNAHMEN CM3/CM4): Zeile im Knopf am Höchstwert. „daugiausia“ statt
  // „ne daugiau kaip“ – das wäre über der Längengrenze (englisch 12 Zeichen, Grenze 18).
  'wkr.geraet.code.max': 'daugiausia {n}×',
  'wkr.geraet.code.danach': 'kitas = Diskv. {disq}',
  'wkr.geraet.code.danachGesetzt': 'Diskv. {disq} pažymėta',
  // „pen.“ der englischen Maske (Fehlerpunkte, deutsch „Pkt.“) = „tšk.“ (taškai), die übliche litauische Abkürzung –
  // ohne Zahlform, weil „5 baudos“/„10 baudų“ sich mit der Zahl beugen müssten.
  'wkr.geraet.punkte': '{n} tšk.',
  // Reiter und Zeilen am Steg: „Atsišvartavimas“ (15) und „Prisišvartavimas“ (16) liegen über der Grenze (englisch 7,
  // Grenze 13) – darum die festen Kurzformen des Glossars (leaving/mooring).
  'wkr.geraet.steg.ab': 'Atsišv.',
  'wkr.geraet.steg.an': 'Prisišv.',
  'wkr.geraet.steg.fertig': 'Nieko neliko',
  'wkr.geraet.steg.offen': 'liko {n}',
  'wkr.geraet.disq': 'Diskv.',
  'wkr.geraet.disqKnopf': 'DISKV.',
  // Befund 10 (21.11.2026): Der Umschaltknopf nennt das Ziel – bei offenen Disq.-Buchstaben zurück zu den Fehlern
  // (englisch PENALTY, litauisch „baudos“ nach dem Glossar).
  'wkr.geraet.fehlerKnopf': 'BAUDOS',
  // N1/N2 (21.11.2026): Overlay nach dem Abschicken, Band ohne Antwort.
  'wkr.geraet.uebertragen.start': 'Startas {nr}',
  'wkr.geraet.uebertragen.laeuft': 'siunčiama …',
  'wkr.geraet.uebertragen.wartet': 'išsiųsta – laukiama patvirtinimo …',
  'wkr.geraet.uebertragen.folgt': 'Startas {nr} išsiųstas – patvirtinimas netrukus',
  // N7 (21.11.2026): Bildschirm kann ausgehen. Weg in den Einstellungen wie Android auf Litauisch (unsicher: je
  // Hersteller „Ekrano skirtasis laikas“ oder „Ekrano laikas“).
  'wkr.geraet.wach.titel': 'Ekranas gali užgesti.',
  'wkr.geraet.wach.tipp': 'Telefone pailginkite ekrano skirtąjį laiką (Nustatymai → Ekranas → Ekrano skirtasis laikas).',
  'wkr.geraet.wach.ohneHttps':
    'Be https puslapis negali palaikyti įjungto ekrano – telefone pailginkite ekrano skirtąjį laiką (Nustatymai → Ekranas → Ekrano skirtasis laikas).',
  'wkr.geraet.wach.ausblenden': 'Slėpti',
  'wkr.geraet.disq.gesetzt': 'pažymėta',
  'wkr.geraet.disq.nochmal': 'palieskite vėl',
  'wkr.geraet.x.frage': 'Startas {nr}: nestartavo (X)?',
  'wkr.geraet.x.text': '„X“ reiškia: šis startas neįvyko. Žymėkite tik tada, jei valtis tikrai nestartavo.',
  'wkr.geraet.x.ja': 'Taip, žymėti X',
  'wkr.geraet.vorsteg.hinweis': 'Galioja visiems šio vairuotojo bandymams.',

  // Hauptknöpfe am Handy: höchstens etwa 10 Zeichen je Zeile (Probebild B1, 28.11.2026, Glossar stil.probebilder (1)) –
  // kein Wort darin länger als 10 Zeichen: „Be baudų ✓“, am Steg die Kurzformen „Atsišv.“/„Prisišv.“ (das ganze Wort
  // trennte mitten im Wort). Der Satz in Listen bleibt „be baudų“.
  'wkr.geraet.fehlerfrei': 'Be baudų ✓',
  'wkr.geraet.fehlerfrei.ab': 'Atsišv. OK ✓',
  'wkr.geraet.fehlerfrei.an': 'Prisišv. OK ✓',
  'wkr.geraet.fehlerfreiText': 'be baudų',
  'wkr.geraet.inOrdnung': 'Viskas gerai ✓',
  'wkr.geraet.abschicken': 'Siųsti · {was}',
  'wkr.geraet.abschicken.ab': 'Siųsti atsišv. · {was}',
  'wkr.geraet.abschicken.an': 'Siųsti prisišv. · {was}',
  // Seit 26.11.2026 (R11-30 (2)) mit Pfeil nach links ↩, gezeichnet in WkrFuss.vue, nicht im Text (fehlt in den
  // Schriften). „Anuliuoti“ statt „Atgal“: „ATGAL“ ist auf derselben Maske der Rückweg.
  'wkr.geraet.zurueck': 'Anuliuoti',

  'wkr.geraet.zuletzt': 'Paskutiniai',
  'wkr.geraet.entwuerfe': 'Juodraščiai {n}',
  'wkr.geraet.entwurf': 'Juodraštis',
  'wkr.geraet.oeffnen': 'Atidaryti',
  'wkr.geraet.korrigieren': 'Taisyti',
  'wkr.geraet.soLassen': 'Palikti taip',
  'wkr.geraet.rueckgaengig': 'Anuliuoti',
  'wkr.geraet.rueckfrage': 'Valdymo kompiuteris: ten startas {nr} įrašytas kitaip ({steht})',
  'wkr.geraet.abgelehnt': 'Startas {nr} nepriimtas: {grund}',
  'wkr.geraet.verworfen': 'Serveris atmetė pranešimą.',
  'wkr.geraet.stufe.uebernommen': 'priimta',
  'wkr.geraet.stufe.unterwegs': 'pakeliui',
  'wkr.geraet.stufe.rueckfrage': 'užklausa',
  'wkr.geraet.stufe.abgelehnt': 'atmesta',
  'wkr.geraet.stufe.vorschlag': 'pasiūlymas',
  'wkr.geraet.verwaist': 'Startas {nr} išimtas iš starto tvarkos (atidėtas). Palikti juodraštį?',
  'wkr.geraet.behalten': 'Palikti',
  'wkr.geraet.verwerfen': 'Išmesti',

  'wkr.geraet.korrektur.titel': 'Starto {nr} taisymas',
  'wkr.geraet.korrektur.vorschlagTitel': 'Starto {nr} taisymas – tik kaip pasiūlymas',
  'wkr.geraet.korrektur.abschicken': 'Siųsti taisymą',
  'wkr.geraet.korrektur.vorschlag': 'Siųsti kaip pasiūlymą',
  'wkr.geraet.korrektur.abbrechen': 'Atšaukti taisymą',
  'wkr.geraet.korrektur.frage': 'Taisyti startą {nr}?',
  'wkr.geraet.korrektur.frageVorschlag': 'Startas {nr}: siųsti taisymą kaip pasiūlymą?',

  'wkr.geraet.mehr': 'Daugiau …',
  'wkr.geraet.mehr.zu': 'Mažiau',
  'wkr.geraet.bemerkung': 'Pastabos',
  // „Pristabdyti (popierius)“ wäre über der Grenze (englisch 13, Grenze 19) – darum das Hauptwort „Pauzė“.
  'wkr.geraet.pausieren': 'Pauzė (popierius)',
  // „Sign off“ = atsijungti (das Gerät meldet sich ab), nie „išregistruoti“ (ein Starter wird abgemeldet, Glossar withdraw).
  'wkr.geraet.abmelden': 'Atsijungti',
  'wkr.geraet.abmelden.frage': 'Atsijungti nuo šio sąrašo?',
  'wkr.geraet.abmelden.text':
    'Nuo šiol galioja popierinis protokolas; sąrašas pašalinamas iš šio įrenginio. Valdymo kompiuteris mato, nuo kurio starto, ir gali jį vėl priskirti.',
  'wkr.geraet.weiter': 'Tęsti skaitmeniškai',

  'wkr.geraet.ruhe.warte': 'Jungiamasi prie valdymo kompiuterio …',
  'wkr.geraet.ruhe.warte.lange':
    'Užtrunka ilgiau? „Prisijungti vėl“ iš naujo įkelia puslapį – juodraščiai ir išsiųsti įrašai išlieka.',
  // „Prisijungti iš naujo“ (20) wäre über der Grenze (englisch 9, Grenze 15).
  'wkr.geraet.neuVerbinden': 'Prisijungti vėl',
  // „course“ = distancija (Glossar course), wie „{nrs} distancijoje“ unten.
  'wkr.geraet.ruhe.leer': 'Trasoje nėra valties.',
  'wkr.geraet.ruhe.naechster': 'Kitas startas: {nr} ({klasse})',
  'wkr.geraet.ruhe.pausiert': 'Pristabdyta – galioja popierinis protokolas',
  'wkr.geraet.ruhe.abgemeldet': 'Atsijungta – galioja popierinis protokolas',
  'wkr.geraet.ruhe.papier': 'Valdymo kompiuteris šį sąrašą perkėlė į popierių.',
  // Auf Papier „įrašyti“ (hineinschreiben), nicht „įvesti“ (eingeben am Gerät) – der Bericht meldet hier eine
  // Glossar-Lücke „enter“, gewollt.
  'wkr.geraet.ruhe.papier.hint': 'Įrašykite į popierinį protokolą – čia nieko spausti nereikia.',
  'wkr.geraet.ruhe.abgeschlossen': '{punkt}: užbaigta ✓',
  'wkr.geraet.ruhe.abgeschlossen.hint': 'Taisymai valdymo kompiuteriui siunčiami tik kaip pasiūlymai.',
  'wkr.geraet.ruhe.entfaellt': '{liste} – netaikoma ({klasse})',
  'wkr.geraet.ruhe.spaeter': 'Šiam sąrašui formos dar nėra – įrašykite į popierinį protokolą.',
  // „Withdrawn“ = die Liste wurde dem Gerät entzogen (atimtas), kein Abmelden eines Starters (išregistruoti) – der
  // Bericht meldet hier eine Glossar-Lücke „withdrawn“, gewollt.
  'wkr.geraet.ruhe.entzogen': 'Sąrašas atimtas – šis įrenginys nebeįveda duomenų.',
  'wkr.geraet.ruhe.abmeldung': 'Atsijungta nuo sąrašo {liste} – galioja popierinis protokolas.',
  'wkr.geraet.ruhe.abmeldung.hint': 'Kad vėl įvestumėte skaitmeniškai: valdymo kompiuteryje vėl priskirkite sąrašą šiam įrenginiui.',
  'wkr.geraet.ruhe.abmeldung.zuletzt': 'Paskiausiai išsiųsta iš šio įrenginio:',
  'wkr.geraet.ruhe.entzogen.entwuerfe': 'Neišsiųsti juodraščiai – perrašykite juos į popierinį protokolą:',
  'wkr.geraet.ruhe.keineListe': 'Šiam įrenginiui nepriskirtas joks sąrašas.',
  // --- W3.4: Daugiau (Abschluss, Ansicht, Sprache, Probe), Liste abschließen, Probe, Übung ---
  'wkr.geraet.ansicht': 'Vaizdas',
  'wkr.geraet.ansicht.geraet': 'Kaip įrenginyje',
  'wkr.geraet.ansicht.sonne': 'Saulėje',
  // Wie der helle/dunkle Modus unter Windows/Android lt: Šviesus/Tamsus (režimas).
  'wkr.geraet.ansicht.hell': 'Šviesus',
  'wkr.geraet.ansicht.dunkel': 'Tamsus',
  'wkr.geraet.ansicht.links': 'Kairiarankiams',
  // Die Namen der Sprachen stehen nicht im Katalog: Eigennamen aus i18n/sprachen.ts sprachName (A-20, 28.11.2026).
  'wkr.geraet.sprache': 'Kalba',
  // Scheibe A7, SG6 (28.11.2026): Der Satz nennt den Grund für genau die gewählte Sprache.
  'wkr.geraet.sprache.nurBedien': 'Kodai ir pavadinimai lieka sąrašo kalba – taisyklėse jų šia kalba nėra.',
  // Prüfbefund 28.11.2026 (WKR_ANNAHMEN SG3): Liste aus einem eigenen Aufbau (išdėstymas) – nur Codes und Disq.-Texte wechseln.
  'wkr.geraet.sprache.eigeneKoepfe':
    'Savas išdėstymas: sąrašo pavadinimas, stulpelių ir plūdurų antraštės lieka sąrašo kalba; keičiasi tik kodai ir diskv. tekstai.',
  'wkr.geraet.probe': 'Repeticija',
  'wkr.geraet.uebung.ende': 'Išeiti iš pratybų',
  // Übung: andere Klasse vorziehen (Nutzer 22.11.2026, R7-45, WKR_ANNAHMEN Y4).
  'wkr.geraet.uebung.vorziehen': 'Paankstinti klasę',
  'wkr.geraet.uebung.vorziehenHint': 'Kitas startas bus iš šios klasės, paskui tęsiama įprasta tvarka.',
  'wkr.geraet.uebung.beenden': 'Baigti pratybas',
  'wkr.geraet.uebung.erklaerung.titel': 'Kaip vyksta pratybos',
  'wkr.geraet.uebung.erklaerung':
    'Startai 1–{n} be vardų, taisyklių klasėse. Startai ateina po vieną, kaip juos rodo starto leidimas. Patvirtinimas ateina netrukus po išsiuntimo, kartais ir užklausa. Niekas nesiunčiama į valdymo kompiuterį.',

  'wkr.geraet.abschluss': 'Užbaigti sąrašą',
  'wkr.geraet.abschluss.titel': 'Užbaigti: {liste} · {punkt}',
  'wkr.geraet.abschluss.teil': 'Tik jūsų dalis: {teil}',
  'wkr.geraet.abschluss.abgeschickt': 'išsiųsta: {n}',
  'wkr.geraet.abschluss.offen': 'liko {n}: {nrs}',
  'wkr.geraet.abschluss.x': '{n} X: {nrs}',
  // 24.11.2026 (WKR_ANNAHMEN NG1): „Did not start · Disq. X“ unter „Daugiau“ – der Regelwerkstext von X (uim-2026.yaml);
  // „nestartavo“ ist der feste Vermerk der Ergebnislisten (Glossar did_not_start).
  'wkr.geraet.nichtGestartet': 'Nestartavo · Diskv. X',
  'wkr.geraet.nichtGestartet.frage': '{nr} nestartavo?',
  'wkr.geraet.nichtGestartet.hint':
    'Šio protokolo diskv. stulpelyje įvedama X (nestartavo) – nieko daugiau. Tada šio bandymo startas išbraukiamas visuose protokoluose ir rezultatuose.',
  'wkr.geraet.nichtGestartet.text': 'nestartavo (diskv. X)',
  'wkr.geraet.abschluss.leer': '{punkt}: jūsų eilučių dar nėra.',
  'wkr.geraet.name': 'Vardas (teisėjas)',
  'wkr.geraet.name.einteilung': 'Iš varžybų teisėjų paskirstymo. Jei šį protokolą pildo kitas asmuo, pakeiskite vardą čia.',
  'wkr.geraet.name.abweichend': 'Pakeista šiame įrenginyje – paskirstyme nurodyta: {name}. Valdymo kompiuteris mato skirtumą.',
  'wkr.geraet.name.eigen': 'Įvesta šiame įrenginyje – varžybose niekas nepaskirtas.',
  'wkr.geraet.name.ohne': 'Varžybose niekas nepaskirtas. Vardo bus paklausta užbaigiant protokolą, arba įveskite jį čia.',
  'wkr.geraet.name.setzen': 'Naudoti šį vardą',
  'wkr.geraet.name.zurueck': 'Kaip paskirta',
  'wkr.geraet.abschluss.name': 'Teisėjo vardas ir pavardė',
  'wkr.geraet.abschluss.namePflicht': 'Įveskite vardą – jis galioja kaip parašas.',
  'wkr.geraet.abschluss.rest': 'Likę popieriuje',
  'wkr.geraet.abschluss.rest.hint': 'Likę startai yra popieriniame protokole.',
  'wkr.geraet.abschluss.restPflicht': 'Dar liko startų – pažymėkite „Likę popieriuje“, kitaip sąrašo užbaigti negalima.',
  'wkr.geraet.abschluss.unterwegs': 'Užbaigimas siunčiamas …',
  'wkr.geraet.abschluss.angenommen': '{punkt}: užbaigta ✓',
  'wkr.geraet.abschluss.abgelehnt': 'Neužbaigta: {grund}',
  'wkr.geraet.abschluss.zurueck': 'Atgal į formą',
  'wkr.geraet.abschluss.band': '{punkt}: baigėsi – užbaigti sąrašą?',
  // Nutzer 21.11.2026 (W3-40, AM10): Das Band nennt den Zweck; „Daugiau → Užbaigti sąrašą“ entfiel.
  'wkr.geraet.abschluss.zweck': 'Parašas – {punkt}: visos šio bandymo klasės šiame sąraše; pakeičia parašą protokole.',
  // R6-10: Rückfrage, solange der Lauf noch läuft.
  'wkr.geraet.abschluss.laeuft.titel': '{punkt}: dar vyksta',
  'wkr.geraet.abschluss.laeuft': '{punkt}: dar vyksta ({was}) – vis tiek užbaigti?',
  'wkr.geraet.abschluss.laeuft.unterwegs': '{nrs} trasoje',
  // „bus“ (wird sein) ist in jeder Zahl gleich – nur das Hauptwort folgt der Zahl (one, few, other).
  'wkr.geraet.abschluss.laeuft.offen': 'dar bus {n} startas | dar bus {n} startai | dar bus {n} startų',
  'wkr.geraet.abschluss.laeuft.ja': 'Vis tiek užbaigti',
  'wkr.geraet.abschluss.laeuft.nein': 'Palaukti',
  // Parcours-Ampel in der Starterkarte (Nutzer 21.11.2026, P-03, AM9).
  'wkr.geraet.ampel.gruen': 'galima startuoti',
  'wkr.geraet.ampel.rot': 'trasoje',
  'wkr.geraet.ampel.frei': 'visi baigė',
  // Nomen vorn, Zahl dahinter (Glossar stil.ordnungszahlen): „Bandymas 1“ braucht keine Endung.
  'wkr.geraet.punkt.lauf': 'Bandymas {n}',

  'wkr.geraet.probe.band': 'Repeticija – niekas nesiunčiama',
  'wkr.geraet.probe.bandFertig': 'Repeticija baigta',
  'wkr.geraet.probe.ende': 'Nuo šiol siunčiama: čia atsiranda kiekvienas startas, kurį rodo starto leidimas.',
  'wkr.geraet.probe.endeUebung': 'Tęsiamos pratybos: čia atsiranda kiekvienas pratybų startas – niekas nesiunčiama.',
  'wkr.geraet.probe.wiederholen': 'Pakartoti repeticiją',
  'wkr.geraet.probe.titel': 'Repeticija',
  'wkr.geraet.probe.ueberspringen': 'Praleisti',
  'wkr.geraet.probe.schritt': 'Žingsnis {i} iš {n}:',
  'wkr.geraet.probe.code': 'Palieskite kodą {code}.',
  'wkr.geraet.probe.zurueck': 'Palieskite „{knopf}“.',
  'wkr.geraet.probe.haupt': 'Palieskite „{knopf}“ – forma pereina toliau.',
  'wkr.geraet.probe.x': 'Du kartus palieskite X, tada „{knopf}“.',
  'wkr.geraet.probe.warte': 'Taip forma pereina toliau: numeris trumpai lieka, tada blyksteli – 1 s ji nieko nepriima.',
  'wkr.geraet.probe.fertig': 'Repeticija atlikta.',
  'wkr.geraet.probe.los': 'Pradėti',

  // Wahl der Übung: spricht die Oberflächensprache (t()).
  'wkr.geraet.uebung.titel': 'Pratybos be ryšio',
  'wkr.geraet.uebung.hint': 'Išgalvoti startai, niekas nesiunčiama į valdymo kompiuterį. Išsaugomi tik vaizdo nustatymai.',
  'wkr.geraet.uebung.regelwerk': 'Taisyklės',
  'wkr.geraet.uebung.dm': 'DM taisyklės',
  'wkr.geraet.uebung.uim': 'UIM taisyklė 960',
  'wkr.geraet.uebung.liste': 'Sąrašas',
  'wkr.geraet.uebung.steg': 'Lieptas',
  'wkr.geraet.uebung.stegAb': 'Lieptas – tik atsišvartavimas',
  'wkr.geraet.uebung.stegAn': 'Lieptas – tik prisišvartavimas',
  'wkr.geraet.uebung.tor5': 'Vartai 5',
  'wkr.geraet.uebung.mueb': 'Žmogus už borto',
  'wkr.geraet.uebung.vorsteg': 'Laukimo zona',
  // „start“ ist hier das Verb (beginnen) – „pradėti“; der Bericht meldet eine Glossar-Lücke „start“, gewollt.
  'wkr.geraet.uebung.start': 'Pradėti pratybas',
  'wkr.geraet.uebung.link': 'Pratybos be ryšio',
  'wkr.geraet.uebung.koppeln': 'Susieti šį įrenginį',
  // W4.2 Bojen-Maske (21.11.2026): Spaltenköpfe wie auf dem Bogen kommen aus der Sicht, hier nur Bedientexte.
  // Hin/Rück = PIRMYN/ATGAL (Glossar outward/return_run).
  'wkr.geraet.bojen.weg': 'Kryptis',
  'wkr.geraet.bojen.hinweg': 'PIRMYN',
  'wkr.geraet.bojen.rueckweg': 'ATGAL',
  'wkr.geraet.bojen.gesetzt': '✔ {punkte}',
  'wkr.geraet.bojen.zaehler': '{n}× = {punkte}',
  'wkr.geraet.bojen.zaehlerLeer': '0×',
  'wkr.geraet.bojen.max': 'daugiausia {n}×',
  'wkr.geraet.bojen.beruehrt': 'Paliesta',
  'wkr.geraet.bojen.durchfahrt': '2-asis praplaukimas (greitasis ratas)',
  // Kurz (englisch 10, Grenze 16): „(2-asis praplaukimas)“ wäre 21 – „(2-as kartas)“ = „(zum 2. Mal)“.
  'wkr.geraet.bojen.durchfahrtKurz': '(2-as kartas)',
  'wkr.geraet.bojen.klassenWechsel': 'Dėmesio, keičiasi klasė! {klasse}',
  'wkr.geraet.probe.boje': 'Prie „{halt}“ palieskite mygtuką „{knopf}“.',
  'wkr.geraet.probe.bojeZaehler': 'Prie „{halt}“ du kartus palieskite „{knopf}“ – tai skaičiuojama kaip 2 prisilietimai ({punkte}).',
  'wkr.geraet.probe.bojeRueckweg': 'Palieskite „{knopf}“ – ten yra kelio atgal plūdurai.',
  'wkr.geraet.probe.bojeAbschicken': 'Siųsti',
  'wkr.geraet.probe.bojeDisq':
    'Prie „{halt}“ palieskite „{boje}“ (prisilietimas). Tada „{knopf}“ ir pasirinkite „{halt}“ „{boje}“ – arba palaikykite nuspaudę „{boje}“. Du kartus palieskite „{code}“, tada „Atlikta“ – taškai lieka, raidė pridedama.',
  'wkr.geraet.bojen.disqModus': 'Diskv. prie plūduro …',
  // Mit Gedankenstrich: „prie“ verlangte den Genitiv, {boje} kommt im Nominativ („Plūduras 3“).
  'wkr.geraet.bojen.disqTitel': 'Diskv. – {boje}',
  'wkr.geraet.bojen.disqHint':
    'Starto numeris {nr}: taškai prie šio plūduro lieka, raidės pridedamos. Galima pasirinkti kelias – tada „Atlikta“.',
  // Mehrfachwahl an einer Boje (BZ7, 22.11.2026 – R7-14): „Atlikta“ (wie „Done“ unter Android lt) schließt die Wahl
  // und zeigt wieder die Bojen.
  'wkr.geraet.bojen.disqFertig': 'Atlikta',
  'wkr.geraet.bojen.disqFertigMit': 'Atlikta · {codes}',
  'wkr.geraet.bojen.disqOrt': 'Diskv. – prie kurio plūduro?',
  'wkr.geraet.bojen.disqOrtText':
    'Starto numeris {nr}: kur vairuotojas buvo diskvalifikuotas? Be vietos: „Be plūduro / visa trasa“.',
  'wkr.geraet.bojen.disqKeineBoje': 'Be plūduro / visa trasa',
  // Nutzer 24.11.2026: „← Zurück“ statt „← Andere Stelle“.
  'wkr.geraet.bojen.disqOrtZurueck': '← Atgal',
  'wkr.geraet.bojen.disqGesetzt': 'Diskv. {code}',
  'wkr.geraet.bojen.hin': 'Pirmyn',
  'wkr.geraet.bojen.rueck': 'Atgal',
  'wkr.geraet.bojen.ansicht': 'Plūdurai',
  'wkr.geraet.bojen.ansicht.gedreht': 'Atgal atvirkščiai',
  'wkr.geraet.bojen.ansicht.gedreht.text':
    'Pirmyn ir atgal ta pačia tvarka: kiekvieni vartai ar plūduras abiejuose skirtukuose yra toje pačioje vietoje.',
  'wkr.geraet.bojen.ansicht.fahrt': 'Plaukimo tvarka',
  'wkr.geraet.bojen.ansicht.fahrt.text': 'Abu skirtukai taip, kaip plaukia valtis: kelias atgal nuo apsisukimo iki finišo.',
  'wkr.geraet.bojen.ansicht.untereinander': 'Viskas viename sąraše',
  'wkr.geraet.bojen.ansicht.untereinander.text':
    'Vienas skirtukas be perjungiklio: pirmyn ir atgal vienas po kito, kaip plaukia valtis.',
  'wkr.geraet.uebung.liste.gate135': 'Vartai 1/3/5',
  'wkr.geraet.uebung.liste.knoten': 'Mazgai (prie stalo)',
  'wkr.geraet.uebung.liste.zeit': 'Laikas (laiko matavimas)',
  'wkr.geraet.uebung.liste.gate245': 'Vartai 2/4/5',
  'wkr.geraet.uebung.liste.parcoursms': 'Trasa su startu ir finišu',
  'wkr.geraet.uebung.liste.parallel': 'Lygiagretusis slalomas, trasa A',
  // W5.1 Pad-Rahmen und Maskenwahl (22.11.2026, Plan docs/plan-wkr-w5.md §4)
  'wkr.geraet.seite': 'Eilė ir įrašai',
  'wkr.geraet.seite.schlange': 'Eilė',
  'wkr.geraet.seite.aktiv': 'aktyvus',
  'wkr.geraet.seite.eintraege': 'Įrašai – tai bus išsiųsta',
  'wkr.geraet.seite.punkte': '{n} tšk.',
  // PD5: Band beim Wechsel des Laufs („23 · BANDYMAS 2“), Nomen vorn wie „Bandymas {n}“.
  'wkr.geraet.attempt': '{nr} · BANDYMAS {n}',
  'wkr.geraet.maske': 'Forma',
  'wkr.geraet.maske.knoepfe': 'Mygtukai',
  // Maske „Bild“ = „Paveikslėlis“ wie am Bedienrechner (geraete.liste.maske.bild, Wahl der Maske je Gerät) – derselbe
  // Name an beiden Stellen; die Zeichnung selbst heißt „trasos schema“ (Glossar course_drawing).
  'wkr.geraet.maske.bild': 'Paveikslėlis',
  'wkr.geraet.maske.text': 'Lentelė',
  'wkr.geraet.maske.folgt': '{maske} – ruošiama',
  // W5.5 (22.11.2026): Maske „Lentelė“ für Geübte (WkrTabelle, TB1–TB5).
  'wkr.geraet.maske.nurPad': '{maske} (tik planšetėje)',
  // Spaltenkopf der Startnummer: „Nr.“ ist die feste Kurzform des Glossars (race_number), wie im Deutschen.
  'wkr.geraet.tabelle.nr': 'Nr.',
  'wkr.geraet.tabelle.stand': 'Būsena',
  'wkr.geraet.tabelle.tasten': 'Tab/Enter: kitas langelis · Enter paskutiniame langelyje: siųsti',
  'wkr.geraet.tabelle.tastenKorrektur': 'Taisymas: Enter paskutiniame langelyje paklausia „sena → nauja“ · Esc: atšaukti',
  // Galininkas: 1 langelį, 2 langelius, 10 langelių (one, few, other). Infinitiv wie deutsch „{n} Zelle prüfen“:
  // „patikrinkite …“ (26) läge über der Längengrenze (englisch 16, Grenze 22).
  'wkr.geraet.tabelle.fehlerZahl': 'tikrinti {n} langelį | tikrinti {n} langelius | tikrinti {n} langelių',
  'wkr.geraet.tabelle.fehler.zeichen-fremd': 'Šis ženklas čia negalioja',
  'wkr.geraet.tabelle.fehler.code-unbekannt': 'Ne šio protokolo baudos kodas',
  'wkr.geraet.tabelle.fehler.boje-punkte': 'Taškai netinka (5 už prisilietimą)',
  'wkr.geraet.tabelle.fehler.zeit-unlesbar': 'Laiko neįmanoma perskaityti',
  'wkr.geraet.tabelle.fehler.zu-lang': 'Per ilga',
  'wkr.geraet.tabelle.fehler.nicht-darstellbar': 'Taip negalima (raidė du kartus arba ne tas stulpelis)',
  'wkr.geraet.tabelle.fehler.code-zu-oft': 'Per dažnai – ši bauda viename bandyme negali pasitaikyti tiek kartų',
  // „attempt“ meint hier den nächsten Anlauf an demselben Fehler (deutsch „Versuch“), nicht den Lauf – dasselbe Wort
  // „bandymas“ (Glossar attempt, Hinweis).
  'wkr.geraet.tabelle.fehler.code-danach': 'Per dažnai – kitas bandymas yra diskvalifikacija (stulpelis Diskv.)',
  'wkr.geraet.maske.fest': 'Nustatyta valdymo kompiuteryje.',
  // W5.2 Maske „Paveikslėlis“ (22.11.2026, Plan docs/plan-wkr-w5.md §5)
  'wkr.geraet.bild': 'Trasos schema – {klasse}',
  'wkr.geraet.bild.racecourse': 'Trasa {rc}',
  'wkr.geraet.bild.startZiel': 'Startas/finišas',
  'wkr.geraet.bild.weg': 'Kelias',
  'wkr.geraet.bild.hin': 'PIRMYN',
  'wkr.geraet.bild.rueck': 'ATGAL',
  'wkr.geraet.bild.rueck2': 'ATGAL 2 · greitasis ratas',
  'wkr.geraet.bild.ersatz': 'Šio sąrašo plūdurai',
  // Namensnennung unter der Parcours-Zeichnung auf dem Gerät (Prüfbefund 22.11.2026, CC BY-NC-SA 4.0 Abschnitt 3(a))
  'wkr.geraet.nachweis':
    'Brėžinys: {urheber}, pritaikytas programai Alcatraz (pasuktas, pritemdytas, pažymėtas). Šaltinis: {quelle} (versija {commit}).',
  'wkr.geraet.nachweis.lizenz': 'Licencija: {lizenz}',
  'wkr.geraet.bild.disqTippe': 'Starto numeris {nr}: paveikslėlyje palieskite plūdurą, prie kurio vairuotojas buvo diskvalifikuotas.',
  'wkr.geraet.bild.disqAbbrechen': 'Atšaukti',
  'wkr.geraet.bild.schalter': '✔ {punkte}',
  'wkr.geraet.bild.zaehler': '{n}×',
  // Lage der Zeichnung unter „Daugiau → Vaizdas“ (Nutzer 24.11.2026, BL1): seit 26.11.2026 (R11-13, BL7) auch die
  // Klassen nach Start/Ziel (nicht mehr nach dem Steg); der Satz nennt, wo die Wende liegt. Klassen „Startas/finišas …“,
  // Parallelslalom kurz „Startas …“: bestätigt 27.11.2026 (R12-18 (1)). „padėtis“ = Lage, nicht „postas“ (position
  // eines WKR, Glossar) – der Bericht meldet hier eine Glossar-Lücke „position“, gewollt.
  'wkr.geraet.bild.lage': 'Brėžinio padėtis',
  'wkr.geraet.bild.lage.klasse.links': 'Startas/finišas kairėje',
  'wkr.geraet.bild.lage.klasse.oben': 'Startas/finišas viršuje',
  'wkr.geraet.bild.lage.klasse.rechts': 'Startas/finišas dešinėje',
  'wkr.geraet.bild.lage.klasse.unten': 'Startas/finišas apačioje',
  'wkr.geraet.bild.lage.klasse.links.text': 'Startas/finišas kairėje, vartai 5 dešinėje.',
  'wkr.geraet.bild.lage.klasse.oben.text': 'Startas/finišas viršuje, vartai 5 apačioje.',
  'wkr.geraet.bild.lage.klasse.rechts.text': 'Startas/finišas dešinėje, vartai 5 kairėje.',
  'wkr.geraet.bild.lage.klasse.unten.text': 'Startas/finišas apačioje, vartai 5 viršuje.',
  'wkr.geraet.bild.lage.parallel.links': 'Startas kairėje',
  'wkr.geraet.bild.lage.parallel.oben': 'Startas viršuje',
  'wkr.geraet.bild.lage.parallel.rechts': 'Startas dešinėje',
  'wkr.geraet.bild.lage.parallel.unten': 'Startas apačioje',
  'wkr.geraet.bild.lage.parallel.links.text': 'Startas/finišas kairėje, plūduras 5 dešinėje.',
  'wkr.geraet.bild.lage.parallel.oben.text': 'Startas/finišas viršuje, plūduras 5 apačioje.',
  'wkr.geraet.bild.lage.parallel.rechts.text': 'Startas/finišas dešinėje, plūduras 5 kairėje.',
  'wkr.geraet.bild.lage.parallel.unten.text': 'Startas/finišas apačioje, plūduras 5 viršuje.',
  // Prüfbefund 24.11.2026 (BL1): „Automatiškai“ = keine eigene Wahl, die Zeichnung liegt wie auf dem Bogen, soweit der
  // Platz es zulässt (wkr/bild.ts wirksameDrehung).
  'wkr.geraet.bild.lage.auto': 'Automatiškai',
  'wkr.geraet.bild.lage.vorgabe':
    'Automatiškai: brėžinys išdėstomas kaip protokole, kiek leidžia vieta. Kita padėtis galioja šiame įrenginyje šiam sąrašui.',
  'wkr.geraet.probe.bild': 'Paveikslėlyje prie „{halt}“ palieskite plūdurą „{knopf}“.',
  'wkr.geraet.uebung.maske': 'Forma',
  // W5.3 Knoten-Prüfliste am Tisch (22.11.2026, KN7/KN8)
  'wkr.geraet.ziffern.loeschen': 'Ištrinti paskutinį skaitmenį',
  'wkr.geraet.pruef.nr': 'Nr.',
  'wkr.geraet.pruef.offen': 'liko {n} / {m}',
  'wkr.geraet.pruef.tippen': 'Įveskite starto numerį',
  'wkr.geraet.pruef.unbekannt': 'Nr. {nr} šiame sąraše nėra.',
  'wkr.geraet.pruef.korrektur': 'Nr. {nr} jau išsiuntėte – dabar tai taisymas.',
  'wkr.geraet.pruef.erledigt': 'Nr. {nr} jau įrašytas. Siųsti vis tiek galima – esant skirtumui valdymo kompiuteris paklaus.',
  'wkr.geraet.pruef.letzte': 'Paskutinis: {nr} {stand}',
  'wkr.geraet.pruef.richtig': 'teisingai',
  'wkr.geraet.pruef.falsch': 'neteisingai · {n}',
  // KN9–KN11 (Nutzer 22.11.2026, R8-27/R8-31/R8-32): Vorschlag, „Visi teisingai“, Rückfrage bei erfasster Nummer
  'wkr.geraet.pruef.vorschlag': 'Kitas: {nr} ({klasse})',
  'wkr.geraet.pruef.alleRichtig': '✓ Visi teisingai',
  'wkr.geraet.pruef.restRichtig': '✓ Likę teisingai · Σ {n}',
  'wkr.geraet.pruef.frage': 'Nr. {nr} jau įrašytas – taisyti?',
  'wkr.geraet.pruef.frageJa': 'Taip, taisyti',
  'wkr.geraet.pruef.frageNein': 'Ne',
  'wkr.geraet.pruef.frageOffen': 'Pirmiausia pasirinkite „Taip“ arba „Ne“',
  'wkr.geraet.pruef.abschicken': 'Siųsti · Σ {n}',
  'wkr.geraet.pruef.korrigieren': 'Siųsti taisymą · Σ {n}',
  'wkr.geraet.pruef.offene': 'Likę ({n})',
  'wkr.geraet.pruef.abgeschlossen': 'Sąrašas užbaigtas',
  // W5.4 Zeit-Listen mit Ziffernblock (22.11.2026, WKR_ANNAHMEN ZT1–ZT4): Taste mit dem Dezimalzeichen der Sprache
  // (litauisch Komma, SPRACHDATEN.lt.dezimal) – „Kablelis“; „Dešimtainis kablelis“ (20) wäre über der Grenze (19).
  'wkr.geraet.zeit.felder': 'Laiko laukai',
  'wkr.geraet.zeit.komma': 'Kablelis',
  'wkr.geraet.zeit.deutung': '= {min} min {sek} s',
  'wkr.geraet.zeit.deutungSek': '= {sek} s',
  'wkr.geraet.zeit.unlesbar': 'taip neįmanoma perskaityti',
  'wkr.geraet.zeit.getippt': '(įvesta: {text})',
  // „liko“ (übrig) ist in jeder Zahl gleich – nur das Hauptwort folgt der Zahl: 1 laikas, 2 laikai, 10 laikų.
  'wkr.geraet.zeit.nochOffen': 'liko {n} laikas | liko {n} laikai | liko {n} laikų',
  'wkr.geraet.zeit.abschicken': 'Siųsti laikus ✓',
  'wkr.geraet.keineZeit.kurz': 'be laiko',
  'wkr.geraet.keineZeit.knopf': 'Nėra laiko lauke „{feld}“ …',
  'wkr.geraet.keineZeit.frage': 'Kodėl nėra laiko lauke „{feld}“?',
  'wkr.geraet.keineZeit.stand': '{feld}: be laiko – {grund}',
  'wkr.geraet.keineZeit.aufheben': 'Anuliuoti',
  'wkr.geraet.keineZeit.grund.anlage': 'sugedo laiko matavimo sistema',
  'wkr.geraet.keineZeit.grund.nichtImZiel': 'nefinišavo',
  'wkr.geraet.keineZeit.grund.anderes': 'kita priežastis',
  'wkr.geraet.probe.zeit': 'Lauke „{feld}“ įveskite {zeit} – žemiau matysite, kaip tai perskaitys valdymo kompiuteris.',
  // Mit dem Dezimalzeichen der Sprache (Komma), wie die Taste es schreibt.
  'wkr.geraet.probe.zeitWert': '83,45',
  'wkr.geraet.probe.zeitRest':
    'Skaičių klaviatūra peršoko į kitą lauką. Kiti laikai neprivalomi – pratyboms čia įveskite laiką arba pasirinkite „{knopf}“.',
} as const satisfies Record<keyof typeof de, string>
