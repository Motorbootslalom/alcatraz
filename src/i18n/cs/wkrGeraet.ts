import type de from '../de/wkrGeraet'

/**
 * Tschechisch zu de/wkrGeraet.ts – genau dieselben Schlüssel. Die WKR-Maske auf dem Handy (W3.3): Sprache der MASKE
 * (components/wkr/texte.ts useWkrText), nie t(). Begriffe nach UIM Regel 960 über das englische Gegenstück (race
 * official, leaving/mooring am pontoon, pontoon entry, attempt, Disq.), tschechisch nach src/i18n/glossar/cs.yaml:
 * rozhodčí, odplutí/přistání, molo, vstup na molo, jízda, diskv. (nie „disk.“), trať (racecourse) gegenüber parkur
 * (course), branka, bóje, kategorie, řídicí počítač (Bedienrechner, „operator’s computer“), povolení startu,
 * formulář (Maske), zkouška (Probe), cvičení (Übung), koncept (Entwurf). Knöpfe im Infinitiv, Sätze förmlich (vykání).
 * „Rückgängig“ heißt „Vrátit“, nie „Zpět“ – „ZPĚT“ ist der Rückweg auf derselben Maske (Glossar return_run/undo).
 * Wo `{punkt}` oder `{liste}` vorn steht, folgt ein Doppelpunkt statt eines gebeugten Verbs: Der Titel kann „1. jízda“
 * (weiblich) oder ein anderer Punkt sein. Maschinell übersetzt, noch zu bestätigen (Plan Sprachen 28.11.2026, SP-12).
 */
