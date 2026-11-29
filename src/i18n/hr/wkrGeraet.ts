import type de from '../de/wkrGeraet'

/**
 * Kroatisch zu de/wkrGeraet.ts – genau dieselben Schlüssel. Die WKR-Maske auf dem Handy (W3.3): Sprache der MASKE
 * (components/wkr/texte.ts useWkrText), nie t(). Begriffe nach UIM Regel 960 über das englische Gegenstück (race
 * official, leaving/mooring am pontoon, pontoon entry, attempt, Disq.), kroatisch nach src/i18n/glossar/hr.yaml: sudac,
 * isplovljavanje/pristajanje (Kurzform Ispl./Prist.), ponton, ulaz na ponton, pokušaj, Diskv. (nie „Disk.“), staza
 * (racecourse) gegenüber poligon (course), vrata, plutača, klasa, upravljačko računalo (Bedienrechner, „operator’s
 * computer“), operater (Bediener), odobrenje starta, maska (Maske), proba (Probe), vježba (Übung), papirnati zapisnik
 * (Papierbogen), upit (Rückfrage), prijedlog (Vorschlag), nacrt (Entwurf), ispravak (Korrektur). Knöpfe im Imperativ
 * Einzahl („Pošalji“, „Poništi“), Hinweise förmlich im Imperativ Mehrzahl („Dodirnite …“). „Sign off“ des Geräts heißt
 * „Predaj listu“ (Glossar withdraw: nie „odjaviti“, das ist ein Starter). Nie „bez veze“/„nema veze“ für „ohne
 * Verbindung“ – umgangssprachlich heißt das „sinnlos“ bzw. „macht nichts“: „izvan mreže“, „veza prekinuta“. Wo
 * `{punkt}` oder `{liste}` vorn steht, folgt ein Doppelpunkt statt eines gebeugten Verbs: Der Titel kann „Pokušaj 1“
 * (männlich) oder „Za stolom“ sein. Maschinell übersetzt, noch zu bestätigen (Plan Sprachen 28.11.2026, SP-12).
 */
