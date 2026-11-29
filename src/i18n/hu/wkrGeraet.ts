import type de from '../de/wkrGeraet'

/**
 * Ungarisch zu de/wkrGeraet.ts – genau dieselben Schlüssel. Die WKR-Maske auf dem Handy (W3.3): Sprache der MASKE
 * (components/wkr/texte.ts useWkrText), nie t(). Begriffe nach UIM Regel 960 über das englische Gegenstück (race
 * official, leaving/mooring am pontoon, pontoon entry, attempt, Disq.), ungarisch nach src/i18n/glossar/hu.yaml:
 * versenybíró, indulás/kikötés, stég, stégbejáró, kísérlet, kiz. bzw. kizárás, versenypálya (racecourse) gegenüber
 * pálya (course), kapu, bója, kategória, központi gép (Bedienrechner, „operator’s computer“, Glossar
 * operating_computer), rajtengedély, felület (Maske, Glossar form „beviteli felület“), próba (Probe), gyakorlás (Übung),
 * piszkozat (Entwurf). Knöpfe als Handlungsnomen auf -ás/-és, Sätze förmlich ohne „Ön“ (glossar stil.anrede/knoepfe).
 * „Rückgängig“ heißt „Visszavonás“, nie „Vissza“ – „VISSZAÚT“ ist auf derselben Maske der Rückweg (Glossar
 * return_run/undo). An einen Platzhalter hängt nie eine Endung (stil.platzhalter): Startnummern stehen hinter einem
 * Doppelpunkt („Rajt: {nr} – …“, „Rajtszám: {nr} – …“), `{punkt}` und `{liste}` vorn ebenso („{punkt}: lezárva ✓“) –
 * der Titel kann „1. kísérlet“ oder ein anderer Punkt sein. Nach einer Zahl steht das Nomen in der Einzahl, darum sind
 * beide Zahlformen meist gleich (stil.zahlformen). Maschinell übersetzt, noch zu bestätigen (Plan Sprachen
 * 28.11.2026, SP-12).
 */