export default {
  'wkr.geraet.uebung': 'CVIČENÍ',
  'wkr.geraet.listen': 'Seznamy tohoto zařízení',
  'wkr.geraet.reiter.freigabe': 'Povolení startu',
  'wkr.geraet.verbindung.ja': 'připojeno',
  'wkr.geraet.verbindung.nein': 'odpojeno',
  // Feldtest 21.11.2026 (N11): in den ersten Sekunden nach dem Öffnen/Neuladen neutral statt rot.
  'wkr.geraet.verbindung.aufbau': 'připojování …',
  'wkr.geraet.verbindung.uebung': 'bez sítě (cvičení)',
  'wkr.geraet.wartend.titel':
    '{n} řádek čeká na potvrzení | {n} řádky čekají na potvrzení | {n} řádků čeká na potvrzení',
  'wkr.geraet.getrennt':
    'Bez spojení – zapisujte dál, {n} řádek čeká | Bez spojení – zapisujte dál, {n} řádky čekají | Bez spojení – zapisujte dál, {n} řádků čeká',
  'wkr.geraet.getrennt.seit':
    'Bez spojení už {min} min – zapisujte dál, {n} řádek čeká | Bez spojení už {min} min – zapisujte dál, {n} řádky čekají | Bez spojení už {min} min – zapisujte dál, {n} řádků čeká',
  // N12: ohne wartende Zeile keine „0 řádků čeká“.
  'wkr.geraet.getrennt.ohne': 'Bez spojení – zapisujte dál',
  'wkr.geraet.getrennt.seitOhne': 'Bez spojení už {min} min – zapisujte dál',
  'wkr.geraet.getrennt.papier': 'Delší výpadek? Papírový arch od č. {nr}',
  'wkr.geraet.ohneQuittung': 'Bez potvrzení – zkontrolujte spojení',
  // N13 (Feldtest 21.11.2026): mit Knopf „Otevřít 601“ – vorher kam man von der Meldung nicht in den Start.
  'wkr.geraet.hinweis.pruefen': 'Obsluha žádá: zkontrolujte start {nr}',
  'wkr.geraet.hinweis.oeffnen': 'Otevřít {nr}',
  'wkr.geraet.hinweis.papier': 'Řídicí počítač: od č. {nr} platí papírový arch',
  'wkr.geraet.hinweis.unterbrochen': 'Řídicí počítač: spojení bylo přerušeno – zkontrolujte prosím od č. {nr}',
  'wkr.geraet.hinweis.weiter-digital': 'Řídicí počítač: tento seznam pokračuje opět digitálně',
  'wkr.geraet.gesehen': 'Viděno',

  'wkr.geraet.boot': 'Člun {boot}',
  // Regel 960 Pkt. 3.7 „extra weight“ (24.11.2026, WKR_ANNAHMEN AG3): kurz neben der Startnummer „Zátěž“ (Kurzform
  // des Glossars für vyrovnávací zátěž), das ganze Wort als Tooltip.
  'wkr.geraet.ausgleich.kg': 'Zátěž {kg} kg',
  'wkr.geraet.ausgleich.kein': 'bez zátěže',
  'wkr.geraet.ausgleich.fehlt': 'Zátěž: chybí vážení',
  'wkr.geraet.ausgleich.wort': 'Vyrovnávací zátěž',
  // Co-Piloten am Steg (27.11.2026, WKR_ANNAHMEN CP5/CP6): Regel 960 Pkt. 2 „co-driver“ = spolujezdec; Klammer wie auf
  // der Liste „Ausgleichsgewichte“ (lists.coPilot.*); „Náhradník“ kurz, das ganze Wort als Tooltip.
  'wkr.geraet.coPilot.haupt': 'Spolujezdec {name}',
  'wkr.geraet.coPilot.ersatz': 'Náhradník {name}',
  'wkr.geraet.coPilot.ersatzWort': 'Náhradní spolujezdec',
  'wkr.geraet.coPilot.ag': '(+{kg} kg)',
  'wkr.geraet.coPilot.fehlt': '(nezvážen)',
  'wkr.geraet.gesendet': 'odesláno',
  'wkr.geraet.gesendetNr': 'Start {nr} odeslán',
  'wkr.geraet.geschaetzt': 'odhad (bez spojení)',
  'wkr.geraet.vorab': 'ještě nezobrazeno',
  'wkr.geraet.ausserDerReihe': 'mimo pořadí',

  // Feldtest 21.11.2026, Befund 3: „Nr.“ war unklar – darum das ganze Wort.
  'wkr.geraet.suche': 'Jiné startovní číslo …',
  'wkr.geraet.sucheZu': 'Jiné startovní číslo – zavřít',
  'wkr.geraet.sucheOk': 'Tento start',
  'wkr.geraet.nichtGefunden': 'Č. {nr} v pořadí tohoto seznamu není.',
  'wkr.geraet.abbrechen': 'Zrušit',

  // Mit Gedankenstrich: Die Klasse kommt im Nominativ („Kategorie Dolphin“), „Trať Kategorie …“ läse sich wie ein Fehler.
  'wkr.geraet.parcoursBild': 'Trať – {klasse}',
  'wkr.geraet.code.aus': 'podle pravidel v této kategorii neplatí',
  // Höchstzahl je Code (Nutzer 24.11.2026, WKR_ANNAHMEN CM3/CM4): Zeile im Knopf am Höchstwert.
  'wkr.geraet.code.max': 'nejvýše {n}×',
  'wkr.geraet.code.danach': 'další = diskv. {disq}',
  'wkr.geraet.code.danachGesetzt': 'Diskv. {disq} zadána',
  // „pen.“ der englischen Maske (penalty points) = Kurzform „penal.“ des Glossars.
  'wkr.geraet.punkte': '{n} penal.',
  'wkr.geraet.steg.ab': 'Odplutí',
  'wkr.geraet.steg.an': 'Přistání',
  'wkr.geraet.steg.fertig': 'Nic nezbývá',
  'wkr.geraet.steg.offen': 'zbývá {n}',
  'wkr.geraet.disq': 'Diskv.',
  'wkr.geraet.disqKnopf': 'DISKV.',
  // Befund 10 (21.11.2026): Der Umschaltknopf nennt das Ziel – bei offenen Disq.-Buchstaben zurück zu den Fehlern
  // (englisch PENALTY, tschechisch penalizace nach dem Glossar).
  'wkr.geraet.fehlerKnopf': 'PENALIZACE',
  // N1/N2 (21.11.2026): Overlay nach dem Abschicken, Band ohne Antwort.
  'wkr.geraet.uebertragen.start': 'Start {nr}',
  'wkr.geraet.uebertragen.laeuft': 'odesílá se …',
  'wkr.geraet.uebertragen.wartet': 'odesláno – čeká se na potvrzení …',
  'wkr.geraet.uebertragen.folgt': 'Start {nr} odeslán – potvrzení přijde',
  // N7 (21.11.2026): Bildschirm kann ausgehen. Weg in den Einstellungen wie Android auf Tschechisch.
  'wkr.geraet.wach.titel': 'Obrazovka může zhasnout.',
  'wkr.geraet.wach.tipp': 'Prodlužte v telefonu časový limit obrazovky (Nastavení → Displej → Časový limit obrazovky).',
  'wkr.geraet.wach.ohneHttps':
    'Bez https stránka obrazovku zapnutou neudrží – prodlužte v telefonu časový limit obrazovky (Nastavení → Displej → Časový limit obrazovky).',
  'wkr.geraet.wach.ausblenden': 'Skrýt',
  'wkr.geraet.disq.gesetzt': 'zadáno',
  'wkr.geraet.disq.nochmal': 'klepněte znovu',
  'wkr.geraet.x.frage': 'Start {nr}: nestartoval (X)?',
  'wkr.geraet.x.text': '„X“ znamená: tento start se neuskutečnil. Zadejte jen tehdy, když člun opravdu nestartoval.',
  'wkr.geraet.x.ja': 'Ano, zadat X',
  'wkr.geraet.vorsteg.hinweis': 'Platí pro všechny jízdy tohoto jezdce.',

  // Hauptknopf am Handy: höchstens etwa 10 Zeichen je Zeile (Probebild B1, 28.11.2026) – „Bez penalizace ✓“ brach als
  // „Bez penali-“ + „zace ✓“. „Bez chyb“ wie das deutsche „Fehlerfrei“; der Satz in Listen bleibt „bez penalizace“.
  'wkr.geraet.fehlerfrei': 'Bez chyb ✓',
  'wkr.geraet.fehlerfrei.ab': 'Odplutí OK ✓',
  'wkr.geraet.fehlerfrei.an': 'Přistání OK ✓',
  'wkr.geraet.fehlerfreiText': 'bez penalizace',
  'wkr.geraet.inOrdnung': 'V pořádku ✓',
  'wkr.geraet.abschicken': 'Odeslat · {was}',
  'wkr.geraet.abschicken.ab': 'Odeslat odplutí · {was}',
  'wkr.geraet.abschicken.an': 'Odeslat přistání · {was}',
  // Seit 26.11.2026 (R11-30 (2)) mit Pfeil nach links ↩, gezeichnet in WkrFuss.vue, nicht im Text (fehlt in den
  // Schriften). „Vrátit“ statt „Zpět“: „ZPĚT“ ist auf derselben Maske der Rückweg.
  'wkr.geraet.zurueck': 'Vrátit',

  'wkr.geraet.zuletzt': 'Poslední',
  'wkr.geraet.entwuerfe': 'Koncepty {n}',
  'wkr.geraet.entwurf': 'Koncept',
  'wkr.geraet.oeffnen': 'Otevřít',
  'wkr.geraet.korrigieren': 'Opravit',
  'wkr.geraet.soLassen': 'Nechat tak',
  'wkr.geraet.rueckgaengig': 'Vrátit',
  'wkr.geraet.rueckfrage': 'Řídicí počítač: start {nr} je tam zapsán jinak ({steht})',
  'wkr.geraet.abgelehnt': 'Start {nr} nepřevzat: {grund}',
  'wkr.geraet.verworfen': 'Server zprávu odmítl.',
  'wkr.geraet.stufe.uebernommen': 'převzato',
  'wkr.geraet.stufe.unterwegs': 'na cestě',
  'wkr.geraet.stufe.rueckfrage': 'dotaz',
  'wkr.geraet.stufe.abgelehnt': 'odmítnuto',
  'wkr.geraet.stufe.vorschlag': 'návrh',
  'wkr.geraet.verwaist': 'Start {nr} už v pořadí není (odložen). Ponechat koncept?',
  'wkr.geraet.behalten': 'Ponechat',
  'wkr.geraet.verwerfen': 'Zahodit',

  'wkr.geraet.korrektur.titel': 'Oprava startu {nr}',
  'wkr.geraet.korrektur.vorschlagTitel': 'Oprava startu {nr} – už jen jako návrh',
  'wkr.geraet.korrektur.abschicken': 'Odeslat opravu',
  'wkr.geraet.korrektur.vorschlag': 'Odeslat jako návrh',
  'wkr.geraet.korrektur.abbrechen': 'Zrušit opravu',
  'wkr.geraet.korrektur.frage': 'Opravit start {nr}?',
  'wkr.geraet.korrektur.frageVorschlag': 'Start {nr}: odeslat opravu jako návrh?',

  'wkr.geraet.mehr': 'Více …',
  'wkr.geraet.mehr.zu': 'Méně',
  'wkr.geraet.bemerkung': 'Poznámka',
  'wkr.geraet.pausieren': 'Pozastavit (papír)',
  // „Sign off“ = odhlásit (das Gerät meldet sich ab), nie „odstoupit“ (ein Starter zieht zurück, Glossar withdraw).
  'wkr.geraet.abmelden': 'Odhlásit',
  'wkr.geraet.abmelden.frage': 'Odhlásit se z tohoto seznamu?',
  'wkr.geraet.abmelden.text':
    'Od teď platí papírový arch; seznam se z tohoto zařízení odebere. Řídicí počítač vidí, od kterého startu, a může ho znovu přidělit.',
  'wkr.geraet.weiter': 'Pokračovat digitálně',

  'wkr.geraet.ruhe.warte': 'Připojování k řídicímu počítači …',
  'wkr.geraet.ruhe.warte.lange':
    'Trvá to déle? „Znovu připojit“ stránku znovu načte – koncepty a odeslané záznamy zůstanou zachovány.',
  'wkr.geraet.neuVerbinden': 'Znovu připojit',
  'wkr.geraet.ruhe.leer': 'Na parkuru není žádný člun.',
  'wkr.geraet.ruhe.naechster': 'Další start: {nr} ({klasse})',
  'wkr.geraet.ruhe.pausiert': 'Pozastaveno – platí papírový arch',
  'wkr.geraet.ruhe.abgemeldet': 'Odhlášeno – platí papírový arch',
  'wkr.geraet.ruhe.papier': 'Řídicí počítač převedl tento seznam na papír.',
  'wkr.geraet.ruhe.papier.hint': 'Zapisujte prosím do papírového archu – zde není co klepat.',
  'wkr.geraet.ruhe.abgeschlossen': '{punkt}: uzavřeno ✓',
  'wkr.geraet.ruhe.abgeschlossen.hint': 'Opravy jdou na řídicí počítač už jen jako návrh.',
  'wkr.geraet.ruhe.entfaellt': '{liste} – odpadá ({klasse})',
  'wkr.geraet.ruhe.spaeter': 'Pro tento seznam zatím formulář není – zapisujte prosím do papírového archu.',
  // „Withdrawn“ = die Liste wurde dem Gerät entzogen (odebráno), kein Rücktritt eines Starters (odstoupení).
  'wkr.geraet.ruhe.entzogen': 'Odebráno – toto zařízení už nezapisuje.',
  'wkr.geraet.ruhe.abmeldung': 'Odhlášeno ze seznamu {liste} – platí papírový arch.',
  'wkr.geraet.ruhe.abmeldung.hint': 'Znovu zapisovat digitálně: na řídicím počítači přidělte seznam tomuto zařízení znovu.',
  'wkr.geraet.ruhe.abmeldung.zuletzt': 'Naposledy odesláno odsud:',
  'wkr.geraet.ruhe.entzogen.entwuerfe': 'Neodeslané koncepty – přepište je prosím do papírového archu:',
  'wkr.geraet.ruhe.keineListe': 'Tomuto zařízení není přidělen žádný seznam.',
  // --- W3.4: Více (Abschluss, Ansicht, Sprache, Probe), Liste abschließen, Probe, Übung ---
  'wkr.geraet.ansicht': 'Zobrazení',
  'wkr.geraet.ansicht.geraet': 'Podle zařízení',
  'wkr.geraet.ansicht.sonne': 'Na slunci',
  // Wie theme.mode.light/dark (allgemein.ts): Světlý/Tmavý (režim) – derselbe englische Text, dasselbe Wort.
  'wkr.geraet.ansicht.hell': 'Světlý',
  'wkr.geraet.ansicht.dunkel': 'Tmavý',
  'wkr.geraet.ansicht.links': 'Pro leváky',
  // Die Namen der Sprachen stehen nicht im Katalog: Eigennamen aus i18n/sprachen.ts sprachName (A-20, 28.11.2026).
  'wkr.geraet.sprache': 'Jazyk',
  // Scheibe A7, SG6 (28.11.2026): Der Satz nennt den Grund für genau die gewählte Sprache.
  'wkr.geraet.sprache.nurBedien': 'Kódy a názvy zůstávají v jazyce seznamu – pravidla je v tomto jazyce nemají.',
  // Prüfbefund 28.11.2026 (WKR_ANNAHMEN SG3): Liste aus einem eigenen Aufbau (rozestavení) – nur Codes und Disq.-Texte wechseln.
  'wkr.geraet.sprache.eigeneKoepfe':
    'Vlastní rozestavení: název seznamu a záhlaví sloupců a bójí zůstávají v jazyce seznamu, mění se jen kódy a texty diskv.',
  'wkr.geraet.probe': 'Zkouška',
  'wkr.geraet.uebung.ende': 'Opustit cvičení',
  // Übung: andere Klasse vorziehen (Nutzer 22.11.2026, R7-45, WKR_ANNAHMEN Y4).
  'wkr.geraet.uebung.vorziehen': 'Předsunout kategorii',
  'wkr.geraet.uebung.vorziehenHint': 'Další start přijde z této kategorie, potom se pokračuje normálně.',
  'wkr.geraet.uebung.beenden': 'Ukončit cvičení',
  'wkr.geraet.uebung.erklaerung.titel': 'Jak cvičení probíhá',
  'wkr.geraet.uebung.erklaerung':
    'Starty 1–{n} bez jmen, v kategoriích daných pravidel. Starty přicházejí postupně, tak jak je ukazuje povolení startu. Potvrzení přijde krátce po odeslání, občas i dotaz. Nic nejde na řídicí počítač.',

  'wkr.geraet.abschluss': 'Uzavřít seznam',
  'wkr.geraet.abschluss.titel': 'Uzavřít {liste} · {punkt}',
  'wkr.geraet.abschluss.teil': 'Jen vaše část: {teil}',
  'wkr.geraet.abschluss.abgeschickt': 'odesláno: {n}',
  'wkr.geraet.abschluss.offen': 'zbývá {n}: {nrs}',
  'wkr.geraet.abschluss.x': '{n} X: {nrs}',
  // 24.11.2026 (WKR_ANNAHMEN NG1): „Did not start · Disq. X“ unter „Více“ – der Regelwerkstext von X (uim-2026.yaml);
  // „nestartoval“ ist der feste Vermerk der Ergebnislisten (Glossar did_not_start).
  'wkr.geraet.nichtGestartet': 'Nestartoval · Diskv. X',
  'wkr.geraet.nichtGestartet.frage': '{nr} nestartoval?',
  'wkr.geraet.nichtGestartet.hint':
    'Do sloupce diskv. tohoto archu se zapíše X (nestartoval) – nic jiného. Start tím v této jízdě odpadá na všech arších i ve výsledcích.',
  'wkr.geraet.nichtGestartet.text': 'nestartoval (diskv. X)',
  'wkr.geraet.abschluss.leer': '{punkt}: od vás zatím žádný řádek.',
  'wkr.geraet.name': 'Jméno (rozhodčí)',
  'wkr.geraet.name.einteilung': 'Z rozpisu rozhodčích závodu. Pokud arch vede někdo jiný, změňte jméno zde.',
  'wkr.geraet.name.abweichend': 'Změněno na tomto zařízení – v rozpisu je: {name}. Řídicí počítač rozdíl vidí.',
  'wkr.geraet.name.eigen': 'Zapsáno na tomto zařízení – v rozpisu závodu není nikdo.',
  'wkr.geraet.name.ohne': 'V rozpisu závodu není nikdo. Jméno se zadá při uzavření archu, nebo ho zapište zde.',
  'wkr.geraet.name.setzen': 'Použít jméno',
  'wkr.geraet.name.zurueck': 'Podle rozpisu',
  'wkr.geraet.abschluss.name': 'Jméno rozhodčího',
  'wkr.geraet.abschluss.namePflicht': 'Zapište prosím jméno – platí jako podpis.',
  'wkr.geraet.abschluss.rest': 'Zbytek na papíře',
  'wkr.geraet.abschluss.rest.hint': 'Zbývající starty jsou na papírovém archu.',
  'wkr.geraet.abschluss.restPflicht': 'Některé starty ještě zbývají – zaškrtněte „Zbytek na papíře“, jinak seznam uzavřít nelze.',
  'wkr.geraet.abschluss.unterwegs': 'Uzavření se odesílá …',
  'wkr.geraet.abschluss.angenommen': '{punkt}: uzavřeno ✓',
  'wkr.geraet.abschluss.abgelehnt': 'Neuzavřeno: {grund}',
  'wkr.geraet.abschluss.zurueck': 'Zpět k formuláři',
  'wkr.geraet.abschluss.band': '{punkt}: konec – uzavřít seznam?',
  // Nutzer 21.11.2026 (W3-40, AM10): Das Band nennt den Zweck; „Více → Uzavřít seznam“ entfiel.
  'wkr.geraet.abschluss.zweck':
    'Podpis – {punkt}: všechny kategorie této jízdy na tomto seznamu; nahrazuje podpis na archu.',
  // R6-10: Rückfrage, solange der Lauf noch läuft.
  'wkr.geraet.abschluss.laeuft.titel': '{punkt}: ještě probíhá',
  'wkr.geraet.abschluss.laeuft': '{punkt}: ještě probíhá ({was}) – přesto uzavřít?',
  'wkr.geraet.abschluss.laeuft.unterwegs': '{nrs} na parkuru',
  'wkr.geraet.abschluss.laeuft.offen':
    'ještě přijde {n} start | ještě přijdou {n} starty | ještě přijde {n} startů',
  'wkr.geraet.abschluss.laeuft.ja': 'Přesto uzavřít',
  'wkr.geraet.abschluss.laeuft.nein': 'Počkat',
  // Parcours-Ampel in der Starterkarte (Nutzer 21.11.2026, P-03, AM9).
  'wkr.geraet.ampel.gruen': 'start volný',
  'wkr.geraet.ampel.rot': 'na trati',
  'wkr.geraet.ampel.frei': 'vše hotovo',
  // Ordnungszahl vorn wie „1. jízda“ (Glossar attempt).
  'wkr.geraet.punkt.lauf': '{n}. jízda',

  'wkr.geraet.probe.band': 'Zkouška – nic se neodesílá',
  'wkr.geraet.probe.bandFertig': 'Zkouška skončila',
  'wkr.geraet.probe.ende': 'Od teď se odesílá: každý start, který ukáže povolení startu, se objeví zde.',
  'wkr.geraet.probe.endeUebung': 'Pokračujte ve cvičení: každý cvičný start se objeví zde – nic se neodesílá.',
  'wkr.geraet.probe.wiederholen': 'Zopakovat zkoušku',
  'wkr.geraet.probe.titel': 'Zkouška',
  'wkr.geraet.probe.ueberspringen': 'Přeskočit',
  'wkr.geraet.probe.schritt': 'Krok {i} z {n}:',
  'wkr.geraet.probe.code': 'Klepněte na kód {code}.',
  // Kurztext (englisch 14 Zeichen, Grenze 21): „Klepněte na …“ wäre 22 – „Stiskněte“ (drücken) ohne Präposition.
  'wkr.geraet.probe.zurueck': 'Stiskněte „{knopf}“.',
  'wkr.geraet.probe.haupt': 'Klepněte na „{knopf}“ – formulář přejde dál.',
  'wkr.geraet.probe.x': 'Klepněte dvakrát na X, pak na „{knopf}“.',
  'wkr.geraet.probe.warte':
    'Takto formulář přechází dál: číslo chvíli zůstane, pak blikne – po dobu 1 s nepřijímá žádné zadání.',
  'wkr.geraet.probe.fertig': 'Zkouška hotova.',
  'wkr.geraet.probe.los': 'Začít',

  // Wahl der Übung: spricht die Oberflächensprache (t()).
  'wkr.geraet.uebung.titel': 'Cvičení bez připojení',
  'wkr.geraet.uebung.hint': 'Smyšlené starty, nic nejde na řídicí počítač. Uloží se jen nastavení zobrazení.',
  'wkr.geraet.uebung.regelwerk': 'Pravidla',
  'wkr.geraet.uebung.dm': 'Pravidla DM',
  'wkr.geraet.uebung.uim': 'Pravidlo UIM 960',
  'wkr.geraet.uebung.liste': 'Seznam',
  'wkr.geraet.uebung.steg': 'Molo',
  'wkr.geraet.uebung.stegAb': 'Molo – jen odplutí',
  'wkr.geraet.uebung.stegAn': 'Molo – jen přistání',
  'wkr.geraet.uebung.tor5': 'Branka 5',
  'wkr.geraet.uebung.mueb': 'Muž přes palubu',
  'wkr.geraet.uebung.vorsteg': 'Vstup na molo',
  'wkr.geraet.uebung.start': 'Zahájit cvičení',
  'wkr.geraet.uebung.link': 'Cvičení bez připojení',
  'wkr.geraet.uebung.koppeln': 'Spárovat toto zařízení',
  // W4.2 Bojen-Maske (21.11.2026): Spaltenköpfe wie auf dem Bogen kommen aus der Sicht, hier nur Bedientexte.
  // Hin/Rück = TAM/ZPĚT (Glossar outward/return_run, wie „tam a zpět“).
  'wkr.geraet.bojen.weg': 'Směr',
  'wkr.geraet.bojen.hinweg': 'TAM',
  'wkr.geraet.bojen.rueckweg': 'ZPĚT',
  'wkr.geraet.bojen.gesetzt': '✔ {punkte}',
  'wkr.geraet.bojen.zaehler': '{n}× = {punkte}',
  'wkr.geraet.bojen.zaehlerLeer': '0×',
  'wkr.geraet.bojen.max': 'nejvýše {n}×',
  'wkr.geraet.bojen.beruehrt': 'Dotyk',
  'wkr.geraet.bojen.durchfahrt': '2. průjezd (rychlé kolo)',
  'wkr.geraet.bojen.durchfahrtKurz': '(2. průjezd)',
  'wkr.geraet.bojen.klassenWechsel': 'Pozor, změna kategorie! {klasse}',
  'wkr.geraet.probe.boje': 'U „{halt}“ klepněte na tlačítko „{knopf}“.',
  'wkr.geraet.probe.bojeZaehler': 'U „{halt}“ klepněte dvakrát na „{knopf}“ – to se počítá jako 2 dotyky ({punkte}).',
  'wkr.geraet.probe.bojeRueckweg': 'Klepněte na „{knopf}“ – tam jsou bóje cesty zpět.',
  'wkr.geraet.probe.bojeAbschicken': 'Odeslat',
  'wkr.geraet.probe.bojeDisq':
    'Klepněte u „{halt}“ na „{boje}“ (dotyk). Pak „{knopf}“ a zvolte „{halt}“ „{boje}“ – nebo „{boje}“ podržte. Dvakrát klepněte na „{code}“, pak „Hotovo“ – body zůstanou, písmeno se přidá.',
  'wkr.geraet.bojen.disqModus': 'Diskv. u bóje …',
  'wkr.geraet.bojen.disqTitel': 'Diskv. – {boje}',
  'wkr.geraet.bojen.disqHint':
    'Startovní číslo {nr}: body u této bóje zůstanou, písmena se přidají. Lze zvolit i více – pak „Hotovo“.',
  // Mehrfachwahl an einer Boje (BZ7, 22.11.2026 – R7-14): „Hotovo“ schließt die Wahl und zeigt wieder die Bojen.
  'wkr.geraet.bojen.disqFertig': 'Hotovo',
  'wkr.geraet.bojen.disqFertigMit': 'Hotovo · {codes}',
  'wkr.geraet.bojen.disqOrt': 'Diskv. – u které bóje?',
  'wkr.geraet.bojen.disqOrtText':
    'Startovní číslo {nr}: kde byl jezdec diskvalifikován? Bez místa: „Žádná bóje / celá trať“.',
  'wkr.geraet.bojen.disqKeineBoje': 'Žádná bóje / celá trať',
  // Nutzer 24.11.2026: „← Zurück“ statt „← Andere Stelle“.
  'wkr.geraet.bojen.disqOrtZurueck': '← Zpět',
  'wkr.geraet.bojen.disqGesetzt': 'Diskv. {code}',
  'wkr.geraet.bojen.hin': 'Tam',
  'wkr.geraet.bojen.rueck': 'Zpět',
  'wkr.geraet.bojen.ansicht': 'Bóje',
  'wkr.geraet.bojen.ansicht.gedreht': 'Zpět obráceně',
  'wkr.geraet.bojen.ansicht.gedreht.text':
    'Tam a zpět ve stejném pořadí: každá branka či bóje je na obou kartách na stejném místě.',
  'wkr.geraet.bojen.ansicht.fahrt': 'Podle průjezdu',
  'wkr.geraet.bojen.ansicht.fahrt.text': 'Obě karty tak, jak člun jede: cesta zpět od obrátky do cíle.',
  'wkr.geraet.bojen.ansicht.untereinander': 'Vše v jednom seznamu',
  'wkr.geraet.bojen.ansicht.untereinander.text': 'Jedna karta bez přepínače: tam a zpět pod sebou, jak člun jede.',
  'wkr.geraet.uebung.liste.gate135': 'Branky 1/3/5',
  'wkr.geraet.uebung.liste.knoten': 'Uzly (u stolu)',
  'wkr.geraet.uebung.liste.zeit': 'Čas (časomíra)',
  'wkr.geraet.uebung.liste.gate245': 'Branky 2/4/5',
  'wkr.geraet.uebung.liste.parcoursms': 'Trať se startem a cílem',
  'wkr.geraet.uebung.liste.parallel': 'Paralelní slalom, trať A',
  // W5.1 Pad-Rahmen und Maskenwahl (22.11.2026, Plan docs/plan-wkr-w5.md §4)
  'wkr.geraet.seite': 'Fronta a záznamy',
  'wkr.geraet.seite.schlange': 'Fronta',
  'wkr.geraet.seite.aktiv': 'aktivní',
  'wkr.geraet.seite.eintraege': 'Záznamy – toto se odešle',
  'wkr.geraet.seite.punkte': '{n} penal.',
  // PD5: Band beim Wechsel des Laufs („23 · 2. JÍZDA“), Ordnungszahl vorn wie „1. jízda“.
  'wkr.geraet.attempt': '{nr} · {n}. JÍZDA',
  'wkr.geraet.maske': 'Formulář',
  'wkr.geraet.maske.knoepfe': 'Tlačítka',
  'wkr.geraet.maske.bild': 'Obrázek',
  'wkr.geraet.maske.text': 'Tabulka',
  'wkr.geraet.maske.folgt': '{maske} – připravuje se',
  // W5.5 (22.11.2026): Maske „Tabulka“ für Geübte (WkrTabelle, TB1–TB5).
  'wkr.geraet.maske.nurPad': '{maske} (jen tablet)',
  // Spaltenkopf der Startnummer wie common.startNr und auf tschechischen Ergebnislisten (Glossar race_number „st. č.“).
  'wkr.geraet.tabelle.nr': 'St. č.',
  'wkr.geraet.tabelle.stand': 'Stav',
  'wkr.geraet.tabelle.tasten': 'Tab/Enter: další buňka · Enter v poslední buňce: odeslat',
  'wkr.geraet.tabelle.tastenKorrektur': 'Oprava: Enter v poslední buňce se zeptá „staré → nové“ · Esc: zrušit',
  'wkr.geraet.tabelle.fehlerZahl': 'zkontrolujte {n} buňku | zkontrolujte {n} buňky | zkontrolujte {n} buněk',
  'wkr.geraet.tabelle.fehler.zeichen-fremd': 'Znak zde neplatí',
  'wkr.geraet.tabelle.fehler.code-unbekannt': 'Není kód penalizace tohoto archu',
  'wkr.geraet.tabelle.fehler.boje-punkte': 'Body nesedí (5 za dotyk)',
  'wkr.geraet.tabelle.fehler.zeit-unlesbar': 'Čas nelze přečíst',
  'wkr.geraet.tabelle.fehler.zu-lang': 'Příliš dlouhé',
  'wkr.geraet.tabelle.fehler.nicht-darstellbar': 'Takto nelze (písmeno dvakrát nebo špatný sloupec)',
  'wkr.geraet.tabelle.fehler.code-zu-oft': 'Příliš často – tolikrát se tato penalizace v jedné jízdě vyskytnout nemůže',
  // „attempt“ meint hier den nächsten Anlauf an demselben Fehler (deutsch „Versuch“), nicht den Lauf – darum „pokus“
  // wie bei „2nd and 3rd attempt each element“ (Glossar attempt, Hinweis).
  'wkr.geraet.tabelle.fehler.code-danach': 'Příliš často – další pokus je diskvalifikace (sloupec diskv.)',
  'wkr.geraet.maske.fest': 'Určeno řídicím počítačem.',
  // W5.2 Maske „Obrázek“ (22.11.2026, Plan docs/plan-wkr-w5.md §5)
  'wkr.geraet.bild': 'Obrázek trati {klasse}',
  'wkr.geraet.bild.racecourse': 'Trať {rc}',
  'wkr.geraet.bild.startZiel': 'Start/cíl',
  'wkr.geraet.bild.weg': 'Cesta',
  'wkr.geraet.bild.hin': 'TAM',
  'wkr.geraet.bild.rueck': 'ZPĚT',
  'wkr.geraet.bild.rueck2': 'ZPĚT 2 · rychlé kolo',
  'wkr.geraet.bild.ersatz': 'Bóje tohoto seznamu',
  // Namensnennung unter der Parcours-Zeichnung auf dem Gerät (Prüfbefund 22.11.2026, CC BY-NC-SA 4.0 Abschnitt 3(a))
  'wkr.geraet.nachweis':
    'Nákres: {urheber}, upraveno pro Alcatraz (otočeno, ztlumeno, označeno). Zdroj: {quelle} (revize {commit}).',
  'wkr.geraet.nachweis.lizenz': 'Pod licencí {lizenz}',
  'wkr.geraet.bild.disqTippe': 'Startovní číslo {nr}: klepněte v obrázku na bóji, u které byl jezdec diskvalifikován.',
  'wkr.geraet.bild.disqAbbrechen': 'Zrušit',
  'wkr.geraet.bild.schalter': '✔ {punkte}',
  'wkr.geraet.bild.zaehler': '{n}×',
  // Lage der Zeichnung unter „Více → Zobrazení“ (Nutzer 24.11.2026, BL1): seit 26.11.2026 (R11-13, BL7) auch die Klassen
  // nach Start/Ziel (nicht mehr nach dem Steg); der Satz nennt, wo die Wende liegt. Klassen „Start/cíl …“,
  // Parallelslalom kurz „Start …“: bestätigt 27.11.2026 (R12-18 (1)). „poloha“ = Lage, nicht „stanoviště“ (position
  // eines WKR, Glossar).
  'wkr.geraet.bild.lage': 'Poloha nákresu',
  'wkr.geraet.bild.lage.klasse.links': 'Start/cíl vlevo',
  'wkr.geraet.bild.lage.klasse.oben': 'Start/cíl nahoře',
  'wkr.geraet.bild.lage.klasse.rechts': 'Start/cíl vpravo',
  'wkr.geraet.bild.lage.klasse.unten': 'Start/cíl dole',
  'wkr.geraet.bild.lage.klasse.links.text': 'Start/cíl vlevo, branka 5 vpravo.',
  'wkr.geraet.bild.lage.klasse.oben.text': 'Start/cíl nahoře, branka 5 dole.',
  'wkr.geraet.bild.lage.klasse.rechts.text': 'Start/cíl vpravo, branka 5 vlevo.',
  'wkr.geraet.bild.lage.klasse.unten.text': 'Start/cíl dole, branka 5 nahoře.',
  'wkr.geraet.bild.lage.parallel.links': 'Start vlevo',
  'wkr.geraet.bild.lage.parallel.oben': 'Start nahoře',
  'wkr.geraet.bild.lage.parallel.rechts': 'Start vpravo',
  'wkr.geraet.bild.lage.parallel.unten': 'Start dole',
  'wkr.geraet.bild.lage.parallel.links.text': 'Start/cíl vlevo, bóje 5 vpravo.',
  'wkr.geraet.bild.lage.parallel.oben.text': 'Start/cíl nahoře, bóje 5 dole.',
  'wkr.geraet.bild.lage.parallel.rechts.text': 'Start/cíl vpravo, bóje 5 vlevo.',
  'wkr.geraet.bild.lage.parallel.unten.text': 'Start/cíl dole, bóje 5 nahoře.',
  // Prüfbefund 24.11.2026 (BL1): „Automaticky“ = keine eigene Wahl, die Zeichnung liegt wie auf dem Bogen, soweit der
  // Platz es zulässt (wkr/bild.ts wirksameDrehung).
  'wkr.geraet.bild.lage.auto': 'Automaticky',
  'wkr.geraet.bild.lage.vorgabe':
    'Automaticky: nákres leží jako na archu, pokud to místo dovolí. Jiná poloha platí na tomto zařízení pro tento seznam.',
  'wkr.geraet.probe.bild': 'V obrázku klepněte u „{halt}“ na bóji „{knopf}“.',
  'wkr.geraet.uebung.maske': 'Formulář',
  // W5.3 Knoten-Prüfliste am Tisch (22.11.2026, KN7/KN8)
  'wkr.geraet.ziffern.loeschen': 'Smazat poslední číslici',
  'wkr.geraet.pruef.nr': 'St. č.',
  'wkr.geraet.pruef.offen': 'zbývá {n} / {m}',
  'wkr.geraet.pruef.tippen': 'Zadejte startovní číslo',
  'wkr.geraet.pruef.unbekannt': 'Č. {nr} na tomto seznamu není.',
  'wkr.geraet.pruef.korrektur': 'Č. {nr} jste už odeslali – teď jde o opravu.',
  'wkr.geraet.pruef.erledigt':
    'Č. {nr} už je zapsáno. Odeslat přesto můžete – řídicí počítač se při rozdílu zeptá.',
  'wkr.geraet.pruef.letzte': 'Naposledy: {nr} {stand}',
  'wkr.geraet.pruef.richtig': 'správně',
  'wkr.geraet.pruef.falsch': 'špatně · {n}',
  // KN9–KN11 (Nutzer 22.11.2026, R8-27/R8-31/R8-32): Vorschlag, „Vše správně“, Rückfrage bei erfasster Nummer
  'wkr.geraet.pruef.vorschlag': 'Další: {nr} ({klasse})',
  'wkr.geraet.pruef.alleRichtig': '✓ Vše správně',
  'wkr.geraet.pruef.restRichtig': '✓ Zbytek správně · Σ {n}',
  'wkr.geraet.pruef.frage': 'Č. {nr} už je zapsáno – opravit?',
  'wkr.geraet.pruef.frageJa': 'Ano, opravit',
  'wkr.geraet.pruef.frageNein': 'Ne',
  'wkr.geraet.pruef.frageOffen': 'Nejdřív zvolte Ano, nebo Ne',
  'wkr.geraet.pruef.abschicken': 'Odeslat · Σ {n}',
  'wkr.geraet.pruef.korrigieren': 'Odeslat opravu · Σ {n}',
  'wkr.geraet.pruef.offene': 'Zbývající ({n})',
  'wkr.geraet.pruef.abgeschlossen': 'Seznam uzavřen',
  // W5.4 Zeit-Listen mit Ziffernblock (22.11.2026, WKR_ANNAHMEN ZT1–ZT4): Taste mit dem Dezimalzeichen der Sprache
  // (tschechisch Komma, SPRACHDATEN.cs.dezimal).
  'wkr.geraet.zeit.felder': 'Časová pole',
  'wkr.geraet.zeit.komma': 'Desetinná čárka',
  'wkr.geraet.zeit.deutung': '= {min} min {sek} s',
  'wkr.geraet.zeit.deutungSek': '= {sek} s',
  'wkr.geraet.zeit.unlesbar': 'takto nelze přečíst',
  'wkr.geraet.zeit.getippt': '(zadáno: {text})',
  // „chybí“ ist in Einzahl und Mehrzahl gleich – nur das Hauptwort folgt der Zahl.
  'wkr.geraet.zeit.nochOffen': 'chybí {n} čas | chybí {n} časy | chybí {n} časů',
  'wkr.geraet.zeit.abschicken': 'Odeslat časy ✓',
  'wkr.geraet.keineZeit.kurz': 'bez času',
  'wkr.geraet.keineZeit.knopf': 'Bez času pro „{feld}“ …',
  'wkr.geraet.keineZeit.frage': 'Proč bez času pro „{feld}“?',
  'wkr.geraet.keineZeit.stand': '{feld}: bez času – {grund}',
  'wkr.geraet.keineZeit.aufheben': 'Vrátit',
  'wkr.geraet.keineZeit.grund.anlage': 'selhání časomíry',
  'wkr.geraet.keineZeit.grund.nichtImZiel': 'nedojetí do cíle',
  'wkr.geraet.keineZeit.grund.anderes': 'jiný důvod',
  'wkr.geraet.probe.zeit': 'Zadejte u „{feld}“ {zeit} – pod tím uvidíte, jak to řídicí počítač přečte.',
  // Mit dem Dezimalzeichen der Sprache (Komma), wie die Taste es schreibt.
  'wkr.geraet.probe.zeitWert': '83,45',
  'wkr.geraet.probe.zeitRest':
    'Klávesnice přeskočila do dalšího pole. Další časy jsou nepovinné – na zkoušku sem zadejte čas, nebo zvolte „{knopf}“.',
} satisfies Record<keyof typeof de, string>
