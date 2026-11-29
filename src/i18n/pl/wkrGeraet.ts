import type de from '../de/wkrGeraet'

/**
 * Polnisch zu de/wkrGeraet.ts – genau dieselben Schlüssel. Die WKR-Maske auf dem Handy (W3.3), Paket P6 der Phase B
 * (Plan Sprachen 28.11.2026, docs/plan-sprachen.md §5.2): Sprache der MASKE (components/wkr/texte.ts useWkrText), nie
 * t(). Begriffe nach UIM Regel 960 über das englische Gegenstück (race official, leaving/mooring am pontoon, pontoon
 * entry, attempt, Disq.), polnisch nach src/i18n/glossar/pl.yaml: sędzia, odejście/cumowanie, pomost, wejście na pomost,
 * próba, dyskw., trasa (racecourse) gegenüber tor (course), bramka, boja, klasa, komputer sterujący (Bedienrechner,
 * „operator’s computer“), zezwolenie na start, formularz (Maske), arkusz (Bogen), test (Probe, nie „próba“ – das ist
 * attempt), trening (Übung), szkic (Entwurf). Knöpfe im Imperativ der 2. Person Singular wie auf den polnischen
 * Plattformen („Wyślij“, „Cofnij“, „Dotknij …“), Hinweise unpersönlich („można“, „należy“, „Proszę“ + Infinitiv), ohne
 * Geschlecht im Präteritum („wysłano“, „brak startu“). „Rückgängig“ heißt „Cofnij“, das Zurück der Navigation „Wstecz“ –
 * „POWRÓT“ ist auf derselben Maske der Rückweg (Glossar return_run/undo). Wo `{punkt}` oder `{liste}` vorn steht, folgt
 * ein Doppelpunkt bzw. Gedankenstrich statt eines gebeugten Verbs: Der Titel kann „1. próba“ (weiblich) oder ein anderer
 * Punkt sein. Zahlformen one | few | many (SPRACHDATEN.pl.plural). Anführungszeichen „…” (U+201E/U+201D).
 * Maschinell übersetzt ohne Muttersprachler, noch zu bestätigen (SP-12).
 */