export default {
  'wkr.geraet.uebung': 'GYAKORLÁS',
  'wkr.geraet.listen': 'Az eszköz listái',
  'wkr.geraet.reiter.freigabe': 'Rajtengedély',
  'wkr.geraet.verbindung.ja': 'csatlakozva',
  'wkr.geraet.verbindung.nein': 'nincs kapcsolat',
  // Feldtest 21.11.2026 (N11): in den ersten Sekunden nach dem Öffnen/Neuladen neutral statt rot.
  'wkr.geraet.verbindung.aufbau': 'csatlakozás …',
  // „hálózat nélkül“ wie in „Gyakorlás hálózat nélkül“ (uebung.titel) – derselbe Gedanke, dasselbe Wort.
  'wkr.geraet.verbindung.uebung': 'hálózat nélkül (gyakorlás)',
  'wkr.geraet.wartend.titel': '{n} sor visszaigazolásra vár | {n} sor visszaigazolásra vár',
  'wkr.geraet.getrennt':
    'Nincs kapcsolat – rögzítsen tovább, {n} sor vár | Nincs kapcsolat – rögzítsen tovább, {n} sor vár',
  'wkr.geraet.getrennt.seit':
    '{min} min óta nincs kapcsolat – rögzítsen tovább, {n} sor vár | {min} min óta nincs kapcsolat – rögzítsen tovább, {n} sor vár',
  // N12: ohne wartende Zeile keine „0 sor vár“.
  'wkr.geraet.getrennt.ohne': 'Nincs kapcsolat – rögzítsen tovább',
  'wkr.geraet.getrennt.seitOhne': '{min} min óta nincs kapcsolat – rögzítsen tovább',
  'wkr.geraet.getrennt.papier': 'Hosszabb kiesés? Papírlap ettől a rajtszámtól: {nr}',
  'wkr.geraet.ohneQuittung': 'Nincs visszaigazolás – ellenőrizze a kapcsolatot',
  // N13 (Feldtest 21.11.2026): mit Knopf „601 megnyitása“ – vorher kam man von der Meldung nicht in den Start.
  // „kezelő“ = der Mensch am Bedienrechner (englisch „Operator asks“).
  'wkr.geraet.hinweis.pruefen': 'A kezelő kéri, ellenőrizze ezt a rajtot: {nr}',
  'wkr.geraet.hinweis.oeffnen': '{nr} megnyitása',
  'wkr.geraet.hinweis.papier': 'Központi gép: ettől a rajtszámtól a papírlap érvényes: {nr}',
  'wkr.geraet.hinweis.unterbrochen': 'Központi gép: a kapcsolat megszakadt – kérjük, ellenőrizze ettől a rajtszámtól: {nr}',
  'wkr.geraet.hinweis.weiter-digital': 'Központi gép: ez a lista ismét digitálisan folytatódik',
  'wkr.geraet.gesehen': 'Láttam',

  // {boot} ist der Name des Boots der Klasse (AppState.boote, freier Text) – darum hinter dem Doppelpunkt.
  'wkr.geraet.boot': 'Csónak: {boot}',
  // Regel 960 Pkt. 3.7 „extra weight“ (24.11.2026, WKR_ANNAHMEN AG3): kurz neben der Startnummer; „pótsúly“ ist schon
  // kurz (Glossar extra_weight), das Wort steht auch als Tooltip.
  'wkr.geraet.ausgleich.kg': 'Pótsúly {kg} kg',
  'wkr.geraet.ausgleich.kein': 'nincs pótsúly',
  'wkr.geraet.ausgleich.fehlt': 'Pótsúly: nincs mérlegelve',
  'wkr.geraet.ausgleich.wort': 'Pótsúly',
  // Co-Piloten am Steg (27.11.2026, WKR_ANNAHMEN CP5/CP6): Regel 960 Pkt. 2 „co-driver“ = másodpilóta; Klammer wie auf
  // der Liste „Ausgleichsgewichte“ (lists.coPilot.*); „Tartalék“ kurz, das ganze Wort als Tooltip.
  'wkr.geraet.coPilot.haupt': 'Másodpilóta: {name}',
  'wkr.geraet.coPilot.ersatz': 'Tartalék: {name}',
  'wkr.geraet.coPilot.ersatzWort': 'Tartalék másodpilóta',
  'wkr.geraet.coPilot.ag': '(+{kg} kg)',
  'wkr.geraet.coPilot.fehlt': '(nincs mérlegelve)',
  'wkr.geraet.gesendet': 'elküldve',
  'wkr.geraet.gesendetNr': 'Rajt elküldve: {nr}',
  'wkr.geraet.geschaetzt': 'becsült (nincs kapcsolat)',
  'wkr.geraet.vorab': 'még nem jelent meg',
  'wkr.geraet.ausserDerReihe': 'soron kívül',

  // Feldtest 21.11.2026, Befund 3: „Nr.“ war unklar – darum das ganze Wort.
  'wkr.geraet.suche': 'Másik rajtszám …',
  'wkr.geraet.sucheZu': 'Másik rajtszám – bezárás',
  'wkr.geraet.sucheOk': 'Ez a rajt',
  'wkr.geraet.nichtGefunden': '{nr} nincs a lista sorrendjében.',
  'wkr.geraet.abbrechen': 'Mégse',

  // Mit Gedankenstrich: Die Klasse kommt mit ihrem eigenen Wort im Nominativ („Dolphin kategória“), eine Fügung davor
  // verlangte eine gebeugte Klasse (glossar stil.probebilder (4)).
  'wkr.geraet.parcoursBild': 'Versenypálya – {klasse}',
  'wkr.geraet.code.aus': 'a szabályzat szerint ebben a kategóriában nem érvényes',
  // Höchstzahl je Code (Nutzer 24.11.2026, WKR_ANNAHMEN CM3/CM4): Zeile im Knopf am Höchstwert.
  'wkr.geraet.code.max': 'legfeljebb {n}×',
  'wkr.geraet.code.danach': 'következő = kiz. {disq}',
  'wkr.geraet.code.danachGesetzt': 'Kiz. {disq} megadva',
  // „pen.“ der englischen Maske (penalty points) wie deutsch „Pkt.“ als „pont“: „15 bünt.“ läse sich als 15 Strafen,
  // gemeint sind 15 Strafpunkte (3 Berührungen à 5).
  'wkr.geraet.punkte': '{n} pont',
  'wkr.geraet.steg.ab': 'Indulás',
  'wkr.geraet.steg.an': 'Kikötés',
  // „függőben“ (ausstehend) für „offen“ – überall gleich: steg.offen, abschluss.offen, pruef.offen/offene.
  'wkr.geraet.steg.fertig': 'Nincs függőben',
  'wkr.geraet.steg.offen': '{n} függőben',
  'wkr.geraet.disq': 'Kiz.',
  'wkr.geraet.disqKnopf': 'KIZÁRÁS',
  // Befund 10 (21.11.2026): Der Umschaltknopf nennt das Ziel – bei offenen Disq.-Buchstaben zurück zu den Fehlern
  // (englisch PENALTY, ungarisch büntetés nach dem Glossar).
  'wkr.geraet.fehlerKnopf': 'BÜNTETÉS',
  // N1/N2 (21.11.2026): Overlay nach dem Abschicken, Band ohne Antwort.
  'wkr.geraet.uebertragen.start': 'Rajt: {nr}',
  'wkr.geraet.uebertragen.laeuft': 'küldés …',
  'wkr.geraet.uebertragen.wartet': 'elküldve – visszaigazolásra vár …',
  'wkr.geraet.uebertragen.folgt': 'Rajt elküldve: {nr} – a visszaigazolás később jön',
  // N7 (21.11.2026): Bildschirm kann ausgehen. Weg in den Einstellungen wie Android auf Ungarisch.
  'wkr.geraet.wach.titel': 'A képernyő kikapcsolhat.',
  'wkr.geraet.wach.tipp': 'Növelje a képernyő időkorlátját a telefonon (Beállítások → Kijelző → Képernyő időkorlátja).',
  'wkr.geraet.wach.ohneHttps':
    'Ha nincs https, az oldal nem tudja bekapcsolva tartani – növelje a képernyő időkorlátját a telefonon (Beállítások → Kijelző → Képernyő időkorlátja).',
  'wkr.geraet.wach.ausblenden': 'Elrejtés',
  'wkr.geraet.disq.gesetzt': 'megadva',
  'wkr.geraet.disq.nochmal': 'koppintson újra',
  'wkr.geraet.x.frage': 'Rajt: {nr} – nem rajtolt (X)?',
  'wkr.geraet.x.text': '„X” jelentése: ez a rajt nem történt meg. Csak akkor adja meg, ha a csónak valóban nem rajtolt.',
  'wkr.geraet.x.ja': 'Igen, X megadása',
  'wkr.geraet.vorsteg.hinweis': 'A versenyző minden kísérletére érvényes.',

  // Hauptknopf am Handy: höchstens etwa 10 Zeichen je Zeile (glossar stil.probebilder (1)) – „Büntetés“ (8) und
  // „nélkül ✓“ (8) stehen je in einer Zeile, kein Wort wird getrennt.
  'wkr.geraet.fehlerfrei': 'Büntetés nélkül ✓',
  'wkr.geraet.fehlerfrei.ab': 'Indulás OK ✓',
  'wkr.geraet.fehlerfrei.an': 'Kikötés OK ✓',
  'wkr.geraet.fehlerfreiText': 'büntetés nélkül',
  'wkr.geraet.inOrdnung': 'Rendben ✓',
  'wkr.geraet.abschicken': 'Küldés · {was}',
  'wkr.geraet.abschicken.ab': 'Indulás küldése · {was}',
  'wkr.geraet.abschicken.an': 'Kikötés küldése · {was}',
  // Nutzer 24.11.2026: „Rückgängig“ nimmt den letzten Tipp zurück (H2). Seit 26.11.2026 (R11-30 (2)) mit Pfeil nach
  // links ↩, gezeichnet in WkrFuss.vue, nicht im Text (fehlt in den Schriften). „Visszavonás“ (11 Zeichen) wie die
  // Plattformen; „Vissza“ wäre kürzer, hieße aber Zurück und stünde neben „VISSZAÚT“ (Glossar undo) – am Knopf prüfen.
  'wkr.geraet.zurueck': 'Visszavonás',

  'wkr.geraet.zuletzt': 'Legutóbbi',
  'wkr.geraet.entwuerfe': 'Piszkozatok {n}',
  'wkr.geraet.entwurf': 'Piszkozat',
  'wkr.geraet.oeffnen': 'Megnyitás',
  'wkr.geraet.korrigieren': 'Javítás',
  'wkr.geraet.soLassen': 'Marad így',
  'wkr.geraet.rueckgaengig': 'Visszavonás',
  'wkr.geraet.rueckfrage': 'Központi gép: ez a rajt ({nr}) ott másként szerepel ({steht})',
  'wkr.geraet.abgelehnt': 'Rajt: {nr} – nincs átvéve: {grund}',
  'wkr.geraet.verworfen': 'A szerver elutasította az üzenetet.',
  'wkr.geraet.stufe.uebernommen': 'átvéve',
  'wkr.geraet.stufe.unterwegs': 'úton',
  // Kurz (englisch „query“, Grenze 11): „kérdés“ statt „visszakérdezés“ (14).
  'wkr.geraet.stufe.rueckfrage': 'kérdés',
  'wkr.geraet.stufe.abgelehnt': 'elutasítva',
  'wkr.geraet.stufe.vorschlag': 'javaslat',
  'wkr.geraet.verwaist': 'Rajt: {nr} – már nincs a sorrendben (hátrasorolva). Megtartja a piszkozatot?',
  'wkr.geraet.behalten': 'Megtartás',
  'wkr.geraet.verwerfen': 'Elvetés',

  'wkr.geraet.korrektur.titel': 'Rajt javítása: {nr}',
  'wkr.geraet.korrektur.vorschlagTitel': 'Rajt javítása: {nr} – már csak javaslatként',
  'wkr.geraet.korrektur.abschicken': 'Javítás küldése',
  'wkr.geraet.korrektur.vorschlag': 'Küldés javaslatként',
  'wkr.geraet.korrektur.abbrechen': 'Javítás megszakítása',
  'wkr.geraet.korrektur.frage': 'Javítja ezt a rajtot: {nr}?',
  'wkr.geraet.korrektur.frageVorschlag': 'Rajt: {nr} – elküldi a javítást javaslatként?',

  'wkr.geraet.mehr': 'Továbbiak …',
  'wkr.geraet.mehr.zu': 'Kevesebb',
  'wkr.geraet.bemerkung': 'Megjegyzés',
  'wkr.geraet.pausieren': 'Szünet (papír)',
  // „Sign off“ = kijelentkezés (das Gerät meldet sich ab), nie „visszalépés“ (ein Starter zieht zurück, Glossar withdraw).
  'wkr.geraet.abmelden': 'Kijelentkezés',
  'wkr.geraet.abmelden.frage': 'Kijelentkezik erről a listáról?',
  'wkr.geraet.abmelden.text':
    'Mostantól a papírlap érvényes; a lista lekerül erről az eszközről. A központi gép látja, melyik rajttól, és újra kioszthatja.',
  'wkr.geraet.weiter': 'Folytatás digitálisan',

  'wkr.geraet.ruhe.warte': 'Kapcsolódás a központi géphez …',
  'wkr.geraet.ruhe.warte.lange':
    'Tovább tart? Az „Újracsatlakozás” újratölti az oldalt – a piszkozatok és az elküldött bejegyzések megmaradnak.',
  'wkr.geraet.neuVerbinden': 'Újracsatlakozás',
  'wkr.geraet.ruhe.leer': 'Nincs csónak a pályán.',
  'wkr.geraet.ruhe.naechster': 'Következő rajt: {nr} ({klasse})',
  'wkr.geraet.ruhe.pausiert': 'Szüneteltetve – a papírlap érvényes',
  'wkr.geraet.ruhe.abgemeldet': 'Kijelentkezve – a papírlap érvényes',
  'wkr.geraet.ruhe.papier': 'A központi gép papírra állította ezt a listát.',
  'wkr.geraet.ruhe.papier.hint': 'Kérjük, a papírlapon rögzítsen – itt nincs mit koppintani.',
  'wkr.geraet.ruhe.abgeschlossen': '{punkt}: lezárva ✓',
  'wkr.geraet.ruhe.abgeschlossen.hint': 'A javítások már csak javaslatként jutnak el a központi géphez.',
  'wkr.geraet.ruhe.entfaellt': '{liste}: elmarad ({klasse})',
  'wkr.geraet.ruhe.spaeter': 'Ehhez a listához még nincs beviteli felület – kérjük, a papírlapon rögzítsen.',
  // „Withdrawn“ = die Liste wurde dem Gerät entzogen (elvéve), kein Rücktritt eines Starters (visszalépés).
  'wkr.geraet.ruhe.entzogen': 'Lista elvéve – ez az eszköz már nem rögzít.',
  'wkr.geraet.ruhe.abmeldung': 'Kijelentkezve: {liste} – a papírlap érvényes.',
  'wkr.geraet.ruhe.abmeldung.hint': 'Újra digitális rögzítés: a központi gépen ossza ki újra a listát ennek az eszköznek.',
  'wkr.geraet.ruhe.abmeldung.zuletzt': 'Innen utoljára elküldve:',
  'wkr.geraet.ruhe.entzogen.entwuerfe': 'El nem küldött piszkozatok – kérjük, vigye át őket a papírlapra:',
  'wkr.geraet.ruhe.keineListe': 'Ehhez az eszközhöz nincs lista rendelve.',
  // --- W3.4: Továbbiak (Abschluss, Ansicht, Sprache, Probe), Liste abschließen, Probe, Übung ---
  'wkr.geraet.ansicht': 'Megjelenés',
  // Wie theme.mode.auto (allgemein.ts) „Az eszköz szerint“ – dieselbe Wahl, dasselbe Wort.
  'wkr.geraet.ansicht.geraet': 'Az eszköz szerint',
  'wkr.geraet.ansicht.sonne': 'Napfény',
  // Wie theme.mode.light/dark (allgemein.ts): Világos/Sötét.
  'wkr.geraet.ansicht.hell': 'Világos',
  'wkr.geraet.ansicht.dunkel': 'Sötét',
  'wkr.geraet.ansicht.links': 'Balkezes',
  // Die Namen der Sprachen stehen nicht im Katalog: Eigennamen aus i18n/sprachen.ts sprachName (A-20, 28.11.2026).
  'wkr.geraet.sprache': 'Nyelv',
  // Scheibe A7, SG6 (28.11.2026): Der Satz nennt den Grund für genau die gewählte Sprache.
  'wkr.geraet.sprache.nurBedien': 'A kódok és a címek a lista nyelvén maradnak – a szabályzatban ezen a nyelven nincsenek meg.',
  // Prüfbefund 28.11.2026 (WKR_ANNAHMEN SG3): Liste aus einem eigenen Aufbau (összeállítás) – nur Codes und
  // Disq.-Texte wechseln.
  'wkr.geraet.sprache.eigeneKoepfe':
    'Saját összeállítás: a lista neve, az oszlop- és bójafejlécek a lista nyelvén maradnak, csak a kódok és a kizárások szövegei változnak.',
  'wkr.geraet.probe': 'Próba',
  'wkr.geraet.uebung.ende': 'Gyakorlás elhagyása',
  // Übung: andere Klasse vorziehen (Nutzer 22.11.2026, R7-45, WKR_ANNAHMEN Y4).
  'wkr.geraet.uebung.vorziehen': 'Kategória előrehozása',
  'wkr.geraet.uebung.vorziehenHint': 'A következő rajt ebből a kategóriából jön, utána a szokásos sorrend folytatódik.',
  // Kurz (englisch „End practice“, Grenze 18): „Gyakorlás befejezése“ wäre 20.
  'wkr.geraet.uebung.beenden': 'Gyakorlás vége',
  'wkr.geraet.uebung.erklaerung.titel': 'Így zajlik a gyakorlás',
  'wkr.geraet.uebung.erklaerung':
    'Rajtok: 1–{n}, név nélkül, a szabályzat kategóriáiban. A rajtok egyenként érkeznek, ahogy a rajtengedély mutatja őket. A visszaigazolás röviddel a küldés után jön, időnként egy visszakérdezés is. Semmi sem jut el a központi géphez.',

  'wkr.geraet.abschluss': 'Lista lezárása',
  'wkr.geraet.abschluss.titel': '{liste} · {punkt} lezárása',
  // Deutsch „Nur dein Teil“ – ungarisch förmlich ohne „Ön“ (glossar stil.anrede).
  'wkr.geraet.abschluss.teil': 'Csak a saját része: {teil}',
  'wkr.geraet.abschluss.abgeschickt': '{n} elküldve',
  'wkr.geraet.abschluss.offen': '{n} függőben: {nrs}',
  'wkr.geraet.abschluss.x': '{n} X: {nrs}',
  // 24.11.2026 (WKR_ANNAHMEN NG1): „Did not start · Disq. X“ unter „Továbbiak“ – der Regelwerkstext von X
  // (uim-2026.yaml); „nem rajtolt“ ist der feste Vermerk (Glossar did_not_start). `text`: so stehen Zuletzt, Korrektur
  // und Prüfansicht da.
  'wkr.geraet.nichtGestartet': 'Nem rajtolt · kiz. X',
  'wkr.geraet.nichtGestartet.frage': '{nr} nem rajtolt?',
  'wkr.geraet.nichtGestartet.hint':
    'Az eszköz ennek a lapnak a kizárás oszlopába X-et (nem rajtolt) rögzít – semmi mást. A rajt ezzel ebben a kísérletben minden lapon és az eredményekben elmarad.',
  'wkr.geraet.nichtGestartet.text': 'nem rajtolt (kiz. X)',
  'wkr.geraet.abschluss.leer': '{punkt}: még nincs saját sora.',
  'wkr.geraet.name': 'Név (versenybíró)',
  'wkr.geraet.name.einteilung': 'A rendezvény versenybírói beosztásából. Itt módosítható, ha valaki más vezeti ezt a lapot.',
  'wkr.geraet.name.abweichend': 'Ezen az eszközön módosítva – a beosztásban ez áll: {name}. A központi gép látja az eltérést.',
  'wkr.geraet.name.eigen': 'Ezen az eszközön rögzítve – a rendezvényben senki sincs beosztva.',
  'wkr.geraet.name.ohne': 'A rendezvényben senki sincs beosztva. A nevet a lap lezárásakor kéri a program, vagy itt rögzítheti.',
  'wkr.geraet.name.setzen': 'Név átvétele',
  'wkr.geraet.name.zurueck': 'Beosztás szerint',
  'wkr.geraet.abschluss.name': 'A versenybíró neve',
  'wkr.geraet.abschluss.namePflicht': 'Kérjük, adja meg a nevet – ez számít aláírásnak.',
  'wkr.geraet.abschluss.rest': 'A többi papíron',
  'wkr.geraet.abschluss.rest.hint': 'A függőben lévő rajtok a papírlapon vannak.',
  'wkr.geraet.abschluss.restPflicht':
    'Még vannak függőben lévő rajtok – jelölje be „A többi papíron” lehetőséget, különben a lista nem zárható le.',
  'wkr.geraet.abschluss.unterwegs': 'Lezárás folyamatban …',
  'wkr.geraet.abschluss.angenommen': '{punkt}: lezárva ✓',
  'wkr.geraet.abschluss.abgelehnt': 'Nincs lezárva: {grund}',
  'wkr.geraet.abschluss.zurueck': 'Vissza a felülethez',
  'wkr.geraet.abschluss.band': '{punkt}: vége – lezárja a listát?',
  // Nutzer 21.11.2026 (W3-40, AM10): Das Band nennt den Zweck; „Továbbiak → Lista lezárása“ entfiel.
  'wkr.geraet.abschluss.zweck':
    'Aláírás – {punkt}: ennek a kísérletnek minden kategóriája ezen a listán; a lapon lévő aláírást helyettesíti.',
  // R6-10: Rückfrage, solange der Lauf noch läuft.
  'wkr.geraet.abschluss.laeuft.titel': '{punkt}: még tart',
  'wkr.geraet.abschluss.laeuft': '{punkt}: még tart ({was}) – mégis lezárja?',
  'wkr.geraet.abschluss.laeuft.unterwegs': '{nrs} a pályán',
  'wkr.geraet.abschluss.laeuft.offen': 'még {n} rajt következik | még {n} rajt következik',
  'wkr.geraet.abschluss.laeuft.ja': 'Lezárás így is',
  'wkr.geraet.abschluss.laeuft.nein': 'Várakozás',
  // Parcours-Ampel in der Starterkarte (Nutzer 21.11.2026, P-03, AM9).
  'wkr.geraet.ampel.gruen': 'rajt szabad',
  'wkr.geraet.ampel.rot': 'a versenypályán',
  'wkr.geraet.ampel.frei': 'mind kész',
  // Ordnungszahl vorn wie „1. kísérlet“ (glossar stil.ordnungszahlen, Glossar attempt).
  'wkr.geraet.punkt.lauf': '{n}. kísérlet',

  'wkr.geraet.probe.band': 'Próba – nem küld semmit',
  'wkr.geraet.probe.bandFertig': 'Próba befejezve',
  'wkr.geraet.probe.ende': 'Mostantól küld: minden rajt, amelyet a rajtengedély mutat, itt jelenik meg.',
  'wkr.geraet.probe.endeUebung': 'Tovább a gyakorlással: minden gyakorló rajt itt jelenik meg – nem küld semmit.',
  'wkr.geraet.probe.wiederholen': 'Próba megismétlése',
  'wkr.geraet.probe.titel': 'Próba',
  'wkr.geraet.probe.ueberspringen': 'Kihagyás',
  // Wie „2/3. oldal“ (Glossar page): „2/5. lépés“.
  'wkr.geraet.probe.schritt': '{i}/{n}. lépés:',
  'wkr.geraet.probe.code': 'Koppintson a kódra: {code}.',
  'wkr.geraet.probe.zurueck': 'Koppintson: „{knopf}”.',
  'wkr.geraet.probe.haupt': 'Koppintson: „{knopf}” – a felület továbblép.',
  'wkr.geraet.probe.x': 'Koppintson kétszer az X-re, majd: „{knopf}”.',
  'wkr.geraet.probe.warte':
    'Így lép tovább a felület: a szám egy pillanatig marad, aztán villan – 1 s-ig nem fogad el bevitelt.',
  'wkr.geraet.probe.fertig': 'A próba kész.',
  // Nicht „Indulás“ – das ist Ablegen am Steg (Glossar leaving).
  'wkr.geraet.probe.los': 'Kezdés',

  // Wahl der Übung: spricht die Oberflächensprache (t()).
  // Kurz (englisch „Practise offline“, Grenze 24): „Gyakorlás kapcsolat nélkül“ wäre 26.
  'wkr.geraet.uebung.titel': 'Gyakorlás hálózat nélkül',
  'wkr.geraet.uebung.hint': 'Kitalált rajtok, semmi sem jut el a központi géphez. Csak a megjelenés beállításai mentődnek.',
  'wkr.geraet.uebung.regelwerk': 'Szabályzat',
  'wkr.geraet.uebung.dm': 'DM-szabályzat',
  'wkr.geraet.uebung.uim': 'UIM 960. szabály',
  'wkr.geraet.uebung.liste': 'Lista',
  'wkr.geraet.uebung.steg': 'Stég',
  'wkr.geraet.uebung.stegAb': 'Stég – csak indulás',
  'wkr.geraet.uebung.stegAn': 'Stég – csak kikötés',
  'wkr.geraet.uebung.tor5': '5. kapu',
  'wkr.geraet.uebung.mueb': 'Ember a vízben',
  'wkr.geraet.uebung.vorsteg': 'Stégbejáró',
  'wkr.geraet.uebung.start': 'Gyakorlás indítása',
  'wkr.geraet.uebung.link': 'Gyakorlás hálózat nélkül',
  'wkr.geraet.uebung.koppeln': 'Eszköz párosítása',
  // W4.2 Bojen-Maske (21.11.2026, Plan docs/plan-wkr-w4.md §5): Spaltenköpfe wie auf dem Bogen kommen aus der Sicht,
  // hier nur Bedientexte. Hin/Rück = ODAÚT/VISSZAÚT (Glossar outward/return_run), groß wie im Englischen.
  'wkr.geraet.bojen.weg': 'Irány',
  'wkr.geraet.bojen.hinweg': 'ODAÚT',
  'wkr.geraet.bojen.rueckweg': 'VISSZAÚT',
  'wkr.geraet.bojen.gesetzt': '✔ {punkte}',
  'wkr.geraet.bojen.zaehler': '{n}× = {punkte}',
  'wkr.geraet.bojen.zaehlerLeer': '0×',
  'wkr.geraet.bojen.max': 'legfeljebb {n}×',
  'wkr.geraet.bojen.beruehrt': 'Érintve',
  'wkr.geraet.bojen.durchfahrt': '2. áthaladás (gyorskör)',
  'wkr.geraet.bojen.durchfahrtKurz': '(2. áthaladás)',
  'wkr.geraet.bojen.klassenWechsel': 'Figyelem, kategóriaváltás! {klasse}',
  // {halt} ist der Zeilenkopf der Bojen-Maske („1. kapu“), {knopf} der Knopf darin – ohne Artikel davor, weil er
  // „a“ oder „az“ verlangte (glossar stil.platzhalter).
  'wkr.geraet.probe.boje': 'Koppintson „{halt}” sorában erre a gombra: „{knopf}”.',
  'wkr.geraet.probe.bojeZaehler': 'Koppintson „{halt}” sorában kétszer erre: „{knopf}” – ez 2 érintésnek számít ({punkte}).',
  'wkr.geraet.probe.bojeRueckweg': 'Koppintson: „{knopf}” – ott vannak a visszaút bójái.',
  // Wie der Hauptknopf „Küldés · …“ (abschicken).
  'wkr.geraet.probe.bojeAbschicken': 'Küldés',
  // „Kész“ wie bojen.disqFertig.
  'wkr.geraet.probe.bojeDisq':
    'Koppintson „{halt}” sorában erre: „{boje}” (érintés). Aztán „{knopf}”, és válassza: „{halt}” „{boje}” – vagy tartsa lenyomva: „{boje}”. Kétszer „{code}”, aztán „Kész” – a pontok megmaradnak, a betű hozzáadódik.',
  'wkr.geraet.bojen.disqModus': 'Kizárás a bójánál …',
  'wkr.geraet.bojen.disqTitel': 'Kizárás – {boje}',
  'wkr.geraet.bojen.disqHint':
    'Rajtszám: {nr} – ennél a bójánál a pontok megmaradnak, a betűk hozzáadódnak. Több is választható – utána „Kész”.',
  // Mehrfachwahl an einer Boje (BZ7, 22.11.2026 – R7-14): „Kész“ schließt die Wahl und zeigt wieder die Bojen.
  'wkr.geraet.bojen.disqFertig': 'Kész',
  'wkr.geraet.bojen.disqFertigMit': 'Kész · {codes}',
  'wkr.geraet.bojen.disqOrt': 'Kizárás – melyik bójánál?',
  // Der Satz zitiert bojen.disqKeineBoje wörtlich.
  'wkr.geraet.bojen.disqOrtText':
    'Rajtszám: {nr} – hol történt a versenyző kizárása? Hely nélkül: „Nincs bója / teljes versenypálya”.',
  'wkr.geraet.bojen.disqKeineBoje': 'Nincs bója / teljes versenypálya',
  // Nutzer 24.11.2026: „← Zurück“ statt „← Andere Stelle“.
  'wkr.geraet.bojen.disqOrtZurueck': '← Vissza',
  'wkr.geraet.bojen.disqGesetzt': 'Kiz. {code}',
  // Reiter Hin/Rück: das ganze Wort (passt in die Grenze), nie „Vissza“ allein – das ist der Zurück-Knopf daneben.
  'wkr.geraet.bojen.hin': 'Odaút',
  'wkr.geraet.bojen.rueck': 'Visszaút',
  'wkr.geraet.bojen.ansicht': 'Bóják',
  'wkr.geraet.bojen.ansicht.gedreht': 'Visszaút fordítva',
  'wkr.geraet.bojen.ansicht.gedreht.text':
    'Odaút és visszaút ugyanabban a sorrendben: minden kapu, illetve bója mindkét fülön ugyanott van.',
  'wkr.geraet.bojen.ansicht.fahrt': 'Haladási sorrend',
  // „fordulópont“ = Wende; „forduló“ allein ist im Glossar der Lauf (heat).
  'wkr.geraet.bojen.ansicht.fahrt.text': 'Mindkét fül úgy, ahogy a csónak halad: a visszaút a fordulóponttól a célig.',
  'wkr.geraet.bojen.ansicht.untereinander': 'Mind egy listában',
  'wkr.geraet.bojen.ansicht.untereinander.text': 'Egy fül váltó nélkül: odaút és visszaút egymás alatt, ahogy a csónak halad.',
  'wkr.geraet.uebung.liste.gate135': '1/3/5. kapu',
  'wkr.geraet.uebung.liste.knoten': 'Csomók (az asztalnál)',
  'wkr.geraet.uebung.liste.zeit': 'Idő (időmérés)',
  'wkr.geraet.uebung.liste.gate245': '2/4/5. kapu',
  'wkr.geraet.uebung.liste.parcoursms': 'Versenypálya rajttal és céllal',
  // Racecourse mit Buchstaben-Kennung als Zusammensetzung mit Bindestrich (glossar stil.ordnungszahlen).
  'wkr.geraet.uebung.liste.parallel': 'Párhuzamos szlalom, A-versenypálya',
  // W5.1 Pad-Rahmen und Maskenwahl (22.11.2026, Plan docs/plan-wkr-w5.md §4)
  'wkr.geraet.seite': 'Várólista és bejegyzések',
  'wkr.geraet.seite.schlange': 'Várólista',
  'wkr.geraet.seite.aktiv': 'aktív',
  'wkr.geraet.seite.eintraege': 'Bejegyzések – ez lesz elküldve',
  'wkr.geraet.seite.punkte': '{n} pont',
  // PD5: Band beim Wechsel des Laufs („23 · 2. KÍSÉRLET“), Ordnungszahl vorn wie „1. kísérlet“.
  'wkr.geraet.attempt': '{nr} · {n}. KÍSÉRLET',
  'wkr.geraet.maske': 'Felület',
  'wkr.geraet.maske.knoepfe': 'Gombok',
  'wkr.geraet.maske.bild': 'Kép',
  'wkr.geraet.maske.text': 'Táblázat',
  'wkr.geraet.maske.folgt': '{maske} – hamarosan',
  // W5.5 (22.11.2026): Maske „Táblázat“ für Geübte (WkrTabelle, TB1–TB5).
  'wkr.geraet.maske.nurPad': '{maske} (csak tableten)',
  // Spaltenkopf der Startnummer wie auf ungarischen Ergebnislisten (Glossar race_number „rsz.“).
  'wkr.geraet.tabelle.nr': 'Rsz.',
  'wkr.geraet.tabelle.stand': 'Állapot',
  'wkr.geraet.tabelle.tasten': 'Tab/Enter: következő cella · Enter az utolsó cellában: küldés',
  'wkr.geraet.tabelle.tastenKorrektur': 'Javítás: Enter az utolsó cellában rákérdez: „régi → új” · Esc: mégse',
  // Kurz (englisch „check {n} cells“, Grenze 22): „ellenőrzendő“ = zu prüfen; nach der Zahl Einzahl, beide Formen gleich.
  'wkr.geraet.tabelle.fehlerZahl': '{n} cella ellenőrzendő | {n} cella ellenőrzendő',
  'wkr.geraet.tabelle.fehler.zeichen-fremd': 'A karakter itt nem érvényes',
  'wkr.geraet.tabelle.fehler.code-unbekannt': 'Nem ennek a lapnak a büntetőkódja',
  'wkr.geraet.tabelle.fehler.boje-punkte': 'A pontok nem stimmelnek (érintésenként 5)',
  'wkr.geraet.tabelle.fehler.zeit-unlesbar': 'Az idő nem olvasható',
  'wkr.geraet.tabelle.fehler.zu-lang': 'Túl hosszú',
  'wkr.geraet.tabelle.fehler.nicht-darstellbar': 'Így nem lehetséges (betű kétszer vagy rossz oszlop)',
  'wkr.geraet.tabelle.fehler.code-zu-oft': 'Túl sokszor – ez a büntetés egy kísérletben nem fordulhat elő ennyiszer',
  // „attempt“ meint hier den nächsten Anlauf an demselben Fehler (deutsch „Versuch“), nicht den Lauf – „kísérlet“ trägt
  // beides wie „elemenként a 2. és 3. kísérlet“ (Glossar attempt, Hinweis).
  'wkr.geraet.tabelle.fehler.code-danach': 'Túl sokszor – a következő kísérlet kizárás (Kiz. oszlop)',
  'wkr.geraet.maske.fest': 'A központi gép határozta meg.',
  // W5.2 Maske „Kép“ (22.11.2026, Plan docs/plan-wkr-w5.md §5)
  'wkr.geraet.bild': 'A versenypálya képe – {klasse}',
  'wkr.geraet.bild.racecourse': '{rc}-versenypálya',
  'wkr.geraet.bild.startZiel': 'Rajt/cél',
  'wkr.geraet.bild.weg': 'Menet',
  'wkr.geraet.bild.hin': 'ODAÚT',
  'wkr.geraet.bild.rueck': 'VISSZAÚT',
  'wkr.geraet.bild.rueck2': 'VISSZAÚT 2 · gyorskör',
  'wkr.geraet.bild.ersatz': 'A lista bójái',
  // Namensnennung unter der Parcours-Zeichnung auf dem Gerät (Prüfbefund 22.11.2026, CC BY-NC-SA 4.0 Abschnitt 3(a))
  'wkr.geraet.nachweis':
    'Rajz: {urheber}, az Alcatraz számára átdolgozva (elforgatva, halványítva, jelölve). Forrás: {quelle} (változat: {commit}).',
  'wkr.geraet.nachweis.lizenz': 'Licenc: {lizenz}',
  'wkr.geraet.bild.disqTippe': 'Rajtszám: {nr} – koppintson a képen arra a bójára, amelynél a versenyzőt kizárták.',
  'wkr.geraet.bild.disqAbbrechen': 'Mégse',
  'wkr.geraet.bild.schalter': '✔ {punkte}',
  'wkr.geraet.bild.zaehler': '{n}×',
  // Lage der Zeichnung unter „Továbbiak → Megjelenés“ (Nutzer 24.11.2026, BL1): seit 26.11.2026 (R11-13, BL7) auch die
  // Klassen nach Start/Ziel (nicht mehr nach dem Steg); der Satz nennt, wo die Wende liegt. Klassen „Rajt/cél …“,
  // Parallelslalom kurz „Rajt …“: bestätigt 27.11.2026 (R12-18 (1)). „helyzet“ = Lage, nicht „pozíció“ (Position eines
  // WKR, Glossar position).
  'wkr.geraet.bild.lage': 'A rajz helyzete',
  'wkr.geraet.bild.lage.klasse.links': 'Rajt/cél balra',
  'wkr.geraet.bild.lage.klasse.oben': 'Rajt/cél fent',
  'wkr.geraet.bild.lage.klasse.rechts': 'Rajt/cél jobbra',
  'wkr.geraet.bild.lage.klasse.unten': 'Rajt/cél lent',
  'wkr.geraet.bild.lage.klasse.links.text': 'Rajt/cél balra, az 5. kapu jobbra.',
  'wkr.geraet.bild.lage.klasse.oben.text': 'Rajt/cél fent, az 5. kapu lent.',
  'wkr.geraet.bild.lage.klasse.rechts.text': 'Rajt/cél jobbra, az 5. kapu balra.',
  'wkr.geraet.bild.lage.klasse.unten.text': 'Rajt/cél lent, az 5. kapu fent.',
  'wkr.geraet.bild.lage.parallel.links': 'Rajt balra',
  'wkr.geraet.bild.lage.parallel.oben': 'Rajt fent',
  'wkr.geraet.bild.lage.parallel.rechts': 'Rajt jobbra',
  'wkr.geraet.bild.lage.parallel.unten': 'Rajt lent',
  'wkr.geraet.bild.lage.parallel.links.text': 'Rajt/cél balra, az 5. bója jobbra.',
  'wkr.geraet.bild.lage.parallel.oben.text': 'Rajt/cél fent, az 5. bója lent.',
  'wkr.geraet.bild.lage.parallel.rechts.text': 'Rajt/cél jobbra, az 5. bója balra.',
  'wkr.geraet.bild.lage.parallel.unten.text': 'Rajt/cél lent, az 5. bója fent.',
  // Prüfbefund 24.11.2026 (BL1): „Automatikus“ = keine eigene Wahl, die Zeichnung liegt wie auf dem Bogen, soweit der
  // Platz es zulässt (wkr/bild.ts wirksameDrehung).
  'wkr.geraet.bild.lage.auto': 'Automatikus',
  'wkr.geraet.bild.lage.vorgabe':
    'Automatikus: a rajz úgy áll, mint a lapon, amennyire a hely engedi. Más helyzet ezen az eszközön erre a listára érvényes.',
  'wkr.geraet.probe.bild': 'Koppintson a képen erre a bójára: „{halt}” – „{knopf}”.',
  'wkr.geraet.uebung.maske': 'Felület',
  // W5.3 Knoten-Prüfliste am Tisch (22.11.2026, KN7/KN8)
  'wkr.geraet.ziffern.loeschen': 'Utolsó számjegy törlése',
  'wkr.geraet.pruef.nr': 'Rsz.',
  'wkr.geraet.pruef.offen': 'függőben {n} / {m}',
  'wkr.geraet.pruef.tippen': 'Írja be a rajtszámot',
  'wkr.geraet.pruef.unbekannt': '{nr} nincs ezen a listán.',
  'wkr.geraet.pruef.korrektur': '{nr}: ezt már elküldte – ez most javítás.',
  'wkr.geraet.pruef.erledigt':
    '{nr} már rögzítve van. Ettől még elküldheti – eltérés esetén a központi gép rákérdez.',
  'wkr.geraet.pruef.letzte': 'Utolsó: {nr} {stand}',
  'wkr.geraet.pruef.richtig': 'helyes',
  'wkr.geraet.pruef.falsch': 'hibás · {n}',
  // KN9–KN11 (Nutzer 22.11.2026, R8-27/R8-31/R8-32): Vorschlag, „Mind helyes“, Rückfrage bei erfasster Nummer
  'wkr.geraet.pruef.vorschlag': 'Következő: {nr} ({klasse})',
  'wkr.geraet.pruef.alleRichtig': '✓ Mind helyes',
  'wkr.geraet.pruef.restRichtig': '✓ A többi helyes · Σ {n}',
  'wkr.geraet.pruef.frage': '{nr} már rögzítve van – javítja?',
  'wkr.geraet.pruef.frageJa': 'Igen, javítás',
  'wkr.geraet.pruef.frageNein': 'Nem',
  'wkr.geraet.pruef.frageOffen': 'Előbb válasszon: Igen vagy Nem',
  'wkr.geraet.pruef.abschicken': 'Küldés · Σ {n}',
  'wkr.geraet.pruef.korrigieren': 'Javítás küldése · Σ {n}',
  'wkr.geraet.pruef.offene': 'Függőben ({n})',
  'wkr.geraet.pruef.abgeschlossen': 'Lista lezárva',
  // W5.4 Zeit-Listen mit Ziffernblock (22.11.2026, WKR_ANNAHMEN ZT1–ZT4): Taste mit dem Dezimalzeichen der Sprache
  // (ungarisch Komma, SPRACHDATEN.hu.dezimal).
  'wkr.geraet.zeit.felder': 'Időmezők',
  'wkr.geraet.zeit.komma': 'Tizedesvessző',
  'wkr.geraet.zeit.deutung': '= {min} min {sek} s',
  'wkr.geraet.zeit.deutungSek': '= {sek} s',
  'wkr.geraet.zeit.unlesbar': 'így nem olvasható',
  'wkr.geraet.zeit.getippt': '(beírva: {text})',
  // Nach der Zahl Einzahl – beide Formen gleich (glossar stil.zahlformen).
  'wkr.geraet.zeit.nochOffen': 'még {n} idő hiányzik | még {n} idő hiányzik',
  'wkr.geraet.zeit.abschicken': 'Idők küldése ✓',
  'wkr.geraet.keineZeit.kurz': 'nincs idő',
  'wkr.geraet.keineZeit.knopf': 'Nincs idő: „{feld}” …',
  'wkr.geraet.keineZeit.frage': 'Miért nincs idő: „{feld}”?',
  'wkr.geraet.keineZeit.stand': '{feld}: nincs idő – {grund}',
  'wkr.geraet.keineZeit.aufheben': 'Visszavonás',
  'wkr.geraet.keineZeit.grund.anlage': 'az időmérő rendszer kiesett',
  'wkr.geraet.keineZeit.grund.nichtImZiel': 'nem ért célba',
  'wkr.geraet.keineZeit.grund.anderes': 'más ok',
  'wkr.geraet.probe.zeit': 'Mező: „{feld}” – írja be: {zeit}. Alatta látszik, hogyan olvassa a központi gép.',
  // Mit dem Dezimalzeichen der Sprache (Komma), wie die Taste es schreibt.
  'wkr.geraet.probe.zeitWert': '83,45',
  'wkr.geraet.probe.zeitRest':
    'A számbillentyűzet a következő mezőre ugrott. A további idők nem kötelezők – próbaként írjon be ide egy időt, vagy válassza ezt: „{knopf}”.',
} as const satisfies Record<keyof typeof de, string>
