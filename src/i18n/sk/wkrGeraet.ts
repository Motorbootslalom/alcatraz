import type de from '../de/wkrGeraet'

/**
 * Slowakisch zu de/wkrGeraet.ts – genau dieselben Schlüssel. Die WKR-Maske auf dem Handy (W3.3): Sprache der MASKE
 * (components/wkr/texte.ts useWkrText), nie t(). Begriffe nach UIM Regel 960 über das englische Gegenstück (race
 * official, leaving/mooring am pontoon, pontoon entry, attempt, Disq.), slowakisch nach src/i18n/glossar/sk.yaml:
 * rozhodca, odchod/pristátie, mólo, nástup na mólo, pokus (nie „jazda“), diskv. (nie „disk.“), dráha (racecourse)
 * gegenüber trať (course) – wie im Englischen getrennt –, bránka, bója, trieda, riadiaci počítač (Bedienrechner,
 * „operator’s computer“), povolenie štartu, formulár (Maske), skúška (Probe), cvičenie (Übung), koncept (Entwurf),
 * hárok (Bogen). Knöpfe im Infinitiv, Sätze förmlich (vykanie, klein „vy/vaša“), „prosím“ zwischen Kommas.
 * „Rückgängig“ heißt „Vrátiť“, nie „Späť“ – „SPÄŤ“ ist der Rückweg auf derselben Maske (Glossar return_run/undo).
 * „Abmelden“ des Geräts heißt „odpojiť sa“, nie „odhlásiť“ – das ist das Abmelden eines Starters (Glossar withdraw);
 * darum heißt „getrennt“ (Verbindung) „bez spojenia“, nicht „odpojené“.
 * Wo `{punkt}` oder `{liste}` vorn steht, folgt ein Doppelpunkt statt eines gebeugten Verbs: Der Titel kann „1. pokus“
 * (männlich) oder ein anderer Punkt sein. Maschinell übersetzt, noch zu bestätigen (Plan Sprachen 28.11.2026, SP-12).
 */