export default {
  'wkr.geraet.uebung': 'TRENING',
  'wkr.geraet.listen': 'Listy na tym urządzeniu',
  // Reiter: genau die Grenze (en 13 → 19), Glossar start_release „zezwolenie na start“.
  'wkr.geraet.reiter.freigabe': 'Zezwolenie na start',
  'wkr.geraet.verbindung.ja': 'połączono',
  'wkr.geraet.verbindung.nein': 'rozłączono',
  // Feldtest 21.11.2026 (N11): in den ersten Sekunden nach dem Öffnen/Neuladen neutral statt rot.
  'wkr.geraet.verbindung.aufbau': 'łączenie …',
  'wkr.geraet.verbindung.uebung': 'bez sieci (trening)',
  // Personen nicht, Sachen: few mit Verb im Plural, many im Singular (Glossar stil.zahlformen).
  'wkr.geraet.wartend.titel':
    '{n} wiersz czeka na potwierdzenie | {n} wiersze czekają na potwierdzenie | {n} wierszy czeka na potwierdzenie',
  'wkr.geraet.getrennt':
    'Brak połączenia – można dalej wpisywać, {n} wiersz czeka | Brak połączenia – można dalej wpisywać, {n} wiersze czekają | Brak połączenia – można dalej wpisywać, {n} wierszy czeka',
  'wkr.geraet.getrennt.seit':
    'Brak połączenia od {min} min – można dalej wpisywać, {n} wiersz czeka | Brak połączenia od {min} min – można dalej wpisywać, {n} wiersze czekają | Brak połączenia od {min} min – można dalej wpisywać, {n} wierszy czeka',
  // N12: ohne wartende Zeile keine „0 wierszy czeka“.
  'wkr.geraet.getrennt.ohne': 'Brak połączenia – można dalej wpisywać',
  'wkr.geraet.getrennt.seitOhne': 'Brak połączenia od {min} min – można dalej wpisywać',
  'wkr.geraet.getrennt.papier': 'Dłuższa przerwa? Arkusz papierowy od nr {nr}',
  'wkr.geraet.ohneQuittung': 'Brak potwierdzenia – proszę sprawdzić połączenie',
  // N13 (Feldtest 21.11.2026): mit Knopf „Otwórz 601“ – vorher kam man von der Meldung nicht in den Start. „Operator“
  // ist der Mensch am Bedienrechner (de „Bediener“), nicht „Obsługa“ – das ist im Glossar der Betrieb (operation).
  'wkr.geraet.hinweis.pruefen': 'Operator prosi o sprawdzenie startu {nr}',
  'wkr.geraet.hinweis.oeffnen': 'Otwórz {nr}',
  'wkr.geraet.hinweis.papier': 'Komputer sterujący: od nr {nr} obowiązuje arkusz papierowy',
  'wkr.geraet.hinweis.unterbrochen': 'Komputer sterujący: połączenie zostało przerwane – proszę sprawdzić od nr {nr}',
  'wkr.geraet.hinweis.weiter-digital': 'Komputer sterujący: ta lista znów jest prowadzona cyfrowo',
  // Knopf, der den Hinweis quittiert (WkrKopf, WkrMaske) – „Rozumiem“ ohne Geschlecht (nicht „Widziałem/am“).
  'wkr.geraet.gesehen': 'Rozumiem',

  'wkr.geraet.boot': 'Łódź {boot}',
  // Regel 960 Pkt. 3.7 „extra weight“ (24.11.2026, WKR_ANNAHMEN AG3): neben der Startnummer „Balast“ (Glossar
  // extra_weight) – kurz genug, darum auch im Tooltip dasselbe Wort wie weigh.ballast; „nie zważono“ wie
  // lists.notWeighed.
  'wkr.geraet.ausgleich.kg': 'Balast {kg} kg',
  'wkr.geraet.ausgleich.kein': 'bez balastu',
  'wkr.geraet.ausgleich.fehlt': 'Balast: nie zważono',
  'wkr.geraet.ausgleich.wort': 'Balast',
  // Co-Piloten am Steg (27.11.2026, WKR_ANNAHMEN CP5/CP6): Regel 960 Pkt. 2 „co-driver“ = współkierowca; Klammer wie auf
  // der Liste „Ausgleichsgewichte“ (lists.coPilot.*); „Rezerwowy“ kurz, das ganze Wort als Tooltip.
  'wkr.geraet.coPilot.haupt': 'Współkierowca {name}',
  'wkr.geraet.coPilot.ersatz': 'Rezerwowy {name}',
  'wkr.geraet.coPilot.ersatzWort': 'Rezerwowy współkierowca',
  'wkr.geraet.coPilot.ag': '(+{kg} kg)',
  'wkr.geraet.coPilot.fehlt': '(nie zważono)',
  'wkr.geraet.gesendet': 'wysłano',
  'wkr.geraet.gesendetNr': 'Start {nr} wysłany',
  'wkr.geraet.geschaetzt': 'szacunkowo (brak połączenia)',
  // Marke der Starterkarte (der Start, männlich); 19 Zeichen = Grenze (en 13).
  'wkr.geraet.vorab': 'jeszcze niepokazany',
  'wkr.geraet.ausserDerReihe': 'poza kolejnością',

  // Feldtest 21.11.2026, Befund 3: „Nr.“ war unklar – darum das ganze Wort.
  'wkr.geraet.suche': 'Inny numer startowy …',
  'wkr.geraet.sucheZu': 'Inny numer startowy – zamknij',
  'wkr.geraet.sucheOk': 'Ten start',
  'wkr.geraet.nichtGefunden': 'Numeru {nr} nie ma w kolejności tej listy.',
  'wkr.geraet.abbrechen': 'Anuluj',

  // Mit Gedankenstrich: Die Klasse kommt im Nominativ („Klasa Dolphin“), „Trasa klasa …“ läse sich wie ein Fehler.
  'wkr.geraet.parcoursBild': 'Trasa – {klasse}',
  'wkr.geraet.code.aus': 'według regulaminu nie dotyczy tej klasy',
  // Höchstzahl je Code (Nutzer 24.11.2026, WKR_ANNAHMEN CM3/CM4): Zeile im Knopf am Höchstwert.
  'wkr.geraet.code.max': 'najwyżej {n}×',
  'wkr.geraet.code.danach': 'następny raz = dyskw. {disq}',
  'wkr.geraet.code.danachGesetzt': 'Dyskw. {disq} wpisana',
  // „pen.“ der englischen Maske (penalty points) = „pkt“ (punkty, ohne Punkt: endet mit dem letzten Buchstaben, Glossar
  // stil.dezimalzeichen).
  'wkr.geraet.punkte': '{n} pkt',
  'wkr.geraet.steg.ab': 'Odejście',
  'wkr.geraet.steg.an': 'Cumowanie',
  'wkr.geraet.steg.fertig': 'Nic nie zostało',
  'wkr.geraet.steg.offen': 'zostało {n}',
  'wkr.geraet.disq': 'Dyskw.',
  'wkr.geraet.disqKnopf': 'DYSKW.',
  // Befund 10 (21.11.2026): Der Umschaltknopf nennt das Ziel – bei offenen Disq.-Buchstaben zurück zu den Fehlern
  // (englisch PENALTY, polnisch „Kary“ wie der Spaltenkopf der Strafen, Glossar penalty).
  'wkr.geraet.fehlerKnopf': 'KARY',
  // N1/N2 (21.11.2026): Overlay nach dem Abschicken, Band ohne Antwort.
  'wkr.geraet.uebertragen.start': 'Start {nr}',
  'wkr.geraet.uebertragen.laeuft': 'wysyłanie …',
  'wkr.geraet.uebertragen.wartet': 'wysłano – oczekiwanie na potwierdzenie …',
  'wkr.geraet.uebertragen.folgt': 'Start {nr} wysłany – potwierdzenie wkrótce',
  // N7 (21.11.2026): Bildschirm kann ausgehen. Weg in den Einstellungen wie Android auf Polnisch.
  'wkr.geraet.wach.titel': 'Ekran może się wyłączyć.',
  'wkr.geraet.wach.tipp': 'Proszę wydłużyć w telefonie czas wygaszania ekranu (Ustawienia → Wyświetlacz → Wygaszanie ekranu).',
  'wkr.geraet.wach.ohneHttps':
    'Bez https strona nie utrzyma włączonego ekranu – proszę wydłużyć w telefonie czas wygaszania ekranu (Ustawienia → Wyświetlacz → Wygaszanie ekranu).',
  'wkr.geraet.wach.ausblenden': 'Ukryj',
  'wkr.geraet.disq.gesetzt': 'wpisano',
  // Kurztext (en 9 → 15): „dotknij ponownie“ wäre 16.
  'wkr.geraet.disq.nochmal': 'dotknij znowu',
  'wkr.geraet.x.frage': 'Start {nr}: brak startu (X)?',
  'wkr.geraet.x.text': '„X” oznacza: ten start się nie odbył. Należy wpisać tylko wtedy, gdy łódź naprawdę nie wystartowała.',
  'wkr.geraet.x.ja': 'Tak, wpisz X',
  'wkr.geraet.vorsteg.hinweis': 'Dotyczy wszystkich prób tego zawodnika.',

  // Hauptknöpfe am Handy: höchstens etwa 10 Zeichen je Zeile (Probebild B1, 28.11.2026, Glossar stil.probebilder (1)) –
  // „Bez kar“ (penalty = kara), „Cumowanie“ mit 9 Zeichen das längste Wort; das ✓ darf in die zweite Zeile.
  'wkr.geraet.fehlerfrei': 'Bez kar ✓',
  'wkr.geraet.fehlerfrei.ab': 'Odejście OK ✓',
  'wkr.geraet.fehlerfrei.an': 'Cumowanie OK ✓',
  'wkr.geraet.fehlerfreiText': 'bez kar',
  'wkr.geraet.inOrdnung': 'W porządku ✓',
  'wkr.geraet.abschicken': 'Wyślij · {was}',
  'wkr.geraet.abschicken.ab': 'Wyślij odejście · {was}',
  'wkr.geraet.abschicken.an': 'Wyślij cumowanie · {was}',
  // Seit 26.11.2026 (R11-30 (2)) mit Pfeil nach links ↩, gezeichnet in WkrFuss.vue, nicht im Text (fehlt in den
  // Schriften). „Cofnij“ wie auf jeder polnischen Plattform (Glossar undo), nie „Powrót“ – das ist der Rückweg.
  'wkr.geraet.zurueck': 'Cofnij',

  'wkr.geraet.zuletzt': 'Ostatnie',
  'wkr.geraet.entwuerfe': 'Szkice {n}',
  'wkr.geraet.entwurf': 'Szkic',
  'wkr.geraet.oeffnen': 'Otwórz',
  'wkr.geraet.korrigieren': 'Popraw',
  'wkr.geraet.soLassen': 'Zostaw tak',
  'wkr.geraet.rueckgaengig': 'Cofnij',
  'wkr.geraet.rueckfrage': 'Komputer sterujący: start {nr} ma tam inny wpis ({steht})',
  'wkr.geraet.abgelehnt': 'Nie przyjęto startu {nr}: {grund}',
  // Nachricht über die Leitung = „wiadomość“ wie in pl/betrieb.ts (geraete.fehler.abgewiesen, kontingent); „komunikat“
  // bleibt der Text auf der Anzeigetafel (Glossar message; Review B3, 29.11.2026).
  'wkr.geraet.verworfen': 'Serwer odrzucił wiadomość.',
  'wkr.geraet.stufe.uebernommen': 'przyjęto',
  'wkr.geraet.stufe.unterwegs': 'w drodze',
  'wkr.geraet.stufe.rueckfrage': 'zapytanie',
  'wkr.geraet.stufe.abgelehnt': 'odrzucono',
  'wkr.geraet.stufe.vorschlag': 'propozycja',
  'wkr.geraet.verwaist': 'Startu {nr} nie ma już w kolejności (odłożony). Zachować szkic?',
  'wkr.geraet.behalten': 'Zachowaj',
  'wkr.geraet.verwerfen': 'Odrzuć',

  'wkr.geraet.korrektur.titel': 'Korekta startu {nr}',
  'wkr.geraet.korrektur.vorschlagTitel': 'Korekta startu {nr} – już tylko jako propozycja',
  'wkr.geraet.korrektur.abschicken': 'Wyślij korektę',
  'wkr.geraet.korrektur.vorschlag': 'Wyślij jako propozycję',
  'wkr.geraet.korrektur.abbrechen': 'Anuluj korektę',
  'wkr.geraet.korrektur.frage': 'Poprawić start {nr}?',
  'wkr.geraet.korrektur.frageVorschlag': 'Start {nr}: wysłać korektę jako propozycję?',

  'wkr.geraet.mehr': 'Więcej …',
  'wkr.geraet.mehr.zu': 'Mniej',
  'wkr.geraet.bemerkung': 'Uwagi',
  'wkr.geraet.pausieren': 'Wstrzymaj (papier)',
  // „Sign off“ = wylogować się (das Gerät meldet sich ab), nie „wycofać“ (ein Starter zieht zurück, Glossar withdraw und
  // stil.weitere_woerter); der Knopf kurz „Wyloguj“ wie auf den Plattformen und betrieb.wkr.abmelden.
  'wkr.geraet.abmelden': 'Wyloguj',
  'wkr.geraet.abmelden.frage': 'Wylogować się z tej listy?',
  'wkr.geraet.abmelden.text':
    'Od teraz obowiązuje arkusz papierowy; lista zostanie zdjęta z tego urządzenia. Komputer sterujący widzi, od którego startu, i może ją ponownie przydzielić.',
  'wkr.geraet.weiter': 'Dalej cyfrowo',

  'wkr.geraet.ruhe.warte': 'Łączenie z komputerem sterującym …',
  'wkr.geraet.ruhe.warte.lange':
    'Trwa to dłużej? „Połącz ponownie” wczytuje stronę od nowa – szkice i wysłane wpisy zostają zachowane.',
  'wkr.geraet.neuVerbinden': 'Połącz ponownie',
  // en „on the course“ = tor (Glossar course), wie „{nrs} na torze“ unten.
  'wkr.geraet.ruhe.leer': 'Brak łodzi na torze.',
  'wkr.geraet.ruhe.naechster': 'Następny start: {nr} ({klasse})',
  'wkr.geraet.ruhe.pausiert': 'Wstrzymano – obowiązuje arkusz papierowy',
  'wkr.geraet.ruhe.abgemeldet': 'Wylogowano – obowiązuje arkusz papierowy',
  'wkr.geraet.ruhe.papier': 'Komputer sterujący przełączył tę listę na papier.',
  'wkr.geraet.ruhe.papier.hint': 'Proszę wpisywać na arkuszu papierowym – tutaj nie trzeba niczego dotykać.',
  'wkr.geraet.ruhe.abgeschlossen': '{punkt}: zamknięto ✓',
  'wkr.geraet.ruhe.abgeschlossen.hint': 'Korekty trafiają do komputera sterującego już tylko jako propozycja.',
  'wkr.geraet.ruhe.entfaellt': '{liste} – nie dotyczy ({klasse})',
  'wkr.geraet.ruhe.spaeter': 'Dla tej listy nie ma jeszcze formularza – proszę wpisywać na arkuszu papierowym.',
  // „Withdrawn“ = die Liste wurde dem Gerät entzogen (odebrano), kein Rücktritt eines Starters („wycofać“, Glossar
  // withdraw) – der Bericht meldet hier eine Lücke, die keine ist.
  'wkr.geraet.ruhe.entzogen': 'Odebrano – to urządzenie już nie wpisuje.',
  'wkr.geraet.ruhe.abmeldung': 'Wylogowano z listy {liste} – obowiązuje arkusz papierowy.',
  'wkr.geraet.ruhe.abmeldung.hint':
    'Aby znów wpisywać cyfrowo, należy na komputerze sterującym ponownie przydzielić listę temu urządzeniu.',
  'wkr.geraet.ruhe.abmeldung.zuletzt': 'Ostatnio wysłano stąd:',
  'wkr.geraet.ruhe.entzogen.entwuerfe': 'Niewysłane szkice – proszę przepisać je na arkusz papierowy:',
  'wkr.geraet.ruhe.keineListe': 'Temu urządzeniu nie przydzielono żadnej listy.',
  // --- W3.4: Więcej (Abschluss, Ansicht, Sprache, Probe), Liste abschließen, Probe, Übung ---
  'wkr.geraet.ansicht': 'Widok',
  // Wie theme.mode.auto/light/dark (allgemein.ts): „Jak w urządzeniu“, Jasny/Ciemny.
  'wkr.geraet.ansicht.geraet': 'Jak w urządzeniu',
  'wkr.geraet.ansicht.sonne': 'Słońce',
  'wkr.geraet.ansicht.hell': 'Jasny',
  'wkr.geraet.ansicht.dunkel': 'Ciemny',
  'wkr.geraet.ansicht.links': 'Dla leworęcznych',
  // Die Namen der Sprachen stehen nicht im Katalog: Eigennamen aus i18n/sprachen.ts sprachName (A-20, 28.11.2026).
  'wkr.geraet.sprache': 'Język',
  // Scheibe A7, SG6 (28.11.2026): Der Satz nennt den Grund für genau die gewählte Sprache.
  'wkr.geraet.sprache.nurBedien': 'Kody i tytuły pozostają w języku listy – regulamin nie ma ich w tym języku.',
  // Prüfbefund 28.11.2026 (WKR_ANNAHMEN SG3): Liste aus einem eigenen Aufbau (konfiguracja) – nur Codes und
  // Disq.-Texte wechseln. „boi“ = Genitiv Plural von boja (Glossar buoy: Lücke, die keine ist).
  'wkr.geraet.sprache.eigeneKoepfe':
    'Własna konfiguracja: nazwa listy oraz nagłówki kolumn i boi pozostają w języku listy; zmieniają się tylko kody i teksty dyskw.',
  // Probe = „test“, nie „próba“ (attempt, Glossar trial_run).
  'wkr.geraet.probe': 'Test',
  'wkr.geraet.uebung.ende': 'Opuść trening',
  // Übung: andere Klasse vorziehen (Nutzer 22.11.2026, R7-45, WKR_ANNAHMEN Y4).
  'wkr.geraet.uebung.vorziehen': 'Przesuń klasę do przodu',
  'wkr.geraet.uebung.vorziehenHint': 'Następny start będzie z tej klasy, potem kolejność wraca do normalnej.',
  'wkr.geraet.uebung.beenden': 'Zakończ trening',
  'wkr.geraet.uebung.erklaerung.titel': 'Jak przebiega trening',
  'wkr.geraet.uebung.erklaerung':
    'Starty 1–{n} bez nazwisk, w klasach regulaminu. Starty przychodzą po kolei, tak jak pokazuje je zezwolenie na start. Potwierdzenie przychodzi krótko po wysłaniu, czasem też zapytanie. Nic nie trafia do komputera sterującego.',

  'wkr.geraet.abschluss': 'Zamknij listę',
  'wkr.geraet.abschluss.titel': 'Zamknij {liste} · {punkt}',
  // Ohne „twoja“ (kein „ty“ im Fließtext, Glossar stil.anrede).
  'wkr.geraet.abschluss.teil': 'Tylko własna część: {teil}',
  'wkr.geraet.abschluss.abgeschickt': 'wysłano: {n}',
  'wkr.geraet.abschluss.offen': 'zostało {n}: {nrs}',
  'wkr.geraet.abschluss.x': '{n} X: {nrs}',
  // 24.11.2026 (WKR_ANNAHMEN NG1): „Did not start · Disq. X“ unter „Więcej“ – der Regelwerkstext von X (uim-2026.yaml);
  // „brak startu“ ohne Geschlecht (Glossar did_not_start, dort genau dieser Knopf).
  'wkr.geraet.nichtGestartet': 'Brak startu · Dyskw. X',
  'wkr.geraet.nichtGestartet.frage': '{nr}: brak startu?',
  'wkr.geraet.nichtGestartet.hint':
    'W kolumnie dyskw. tego arkusza wpisuje się X (brak startu) – nic więcej. Start odpada wtedy w tej próbie na wszystkich arkuszach i w wynikach.',
  'wkr.geraet.nichtGestartet.text': 'brak startu (dyskw. X)',
  'wkr.geraet.abschluss.leer': '{punkt}: jeszcze brak wierszy z tego urządzenia.',
  // „Name“ = nazwisko, überall gleich (Feld, Knopf, Rückfrage).
  'wkr.geraet.name': 'Nazwisko (sędzia)',
  'wkr.geraet.name.einteilung': 'Z przydziału sędziów na zawodach. Można zmienić tutaj, jeśli ten arkusz prowadzi ktoś inny.',
  'wkr.geraet.name.abweichend': 'Zmieniono na tym urządzeniu – w przydziale: {name}. Komputer sterujący widzi różnicę.',
  'wkr.geraet.name.eigen': 'Wpisano na tym urządzeniu – na zawodach nikt nie jest przydzielony.',
  'wkr.geraet.name.ohne':
    'Na zawodach nikt nie jest przydzielony. Przy zamykaniu arkusza pojawi się pytanie o nazwisko; można je też wpisać tutaj.',
  'wkr.geraet.name.setzen': 'Użyj tego nazwiska',
  'wkr.geraet.name.zurueck': 'Jak w przydziale',
  'wkr.geraet.abschluss.name': 'Nazwisko sędziego',
  'wkr.geraet.abschluss.namePflicht': 'Proszę wpisać nazwisko – liczy się jako podpis.',
  'wkr.geraet.abschluss.rest': 'Reszta na papierze',
  'wkr.geraet.abschluss.rest.hint': 'Pozostałe starty są na arkuszu papierowym.',
  'wkr.geraet.abschluss.restPflicht':
    'Niektóre starty jeszcze zostały – należy zaznaczyć „Reszta na papierze”, inaczej listy nie da się zamknąć.',
  'wkr.geraet.abschluss.unterwegs': 'Wysyłanie zamknięcia …',
  'wkr.geraet.abschluss.angenommen': '{punkt}: zamknięto ✓',
  'wkr.geraet.abschluss.abgelehnt': 'Nie zamknięto: {grund}',
  // „Wróć“ statt „Powrót“ (Rückweg der Maske) bzw. „Wstecz“ (nur der Pfeil der Navigation).
  'wkr.geraet.abschluss.zurueck': 'Wróć do formularza',
  'wkr.geraet.abschluss.band': '{punkt}: koniec – zamknąć listę?',
  // Nutzer 21.11.2026 (W3-40, AM10): Das Band nennt den Zweck; „Więcej → Zamknij listę“ entfiel.
  'wkr.geraet.abschluss.zweck': 'Podpis – {punkt}: wszystkie klasy tej próby na tej liście; zastępuje podpis na arkuszu.',
  // R6-10: Rückfrage, solange der Lauf noch läuft.
  'wkr.geraet.abschluss.laeuft.titel': '{punkt}: jeszcze trwa',
  'wkr.geraet.abschluss.laeuft': '{punkt}: jeszcze trwa ({was}) – mimo to zamknąć?',
  'wkr.geraet.abschluss.laeuft.unterwegs': '{nrs} na torze',
  'wkr.geraet.abschluss.laeuft.offen':
    'nastąpi jeszcze {n} start | nastąpią jeszcze {n} starty | nastąpi jeszcze {n} startów',
  'wkr.geraet.abschluss.laeuft.ja': 'Mimo to zamknij',
  'wkr.geraet.abschluss.laeuft.nein': 'Zaczekaj',
  // Parcours-Ampel in der Starterkarte (Nutzer 21.11.2026, P-03, AM9).
  'wkr.geraet.ampel.gruen': 'można startować',
  'wkr.geraet.ampel.rot': 'na trasie',
  'wkr.geraet.ampel.frei': 'zakończono',
  // Ordnungszahl vorn wie „1. próba“ (Glossar attempt).
  'wkr.geraet.punkt.lauf': '{n}. próba',

  'wkr.geraet.probe.band': 'Test – nic nie jest wysyłane',
  'wkr.geraet.probe.bandFertig': 'Test zakończony',
  'wkr.geraet.probe.ende': 'Od teraz wszystko jest wysyłane: tu pojawia się każdy start, który pokazuje zezwolenie na start.',
  'wkr.geraet.probe.endeUebung': 'Dalej z treningiem: tu pojawia się każdy start treningowy – nic nie jest wysyłane.',
  'wkr.geraet.probe.wiederholen': 'Powtórz test',
  'wkr.geraet.probe.titel': 'Test',
  'wkr.geraet.probe.ueberspringen': 'Pomiń',
  'wkr.geraet.probe.schritt': 'Krok {i} z {n}:',
  // Schritte der Probe im Imperativ wie die Anleitungen der Plattformen („Dotknij …“).
  'wkr.geraet.probe.code': 'Dotknij kodu {code}.',
  'wkr.geraet.probe.zurueck': 'Dotknij „{knopf}”.',
  'wkr.geraet.probe.haupt': 'Dotknij „{knopf}” – formularz przejdzie dalej.',
  'wkr.geraet.probe.x': 'Dotknij dwa razy X, potem „{knopf}”.',
  'wkr.geraet.probe.warte':
    'Tak formularz przechodzi dalej: numer zostaje na chwilę, potem błysk – przez 1 s nie przyjmuje danych.',
  'wkr.geraet.probe.fertig': 'Test wykonany.',
  'wkr.geraet.probe.los': 'Zaczynamy',

  // Wahl der Übung: spricht die Oberflächensprache (t()).
  'wkr.geraet.uebung.titel': 'Trening bez połączenia',
  'wkr.geraet.uebung.hint': 'Zmyślone starty, nic nie trafia do komputera sterującego. Zapisywane są tylko ustawienia widoku.',
  'wkr.geraet.uebung.regelwerk': 'Regulamin',
  'wkr.geraet.uebung.dm': 'Regulamin DM',
  // „rule 960“ = przepis 960 (Glossar stil.weitere_woerter).
  'wkr.geraet.uebung.uim': 'Przepis UIM 960',
  'wkr.geraet.uebung.liste': 'Lista',
  'wkr.geraet.uebung.steg': 'Pomost',
  'wkr.geraet.uebung.stegAb': 'Pomost – tylko odejście',
  'wkr.geraet.uebung.stegAn': 'Pomost – tylko cumowanie',
  'wkr.geraet.uebung.tor5': 'Bramka 5',
  'wkr.geraet.uebung.mueb': 'Człowiek za burtą',
  'wkr.geraet.uebung.vorsteg': 'Wejście na pomost',
  // Knopf im Imperativ (Glossar stil.knoepfe, Review B3 29.11.2026); „start“ ist hier das Verb, nicht der Start des
  // Glossars – die Lücke im Bericht ist keine.
  'wkr.geraet.uebung.start': 'Rozpocznij trening',
  'wkr.geraet.uebung.link': 'Trening bez połączenia',
  'wkr.geraet.uebung.koppeln': 'Sparuj to urządzenie',
  // W4.2 Bojen-Maske (21.11.2026): Spaltenköpfe wie auf dem Bogen kommen aus der Sicht, hier nur Bedientexte.
  // Hin/Rück = TAM/POWRÓT (Glossar outward/return_run, wie „tam i z powrotem“).
  'wkr.geraet.bojen.weg': 'Kierunek',
  'wkr.geraet.bojen.hinweg': 'TAM',
  'wkr.geraet.bojen.rueckweg': 'POWRÓT',
  'wkr.geraet.bojen.gesetzt': '✔ {punkte}',
  'wkr.geraet.bojen.zaehler': '{n}× = {punkte}',
  'wkr.geraet.bojen.zaehlerLeer': '0×',
  'wkr.geraet.bojen.max': 'najwyżej {n}×',
  'wkr.geraet.bojen.beruehrt': 'Dotknięcie',
  // „speed lap“ = szybkie okrążenie – nie „runda“ (das ist heat, Glossar).
  'wkr.geraet.bojen.durchfahrt': '2. przejazd (szybkie okrążenie)',
  'wkr.geraet.bojen.durchfahrtKurz': '(2. przejazd)',
  'wkr.geraet.bojen.klassenWechsel': 'Uwaga, zmiana klasy! {klasse}',
  'wkr.geraet.probe.boje': 'Przy „{halt}” dotknij przycisku „{knopf}”.',
  'wkr.geraet.probe.bojeZaehler': 'Przy „{halt}” dotknij dwa razy „{knopf}” – to liczy się jako 2 dotknięcia ({punkte}).',
  'wkr.geraet.probe.bojeRueckweg': 'Dotknij „{knopf}” – pojawią się boje drogi powrotnej.',
  'wkr.geraet.probe.bojeAbschicken': 'Wyślij',
  'wkr.geraet.probe.bojeDisq':
    'Przy „{halt}” dotknij „{boje}” (dotknięcie). Potem „{knopf}” i wybierz „{halt}” „{boje}” – albo przytrzymaj „{boje}”. Dotknij dwa razy „{code}”, potem „Gotowe” – punkty zostają, litera zostaje dodana.',
  // „boi“ = Genitiv/Lokativ von boja (Glossar buoy: Lücke, die keine ist).
  'wkr.geraet.bojen.disqModus': 'Dyskw. przy boi …',
  'wkr.geraet.bojen.disqTitel': 'Dyskw. – {boje}',
  'wkr.geraet.bojen.disqHint':
    'Numer startowy {nr}: punkty przy tej boi zostają, litery zostają dodane. Można wybrać kilka – potem „Gotowe”.',
  // Mehrfachwahl an einer Boje (BZ7, 22.11.2026 – R7-14): „Gotowe“ schließt die Wahl und zeigt wieder die Bojen.
  'wkr.geraet.bojen.disqFertig': 'Gotowe',
  'wkr.geraet.bojen.disqFertigMit': 'Gotowe · {codes}',
  'wkr.geraet.bojen.disqOrt': 'Dyskw. – przy której boi?',
  'wkr.geraet.bojen.disqOrtText':
    'Numer startowy {nr}: gdzie zawodnik został zdyskwalifikowany? Bez miejsca: „Bez boi / cała trasa”.',
  'wkr.geraet.bojen.disqKeineBoje': 'Bez boi / cała trasa',
  // Nutzer 24.11.2026: „← Zurück“ statt „← Andere Stelle“; Zurück der Navigation = „Wstecz“ (Glossar
  // stil.weitere_woerter).
  'wkr.geraet.bojen.disqOrtZurueck': '← Wstecz',
  'wkr.geraet.bojen.disqGesetzt': 'Dyskw. {code}',
  'wkr.geraet.bojen.hin': 'Tam',
  'wkr.geraet.bojen.rueck': 'Powrót',
  'wkr.geraet.bojen.ansicht': 'Boje',
  'wkr.geraet.bojen.ansicht.gedreht': 'Powrót odwrócony',
  'wkr.geraet.bojen.ansicht.gedreht.text':
    'Tam i powrót w tej samej kolejności: każda bramka lub boja jest na obu zakładkach w tym samym miejscu.',
  'wkr.geraet.bojen.ansicht.fahrt': 'Kolejność przejazdu',
  'wkr.geraet.bojen.ansicht.fahrt.text': 'Obie zakładki tak, jak płynie łódź: powrót od nawrotu do mety.',
  // Kurztext (en 15 → 22): „Wszystko na jednej liście“ wäre 25.
  'wkr.geraet.bojen.ansicht.untereinander': 'Jedna lista',
  'wkr.geraet.bojen.ansicht.untereinander.text':
    'Jedna zakładka bez przełącznika: tam i powrót jedno pod drugim, tak jak płynie łódź.',
  'wkr.geraet.uebung.liste.gate135': 'Bramki 1/3/5',
  'wkr.geraet.uebung.liste.knoten': 'Węzły (przy stole)',
  'wkr.geraet.uebung.liste.zeit': 'Czas (pomiar czasu)',
  'wkr.geraet.uebung.liste.gate245': 'Bramki 2/4/5',
  'wkr.geraet.uebung.liste.parcoursms': 'Trasa ze startem i metą',
  'wkr.geraet.uebung.liste.parallel': 'Slalom równoległy, trasa A',
  // W5.1 Pad-Rahmen und Maskenwahl (22.11.2026, Plan docs/plan-wkr-w5.md §4)
  'wkr.geraet.seite': 'Kolejka i wpisy',
  'wkr.geraet.seite.schlange': 'Kolejka',
  'wkr.geraet.seite.aktiv': 'aktywny',
  'wkr.geraet.seite.eintraege': 'Wpisy – to zostanie wysłane',
  'wkr.geraet.seite.punkte': '{n} pkt',
  // PD5: Band beim Wechsel des Laufs („23 · 2. PRÓBA“), Ordnungszahl vorn wie „1. próba“.
  'wkr.geraet.attempt': '{nr} · {n}. PRÓBA',
  'wkr.geraet.maske': 'Formularz',
  'wkr.geraet.maske.knoepfe': 'Przyciski',
  // „Rysunek“ wie im Assistenten („Na rysunku“) und bei bild.lage („Położenie rysunku“): gezeigt wird die Zeichnung des
  // Parcours (Review B3, 29.11.2026, vorher „Obraz“ – heißt polnisch eher Bild/Gemälde).
  'wkr.geraet.maske.bild': 'Rysunek',
  'wkr.geraet.maske.text': 'Tabela',
  'wkr.geraet.maske.folgt': '{maske} – wkrótce',
  // W5.5 (22.11.2026): Maske „Tabela“ für Geübte (WkrTabelle, TB1–TB5).
  'wkr.geraet.maske.nurPad': '{maske} (tylko tablet)',
  // Spaltenkopf der Startnummer: „Nr“ ohne Punkt (Glossar race_number).
  'wkr.geraet.tabelle.nr': 'Nr',
  'wkr.geraet.tabelle.stand': 'Stan',
  'wkr.geraet.tabelle.tasten': 'Tab/Enter: następna komórka · Enter w ostatniej komórce: wyślij',
  'wkr.geraet.tabelle.tastenKorrektur': 'Korekta: Enter w ostatniej komórce pyta „stare → nowe” · Esc: anuluj',
  'wkr.geraet.tabelle.fehlerZahl': 'sprawdź {n} komórkę | sprawdź {n} komórki | sprawdź {n} komórek',
  'wkr.geraet.tabelle.fehler.zeichen-fremd': 'Ten znak jest tu niedozwolony',
  'wkr.geraet.tabelle.fehler.code-unbekannt': 'To nie jest kod kary tego arkusza',
  'wkr.geraet.tabelle.fehler.boje-punkte': 'Punkty się nie zgadzają (5 za dotknięcie)',
  'wkr.geraet.tabelle.fehler.zeit-unlesbar': 'Nieczytelny czas',
  'wkr.geraet.tabelle.fehler.zu-lang': 'Za długie',
  'wkr.geraet.tabelle.fehler.nicht-darstellbar': 'Tak nie można (litera dwa razy lub zła kolumna)',
  'wkr.geraet.tabelle.fehler.code-zu-oft': 'Za często – ta kara nie może wystąpić tyle razy w jednej próbie',
  // „attempt“ meint hier den nächsten Anlauf an demselben Fehler (deutsch „Versuch“), nicht den Lauf – „próba“ trägt
  // beides wie das englische Wort (Glossar attempt, Hinweis).
  'wkr.geraet.tabelle.fehler.code-danach': 'Za często – następna próba to dyskwalifikacja (kolumna dyskw.)',
  'wkr.geraet.maske.fest': 'Ustalone przez komputer sterujący.',
  // W5.2 Maske „Rysunek“ (22.11.2026, Plan docs/plan-wkr-w5.md §5); vor {klasse} ein Gedankenstrich (Glossar
  // stil.probebilder (4)).
  'wkr.geraet.bild': 'Rysunek trasy – {klasse}',
  'wkr.geraet.bild.racecourse': 'Trasa {rc}',
  'wkr.geraet.bild.startZiel': 'Start/meta',
  // Wahl Hin/Rück/Rück 2 – „droga“ wie „droga tam“/„droga powrotna“ (Glossar outward/return_run).
  'wkr.geraet.bild.weg': 'Droga',
  'wkr.geraet.bild.hin': 'TAM',
  'wkr.geraet.bild.rueck': 'POWRÓT',
  'wkr.geraet.bild.rueck2': 'POWRÓT 2 · szybkie okrążenie',
  'wkr.geraet.bild.ersatz': 'Boje tej listy',
  // Namensnennung unter der Parcours-Zeichnung auf dem Gerät (Prüfbefund 22.11.2026, CC BY-NC-SA 4.0 Abschnitt 3(a))
  'wkr.geraet.nachweis':
    'Rysunek: {urheber}, dostosowany dla Alcatraz (obrócony, przyciemniony, oznaczony). Źródło: {quelle} (wersja {commit}).',
  'wkr.geraet.nachweis.lizenz': 'Licencja: {lizenz}',
  'wkr.geraet.bild.disqTippe': 'Numer startowy {nr}: na rysunku dotknij boi, przy której zawodnik został zdyskwalifikowany.',
  'wkr.geraet.bild.disqAbbrechen': 'Anuluj',
  'wkr.geraet.bild.schalter': '✔ {punkte}',
  'wkr.geraet.bild.zaehler': '{n}×',
  // Lage der Zeichnung unter „Więcej → Widok“ (Nutzer 24.11.2026, BL1): seit 26.11.2026 (R11-13, BL7) auch die Klassen
  // nach Start/Ziel (nicht mehr nach dem Steg); der Satz nennt, wo die Wende liegt. Klassen „Start/meta …“,
  // Parallelslalom kurz „Start …“: bestätigt 27.11.2026 (R12-18 (1)). „położenie“ = Lage, nicht „stanowisko“ (position
  // eines WKR, Glossar) – der Bericht meldet bei „Position“ eine Lücke, die keine ist.
  'wkr.geraet.bild.lage': 'Położenie rysunku',
  'wkr.geraet.bild.lage.klasse.links': 'Start/meta po lewej',
  'wkr.geraet.bild.lage.klasse.oben': 'Start/meta u góry',
  'wkr.geraet.bild.lage.klasse.rechts': 'Start/meta po prawej',
  'wkr.geraet.bild.lage.klasse.unten': 'Start/meta na dole',
  'wkr.geraet.bild.lage.klasse.links.text': 'Start/meta po lewej, bramka 5 po prawej.',
  'wkr.geraet.bild.lage.klasse.oben.text': 'Start/meta u góry, bramka 5 na dole.',
  'wkr.geraet.bild.lage.klasse.rechts.text': 'Start/meta po prawej, bramka 5 po lewej.',
  'wkr.geraet.bild.lage.klasse.unten.text': 'Start/meta na dole, bramka 5 u góry.',
  'wkr.geraet.bild.lage.parallel.links': 'Start po lewej',
  'wkr.geraet.bild.lage.parallel.oben': 'Start u góry',
  'wkr.geraet.bild.lage.parallel.rechts': 'Start po prawej',
  'wkr.geraet.bild.lage.parallel.unten': 'Start na dole',
  'wkr.geraet.bild.lage.parallel.links.text': 'Start/meta po lewej, boja 5 po prawej.',
  'wkr.geraet.bild.lage.parallel.oben.text': 'Start/meta u góry, boja 5 na dole.',
  'wkr.geraet.bild.lage.parallel.rechts.text': 'Start/meta po prawej, boja 5 po lewej.',
  'wkr.geraet.bild.lage.parallel.unten.text': 'Start/meta na dole, boja 5 u góry.',
  // Prüfbefund 24.11.2026 (BL1): „Automatycznie“ = keine eigene Wahl, die Zeichnung liegt wie auf dem Bogen, soweit der
  // Platz es zulässt (wkr/bild.ts wirksameDrehung).
  'wkr.geraet.bild.lage.auto': 'Automatycznie',
  'wkr.geraet.bild.lage.vorgabe':
    'Automatycznie: rysunek leży jak na arkuszu, o ile pozwala na to miejsce. Inne położenie obowiązuje na tym urządzeniu dla tej listy.',
  'wkr.geraet.probe.bild': 'Na rysunku przy „{halt}” dotknij boi „{knopf}”.',
  'wkr.geraet.uebung.maske': 'Formularz',
  // W5.3 Knoten-Prüfliste am Tisch (22.11.2026, KN7/KN8) – „lista kontrolna“ (Glossar stil.weitere_woerter).
  'wkr.geraet.ziffern.loeschen': 'Usuń ostatnią cyfrę',
  'wkr.geraet.pruef.nr': 'Nr',
  'wkr.geraet.pruef.offen': 'zostało {n} / {m}',
  'wkr.geraet.pruef.tippen': 'Wpisz numer startowy',
  'wkr.geraet.pruef.unbekannt': 'Numeru {nr} nie ma na tej liście.',
  'wkr.geraet.pruef.korrektur': 'Nr {nr} został już wysłany – to jest korekta.',
  'wkr.geraet.pruef.erledigt':
    'Nr {nr} jest już zapisany. Mimo to można wysłać – komputer sterujący zapyta, jeśli jest różnica.',
  'wkr.geraet.pruef.letzte': 'Ostatni: {nr} {stand}',
  'wkr.geraet.pruef.richtig': 'dobrze',
  'wkr.geraet.pruef.falsch': 'źle · {n}',
  // KN9–KN11 (Nutzer 22.11.2026, R8-27/R8-31/R8-32): Vorschlag, „Wszystko dobrze“, Rückfrage bei erfasster Nummer.
  // Kurztext (en 13 → 19): „✓ Wszystkie poprawnie“ wäre 21 – darum „dobrze“ wie bei „richtig“.
  'wkr.geraet.pruef.vorschlag': 'Następny: {nr} ({klasse})',
  'wkr.geraet.pruef.alleRichtig': '✓ Wszystko dobrze',
  'wkr.geraet.pruef.restRichtig': '✓ Reszta dobrze · Σ {n}',
  'wkr.geraet.pruef.frage': 'Nr {nr} jest już zapisany – poprawić?',
  'wkr.geraet.pruef.frageJa': 'Tak, popraw',
  'wkr.geraet.pruef.frageNein': 'Nie',
  'wkr.geraet.pruef.frageOffen': 'Najpierw wybierz Tak lub Nie',
  'wkr.geraet.pruef.abschicken': 'Wyślij · Σ {n}',
  'wkr.geraet.pruef.korrigieren': 'Wyślij korektę · Σ {n}',
  'wkr.geraet.pruef.offene': 'Pozostałe ({n})',
  'wkr.geraet.pruef.abgeschlossen': 'Lista zamknięta',
  // W5.4 Zeit-Listen mit Ziffernblock (22.11.2026, WKR_ANNAHMEN ZT1–ZT4): Taste mit dem Dezimalzeichen der Sprache
  // (polnisch Komma, SPRACHDATEN.pl.dezimal); Kurztext (en 13 → 19) – „Przecinek dziesiętny“ wäre 20.
  'wkr.geraet.zeit.felder': 'Pola czasu',
  'wkr.geraet.zeit.komma': 'Przecinek',
  'wkr.geraet.zeit.deutung': '= {min} min {sek} s',
  'wkr.geraet.zeit.deutungSek': '= {sek} s',
  'wkr.geraet.zeit.unlesbar': 'tego nie da się odczytać',
  'wkr.geraet.zeit.getippt': '(wpisano: {text})',
  // „brakuje“ verlangt den Genitiv: one „czasu“, few und many „czasów“ (wie „brakuje dwóch czasów“).
  'wkr.geraet.zeit.nochOffen': 'brakuje {n} czasu | brakuje {n} czasów | brakuje {n} czasów',
  'wkr.geraet.zeit.abschicken': 'Wyślij czasy ✓',
  // „brak czasu“ wie die Zelle am Bedienrechner (betrieb.wkr.zelle.keineZeit) – derselbe englische Text „no time“.
  'wkr.geraet.keineZeit.kurz': 'brak czasu',
  'wkr.geraet.keineZeit.knopf': 'Brak czasu dla „{feld}” …',
  'wkr.geraet.keineZeit.frage': 'Dlaczego brak czasu dla „{feld}”?',
  'wkr.geraet.keineZeit.stand': '{feld}: brak czasu – {grund}',
  // Derselbe englische Text „Undo“ wie zurueck/rueckgaengig, darum dasselbe Wort.
  'wkr.geraet.keineZeit.aufheben': 'Cofnij',
  'wkr.geraet.keineZeit.grund.anlage': 'awaria pomiaru czasu',
  'wkr.geraet.keineZeit.grund.nichtImZiel': 'brak dotarcia do mety',
  'wkr.geraet.keineZeit.grund.anderes': 'inny powód',
  'wkr.geraet.probe.zeit': 'Przy „{feld}” wpisz {zeit} – poniżej widać, jak odczyta to komputer sterujący.',
  // Mit dem Dezimalzeichen der Sprache (Komma), wie die Taste es schreibt.
  'wkr.geraet.probe.zeitWert': '83,45',
  'wkr.geraet.probe.zeitRest':
    'Klawiatura przeszła do następnego pola. Kolejne czasy są opcjonalne – dla treningu można tu wpisać czas albo wybrać „{knopf}”.',
} satisfies Record<keyof typeof de, string>