export default {
  'wkr.geraet.uebung': 'VJEŽBA',
  'wkr.geraet.listen': 'Liste ovog uređaja',
  'wkr.geraet.reiter.freigabe': 'Odobrenje starta',
  'wkr.geraet.verbindung.ja': 'povezano',
  'wkr.geraet.verbindung.nein': 'nije povezano',
  // Feldtest 21.11.2026 (N11): in den ersten Sekunden nach dem Öffnen/Neuladen neutral statt rot.
  'wkr.geraet.verbindung.aufbau': 'povezivanje …',
  'wkr.geraet.verbindung.uebung': 'izvan mreže (vježba)',
  // Zahlformen one | few | other: 1 redak čeka, 2 retka čekaju, 5 redaka čeka (Glossar stil.zahlformen).
  'wkr.geraet.wartend.titel':
    '{n} redak čeka potvrdu | {n} retka čekaju potvrdu | {n} redaka čeka potvrdu',
  'wkr.geraet.getrennt':
    'Veza prekinuta – nastavite s unosom, {n} redak čeka | Veza prekinuta – nastavite s unosom, {n} retka čekaju | Veza prekinuta – nastavite s unosom, {n} redaka čeka',
  'wkr.geraet.getrennt.seit':
    'Veza prekinuta prije {min} min – nastavite s unosom, {n} redak čeka | Veza prekinuta prije {min} min – nastavite s unosom, {n} retka čekaju | Veza prekinuta prije {min} min – nastavite s unosom, {n} redaka čeka',
  // N12: ohne wartende Zeile keine „0 redaka čeka“.
  'wkr.geraet.getrennt.ohne': 'Veza prekinuta – nastavite s unosom',
  'wkr.geraet.getrennt.seitOhne': 'Veza prekinuta prije {min} min – nastavite s unosom',
  'wkr.geraet.getrennt.papier': 'Prekid traje dulje? Papirnati zapisnik od br. {nr}',
  'wkr.geraet.ohneQuittung': 'Nema potvrde – provjerite vezu',
  // N13 (Feldtest 21.11.2026): mit Knopf „Otvori 601“ – vorher kam man von der Meldung nicht in den Start.
  'wkr.geraet.hinweis.pruefen': 'Operater traži: provjerite start {nr}',
  'wkr.geraet.hinweis.oeffnen': 'Otvori {nr}',
  'wkr.geraet.hinweis.papier': 'Upravljačko računalo: od br. {nr} vrijedi papirnati zapisnik',
  'wkr.geraet.hinweis.unterbrochen': 'Upravljačko računalo: veza je bila prekinuta – provjerite od br. {nr}',
  'wkr.geraet.hinweis.weiter-digital': 'Upravljačko računalo: ova se lista ponovno vodi digitalno',
  'wkr.geraet.gesehen': 'Viđeno',

  'wkr.geraet.boot': 'Čamac {boot}',
  // Regel 960 Pkt. 3.7 „extra weight“ (24.11.2026, WKR_ANNAHMEN AG3): „balast“ nach dem Glossar (extra_weight), kurz
  // neben der Startnummer.
  'wkr.geraet.ausgleich.kg': 'Balast {kg} kg',
  'wkr.geraet.ausgleich.kein': 'bez balasta',
  'wkr.geraet.ausgleich.fehlt': 'Balast: nije izvagan',
  'wkr.geraet.ausgleich.wort': 'Balast',
  // Co-Piloten am Steg (27.11.2026, WKR_ANNAHMEN CP5/CP6): Regel 960 Pkt. 2 „co-driver“ = suvozač; Klammer wie auf der
  // Liste „Ausgleichsgewichte“ (lists.coPilot.*); „Zamjena“ kurz, das ganze Wort als Tooltip.
  'wkr.geraet.coPilot.haupt': 'Suvozač {name}',
  'wkr.geraet.coPilot.ersatz': 'Zamjena {name}',
  'wkr.geraet.coPilot.ersatzWort': 'Zamjenski suvozač',
  'wkr.geraet.coPilot.ag': '(+{kg} kg)',
  'wkr.geraet.coPilot.fehlt': '(nije izvagan)',
  'wkr.geraet.gesendet': 'poslano',
  'wkr.geraet.gesendetNr': 'Start {nr} poslan',
  'wkr.geraet.geschaetzt': 'procjena (nije povezano)',
  'wkr.geraet.vorab': 'još nije prikazano',
  'wkr.geraet.ausserDerReihe': 'izvan redoslijeda',

  // Feldtest 21.11.2026, Befund 3: „Nr.“ war unklar – darum das ganze Wort.
  'wkr.geraet.suche': 'Drugi startni broj …',
  'wkr.geraet.sucheZu': 'Drugi startni broj – zatvori',
  'wkr.geraet.sucheOk': 'Ovaj start',
  'wkr.geraet.nichtGefunden': 'Br. {nr} nije u redoslijedu ove liste.',
  'wkr.geraet.abbrechen': 'Odustani',

  // Mit Gedankenstrich: Die Klasse kommt im Nominativ mit eigenem Wort („Klasa 1“), „Staza klasa …“ läse sich falsch.
  'wkr.geraet.parcoursBild': 'Staza – {klasse}',
  'wkr.geraet.code.aus': 'prema pravilniku ne vrijedi u ovoj klasi',
  // Höchstzahl je Code (Nutzer 24.11.2026, WKR_ANNAHMEN CM3/CM4): Zeile im Knopf am Höchstwert.
  'wkr.geraet.code.max': 'najviše {n}×',
  'wkr.geraet.code.danach': 'sljedeći = Diskv. {disq}',
  'wkr.geraet.code.danachGesetzt': 'Diskv. {disq} unesena',
  // „pen.“ der englischen Maske (penalty) ohne Zahlform: „kazna“ als Beschriftung vor der Zahl bleibt bei jeder Zahl
  // im Nominativ („kazna 5“, „kazna 10“) – „5 kazni“/„2 kazne“ bräuchten Formen, die de/en hier nicht haben.
  'wkr.geraet.punkte': 'kazna {n}',
  'wkr.geraet.steg.ab': 'Isplovljavanje',
  'wkr.geraet.steg.an': 'Pristajanje',
  'wkr.geraet.steg.fertig': 'Ništa otvoreno',
  'wkr.geraet.steg.offen': 'otvoreno: {n}',
  'wkr.geraet.disq': 'Diskv.',
  'wkr.geraet.disqKnopf': 'DISKV.',
  // Befund 10 (21.11.2026): Der Umschaltknopf nennt das Ziel – bei offenen Disq.-Buchstaben zurück zu den Fehlern
  // (englisch PENALTY, kroatisch kazna nach dem Glossar).
  'wkr.geraet.fehlerKnopf': 'KAZNA',
  // N1/N2 (21.11.2026): Overlay nach dem Abschicken, Band ohne Antwort.
  'wkr.geraet.uebertragen.start': 'Start {nr}',
  'wkr.geraet.uebertragen.laeuft': 'slanje …',
  'wkr.geraet.uebertragen.wartet': 'poslano – čeka se potvrda …',
  'wkr.geraet.uebertragen.folgt': 'Start {nr} poslan – potvrda slijedi',
  // N7 (21.11.2026): Bildschirm kann ausgehen. Weg in den Einstellungen wie Android auf Kroatisch („Istek vremena
  // zaslona“).
  'wkr.geraet.wach.titel': 'Zaslon se može isključiti.',
  'wkr.geraet.wach.tipp': 'Produljite istek vremena zaslona na mobitelu (Postavke → Zaslon → Istek vremena zaslona).',
  'wkr.geraet.wach.ohneHttps':
    'Bez https stranica ne može zadržati zaslon uključenim – produljite istek vremena zaslona na mobitelu (Postavke → Zaslon → Istek vremena zaslona).',
  'wkr.geraet.wach.ausblenden': 'Sakrij',
  'wkr.geraet.disq.gesetzt': 'uneseno',
  'wkr.geraet.disq.nochmal': 'dodirnite opet',
  'wkr.geraet.x.frage': 'Start {nr}: nije startao (X)?',
  'wkr.geraet.x.text': '„X” znači: ovaj start nije održan. Postavite ga samo ako čamac doista nije startao.',
  'wkr.geraet.x.ja': 'Da, postavi X',
  'wkr.geraet.vorsteg.hinweis': 'Vrijedi za sve pokušaje ovog vozača.',

  // Hauptknopf am Handy: höchstens etwa 10 Zeichen je Zeile, kein Wort länger (Probebilder B1, 28.11.2026, Glossar
  // stil.probebilder) – „Isplovljavanje“ (14) und „Pristajanje“ (11) brächen mitten im Wort, darum die festen
  // Kurzformen des Glossars „Ispl.“/„Prist.“ (der Reiter darüber nennt das ganze Wort). Der Satz bleibt „bez kazne“.
  'wkr.geraet.fehlerfrei': 'Bez kazne ✓',
  'wkr.geraet.fehlerfrei.ab': 'Ispl. OK ✓',
  'wkr.geraet.fehlerfrei.an': 'Prist. OK ✓',
  'wkr.geraet.fehlerfreiText': 'bez kazne',
  'wkr.geraet.inOrdnung': 'U redu ✓',
  'wkr.geraet.abschicken': 'Pošalji · {was}',
  'wkr.geraet.abschicken.ab': 'Pošalji ispl. · {was}',
  'wkr.geraet.abschicken.an': 'Pošalji prist. · {was}',
  // Seit 26.11.2026 (R11-30 (2)) mit Pfeil nach links ↩, gezeichnet in WkrFuss.vue, nicht im Text (fehlt in den
  // Schriften). „Poništi“ wie in Office hr (Glossar undo); „POVRATAK“ ist auf derselben Maske der Rückweg.
  'wkr.geraet.zurueck': 'Poništi',

  'wkr.geraet.zuletzt': 'Nedavno',
  'wkr.geraet.entwuerfe': 'Nacrti {n}',
  'wkr.geraet.entwurf': 'Nacrt',
  'wkr.geraet.oeffnen': 'Otvori',
  'wkr.geraet.korrigieren': 'Ispravi',
  'wkr.geraet.soLassen': 'Ostavi tako',
  'wkr.geraet.rueckgaengig': 'Poništi',
  'wkr.geraet.rueckfrage': 'Upravljačko računalo: start {nr} ondje je upisan drukčije ({steht})',
  'wkr.geraet.abgelehnt': 'Start {nr} nije prihvaćen: {grund}',
  'wkr.geraet.verworfen': 'Poslužitelj je odbio poruku.',
  'wkr.geraet.stufe.uebernommen': 'prihvaćeno',
  'wkr.geraet.stufe.unterwegs': 'na putu',
  'wkr.geraet.stufe.rueckfrage': 'upit',
  'wkr.geraet.stufe.abgelehnt': 'odbijeno',
  'wkr.geraet.stufe.vorschlag': 'prijedlog',
  // „zurückgestellt“ = „odgođen“ wie in der Start-Freigabe (betrieb.status.zurueckgestellt).
  'wkr.geraet.verwaist': 'Start {nr} više nije u redoslijedu (odgođen). Zadržati nacrt?',
  'wkr.geraet.behalten': 'Zadrži',
  'wkr.geraet.verwerfen': 'Odbaci',

  'wkr.geraet.korrektur.titel': 'Ispravak starta {nr}',
  'wkr.geraet.korrektur.vorschlagTitel': 'Ispravak starta {nr} – još samo kao prijedlog',
  'wkr.geraet.korrektur.abschicken': 'Pošalji ispravak',
  'wkr.geraet.korrektur.vorschlag': 'Pošalji kao prijedlog',
  'wkr.geraet.korrektur.abbrechen': 'Odustani od ispravka',
  'wkr.geraet.korrektur.frage': 'Ispraviti start {nr}?',
  'wkr.geraet.korrektur.frageVorschlag': 'Start {nr}: poslati ispravak kao prijedlog?',

  'wkr.geraet.mehr': 'Više …',
  'wkr.geraet.mehr.zu': 'Manje',
  'wkr.geraet.bemerkung': 'Napomena',
  'wkr.geraet.pausieren': 'Pauziraj (papir)',
  // „Sign off“ = das Gerät gibt seine Liste ab: „predati listu“ (Glossar withdraw), nie „odjaviti“ (ein Starter).
  'wkr.geraet.abmelden': 'Predaj listu',
  'wkr.geraet.abmelden.frage': 'Predati ovu listu?',
  'wkr.geraet.abmelden.text':
    'Od sada vrijedi papirnati zapisnik; lista se uklanja s ovog uređaja. Upravljačko računalo vidi od kojeg starta i može je ponovno dodijeliti.',
  'wkr.geraet.weiter': 'Nastavi digitalno',

  'wkr.geraet.ruhe.warte': 'Povezivanje s upravljačkim računalom …',
  'wkr.geraet.ruhe.warte.lange':
    'Traje li dulje? „Ponovno poveži” ponovno učitava stranicu – nacrti i poslani unosi ostaju sačuvani.',
  'wkr.geraet.neuVerbinden': 'Ponovno poveži',
  // „course“ = der Parcours des Geräts (Glossar course „poligon“), nicht der Racecourse.
  'wkr.geraet.ruhe.leer': 'Nijedan čamac nije na poligonu.',
  'wkr.geraet.ruhe.naechster': 'Sljedeći start: {nr} ({klasse})',
  'wkr.geraet.ruhe.pausiert': 'Pauzirano – vrijedi papirnati zapisnik',
  'wkr.geraet.ruhe.abgemeldet': 'Lista predana – vrijedi papirnati zapisnik',
  'wkr.geraet.ruhe.papier': 'Upravljačko računalo prebacilo je ovu listu na papir.',
  'wkr.geraet.ruhe.papier.hint': 'Unesite podatke u papirnati zapisnik – ovdje nema što dodirnuti.',
  'wkr.geraet.ruhe.abgeschlossen': '{punkt}: zatvoreno ✓',
  'wkr.geraet.ruhe.abgeschlossen.hint': 'Ispravci idu upravljačkom računalu još samo kao prijedlog.',
  // „entfällt“ = „ne primjenjuje se“ wie in der Matrix (betrieb.wkr.zelle.entfaellt).
  'wkr.geraet.ruhe.entfaellt': '{liste} – ne primjenjuje se ({klasse})',
  'wkr.geraet.ruhe.spaeter': 'Za ovu listu još nema maske – unesite podatke u papirnati zapisnik.',
  // „Withdrawn“ = die Liste wurde dem Gerät entzogen („oduzeto“ wie geraete.liste.entzogen), kein abgemeldeter Starter.
  'wkr.geraet.ruhe.entzogen': 'Oduzeto – ovaj uređaj više ne unosi podatke.',
  'wkr.geraet.ruhe.abmeldung': 'Lista predana: {liste} – vrijedi papirnati zapisnik.',
  'wkr.geraet.ruhe.abmeldung.hint': 'Za ponovni digitalni unos: na upravljačkom računalu ponovno dodijelite listu ovom uređaju.',
  'wkr.geraet.ruhe.abmeldung.zuletzt': 'Posljednje poslano odavde:',
  'wkr.geraet.ruhe.entzogen.entwuerfe': 'Neposlani nacrti – prepišite ih u papirnati zapisnik:',
  'wkr.geraet.ruhe.keineListe': 'Ovom uređaju nije dodijeljena nijedna lista.',
  // --- W3.4: Više (Abschluss, Ansicht, Sprache, Probe), Liste abschließen, Probe, Übung ---
  'wkr.geraet.ansicht': 'Prikaz',
  // Wie theme.mode.auto/light/dark (allgemein.ts): Kao uređaj, Svijetlo, Tamno.
  'wkr.geraet.ansicht.geraet': 'Kao uređaj',
  'wkr.geraet.ansicht.sonne': 'Na suncu',
  'wkr.geraet.ansicht.hell': 'Svijetlo',
  'wkr.geraet.ansicht.dunkel': 'Tamno',
  'wkr.geraet.ansicht.links': 'Za ljevake',
  // Die Namen der Sprachen stehen nicht im Katalog: Eigennamen aus i18n/sprachen.ts sprachName (A-20, 28.11.2026).
  'wkr.geraet.sprache': 'Jezik',
  // Scheibe A7, SG6 (28.11.2026): Der Satz nennt den Grund für genau die gewählte Sprache.
  'wkr.geraet.sprache.nurBedien': 'Šifre i naslovi ostaju na jeziku liste – pravilnik ih na ovom jeziku nema.',
  // Prüfbefund 28.11.2026 (WKR_ANNAHMEN SG3): Liste aus einem eigenen Aufbau (shema) – nur Codes und Disq.-Texte wechseln.
  'wkr.geraet.sprache.eigeneKoepfe':
    'Vlastita shema: naziv liste te zaglavlja stupaca i plutača ostaju na jeziku liste, mijenjaju se samo šifre i tekstovi diskvalifikacija.',
  'wkr.geraet.probe': 'Proba',
  'wkr.geraet.uebung.ende': 'Napusti vježbu',
  // Übung: andere Klasse vorziehen (Nutzer 22.11.2026, R7-45, WKR_ANNAHMEN Y4) – „Pomakni naprijed“ wie in der
  // Start-Freigabe (betrieb.klassen.vor).
  'wkr.geraet.uebung.vorziehen': 'Pomakni klasu naprijed',
  'wkr.geraet.uebung.vorziehenHint': 'Sljedeći start dolazi iz ove klase, zatim se nastavlja uobičajeno.',
  'wkr.geraet.uebung.beenden': 'Završi vježbu',
  'wkr.geraet.uebung.erklaerung.titel': 'Kako teče vježba',
  'wkr.geraet.uebung.erklaerung':
    'Startovi 1–{n} bez imena, u klasama pravilnika. Startovi stižu jedan po jedan, kako ih prikazuje odobrenje starta. Potvrda stiže ubrzo nakon slanja, povremeno i upit. Ništa ne odlazi na upravljačko računalo.',

  // „Close the list“ = „Zatvori listu“, nie „Zaključi“ – „zaključ-“ heißt im Glossar nur „sperren“ (lock).
  'wkr.geraet.abschluss': 'Zatvori listu',
  'wkr.geraet.abschluss.titel': 'Zatvori: {liste} · {punkt}',
  'wkr.geraet.abschluss.teil': 'Samo vaš dio: {teil}',
  'wkr.geraet.abschluss.abgeschickt': 'poslano: {n}',
  'wkr.geraet.abschluss.offen': 'otvoreno {n}: {nrs}',
  'wkr.geraet.abschluss.x': '{n} X: {nrs}',
  // 24.11.2026 (WKR_ANNAHMEN NG1): „Did not start · Disq. X“ unter „Više“ – der Regelwerkstext von X (uim-2026.yaml);
  // „nije startao“ ist der feste Vermerk der Ergebnislisten (Glossar did_not_start).
  'wkr.geraet.nichtGestartet': 'Nije startao · Diskv. X',
  'wkr.geraet.nichtGestartet.frage': '{nr} nije startao?',
  'wkr.geraet.nichtGestartet.hint':
    'U stupac Diskv. ovog zapisnika bit će unesen X (nije startao) – ništa drugo. Time start u ovom pokušaju otpada na svim zapisnicima i u rezultatima.',
  'wkr.geraet.nichtGestartet.text': 'nije startao (Diskv. X)',
  'wkr.geraet.abschluss.leer': '{punkt}: još nema vašeg retka.',
  'wkr.geraet.name': 'Ime (sudac)',
  'wkr.geraet.name.einteilung': 'Iz rasporeda sudaca natjecanja. Promijenite ga ovdje ako zapisnik vodi netko drugi.',
  'wkr.geraet.name.abweichend': 'Promijenjeno na ovom uređaju – u rasporedu stoji: {name}. Upravljačko računalo vidi razliku.',
  'wkr.geraet.name.eigen': 'Uneseno na ovom uređaju – u rasporedu natjecanja nema nikoga.',
  'wkr.geraet.name.ohne': 'U rasporedu natjecanja nema nikoga. Ime se traži pri zatvaranju zapisnika ili ga unesite ovdje.',
  'wkr.geraet.name.setzen': 'Koristi ovo ime',
  'wkr.geraet.name.zurueck': 'Prema rasporedu',
  'wkr.geraet.abschluss.name': 'Ime suca',
  'wkr.geraet.abschluss.namePflicht': 'Unesite ime – vrijedi kao potpis.',
  // „Ostatak na papiru“ wie in der Ablehnung des Bedienrechners (geraete.ablehnung.offen).
  'wkr.geraet.abschluss.rest': 'Ostatak na papiru',
  'wkr.geraet.abschluss.rest.hint': 'Otvoreni startovi nalaze se na papirnatom zapisniku.',
  'wkr.geraet.abschluss.restPflicht':
    'Još ima otvorenih startova – označite „Ostatak na papiru”, inače se lista ne može zatvoriti.',
  'wkr.geraet.abschluss.unterwegs': 'Zatvaranje na putu …',
  'wkr.geraet.abschluss.angenommen': '{punkt}: zatvoreno ✓',
  'wkr.geraet.abschluss.abgelehnt': 'Nije zatvoreno: {grund}',
  'wkr.geraet.abschluss.zurueck': 'Natrag na masku',
  'wkr.geraet.abschluss.band': '{punkt}: završeno – zatvoriti listu?',
  // Nutzer 21.11.2026 (W3-40, AM10): Das Band nennt den Zweck; „Više → Zatvori listu“ entfiel.
  'wkr.geraet.abschluss.zweck':
    'Potpis – {punkt}: sve klase ovog pokušaja na ovoj listi; zamjenjuje potpis na zapisniku.',
  // R6-10: Rückfrage, solange der Lauf noch läuft.
  'wkr.geraet.abschluss.laeuft.titel': '{punkt}: još traje',
  'wkr.geraet.abschluss.laeuft': '{punkt}: još traje ({was}) – ipak zatvoriti?',
  'wkr.geraet.abschluss.laeuft.unterwegs': '{nrs} na poligonu',
  // one | few | other: 1 start dolazi, 2 starta dolaze, 5 startova dolazi (einsilbig mit -ova, Glossar).
  'wkr.geraet.abschluss.laeuft.offen':
    'još dolazi {n} start | još dolaze {n} starta | još dolazi {n} startova',
  'wkr.geraet.abschluss.laeuft.ja': 'Ipak zatvori',
  'wkr.geraet.abschluss.laeuft.nein': 'Pričekaj',
  // Parcours-Ampel in der Starterkarte (Nutzer 21.11.2026, P-03, AM9).
  'wkr.geraet.ampel.gruen': 'start slobodan',
  'wkr.geraet.ampel.rot': 'na stazi',
  'wkr.geraet.ampel.frei': 'svi gotovi',
  // „Attempt {n}“ = „Pokušaj {n}“ wie bogen.lauf und betrieb.lauf (Glossar attempt).
  'wkr.geraet.punkt.lauf': 'Pokušaj {n}',

  'wkr.geraet.probe.band': 'Proba – ništa se ne šalje',
  'wkr.geraet.probe.bandFertig': 'Proba završena',
  'wkr.geraet.probe.ende': 'Od sada se šalje: svaki start koji prikaže odobrenje starta pojavljuje se ovdje.',
  'wkr.geraet.probe.endeUebung': 'Nastavak vježbe: svaki start vježbe pojavljuje se ovdje – ništa se ne šalje.',
  'wkr.geraet.probe.wiederholen': 'Ponovi probu',
  'wkr.geraet.probe.titel': 'Proba',
  'wkr.geraet.probe.ueberspringen': 'Preskoči',
  'wkr.geraet.probe.schritt': 'Korak {i} od {n}:',
  'wkr.geraet.probe.code': 'Dodirnite šifru {code}.',
  'wkr.geraet.probe.zurueck': 'Dodirnite „{knopf}”.',
  'wkr.geraet.probe.haupt': 'Dodirnite „{knopf}” – maska prelazi dalje.',
  'wkr.geraet.probe.x': 'Dvaput dodirnite X, zatim „{knopf}”.',
  'wkr.geraet.probe.warte':
    'Ovako maska prelazi dalje: broj kratko ostaje, zatim bljesak – 1 s ne prima nikakav unos.',
  'wkr.geraet.probe.fertig': 'Proba gotova.',
  'wkr.geraet.probe.los': 'Počnimo',

  // Wahl der Übung: spricht die Oberflächensprache (t()). „offline“ = „izvan mreže“ wie offline.state.bereit.
  'wkr.geraet.uebung.titel': 'Vježba izvan mreže',
  'wkr.geraet.uebung.hint': 'Izmišljeni startovi, ništa ne odlazi na upravljačko računalo. Spremaju se samo postavke prikaza.',
  'wkr.geraet.uebung.regelwerk': 'Pravilnik',
  'wkr.geraet.uebung.dm': 'Pravilnik DM',
  'wkr.geraet.uebung.uim': 'UIM pravilo 960',
  'wkr.geraet.uebung.liste': 'Lista',
  'wkr.geraet.uebung.steg': 'Ponton',
  'wkr.geraet.uebung.stegAb': 'Ponton – samo isplovljavanje',
  'wkr.geraet.uebung.stegAn': 'Ponton – samo pristajanje',
  'wkr.geraet.uebung.tor5': 'Vrata 5',
  'wkr.geraet.uebung.mueb': 'Čovjek u moru',
  'wkr.geraet.uebung.vorsteg': 'Ulaz na ponton',
  'wkr.geraet.uebung.start': 'Započni vježbu',
  'wkr.geraet.uebung.link': 'Vježba izvan mreže',
  'wkr.geraet.uebung.koppeln': 'Upari ovaj uređaj',
  // W4.2 Bojen-Maske (21.11.2026): Spaltenköpfe wie auf dem Bogen kommen aus der Sicht, hier nur Bedientexte.
  // Hin/Rück = ODLAZAK/POVRATAK (Glossar outward/return_run), auch kurz.
  'wkr.geraet.bojen.weg': 'Smjer',
  'wkr.geraet.bojen.hinweg': 'ODLAZAK',
  'wkr.geraet.bojen.rueckweg': 'POVRATAK',
  'wkr.geraet.bojen.gesetzt': '✔ {punkte}',
  'wkr.geraet.bojen.zaehler': '{n}× = {punkte}',
  'wkr.geraet.bojen.zaehlerLeer': '0×',
  'wkr.geraet.bojen.max': 'najviše {n}×',
  'wkr.geraet.bojen.beruehrt': 'Dodirnuto',
  'wkr.geraet.bojen.durchfahrt': '2. prolaz (brzi krug)',
  'wkr.geraet.bojen.durchfahrtKurz': '(2. prolaz)',
  'wkr.geraet.bojen.klassenWechsel': 'Pozor, promjena klase! {klasse}',
  'wkr.geraet.probe.boje': 'Kod „{halt}” dodirnite gumb „{knopf}”.',
  'wkr.geraet.probe.bojeZaehler': 'Kod „{halt}” dvaput dodirnite „{knopf}” – to se broji kao 2 dodira ({punkte}).',
  'wkr.geraet.probe.bojeRueckweg': 'Dodirnite „{knopf}” – ondje su plutače povratka.',
  'wkr.geraet.probe.bojeAbschicken': 'Pošalji',
  'wkr.geraet.probe.bojeDisq':
    'Kod „{halt}” dodirnite „{boje}” (dodir). Zatim „{knopf}” i odaberite „{halt}” „{boje}” – ili dugo pritisnite „{boje}”. Dvaput dodirnite „{code}”, zatim „Gotovo” – bodovi ostaju, slovo se dodaje.',
  'wkr.geraet.bojen.disqModus': 'Diskv. kod plutače …',
  'wkr.geraet.bojen.disqTitel': 'Diskv. – {boje}',
  'wkr.geraet.bojen.disqHint':
    'Startni broj {nr}: bodovi kod ove plutače ostaju, slova se dodaju. Moguće je više – zatim „Gotovo”.',
  // Mehrfachwahl an einer Boje (BZ7, 22.11.2026 – R7-14): „Gotovo“ schließt die Wahl und zeigt wieder die Bojen.
  'wkr.geraet.bojen.disqFertig': 'Gotovo',
  'wkr.geraet.bojen.disqFertigMit': 'Gotovo · {codes}',
  'wkr.geraet.bojen.disqOrt': 'Diskv. – kod koje plutače?',
  'wkr.geraet.bojen.disqOrtText':
    'Startni broj {nr}: gdje je vozač diskvalificiran? Bez mjesta: „Nijedna plutača / cijela staza”.',
  'wkr.geraet.bojen.disqKeineBoje': 'Nijedna plutača / cijela staza',
  // Nutzer 24.11.2026: „← Zurück“ statt „← Andere Stelle“.
  'wkr.geraet.bojen.disqOrtZurueck': '← Natrag',
  'wkr.geraet.bojen.disqGesetzt': 'Diskv. {code}',
  // Kurz hinter dem Namen der Boje („Vrata 3 · Povratak“) – dieselben Wörter wie die Knöpfe ODLAZAK/POVRATAK, nicht
  // „Natrag“ (das ist der Knopf „← Natrag“).
  'wkr.geraet.bojen.hin': 'Odlazak',
  'wkr.geraet.bojen.rueck': 'Povratak',
  'wkr.geraet.bojen.ansicht': 'Plutače',
  'wkr.geraet.bojen.ansicht.gedreht': 'Povratak obrnuto',
  'wkr.geraet.bojen.ansicht.gedreht.text':
    'Odlazak i povratak istim redoslijedom: svaka vrata ili plutača stoje na obje kartice na istom mjestu.',
  'wkr.geraet.bojen.ansicht.fahrt': 'Redoslijed vožnje',
  'wkr.geraet.bojen.ansicht.fahrt.text': 'Obje kartice onako kako čamac vozi: povratak od okreta do cilja.',
  'wkr.geraet.bojen.ansicht.untereinander': 'Sve jedno ispod drugog',
  'wkr.geraet.bojen.ansicht.untereinander.text':
    'Jedna kartica bez prekidača: odlazak i povratak jedno ispod drugog, onako kako čamac vozi.',
  'wkr.geraet.uebung.liste.gate135': 'Vrata 1/3/5',
  'wkr.geraet.uebung.liste.knoten': 'Čvorovi (za stolom)',
  'wkr.geraet.uebung.liste.zeit': 'Vrijeme (mjerenje vremena)',
  'wkr.geraet.uebung.liste.gate245': 'Vrata 2/4/5',
  'wkr.geraet.uebung.liste.parcoursms': 'Staza sa startom i ciljem',
  'wkr.geraet.uebung.liste.parallel': 'Paralelni slalom, staza A',
  // W5.1 Pad-Rahmen und Maskenwahl (22.11.2026, Plan docs/plan-wkr-w5.md §4)
  'wkr.geraet.seite': 'Red čekanja i unosi',
  'wkr.geraet.seite.schlange': 'Red čekanja',
  'wkr.geraet.seite.aktiv': 'aktivno',
  'wkr.geraet.seite.eintraege': 'Unosi – ovo će se poslati',
  'wkr.geraet.seite.punkte': 'kazna {n}',
  // PD5: Band beim Wechsel des Laufs („23 · POKUŠAJ 2“).
  'wkr.geraet.attempt': '{nr} · POKUŠAJ {n}',
  'wkr.geraet.maske': 'Maska',
  // Wie die Maskenwahl am Bedienrechner (geraete.liste.maske.*): Gumbi, Slika, Tablica.
  'wkr.geraet.maske.knoepfe': 'Gumbi',
  'wkr.geraet.maske.bild': 'Slika',
  'wkr.geraet.maske.text': 'Tablica',
  'wkr.geraet.maske.folgt': '{maske} – slijedi uskoro',
  // W5.5 (22.11.2026): Maske „Tablica“ für Geübte (WkrTabelle, TB1–TB5).
  'wkr.geraet.maske.nurPad': '{maske} (samo tablet)',
  // Spaltenkopf der Startnummer wie common.startNr und auf kroatischen Ergebnislisten (Glossar race_number „Br.“).
  'wkr.geraet.tabelle.nr': 'Br.',
  'wkr.geraet.tabelle.stand': 'Stanje',
  'wkr.geraet.tabelle.tasten': 'Tab/Enter: sljedeća ćelija · Enter u posljednjoj ćeliji: pošalji',
  'wkr.geraet.tabelle.tastenKorrektur': 'Ispravak: Enter u posljednjoj ćeliji pita „staro → novo” · Esc: odustani',
  'wkr.geraet.tabelle.fehlerZahl': 'provjerite {n} ćeliju | provjerite {n} ćelije | provjerite {n} ćelija',
  'wkr.geraet.tabelle.fehler.zeichen-fremd': 'Znak ovdje ne vrijedi',
  'wkr.geraet.tabelle.fehler.code-unbekannt': 'Nije šifra kazne ovog zapisnika',
  'wkr.geraet.tabelle.fehler.boje-punkte': 'Bodovi ne odgovaraju (5 po dodiru)',
  'wkr.geraet.tabelle.fehler.zeit-unlesbar': 'Vrijeme nije čitljivo',
  'wkr.geraet.tabelle.fehler.zu-lang': 'Predugo',
  'wkr.geraet.tabelle.fehler.nicht-darstellbar': 'Ovako ne ide (slovo dvaput ili pogrešan stupac)',
  'wkr.geraet.tabelle.fehler.code-zu-oft': 'Prečesto – ova se kazna u jednom pokušaju ne može pojaviti toliko puta',
  // „attempt“ meint hier den nächsten Anlauf an demselben Fehler (deutsch „Versuch“), nicht den Lauf – im Kroatischen
  // ebenso „pokušaj“, wie bei „2nd and 3rd attempt each element“ (Glossar attempt, Hinweis).
  'wkr.geraet.tabelle.fehler.code-danach': 'Prečesto – sljedeći pokušaj je diskvalifikacija (stupac Diskv.)',
  'wkr.geraet.maske.fest': 'Određuje upravljačko računalo.',
  // W5.2 Maske „Slika“ (22.11.2026, Plan docs/plan-wkr-w5.md §5); vor {klasse} ein Gedankenstrich (Nominativ).
  'wkr.geraet.bild': 'Slika staze – {klasse}',
  'wkr.geraet.bild.racecourse': 'Staza {rc}',
  'wkr.geraet.bild.startZiel': 'Start/cilj',
  'wkr.geraet.bild.weg': 'Vožnja',
  'wkr.geraet.bild.hin': 'ODLAZAK',
  'wkr.geraet.bild.rueck': 'POVRATAK',
  'wkr.geraet.bild.rueck2': 'POVRATAK 2 · brzi krug',
  'wkr.geraet.bild.ersatz': 'Plutače ove liste',
  // Namensnennung unter der Parcours-Zeichnung auf dem Gerät (Prüfbefund 22.11.2026, CC BY-NC-SA 4.0 Abschnitt 3(a))
  'wkr.geraet.nachweis':
    'Crtež: {urheber}, prilagođeno za Alcatraz (zakrenuto, zatamnjeno, označeno). Izvor: {quelle} (revizija {commit}).',
  'wkr.geraet.nachweis.lizenz': 'Licencija: {lizenz}',
  'wkr.geraet.bild.disqTippe': 'Startni broj {nr}: na slici dodirnite plutaču kod koje je vozač diskvalificiran.',
  'wkr.geraet.bild.disqAbbrechen': 'Odustani',
  'wkr.geraet.bild.schalter': '✔ {punkte}',
  'wkr.geraet.bild.zaehler': '{n}×',
  // Lage der Zeichnung unter „Više → Prikaz“ (Nutzer 24.11.2026, BL1): seit 26.11.2026 (R11-13, BL7) auch die Klassen
  // nach Start/Ziel (nicht mehr nach dem Steg); der Satz nennt, wo die Wende liegt. Klassen „Start/cilj …“,
  // Parallelslalom kurz „Start …“: bestätigt 27.11.2026 (R12-18 (1)). „položaj“ = Lage, nicht „pozicija“ (Position
  // eines WKR, Glossar position).
  'wkr.geraet.bild.lage': 'Položaj crteža',
  'wkr.geraet.bild.lage.klasse.links': 'Start/cilj lijevo',
  'wkr.geraet.bild.lage.klasse.oben': 'Start/cilj gore',
  'wkr.geraet.bild.lage.klasse.rechts': 'Start/cilj desno',
  'wkr.geraet.bild.lage.klasse.unten': 'Start/cilj dolje',
  'wkr.geraet.bild.lage.klasse.links.text': 'Start/cilj lijevo, vrata 5 desno.',
  'wkr.geraet.bild.lage.klasse.oben.text': 'Start/cilj gore, vrata 5 dolje.',
  'wkr.geraet.bild.lage.klasse.rechts.text': 'Start/cilj desno, vrata 5 lijevo.',
  'wkr.geraet.bild.lage.klasse.unten.text': 'Start/cilj dolje, vrata 5 gore.',
  'wkr.geraet.bild.lage.parallel.links': 'Start lijevo',
  'wkr.geraet.bild.lage.parallel.oben': 'Start gore',
  'wkr.geraet.bild.lage.parallel.rechts': 'Start desno',
  'wkr.geraet.bild.lage.parallel.unten': 'Start dolje',
  'wkr.geraet.bild.lage.parallel.links.text': 'Start/cilj lijevo, plutača 5 desno.',
  'wkr.geraet.bild.lage.parallel.oben.text': 'Start/cilj gore, plutača 5 dolje.',
  'wkr.geraet.bild.lage.parallel.rechts.text': 'Start/cilj desno, plutača 5 lijevo.',
  'wkr.geraet.bild.lage.parallel.unten.text': 'Start/cilj dolje, plutača 5 gore.',
  // Prüfbefund 24.11.2026 (BL1): „Automatski“ = keine eigene Wahl, die Zeichnung liegt wie auf dem Bogen, soweit der
  // Platz es zulässt (wkr/bild.ts wirksameDrehung).
  'wkr.geraet.bild.lage.auto': 'Automatski',
  'wkr.geraet.bild.lage.vorgabe':
    'Automatski: crtež leži kao na zapisniku, koliko prostor dopušta. Drugi položaj vrijedi na ovom uređaju za ovu listu.',
  'wkr.geraet.probe.bild': 'Na slici kod „{halt}” dodirnite plutaču „{knopf}”.',
  'wkr.geraet.uebung.maske': 'Maska',
  // W5.3 Knoten-Prüfliste am Tisch (22.11.2026, KN7/KN8)
  'wkr.geraet.ziffern.loeschen': 'Izbriši posljednju znamenku',
  'wkr.geraet.pruef.nr': 'Br.',
  'wkr.geraet.pruef.offen': 'otvoreno {n} / {m}',
  'wkr.geraet.pruef.tippen': 'Unesite startni broj',
  'wkr.geraet.pruef.unbekannt': 'Br. {nr} nije na ovoj listi.',
  'wkr.geraet.pruef.korrektur': 'Br. {nr} već ste poslali – ovo je ispravak.',
  'wkr.geraet.pruef.erledigt':
    'Br. {nr} već je unesen. Ipak ga možete poslati – upravljačko računalo pita ako se razlikuje.',
  'wkr.geraet.pruef.letzte': 'Posljednje: {nr} {stand}',
  'wkr.geraet.pruef.richtig': 'točno',
  'wkr.geraet.pruef.falsch': 'netočno · {n}',
  // KN9–KN11 (Nutzer 22.11.2026, R8-27/R8-31/R8-32): Vorschlag, „Sve točno“, Rückfrage bei erfasster Nummer
  'wkr.geraet.pruef.vorschlag': 'Sljedeći: {nr} ({klasse})',
  'wkr.geraet.pruef.alleRichtig': '✓ Sve točno',
  'wkr.geraet.pruef.restRichtig': '✓ Ostalo točno · Σ {n}',
  'wkr.geraet.pruef.frage': 'Br. {nr} već je unesen – ispraviti?',
  'wkr.geraet.pruef.frageJa': 'Da, ispravi',
  'wkr.geraet.pruef.frageNein': 'Ne',
  'wkr.geraet.pruef.frageOffen': 'Najprije odaberite Da ili Ne',
  'wkr.geraet.pruef.abschicken': 'Pošalji · Σ {n}',
  'wkr.geraet.pruef.korrigieren': 'Pošalji ispravak · Σ {n}',
  'wkr.geraet.pruef.offene': 'Otvoreni ({n})',
  'wkr.geraet.pruef.abgeschlossen': 'Lista zatvorena',
  // W5.4 Zeit-Listen mit Ziffernblock (22.11.2026, WKR_ANNAHMEN ZT1–ZT4): Taste mit dem Dezimalzeichen der Sprache
  // (kroatisch Komma, SPRACHDATEN.hr.dezimal).
  'wkr.geraet.zeit.felder': 'Polja vremena',
  'wkr.geraet.zeit.komma': 'Decimalni zarez',
  'wkr.geraet.zeit.deutung': '= {min} min {sek} s',
  'wkr.geraet.zeit.deutungSek': '= {sek} s',
  'wkr.geraet.zeit.unlesbar': 'ovako nije čitljivo',
  'wkr.geraet.zeit.getippt': '(uneseno: {text})',
  // one | few | other: 1 vrijeme nedostaje, 2 vremena nedostaju, 5 vremena nedostaje (Verb folgt der Zahl).
  'wkr.geraet.zeit.nochOffen': 'nedostaje {n} vrijeme | nedostaju {n} vremena | nedostaje {n} vremena',
  'wkr.geraet.zeit.abschicken': 'Pošalji vremena ✓',
  'wkr.geraet.keineZeit.kurz': 'bez vremena',
  'wkr.geraet.keineZeit.knopf': 'Bez vremena za „{feld}” …',
  'wkr.geraet.keineZeit.frage': 'Zašto bez vremena za „{feld}”?',
  'wkr.geraet.keineZeit.stand': '{feld}: bez vremena – {grund}',
  'wkr.geraet.keineZeit.aufheben': 'Poništi',
  'wkr.geraet.keineZeit.grund.anlage': 'kvar mjerenja vremena',
  'wkr.geraet.keineZeit.grund.nichtImZiel': 'nije stigao u cilj',
  'wkr.geraet.keineZeit.grund.anderes': 'drugi razlog',
  'wkr.geraet.probe.zeit': 'Kod „{feld}” unesite {zeit} – ispod piše kako to čita upravljačko računalo.',
  // Mit dem Dezimalzeichen der Sprache (Komma), wie die Taste es schreibt.
  'wkr.geraet.probe.zeitWert': '83,45',
  'wkr.geraet.probe.zeitRest':
    'Brojčana tipkovnica prešla je u sljedeće polje. Daljnja vremena nisu obvezna – za vježbu ovdje unesite vrijeme ili odaberite „{knopf}”.',
} as const satisfies Record<keyof typeof de, string>