export default {
  'wkr.geraet.uebung': 'CVIČENIE',
  'wkr.geraet.listen': 'Zoznamy tohto zariadenia',
  'wkr.geraet.reiter.freigabe': 'Povolenie štartu',
  'wkr.geraet.verbindung.ja': 'pripojené',
  // „bez spojenia“ statt „odpojené“: „Odpojiť sa“ ist das Abmelden von der Liste (siehe Kopf).
  'wkr.geraet.verbindung.nein': 'bez spojenia',
  // Feldtest 21.11.2026 (N11): in den ersten Sekunden nach dem Öffnen/Neuladen neutral statt rot.
  'wkr.geraet.verbindung.aufbau': 'pripája sa …',
  'wkr.geraet.verbindung.uebung': 'bez siete (cvičenie)',
  'wkr.geraet.wartend.titel':
    '{n} riadok čaká na potvrdenie | {n} riadky čakajú na potvrdenie | {n} riadkov čaká na potvrdenie',
  'wkr.geraet.getrennt':
    'Bez spojenia – zadávajte ďalej, {n} riadok čaká | Bez spojenia – zadávajte ďalej, {n} riadky čakajú | Bez spojenia – zadávajte ďalej, {n} riadkov čaká',
  'wkr.geraet.getrennt.seit':
    'Bez spojenia už {min} min – zadávajte ďalej, {n} riadok čaká | Bez spojenia už {min} min – zadávajte ďalej, {n} riadky čakajú | Bez spojenia už {min} min – zadávajte ďalej, {n} riadkov čaká',
  // N12: ohne wartende Zeile keine „0 riadkov čaká“.
  'wkr.geraet.getrennt.ohne': 'Bez spojenia – zadávajte ďalej',
  'wkr.geraet.getrennt.seitOhne': 'Bez spojenia už {min} min – zadávajte ďalej',
  'wkr.geraet.getrennt.papier': 'Dlhší výpadok? Papierový hárok od č. {nr}',
  'wkr.geraet.ohneQuittung': 'Bez potvrdenia – skontrolujte spojenie',
  // N13 (Feldtest 21.11.2026): mit Knopf „Otvoriť 601“ – vorher kam man von der Meldung nicht in den Start.
  'wkr.geraet.hinweis.pruefen': 'Obsluha žiada: skontrolujte štart {nr}',
  'wkr.geraet.hinweis.oeffnen': 'Otvoriť {nr}',
  'wkr.geraet.hinweis.papier': 'Obsluha: od č. {nr} platí papierový hárok',
  'wkr.geraet.hinweis.unterbrochen': 'Obsluha: spojenie bolo prerušené – skontrolujte, prosím, od č. {nr}',
  'wkr.geraet.hinweis.weiter-digital': 'Obsluha: tento zoznam opäť pokračuje digitálne',
  // Quittung eines Hinweises: „Rozumiem“ wie „Got it“ slowakischer Oberflächen („Videné“ läse sich wie ein Zustand).
  'wkr.geraet.gesehen': 'Rozumiem',

  'wkr.geraet.boot': 'Čln {boot}',
  // Regel 960 Pkt. 3.7 „extra weight“ (24.11.2026, WKR_ANNAHMEN AG3): kurz neben der Startnummer „Záťaž“ (Kurzform
  // des Glossars für vyrovnávacia záťaž), das ganze Wort als Tooltip.
  'wkr.geraet.ausgleich.kg': 'Záťaž {kg} kg',
  'wkr.geraet.ausgleich.kein': 'bez záťaže',
  'wkr.geraet.ausgleich.fehlt': 'Záťaž: chýba váženie',
  'wkr.geraet.ausgleich.wort': 'Vyrovnávacia záťaž',
  // Co-Piloten am Steg (27.11.2026, WKR_ANNAHMEN CP5/CP6): Regel 960 Pkt. 2 „co-driver“ = spolujazdec; Klammer wie auf
  // der Liste „Ausgleichsgewichte“ (lists.coPilot.*); „Náhradník“ kurz, das ganze Wort als Tooltip.
  'wkr.geraet.coPilot.haupt': 'Spolujazdec {name}',
  'wkr.geraet.coPilot.ersatz': 'Náhradník {name}',
  'wkr.geraet.coPilot.ersatzWort': 'Náhradný spolujazdec',
  'wkr.geraet.coPilot.ag': '(+{kg} kg)',
  'wkr.geraet.coPilot.fehlt': '(neodvážený)',
  'wkr.geraet.gesendet': 'odoslané',
  'wkr.geraet.gesendetNr': 'Štart {nr} odoslaný',
  'wkr.geraet.geschaetzt': 'odhad (bez spojenia)',
  'wkr.geraet.vorab': 'ešte nezobrazené',
  'wkr.geraet.ausserDerReihe': 'mimo poradia',

  // Feldtest 21.11.2026, Befund 3: „Nr.“ war unklar – darum das ganze Wort.
  'wkr.geraet.suche': 'Iné štartové číslo …',
  'wkr.geraet.sucheZu': 'Iné štartové číslo – zavrieť',
  'wkr.geraet.sucheOk': 'Tento štart',
  'wkr.geraet.nichtGefunden': 'Č. {nr} nie je v poradí tohto zoznamu.',
  'wkr.geraet.abbrechen': 'Zrušiť',

  // Mit Gedankenstrich: Die Klasse kommt im Nominativ mit eigenem Wort („Trieda Dolphin“), „Dráha triedy …“ verlangte
  // den Genitiv (Probebilder B1, Glossar stil.probebilder (4)). Englisch „racecourse“ = dráha (Glossar).
  'wkr.geraet.parcoursBild': 'Dráha – {klasse}',
  'wkr.geraet.code.aus': 'podľa pravidiel v tejto triede neplatí',
  // Höchstzahl je Code (Nutzer 24.11.2026, WKR_ANNAHMEN CM3/CM4): Zeile im Knopf am Höchstwert.
  'wkr.geraet.code.max': 'najviac {n}×',
  'wkr.geraet.code.danach': 'ďalší = diskv. {disq}',
  'wkr.geraet.code.danachGesetzt': 'Diskv. {disq} zadaná',
  // „pen.“ der englischen Maske (penalty points) = „tr. b.“ (trestné body, wie die Legende: Glossar stil.feste_wendungen).
  'wkr.geraet.punkte': '{n} tr. b.',
  'wkr.geraet.steg.ab': 'Odchod',
  'wkr.geraet.steg.an': 'Pristátie',
  'wkr.geraet.steg.fertig': 'Nič nezostáva',
  'wkr.geraet.steg.offen': 'zostáva {n}',
  'wkr.geraet.disq': 'Diskv.',
  'wkr.geraet.disqKnopf': 'DISKV.',
  // Befund 10 (21.11.2026): Der Umschaltknopf nennt das Ziel – bei offenen Disq.-Buchstaben zurück zu den Fehlern
  // (englisch PENALTY, slowakisch die Mehrzahl von trest nach dem Glossar: zurück zu den Strafen).
  'wkr.geraet.fehlerKnopf': 'TRESTY',
  // N1/N2 (21.11.2026): Overlay nach dem Abschicken, Band ohne Antwort.
  'wkr.geraet.uebertragen.start': 'Štart {nr}',
  'wkr.geraet.uebertragen.laeuft': 'odosiela sa …',
  'wkr.geraet.uebertragen.wartet': 'odoslané – čaká sa na potvrdenie …',
  'wkr.geraet.uebertragen.folgt': 'Štart {nr} odoslaný – potvrdenie príde',
  // N7 (21.11.2026): Bildschirm kann ausgehen. Weg in den Einstellungen wie Android auf Slowakisch.
  'wkr.geraet.wach.titel': 'Obrazovka môže zhasnúť.',
  'wkr.geraet.wach.tipp': 'Predĺžte v telefóne časový limit obrazovky (Nastavenia → Obrazovka → Časový limit obrazovky).',
  'wkr.geraet.wach.ohneHttps':
    'Bez https stránka obrazovku zapnutú neudrží – predĺžte v telefóne časový limit obrazovky (Nastavenia → Obrazovka → Časový limit obrazovky).',
  'wkr.geraet.wach.ausblenden': 'Skryť',
  'wkr.geraet.disq.gesetzt': 'zadané',
  'wkr.geraet.disq.nochmal': 'ťuknite znova',
  'wkr.geraet.x.frage': 'Štart {nr}: neštartoval (X)?',
  'wkr.geraet.x.text': '„X“ znamená: tento štart sa neuskutočnil. Zadajte ho, len ak čln naozaj neštartoval.',
  'wkr.geraet.x.ja': 'Áno, zadať X',
  'wkr.geraet.vorsteg.hinweis': 'Platí pre všetky pokusy tohto jazdca.',

  // Hauptknöpfe am Handy: höchstens etwa 10 Zeichen je Zeile, kein Wort länger (Probebilder B1, 28.11.2026, Glossar
  // stil.probebilder (1)). „Bez trestu“ nach dem Glossar (penalty = trest), das ✓ darf in die zweite Zeile.
  'wkr.geraet.fehlerfrei': 'Bez trestu ✓',
  'wkr.geraet.fehlerfrei.ab': 'Odchod OK ✓',
  'wkr.geraet.fehlerfrei.an': 'Pristátie OK ✓',
  'wkr.geraet.fehlerfreiText': 'bez trestu',
  'wkr.geraet.inOrdnung': 'V poriadku ✓',
  'wkr.geraet.abschicken': 'Odoslať · {was}',
  'wkr.geraet.abschicken.ab': 'Odoslať odchod · {was}',
  'wkr.geraet.abschicken.an': 'Odoslať pristátie · {was}',
  // Seit 26.11.2026 (R11-30 (2)) mit Pfeil nach links ↩, gezeichnet in WkrFuss.vue, nicht im Text (fehlt in den
  // Schriften). „Vrátiť“ statt „Späť“: „SPÄŤ“ ist auf derselben Maske der Rückweg.
  'wkr.geraet.zurueck': 'Vrátiť',

  'wkr.geraet.zuletzt': 'Posledné',
  'wkr.geraet.entwuerfe': 'Koncepty {n}',
  'wkr.geraet.entwurf': 'Koncept',
  'wkr.geraet.oeffnen': 'Otvoriť',
  'wkr.geraet.korrigieren': 'Opraviť',
  'wkr.geraet.soLassen': 'Nechať tak',
  'wkr.geraet.rueckgaengig': 'Vrátiť',
  'wkr.geraet.rueckfrage': 'Obsluha: štart {nr} je tam zapísaný inak ({steht})',
  'wkr.geraet.abgelehnt': 'Štart {nr} neprevzatý: {grund}',
  // Technische Nachricht an den Server = „správa“ (Glossar message: nur die Meldung der Tafel heißt „oznam“).
  'wkr.geraet.verworfen': 'Server správu odmietol.',
  'wkr.geraet.stufe.uebernommen': 'prevzaté',
  'wkr.geraet.stufe.unterwegs': 'na ceste',
  'wkr.geraet.stufe.rueckfrage': 'dopyt',
  'wkr.geraet.stufe.abgelehnt': 'odmietnuté',
  'wkr.geraet.stufe.vorschlag': 'návrh',
  'wkr.geraet.verwaist': 'Štart {nr} už nie je v poradí (odložený). Ponechať koncept?',
  'wkr.geraet.behalten': 'Ponechať',
  'wkr.geraet.verwerfen': 'Zahodiť',

  'wkr.geraet.korrektur.titel': 'Oprava štartu {nr}',
  'wkr.geraet.korrektur.vorschlagTitel': 'Oprava štartu {nr} – už len ako návrh',
  'wkr.geraet.korrektur.abschicken': 'Odoslať opravu',
  'wkr.geraet.korrektur.vorschlag': 'Odoslať ako návrh',
  'wkr.geraet.korrektur.abbrechen': 'Zrušiť opravu',
  'wkr.geraet.korrektur.frage': 'Opraviť štart {nr}?',
  'wkr.geraet.korrektur.frageVorschlag': 'Štart {nr}: odoslať opravu ako návrh?',

  'wkr.geraet.mehr': 'Viac …',
  'wkr.geraet.mehr.zu': 'Menej',
  'wkr.geraet.bemerkung': 'Poznámka',
  'wkr.geraet.pausieren': 'Pozastaviť (papier)',
  // „Sign off“ = odpojiť sa (das Gerät gibt die Liste ab), nie „odhlásiť“ (ein Starter wird abgemeldet, Glossar
  // withdraw). „Odovzdať zoznam“ (Glossar) wäre mit 15 Zeichen über der Grenze des Knopfs (14).
  'wkr.geraet.abmelden': 'Odpojiť sa',
  'wkr.geraet.abmelden.frage': 'Odpojiť sa od tohto zoznamu?',
  'wkr.geraet.abmelden.text':
    'Odteraz platí papierový hárok; zoznam sa z tohto zariadenia odoberie. Obsluha vidí, od ktorého štartu, a môže ho znova prideliť.',
  'wkr.geraet.weiter': 'Pokračovať digitálne',

  'wkr.geraet.ruhe.warte': 'Pripája sa k riadiacemu počítaču …',
  'wkr.geraet.ruhe.warte.lange':
    'Trvá to dlhšie? „Znova pripojiť“ stránku znova načíta – koncepty a odoslané záznamy zostanú zachované.',
  'wkr.geraet.neuVerbinden': 'Znova pripojiť',
  // Englisch „course“ = trať (Glossar), wie das englische Gegenstück.
  'wkr.geraet.ruhe.leer': 'Na trati nie je žiadny čln.',
  'wkr.geraet.ruhe.naechster': 'Ďalší štart: {nr} ({klasse})',
  'wkr.geraet.ruhe.pausiert': 'Pozastavené – platí papierový hárok',
  'wkr.geraet.ruhe.abgemeldet': 'Odpojené – platí papierový hárok',
  'wkr.geraet.ruhe.papier': 'Obsluha previedla tento zoznam na papier.',
  // Auf PAPIER „zapisovať“, in die App „zadávať“ (Glossar enter) – hier geht es um den Bogen.
  'wkr.geraet.ruhe.papier.hint': 'Zapisujte, prosím, na papierový hárok – tu nie je čo ťukať.',
  'wkr.geraet.ruhe.abgeschlossen': '{punkt}: uzavreté ✓',
  'wkr.geraet.ruhe.abgeschlossen.hint': 'Opravy idú na riadiaci počítač už len ako návrh.',
  'wkr.geraet.ruhe.entfaellt': '{liste} – odpadá ({klasse})',
  'wkr.geraet.ruhe.spaeter': 'Pre tento zoznam zatiaľ formulár nie je – zapisujte, prosím, na papierový hárok.',
  // „Withdrawn“ = die Liste wurde dem Gerät entzogen (odobraté), kein Abmelden eines Starters (odhlásenie, Glossar
  // withdraw) – der Bericht meldet die Lücke, sie ist gewollt.
  'wkr.geraet.ruhe.entzogen': 'Odobraté – toto zariadenie už nezadáva.',
  'wkr.geraet.ruhe.abmeldung': 'Odpojené od zoznamu {liste} – platí papierový hárok.',
  'wkr.geraet.ruhe.abmeldung.hint': 'Znova zadávať digitálne: na riadiacom počítači prideľte zoznam znova tomuto zariadeniu.',
  'wkr.geraet.ruhe.abmeldung.zuletzt': 'Naposledy odoslané odtiaľto:',
  'wkr.geraet.ruhe.entzogen.entwuerfe': 'Neodoslané koncepty – prepíšte ich, prosím, na papierový hárok:',
  'wkr.geraet.ruhe.keineListe': 'Tomuto zariadeniu nie je pridelený žiadny zoznam.',
  // --- W3.4: Viac (Abschluss, Ansicht, Sprache, Probe), Liste abschließen, Probe, Übung ---
  'wkr.geraet.ansicht': 'Zobrazenie',
  'wkr.geraet.ansicht.geraet': 'Podľa zariadenia',
  'wkr.geraet.ansicht.sonne': 'Na slnku',
  // Wie theme.mode.light/dark (allgemein.ts): Svetlý/Tmavý (režim) – derselbe englische Text, dasselbe Wort.
  'wkr.geraet.ansicht.hell': 'Svetlý',
  'wkr.geraet.ansicht.dunkel': 'Tmavý',
  'wkr.geraet.ansicht.links': 'Pre ľavákov',
  // Die Namen der Sprachen stehen nicht im Katalog: Eigennamen aus i18n/sprachen.ts sprachName (A-20, 28.11.2026).
  'wkr.geraet.sprache': 'Jazyk',
  // Scheibe A7, SG6 (28.11.2026): Der Satz nennt den Grund für genau die gewählte Sprache.
  'wkr.geraet.sprache.nurBedien': 'Kódy a názvy zostávajú v jazyku zoznamu – pravidlá ich v tomto jazyku nemajú.',
  // Prüfbefund 28.11.2026 (WKR_ANNAHMEN SG3): Liste aus einem eigenen Aufbau (zostava) – nur Codes und Disq.-Texte wechseln.
  'wkr.geraet.sprache.eigeneKoepfe':
    'Vlastná zostava: názov zoznamu a záhlavia stĺpcov a bójí zostávajú v jazyku zoznamu, menia sa len kódy a texty diskv.',
  'wkr.geraet.probe': 'Skúška',
  'wkr.geraet.uebung.ende': 'Opustiť cvičenie',
  // Übung: andere Klasse vorziehen (Nutzer 22.11.2026, R7-45, WKR_ANNAHMEN Y4).
  'wkr.geraet.uebung.vorziehen': 'Posunúť triedu dopredu',
  'wkr.geraet.uebung.vorziehenHint': 'Ďalší štart príde z tejto triedy, potom sa pokračuje normálne.',
  'wkr.geraet.uebung.beenden': 'Ukončiť cvičenie',
  'wkr.geraet.uebung.erklaerung.titel': 'Ako prebieha cvičenie',
  'wkr.geraet.uebung.erklaerung':
    'Štarty 1–{n} bez mien, v triedach daných pravidiel. Štarty prichádzajú postupne, tak ako ich ukazuje povolenie štartu. Potvrdenie príde krátko po odoslaní, občas aj dopyt. Nič nejde na riadiaci počítač.',

  'wkr.geraet.abschluss': 'Uzavrieť zoznam',
  'wkr.geraet.abschluss.titel': 'Uzavrieť {liste} · {punkt}',
  'wkr.geraet.abschluss.teil': 'Len vaša časť: {teil}',
  'wkr.geraet.abschluss.abgeschickt': 'odoslané: {n}',
  'wkr.geraet.abschluss.offen': 'zostáva {n}: {nrs}',
  'wkr.geraet.abschluss.x': '{n} X: {nrs}',
  // 24.11.2026 (WKR_ANNAHMEN NG1): „Did not start · Disq. X“ unter „Viac“ – der Regelwerkstext von X (uim-2026.yaml);
  // „neštartoval“ ist der feste Vermerk der Ergebnislisten (Glossar did_not_start).
  'wkr.geraet.nichtGestartet': 'Neštartoval · diskv. X',
  'wkr.geraet.nichtGestartet.frage': '{nr} neštartoval?',
  'wkr.geraet.nichtGestartet.hint':
    'Do stĺpca diskv. tohto hárku sa zadá X (neštartoval) – nič iné. Štart tým v tomto pokuse odpadá na všetkých hárkoch aj vo výsledkoch.',
  'wkr.geraet.nichtGestartet.text': 'neštartoval (diskv. X)',
  'wkr.geraet.abschluss.leer': '{punkt}: od vás zatiaľ žiadny riadok.',
  'wkr.geraet.name': 'Meno (rozhodca)',
  'wkr.geraet.name.einteilung': 'Z rozdelenia rozhodcov podujatia. Ak hárok vedie niekto iný, zmeňte meno tu.',
  'wkr.geraet.name.abweichend': 'Zmenené na tomto zariadení – v rozdelení je: {name}. Riadiaci počítač rozdiel vidí.',
  'wkr.geraet.name.eigen': 'Zadané na tomto zariadení – v rozdelení podujatia nie je nikto.',
  'wkr.geraet.name.ohne': 'V rozdelení podujatia nie je nikto. Meno sa vyžiada pri uzavretí hárku, alebo ho zadajte tu.',
  'wkr.geraet.name.setzen': 'Použiť meno',
  'wkr.geraet.name.zurueck': 'Podľa rozdelenia',
  'wkr.geraet.abschluss.name': 'Meno rozhodcu',
  'wkr.geraet.abschluss.namePflicht': 'Zadajte, prosím, meno – platí ako podpis.',
  'wkr.geraet.abschluss.rest': 'Zvyšok na papieri',
  'wkr.geraet.abschluss.rest.hint': 'Zostávajúce štarty sú na papierovom hárku.',
  'wkr.geraet.abschluss.restPflicht':
    'Niektoré štarty ešte zostávajú – zaškrtnite „Zvyšok na papieri“, inak sa zoznam nedá uzavrieť.',
  'wkr.geraet.abschluss.unterwegs': 'Uzavretie sa odosiela …',
  'wkr.geraet.abschluss.angenommen': '{punkt}: uzavreté ✓',
  'wkr.geraet.abschluss.abgelehnt': 'Neuzavreté: {grund}',
  'wkr.geraet.abschluss.zurueck': 'Späť na formulár',
  'wkr.geraet.abschluss.band': '{punkt}: koniec – uzavrieť zoznam?',
  // Nutzer 21.11.2026 (W3-40, AM10): Das Band nennt den Zweck; „Viac → Uzavrieť zoznam“ entfiel.
  'wkr.geraet.abschluss.zweck':
    'Podpis – {punkt}: všetky triedy tohto pokusu na tomto zozname; nahrádza podpis na hárku.',
  // R6-10: Rückfrage, solange der Lauf noch läuft. „Aj tak“ statt „Napriek tomu“: der Knopf hat höchstens 18 Zeichen.
  'wkr.geraet.abschluss.laeuft.titel': '{punkt}: ešte prebieha',
  'wkr.geraet.abschluss.laeuft': '{punkt}: ešte prebieha ({was}) – aj tak uzavrieť?',
  // Englisch „course“ = trať (Glossar), wie das englische Gegenstück.
  'wkr.geraet.abschluss.laeuft.unterwegs': '{nrs} na trati',
  // Bei few steht das Verb in der Mehrzahl, bei other im Singular Neutrum (Glossar stil.zahlformen.verb).
  'wkr.geraet.abschluss.laeuft.offen':
    'ešte príde {n} štart | ešte prídu {n} štarty | ešte príde {n} štartov',
  'wkr.geraet.abschluss.laeuft.ja': 'Aj tak uzavrieť',
  'wkr.geraet.abschluss.laeuft.nein': 'Počkať',
  // Parcours-Ampel in der Starterkarte (Nutzer 21.11.2026, P-03, AM9).
  'wkr.geraet.ampel.gruen': 'štart voľný',
  'wkr.geraet.ampel.rot': 'na dráhe',
  'wkr.geraet.ampel.frei': 'všetko hotové',
  // Ordnungszahl vorn wie „1. pokus“ (Glossar attempt, stil.dezimal).
  'wkr.geraet.punkt.lauf': '{n}. pokus',

  'wkr.geraet.probe.band': 'Skúška – nič sa neodosiela',
  'wkr.geraet.probe.bandFertig': 'Skúška skončila',
  'wkr.geraet.probe.ende': 'Odteraz sa odosiela: každý štart, ktorý ukáže povolenie štartu, sa objaví tu.',
  'wkr.geraet.probe.endeUebung': 'Pokračujte v cvičení: každý cvičný štart sa objaví tu – nič sa neodosiela.',
  'wkr.geraet.probe.wiederholen': 'Zopakovať skúšku',
  'wkr.geraet.probe.titel': 'Skúška',
  'wkr.geraet.probe.ueberspringen': 'Preskočiť',
  'wkr.geraet.probe.schritt': 'Krok {i} z {n}:',
  'wkr.geraet.probe.code': 'Ťuknite na kód {code}.',
  // Kurztext (englisch 14 Zeichen, Grenze 21): „Ťuknite na „…“.“ hat genau 21.
  'wkr.geraet.probe.zurueck': 'Ťuknite na „{knopf}“.',
  'wkr.geraet.probe.haupt': 'Ťuknite na „{knopf}“ – formulár prejde ďalej.',
  'wkr.geraet.probe.x': 'Ťuknite dvakrát na X, potom na „{knopf}“.',
  'wkr.geraet.probe.warte':
    'Takto formulár prechádza ďalej: číslo chvíľu zostane, potom blikne – počas 1 s neprijíma žiadne zadanie.',
  'wkr.geraet.probe.fertig': 'Skúška hotová.',
  'wkr.geraet.probe.los': 'Začať',

  // Wahl der Übung: spricht die Oberflächensprache (t()).
  'wkr.geraet.uebung.titel': 'Cvičenie bez pripojenia',
  'wkr.geraet.uebung.hint': 'Vymyslené štarty, nič nejde na riadiaci počítač. Uloží sa len nastavenie zobrazenia.',
  'wkr.geraet.uebung.regelwerk': 'Pravidlá',
  'wkr.geraet.uebung.dm': 'Pravidlá DM',
  'wkr.geraet.uebung.uim': 'Pravidlo UIM 960',
  'wkr.geraet.uebung.liste': 'Zoznam',
  'wkr.geraet.uebung.steg': 'Mólo',
  'wkr.geraet.uebung.stegAb': 'Mólo – len odchod',
  'wkr.geraet.uebung.stegAn': 'Mólo – len pristátie',
  'wkr.geraet.uebung.tor5': 'Bránka 5',
  'wkr.geraet.uebung.mueb': 'Muž cez palubu',
  'wkr.geraet.uebung.vorsteg': 'Nástup na mólo',
  'wkr.geraet.uebung.start': 'Spustiť cvičenie',
  'wkr.geraet.uebung.link': 'Cvičenie bez pripojenia',
  'wkr.geraet.uebung.koppeln': 'Spárovať toto zariadenie',
  // W4.2 Bojen-Maske (21.11.2026): Spaltenköpfe wie auf dem Bogen kommen aus der Sicht, hier nur Bedientexte.
  // Hin/Rück = TAM/SPÄŤ (Glossar outward/return_run, wie „tam a späť“).
  'wkr.geraet.bojen.weg': 'Smer',
  'wkr.geraet.bojen.hinweg': 'TAM',
  'wkr.geraet.bojen.rueckweg': 'SPÄŤ',
  'wkr.geraet.bojen.gesetzt': '✔ {punkte}',
  'wkr.geraet.bojen.zaehler': '{n}× = {punkte}',
  'wkr.geraet.bojen.zaehlerLeer': '0×',
  'wkr.geraet.bojen.max': 'najviac {n}×',
  'wkr.geraet.bojen.beruehrt': 'Dotyk',
  'wkr.geraet.bojen.durchfahrt': '2. prejazd (rýchle kolo)',
  'wkr.geraet.bojen.durchfahrtKurz': '(2. prejazd)',
  'wkr.geraet.bojen.klassenWechsel': 'Pozor, zmena triedy! {klasse}',
  'wkr.geraet.probe.boje': 'Pri „{halt}“ ťuknite na tlačidlo „{knopf}“.',
  'wkr.geraet.probe.bojeZaehler': 'Pri „{halt}“ ťuknite dvakrát na „{knopf}“ – to sa počíta ako 2 dotyky ({punkte}).',
  'wkr.geraet.probe.bojeRueckweg': 'Ťuknite na „{knopf}“ – tam sú bóje cesty späť.',
  'wkr.geraet.probe.bojeAbschicken': 'Odoslať',
  'wkr.geraet.probe.bojeDisq':
    'Ťuknite pri „{halt}“ na „{boje}“ (dotyk). Potom „{knopf}“ a zvoľte „{halt}“ „{boje}“ – alebo „{boje}“ podržte. Dvakrát ťuknite na „{code}“, potom „Hotovo“ – body zostanú, písmeno sa pridá.',
  'wkr.geraet.bojen.disqModus': 'Diskv. pri bóji …',
  'wkr.geraet.bojen.disqTitel': 'Diskv. – {boje}',
  'wkr.geraet.bojen.disqHint':
    'Štartové číslo {nr}: body pri tejto bóji zostanú, písmená sa pridajú. Možno zvoliť aj viac – potom „Hotovo“.',
  // Mehrfachwahl an einer Boje (BZ7, 22.11.2026 – R7-14): „Hotovo“ schließt die Wahl und zeigt wieder die Bojen.
  'wkr.geraet.bojen.disqFertig': 'Hotovo',
  'wkr.geraet.bojen.disqFertigMit': 'Hotovo · {codes}',
  'wkr.geraet.bojen.disqOrt': 'Diskv. – pri ktorej bóji?',
  'wkr.geraet.bojen.disqOrtText':
    'Štartové číslo {nr}: kde bol jazdec diskvalifikovaný? Bez miesta: „Žiadna bója / celá dráha“.',
  'wkr.geraet.bojen.disqKeineBoje': 'Žiadna bója / celá dráha',
  // Nutzer 24.11.2026: „← Zurück“ statt „← Andere Stelle“; „Späť“ wie Englisch „Back“ (Glossar return_run).
  'wkr.geraet.bojen.disqOrtZurueck': '← Späť',
  'wkr.geraet.bojen.disqGesetzt': 'Diskv. {code}',
  'wkr.geraet.bojen.hin': 'Tam',
  'wkr.geraet.bojen.rueck': 'Späť',
  'wkr.geraet.bojen.ansicht': 'Bóje',
  'wkr.geraet.bojen.ansicht.gedreht': 'Späť obrátene',
  'wkr.geraet.bojen.ansicht.gedreht.text':
    'Tam a späť v rovnakom poradí: každá bránka či bója je na oboch kartách na rovnakom mieste.',
  'wkr.geraet.bojen.ansicht.fahrt': 'Podľa prejazdu',
  'wkr.geraet.bojen.ansicht.fahrt.text': 'Obe karty tak, ako čln ide: cesta späť od obrátky do cieľa.',
  // „Pod sebou“ wie das deutsche „untereinander“ – „Všetko v jednom zozname“ wäre über der Grenze (22).
  'wkr.geraet.bojen.ansicht.untereinander': 'Všetko pod sebou',
  'wkr.geraet.bojen.ansicht.untereinander.text': 'Jedna karta bez prepínača: tam a späť pod sebou, ako čln ide.',
  'wkr.geraet.uebung.liste.gate135': 'Bránky 1/3/5',
  'wkr.geraet.uebung.liste.knoten': 'Uzly (pri stole)',
  'wkr.geraet.uebung.liste.zeit': 'Čas (časomiera)',
  'wkr.geraet.uebung.liste.gate245': 'Bránky 2/4/5',
  'wkr.geraet.uebung.liste.parcoursms': 'Dráha so štartom a cieľom',
  'wkr.geraet.uebung.liste.parallel': 'Paralelný slalom, dráha A',
  // W5.1 Pad-Rahmen und Maskenwahl (22.11.2026, Plan docs/plan-wkr-w5.md §4). Queue = „front“ wie in slowakischen
  // Oberflächen („tlačový front“).
  'wkr.geraet.seite': 'Front a záznamy',
  'wkr.geraet.seite.schlange': 'Front',
  'wkr.geraet.seite.aktiv': 'aktívne',
  'wkr.geraet.seite.eintraege': 'Záznamy – toto sa odošle',
  'wkr.geraet.seite.punkte': '{n} tr. b.',
  // PD5: Band beim Wechsel des Laufs („23 · 2. POKUS“), Ordnungszahl vorn wie „1. pokus“.
  'wkr.geraet.attempt': '{nr} · {n}. POKUS',
  'wkr.geraet.maske': 'Formulár',
  'wkr.geraet.maske.knoepfe': 'Tlačidlá',
  'wkr.geraet.maske.bild': 'Obrázok',
  'wkr.geraet.maske.text': 'Tabuľka',
  'wkr.geraet.maske.folgt': '{maske} – pripravuje sa',
  // W5.5 (22.11.2026): Maske „Tabuľka“ für Geübte (WkrTabelle, TB1–TB5).
  'wkr.geraet.maske.nurPad': '{maske} (len tablet)',
  // Spaltenkopf der Startnummer wie auf slowakischen Ergebnislisten (Glossar race_number „Št. č.“).
  'wkr.geraet.tabelle.nr': 'Št. č.',
  'wkr.geraet.tabelle.stand': 'Stav',
  'wkr.geraet.tabelle.tasten': 'Tab/Enter: ďalšia bunka · Enter v poslednej bunke: odoslať',
  'wkr.geraet.tabelle.tastenKorrektur': 'Oprava: Enter v poslednej bunke sa opýta „staré → nové“ · Esc: zrušiť',
  // „overte“ (prüfen Sie) statt „skontrolujte“: der Kurztext hat höchstens 22 Zeichen.
  'wkr.geraet.tabelle.fehlerZahl': 'overte {n} bunku | overte {n} bunky | overte {n} buniek',
  'wkr.geraet.tabelle.fehler.zeichen-fremd': 'Znak tu neplatí',
  'wkr.geraet.tabelle.fehler.code-unbekannt': 'Nie je trestný kód tohto hárku',
  'wkr.geraet.tabelle.fehler.boje-punkte': 'Body nesedia (5 za dotyk)',
  'wkr.geraet.tabelle.fehler.zeit-unlesbar': 'Čas sa nedá prečítať',
  'wkr.geraet.tabelle.fehler.zu-lang': 'Príliš dlhé',
  'wkr.geraet.tabelle.fehler.nicht-darstellbar': 'Takto to nejde (písmeno dvakrát alebo nesprávny stĺpec)',
  'wkr.geraet.tabelle.fehler.code-zu-oft': 'Príliš často – tento trest sa v jednom pokuse nemôže vyskytnúť toľkokrát',
  // „attempt“ meint hier den nächsten Anlauf an demselben Fehler (deutsch „Versuch“), nicht den Lauf – slowakisch trägt
  // „pokus“ beides (Glossar attempt, Hinweis).
  'wkr.geraet.tabelle.fehler.code-danach': 'Príliš často – ďalší pokus je diskvalifikácia (stĺpec diskv.)',
  'wkr.geraet.maske.fest': 'Určené riadiacim počítačom.',
  // W5.2 Maske „Obrázok“ (22.11.2026, Plan docs/plan-wkr-w5.md §5). Gedankenstrich vor {klasse} wie bei parcoursBild.
  'wkr.geraet.bild': 'Obrázok dráhy – {klasse}',
  'wkr.geraet.bild.racecourse': 'Dráha {rc}',
  'wkr.geraet.bild.startZiel': 'Štart/cieľ',
  'wkr.geraet.bild.weg': 'Cesta',
  'wkr.geraet.bild.hin': 'TAM',
  'wkr.geraet.bild.rueck': 'SPÄŤ',
  'wkr.geraet.bild.rueck2': 'SPÄŤ 2 · rýchle kolo',
  'wkr.geraet.bild.ersatz': 'Bóje tohto zoznamu',
  // Namensnennung unter der Parcours-Zeichnung auf dem Gerät (Prüfbefund 22.11.2026, CC BY-NC-SA 4.0 Abschnitt 3(a))
  'wkr.geraet.nachweis':
    'Nákres: {urheber}, upravené pre Alcatraz (otočené, stlmené, označené). Zdroj: {quelle} (revízia {commit}).',
  'wkr.geraet.nachweis.lizenz': 'Licencia: {lizenz}',
  'wkr.geraet.bild.disqTippe': 'Štartové číslo {nr}: ťuknite na obrázku na bóju, pri ktorej bol jazdec diskvalifikovaný.',
  'wkr.geraet.bild.disqAbbrechen': 'Zrušiť',
  'wkr.geraet.bild.schalter': '✔ {punkte}',
  'wkr.geraet.bild.zaehler': '{n}×',
  // Lage der Zeichnung unter „Viac → Zobrazenie“ (Nutzer 24.11.2026, BL1): seit 26.11.2026 (R11-13, BL7) auch die
  // Klassen nach Start/Ziel (nicht mehr nach dem Steg); der Satz nennt, wo die Wende liegt. Klassen „Štart/cieľ …“,
  // Parallelslalom kurz „Štart …“: bestätigt 27.11.2026 (R12-18 (1)). „poloha“ = Lage, nicht „stanovište“ (position
  // eines WKR, Glossar) – der Bericht meldet die Lücke, sie ist gewollt.
  'wkr.geraet.bild.lage': 'Poloha nákresu',
  'wkr.geraet.bild.lage.klasse.links': 'Štart/cieľ vľavo',
  'wkr.geraet.bild.lage.klasse.oben': 'Štart/cieľ hore',
  'wkr.geraet.bild.lage.klasse.rechts': 'Štart/cieľ vpravo',
  'wkr.geraet.bild.lage.klasse.unten': 'Štart/cieľ dole',
  'wkr.geraet.bild.lage.klasse.links.text': 'Štart/cieľ vľavo, bránka 5 vpravo.',
  'wkr.geraet.bild.lage.klasse.oben.text': 'Štart/cieľ hore, bránka 5 dole.',
  'wkr.geraet.bild.lage.klasse.rechts.text': 'Štart/cieľ vpravo, bránka 5 vľavo.',
  'wkr.geraet.bild.lage.klasse.unten.text': 'Štart/cieľ dole, bránka 5 hore.',
  'wkr.geraet.bild.lage.parallel.links': 'Štart vľavo',
  'wkr.geraet.bild.lage.parallel.oben': 'Štart hore',
  'wkr.geraet.bild.lage.parallel.rechts': 'Štart vpravo',
  'wkr.geraet.bild.lage.parallel.unten': 'Štart dole',
  'wkr.geraet.bild.lage.parallel.links.text': 'Štart/cieľ vľavo, bója 5 vpravo.',
  'wkr.geraet.bild.lage.parallel.oben.text': 'Štart/cieľ hore, bója 5 dole.',
  'wkr.geraet.bild.lage.parallel.rechts.text': 'Štart/cieľ vpravo, bója 5 vľavo.',
  'wkr.geraet.bild.lage.parallel.unten.text': 'Štart/cieľ dole, bója 5 hore.',
  // Prüfbefund 24.11.2026 (BL1): „Automaticky“ = keine eigene Wahl, die Zeichnung liegt wie auf dem Bogen, soweit der
  // Platz es zulässt (wkr/bild.ts wirksameDrehung).
  'wkr.geraet.bild.lage.auto': 'Automaticky',
  'wkr.geraet.bild.lage.vorgabe':
    'Automaticky: nákres leží ako na hárku, pokiaľ to miesto dovolí. Iná poloha platí na tomto zariadení pre tento zoznam.',
  'wkr.geraet.probe.bild': 'Na obrázku ťuknite pri „{halt}“ na bóju „{knopf}“.',
  'wkr.geraet.uebung.maske': 'Formulár',
  // W5.3 Knoten-Prüfliste am Tisch (22.11.2026, KN7/KN8)
  'wkr.geraet.ziffern.loeschen': 'Vymazať poslednú číslicu',
  'wkr.geraet.pruef.nr': 'Št. č.',
  'wkr.geraet.pruef.offen': 'zostáva {n} / {m}',
  'wkr.geraet.pruef.tippen': 'Zadajte štartové číslo',
  'wkr.geraet.pruef.unbekannt': 'Č. {nr} nie je na tomto zozname.',
  'wkr.geraet.pruef.korrektur': 'Č. {nr} ste už odoslali – teraz ide o opravu.',
  'wkr.geraet.pruef.erledigt':
    'Č. {nr} je už zapísané. Odoslať ho napriek tomu môžete – riadiaci počítač sa pri rozdiele opýta.',
  'wkr.geraet.pruef.letzte': 'Naposledy: {nr} {stand}',
  'wkr.geraet.pruef.richtig': 'správne',
  'wkr.geraet.pruef.falsch': 'nesprávne · {n}',
  // KN9–KN11 (Nutzer 22.11.2026, R8-27/R8-31/R8-32): Vorschlag, „Všetko správne“, Rückfrage bei erfasster Nummer
  'wkr.geraet.pruef.vorschlag': 'Ďalší: {nr} ({klasse})',
  'wkr.geraet.pruef.alleRichtig': '✓ Všetko správne',
  'wkr.geraet.pruef.restRichtig': '✓ Zvyšok správne · Σ {n}',
  'wkr.geraet.pruef.frage': 'Č. {nr} je už zapísané – opraviť?',
  'wkr.geraet.pruef.frageJa': 'Áno, opraviť',
  'wkr.geraet.pruef.frageNein': 'Nie',
  'wkr.geraet.pruef.frageOffen': 'Najprv zvoľte Áno alebo Nie',
  'wkr.geraet.pruef.abschicken': 'Odoslať · Σ {n}',
  'wkr.geraet.pruef.korrigieren': 'Odoslať opravu · Σ {n}',
  // „Zostáva“ (es bleibt) statt „Zostávajúce“ – der Kurztext hat höchstens 16 Zeichen.
  'wkr.geraet.pruef.offene': 'Zostáva ({n})',
  'wkr.geraet.pruef.abgeschlossen': 'Zoznam uzavretý',
  // W5.4 Zeit-Listen mit Ziffernblock (22.11.2026, WKR_ANNAHMEN ZT1–ZT4): Taste mit dem Dezimalzeichen der Sprache
  // (slowakisch Komma, SPRACHDATEN.sk.dezimal).
  'wkr.geraet.zeit.felder': 'Časové polia',
  'wkr.geraet.zeit.komma': 'Desatinná čiarka',
  'wkr.geraet.zeit.deutung': '= {min} min {sek} s',
  'wkr.geraet.zeit.deutungSek': '= {sek} s',
  'wkr.geraet.zeit.unlesbar': 'takto sa nedá prečítať',
  'wkr.geraet.zeit.getippt': '(zadané: {text})',
  // Bei few steht das Verb in der Mehrzahl (chýbajú), sonst im Singular (Glossar stil.zahlformen.verb).
  'wkr.geraet.zeit.nochOffen': 'chýba {n} čas | chýbajú {n} časy | chýba {n} časov',
  'wkr.geraet.zeit.abschicken': 'Odoslať časy ✓',
  'wkr.geraet.keineZeit.kurz': 'bez času',
  'wkr.geraet.keineZeit.knopf': 'Bez času pre „{feld}“ …',
  'wkr.geraet.keineZeit.frage': 'Prečo bez času pre „{feld}“?',
  'wkr.geraet.keineZeit.stand': '{feld}: bez času – {grund}',
  'wkr.geraet.keineZeit.aufheben': 'Vrátiť',
  'wkr.geraet.keineZeit.grund.anlage': 'zlyhanie časomiery',
  'wkr.geraet.keineZeit.grund.nichtImZiel': 'nedorazil do cieľa',
  'wkr.geraet.keineZeit.grund.anderes': 'iný dôvod',
  'wkr.geraet.probe.zeit': 'Zadajte pri „{feld}“ {zeit} – pod tým uvidíte, ako to riadiaci počítač prečíta.',
  // Mit dem Dezimalzeichen der Sprache (Komma), wie die Taste es schreibt.
  'wkr.geraet.probe.zeitWert': '83,45',
  'wkr.geraet.probe.zeitRest':
    'Klávesnica preskočila do ďalšieho poľa. Ďalšie časy sú nepovinné – na precvičenie sem zadajte čas, alebo zvoľte „{knopf}“.',
} as const satisfies Record<keyof typeof de, string>
