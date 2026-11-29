import type de from '../de/listenoptionen'

/** Polnisch zu de/listenoptionen.ts – genau dieselben Schlüssel. */
export default {
  // „race official“ (Regel 960, Pkt. 1) = „sędzia“, Reiter „Sędziowie“ (Glossar race_official).
  'wkr.title': 'Sędziowie',
  'wkr.intro':
    'Kto prowadzi którą listę – wpisuje się raz dla wszystkich klas i prób, a nie na każdej liście od nowa. Każdy tor ma własnych sędziów; to, które nazwisko trafia na listę, wynika z jej klasy. Klawisz Enter przechodzi do następnego pola. Nazwiska prowadzi się tylko tutaj; widok przykładowy wyżej, przy konfiguracji, pokazuje je w nagłówku list.',
  'wkr.list': 'Lista',
  'wkr.name': 'Nazwisko',
  'wkr.nameFor': 'Nazwisko: {list}, {parcours}',
  'wkr.moreLists': 'Nieużywane listy, przy których nadal jest nazwisko',
  'wkr.noClasses': 'brak klasy',
  'wkr.notUsed': 'Żadna klasa tego toru nie ma tej listy.',
  // Dahinter folgt der Verweis auf den Reiter „Przeplot“ (WkrEinteilung.vue), darum „w zakładce“.
  'wkr.noParcours': 'Nie ma jeszcze żadnego toru. Tory i ich klasy ustawia się w zakładce',
  'wkr.classesNote':
    'Listy pochodzą z wybranej konfiguracji. Przy innej konfiguracji nazwiska zostają przy listach, które są także tam. To, które klasy startują na którym torze, ustawia się w zakładce',
  'wkr.privacyNote': 'Nazwiska są zapisywane w kopii zapasowej, ale nie w szablonie: szablon nie zawiera nazwisk osób.',
  // Platzhalter mit Doppelpunkt: {list} und {parcours} sind Namen und werden nicht gebeugt.
  'wkr.languageFor': 'Język arkusza: {list}, {parcours}',
  'wkr.languageAll': 'Wszystkie arkusze na',
  'wkr.languageAllApply': 'Zastosuj',
  'wkr.languageAllSame': 'Wszystkie arkusze są w języku: {language}.',
  'wkr.languageAllParallel': '„Wszystkie arkusze na …” dotyczy obu tabel, także tras A i B.',
  // Sätze ohne Aufzählung genau zweier Sprachen (Plan Sprachen §1.5, 28.11.2026): Das Regelwerk kann mehr anbieten.
  // Ausnahme Aushang der Codes: eigene Sprache unter Einstellungen → Listen (SP-01, Nutzer 28.11.2026).
  'wkr.languageNote': 'Obok każdego nazwiska widnieje język jego arkusza jako krótki kod, dwujęzycznie z „+EN” (np. PL+EN): dla każdej listy i toru, bo na każdym torze siedzi osobna grupa, oraz dla wszystkich klas i prób. Domyślny jest język regulaminu ({language}); pozostałe listy drukuje się w nim – oprócz kart obiegowych i wywieszki kodów, których język ustawia się w sekcji „Ustawienia → Listy”.',
  'wkr.parallel.title': 'Slalom równoległy: trasy A i B',
  // „Fahrweg“ = „tor przejazdu“ (der Weg des Bootes), getrennt von „trasa“ (racecourse) und „tor“ allein (course).
  'wkr.parallel.intro': 'Kto w slalomie równoległym prowadzi który arkusz – dla każdej trasy czas, pomost i tor przejazdu. Język arkusza widnieje obok nazwiska, dla każdej trasy i listy – oddzielnie od manewrowania.',

  'preview.title': 'Tak wyglądają listy',
  'preview.mark': 'Widok przykładowy',
  'preview.tabs': 'Stanowiska konfiguracji',
  'preview.intro':
    'Listy wybranej konfiguracji dla jednej klasy, jedna zakładka na stanowisko – z przykładowymi numerami startowymi zamiast prawdziwych zawodników. Widok przykładowy nie jest drukowany.',
  // Dahinter folgt der Verweis „Sędziowie“ (WkrVorschau.vue), darum „w sekcji“.
  'preview.names':
    'W nagłówku widnieje nazwisko przydzielone do listy na torze danej klasy – tylko do wyświetlenia. Jeśli nikt nie jest przydzielony, widnieje, jak na papierze, pusta linia. Nazwisko można wpisać tylko w sekcji',
  'preview.class': 'Klasa',
  'preview.rows': 'Przykładowe wiersze',
  'preview.sprache': 'Język',
  'preview.sprache.eingeteilt': 'zgodnie z przydziałem',
  'preview.uebung': 'Sędziowie mogą przećwiczyć wprowadzanie na telefonie lub tablecie – zeskanuj kod QR własnym urządzeniem:',
  // „P“ wie „przykładowy“ (deutsch „M“ wie Muster, englisch „S“ wie sample).
  'preview.numberPrefix': 'P',
  'preview.count': '{n} lista | {n} listy | {n} list',
  'preview.countParallel': '{n} lista slalomu równoległego | {n} listy slalomu równoległego | {n} list slalomu równoległego',
  // Zahl im Nominativ („w której jest/są …“), damit jede der drei Formen ohne Fügung mit Präposition auskommt.
  'preview.parallelNote':
    'Slalom równoległy: jedna runda eliminacyjna, w której jest {n} start, przykładowe numery startowe w blokach jak w druku (4 lub 2 starty) i jeden wiersz Dummy dla ilustracji. „Przykładowe wiersze” liczą tu starty, zaokrąglone w górę do pełnych par (każda para ma dwie próby). | Slalom równoległy: jedna runda eliminacyjna, w której są {n} starty, przykładowe numery startowe w blokach jak w druku (4 lub 2 starty) i jeden wiersz Dummy dla ilustracji. „Przykładowe wiersze” liczą tu starty, zaokrąglone w górę do pełnych par (każda para ma dwie próby). | Slalom równoległy: jedna runda eliminacyjna, w której jest {n} startów, przykładowe numery startowe w blokach jak w druku (4 lub 2 starty) i jeden wiersz Dummy dla ilustracji. „Przykładowe wiersze” liczą tu starty, zaokrąglone w górę do pełnych par (każda para ma dwie próby).',
  'preview.parallelNoteEmpty':
    'Slalom równoległy: bez przykładowych wierszy – listy rundy eliminacyjnej bez żadnego startu. Od jednego przykładowego wiersza widać bloki (4 lub 2 starty) i wiersz Dummy; „Przykładowe wiersze” liczą tu starty, zaokrąglone w górę do pełnych par.',
  // {parcours} ist ein Name („Tor 1“ oder ein eigener) – hinter dem Doppelpunkt ungebeugt.
  'preview.parcours': 'według przeplotu: {parcours}',
  // {class} bringt sein Nomen mit („Klasa 3“, „Dolphin“): als Subjekt im Nominativ bzw. in Klammern.
  'preview.noParcours': '{class} nie startuje jeszcze na żadnym torze – dlatego w nagłówku nie ma nazwiska, a arkusze są w języku regulaminu. Klasy torów ustawia się w zakładce',
  'preview.noLists': 'Konfiguracja nie ma listy dla tej klasy ({class}).',

  'sheet.overflow':
    '⚠ Nie mieści się na jednym arkuszu A4 (o około {n} wiersz za dużo): opis i podpis przy drukowaniu przechodzą na kolejną stronę – czerwona linia pokazuje koniec strony. | ⚠ Nie mieści się na jednym arkuszu A4 (o około {n} wiersze za dużo): opis i podpis przy drukowaniu przechodzą na kolejną stronę – czerwona linia pokazuje koniec strony. | ⚠ Nie mieści się na jednym arkuszu A4 (o około {n} wierszy za dużo): opis i podpis przy drukowaniu przechodzą na kolejną stronę – czerwona linia pokazuje koniec strony.',
  'sheet.backOverflow':
    '⚠ Opis jest wyższy niż połowa arkusza widoczna po odchyleniu do góry i w druku zostanie obcięty.',

  'listopt.title': 'Listy',
  'listopt.birthdate': 'Pokazuj datę urodzenia na listach zawodników',
  'listopt.origin': 'Przynależność na listach zawodników',
  'listopt.note': 'Listy wyników pokazują przynależność jako skrót, jeśli jest ustawiony. Bez skrótu widnieje pełna nazwa.',
  // Die Namen der Sprachen stehen nicht im Katalog: Eigennamen aus i18n/sprachen.ts sprachName (A-20, 28.11.2026).
  'listopt.language': 'Język list',
  'listopt.language.rule': 'Wszystkie listy drukuje się w języku regulaminu {rulebook}: {language} – niezależnie od języka interfejsu. Dotyczy to list zawodników, list wagowych, listy wejścia na pomost, list wyników oraz – o ile nie wybrano inaczej – wywieszki kodów.',
  'listopt.language.sheets': 'Dla arkuszy sędziów język można wybrać osobno dla każdego arkusza i toru – dowolny język regulaminu, także dwujęzycznie z angielskim:',
  'listopt.language.sheetsFixed': 'Również arkusze sędziów są drukowane w tym języku: regulamin ma swoje teksty tylko w nim.',
  // Sprache des Aushangs der Codes (SP-01, Nutzer 28.11.2026); „code notice“ = „wywieszka kodów“ wie lists.kind.codes
  // (der ausgehängte Zettel mit den Codes, nicht „tablica ogłoszeń“ – das ist das Brett, notice board).
  'listopt.codes.sprache': 'Język wywieszki kodów',
  'listopt.codes.sprache.regelwerk': 'jak w regulaminie ({language})',
  'listopt.codes.sprache.hint': 'Wywieszka kodów wisi przy pomoście dla zawodników i sędziów – na życzenie w języku narodowym, samodzielnie lub z angielskim, i tak samo w zestawieniu wyników. Listy wyników, listy zawodników i listy wagowe pozostają w języku regulaminu.',
  'listopt.runsheet.sprache': 'Język kart obiegowych',
  'listopt.runsheet.sprache.oberflaeche': 'jak interfejs ({language})',
  'listopt.runsheet.sprache.hint': 'Karty obiegowe zostają przy opracowaniu wyników i nie są wywieszane: o ile nie wybrano inaczej, drukuje się je w języku interfejsu, jeśli regulamin go oferuje, w przeciwnym razie w języku regulaminu. Można wybrać dowolny język regulaminu.',
  // Laufzettel = „karta obiegowa“ (Glossar checklist), Layout einer Liste = „układ“ (Glossar setup).
  'listopt.runsheet': 'Układ kart obiegowych',
  'listopt.runsheet.seite': 'jeden wiersz na stronę (kratka z przodu)',
  'listopt.runsheet.liste': 'jeden wiersz na arkusz (kratki obok siebie)',
  'listopt.runsheet.hint': '„Jeden wiersz na stronę”: każda drukowana strona ma własny wiersz z kratką z przodu („Bramki 1 / 3 / 5 – strona 1”); przy wielu stronach wiersze są ułożone w kilku kolumnach. „Jeden wiersz na arkusz” zajmuje mniej miejsca: kratki stron są obok siebie, a obok każdej numer strony.',
  'listopt.wkr.title': 'Arkusze sędziów',
  'listopt.wkr.blank': 'Puste wiersze na klasę',
  'listopt.wkr.blankHint': 'Kto zgłosi się po wydruku, zostaje ręcznie wpisany w jeden z pustych wierszy na końcu swojej klasy. Jeśli arkusz zajmuje kilka stron, puste wiersze są na każdej stronie.',
  'listopt.wkr.blankPage': 'Puste wiersze na stronę',
  'listopt.wkr.blankPageHint': 'Oszczędzanie papieru: na wspólnych arkuszach klasy jednej strony dzielą się pustymi wierszami. Są raz na końcu każdej strony pod nagłówkiem „Późne zgłoszenia” zamiast po każdej klasie. Gdyby same miały kosztować dodatkowy arkusz, zostaje z nich tylko jeden.',
  'listopt.wkr.blankPageHintFolge': 'Wspólne arkusze w kolejności startów: puste wiersze są na końcu każdej strony, z pustą komórką klasy – na późne zgłoszenia każdej klasy. Gdyby same miały kosztować dodatkowy arkusz, zostaje z nich tylko jeden.',
  'listopt.wkr.blankSingle': 'Puste wiersze na klasę (arkusze tylko z jedną klasą)',
  'listopt.wkr.perClass': 'Inaczej dla poszczególnych klas',
  // {name} ist die Klasse mit ihrem Nomen („Klasa 3“): Gedankenstrich statt Fügung (Glossar stil.probebilder 4).
  'listopt.wkr.blankFor': 'Puste wiersze – {name}',
  'listopt.wkr.reset': 'Przywróć {n} dla wszystkich klas',
  'listopt.wkr.back': 'Drukuj opis (kary, dyskwalifikacje, rysunek toru) na odwrocie',
  'listopt.wkr.backHint': 'Z przodu zostaje wtedy więcej miejsca na zawodników – przydatne przy konfiguracjach z obszernym opisem. Drukuje się dwustronnie.',
  'listopt.wkr.clubJoint': 'Oszczędzanie papieru: wszystkie klasy jednej listy na jednym arkuszu, bez rysunku toru',
  'listopt.wkr.clubJointHint': 'Dotyczy mistrzostw klubu. Kolumny, których klasa nie ma, są w jej wierszach zakreskowane. Bez tej opcji listy z rysunkiem toru zostają osobno dla każdej klasy, aby każda klasa widziała swój rysunek.',
  // Meisterschaft (DM, UIM): gemeinsame Bögen auf Wunsch, Vorgabe aus (R11-03, 26.11.2026).
  'listopt.wkr.joint': 'Wspólne arkusze: klasy z jednakowo zbudowanym arkuszem razem na jednej stronie',
  'listopt.wkr.jointHint': 'W przeciwnym razie na mistrzostwach każda klasa ma własne arkusze. Po włączeniu klasy, których arkusz jest jednakowo zbudowany (te same kolumny, ten sam rysunek toru), są razem na jednej stronie – jak na mistrzostwach klubu. Listy, których rysunek różni się w zależności od klasy, zostają osobno dla każdej klasy. Karta obiegowa obejmuje wtedy wszystkie klasy, które dzielą arkusze, zwykle cały tor i próbę. Punktacja nadal pozostaje osobna dla każdej klasy.',
  'listopt.wkr.jointPaperHint': 'Kolumny, których klasa nie ma, są w jej wierszach zakreskowane. Bez rysunku toru sędzia ma tylko opis – jeśli klasy startują na różnych torach, brakuje mu rysunku jego klasy. Bez tej opcji listy z różnymi rysunkami zostają osobno dla każdej klasy.',
  'listopt.wkr.folge': 'Klasy na wspólnych arkuszach',
  'listopt.wkr.folge.getrennt': 'osobno: jeden blok na klasę, nad nim klasa jako nagłówek',
  'listopt.wkr.folge.verzahnung': 'według przeplotu: przemieszane w kolejności startów, klasa w kolumnie obok numeru startowego',
  'listopt.wkr.folgeHint': 'Dotyczy każdego arkusza, na którym jest kilka klas – z opcją „Oszczędzanie papieru” i bez niej. „Według przeplotu”: sędzia czyta arkusz z góry na dół w kolejności, w jakiej przypływają łodzie; puste wiersze na późne zgłoszenia są na końcu każdej strony. Wprowadzanie danych idzie w tej samej kolejności wierszy. Punktacja w obu przypadkach pozostaje osobna dla każdej klasy.',
  'listopt.wkr.rows': 'Zawodników na stronę (0 = automatycznie)',
  'listopt.wkr.splitFrom': 'Dziel od … zawodników (0 = zawsze)',
  'listopt.wkr.rowsHint': 'Automatycznie: aplikacja mierzy, co mieści się na arkuszu, i dzieli równomiernie co pięć (24 zawodników → 15 + 9). Przy stałej liczbie (co najmniej 5) na każdej stronie jest tylu zawodników. „Dziel od” działa tylko ze stałą liczbą: dzielone są tylko klasy z co najmniej tyloma zawodnikami – przy 15 i 25 więc klasy od 25 zawodników po 15 na stronę, mniejsze klasy zostają na jednym arkuszu. Jeśli strona w ten sposób nie mieści się na arkuszu, dzieli się ją automatycznie. Karty obiegowe liczą strony tak, jak są drukowane.',
  'listopt.wkr.rowsClub': 'Mistrzostwa klubu: dla wspólnych arkuszy kilku klas stała liczba nie obowiązuje. Zawsze dzieli się je automatycznie, aby żadna klasa niepotrzebnie nie przechodziła na dwa arkusze.',
  'listopt.wkr.rowsJoint': 'Wspólne arkusze kilku klas: stała liczba ich nie dotyczy. Zawsze dzieli się je automatycznie, aby żadna klasa niepotrzebnie nie przechodziła na dwa arkusze.',
  'listopt.wkr.rowsParallel': 'Slalom równoległy: każdy arkusz dzieli się sam, na jak najmniej stron, równomiernie i tylko na końcu bloku (4 lub 2 starty). „Zawodników na stronę” i „Dziel od” są tam górną granicą startów na stronę, zaokrągloną w dół do pełnych bloków.',
  'listopt.wkr.parallelZebra': 'Slalom równoległy: co drugi wiersz szary',
  'listopt.wkr.parallelZebraHint': 'Na arkuszach sędziów i listach kolejności startów w slalomie równoległym. Wiersz Dummy pozostaje zakreskowany, gruba linia na końcu każdego bloku pozostaje.',
  'listopt.wkr.combo': 'Bramka 5 przejmuje obserwację trasy',
  // Der Haken „erfasst“ heißt „wpisano“ wie betrieb.wkr.zelle.ok und cup.knotsNote.
  'listopt.wkr.comboHint': 'Jeden sędzia obserwuje wjazd do bramki 5 i trasę na jednym arkuszu („{list}”); osobny arkusz trasy odpada. To, co zostało już wpisane dla bramki 5 (dyskwalifikacja, uwaga, znacznik „wpisano”, nazwisko sędziego), przechodzi na wspólny arkusz, a po wyłączeniu wraca. Boje, kary i czasy i tak zostają zachowane.',
  'listopt.wkr.extra': 'Dodatkowe arkusze',
  'listopt.wkr.extraPreset': '(domyślnie: {rulebook})',
  'listopt.wkr.extraHint': 'Arkusze, których konfiguracja „{setup}” sama nie zawiera. To, co jest tu zaznaczone, jest drukowane, prowadzone w sekcji „Sędziowie”, wprowadzane, punktowane i liczone na karcie obiegowej jak arkusze konfiguracji. Arkusze wymagane przez regulamin są domyślnie zaznaczone i można je odznaczyć.',
  'listopt.wkr.sides': 'Oznaczenie stron boi',
  'listopt.wkr.sidesHint': 'Tak nazywają się obie boje bramki na arkuszach sędziów i we wprowadzaniu danych. Listy wyników zawsze oznaczają je R i L.',
  'listopt.results.title': 'Wyniki',
  // „Aushang“ = „Tablica ogłoszeń“, „Intern“ = „Wewnętrzna“ (Glossar notice_board).
  'listopt.results.hint': 'Są dwie wersje: „Tablica ogłoszeń” dla listy publicznej i „Wewnętrzna” do własnego użytku. Przełącza się je bezpośrednio przy liście wyników.',
  'listopt.results.names': 'Nazwiska',
  'listopt.results.names.voll': 'pełne',
  'listopt.results.names.kurz': 'nazwisko skrócone (M.)',
  'listopt.results.names.ohne': 'bez nazwisk',
  'listopt.results.internNames': 'Tutaj nazwiska są zawsze pełne.',

  // „logotyp“ statt „logo“: lässt sich regelmäßig beugen (logotypu, logotypy, obu logotypów).
  'listopt.logo.title': 'Logotypy na listach',
  'listopt.logo.hint': 'Po jednym logotypie z lewej i z prawej w nagłówku każdej drukowanej listy, także na arkuszach sędziów i kartach obiegowych. Bez logotypu nagłówek zostaje bez zmian. Obraz jest zmniejszany przy wczytywaniu i zapisywany w kopii zapasowej oraz w szablonie.',
  'listopt.logo.links': 'Logotyp z lewej',
  'listopt.logo.rechts': 'Logotyp z prawej',
  'listopt.logo.choose': 'Wybierz obraz …',
  'listopt.logo.replace': 'Zastąp …',
  'listopt.logo.remove': 'Usuń',
  // Alternativtext des Vorschaubilds; „podgląd“ bleibt dem Lese-Link vorbehalten (Glossar read_link).
  'listopt.logo.preview': 'Widok: {seite}',
  'listopt.logo.empty': 'Brak logotypu',
  'listopt.logo.info': '{breite} × {hoehe} px · {format} · {kb} kB',
  'listopt.logo.lowRes': 'Przy wysokości {mm} mm tylko około {dpi} dpi – w druku może być nieostry.',
  'listopt.logo.busy': 'Zmniejszanie obrazu …',
  'listopt.logo.height': 'Wysokość logotypów (mm)',
  'listopt.logo.heightHint': 'Dotyczy obu logotypów na wszystkich listach: od {min} do {max} mm, domyślnie {vorgabe} mm; na arkuszach sędziów najwyżej {bogen} mm. Szerokość wynika z proporcji (najwyżej {breite} mm). Wyższe logotypy zostawiają mniej miejsca na wiersze – listy odpowiednio na nowo dzielą swoje strony.',
  'listopt.logo.error.typ': 'Ten format pliku nie jest obsługiwany – proszę użyć PNG, JPEG, WebP, GIF lub SVG.',
  // {mp} ist lib/logo.ts LOGO_MAX_MEGAPIXEL (40) – Genitiv Plural „megapikseli“ passt dazu.
  'listopt.logo.error.gross': 'Obraz jest za duży (najwyżej {mb} MB i {mp} megapikseli). Dotychczasowy logotyp zostaje.',
  'listopt.logo.error.lesbar': 'Nie udało się odczytać obrazu. Dotychczasowy logotyp zostaje.',
  'listopt.logo.error.speicher': 'Z tym logotypem pamięć przeglądarki byłaby pełna. Dotychczasowy logotyp zostaje – proszę wybrać mniejszy obraz.',

  // Anzeigetafel (Plan vom 16.11.2026): „tablica informacyjna“ vorläufig (Glossar display_board; nicht „tablica
  // wyników“ – sie zeigt keine Ergebnisse) – das Rulebook hat kein Wort dafür.
  'listopt.anzeige.title': 'Tablica informacyjna',
  'listopt.anzeige.hint':
    'Tablica informacyjna pokazuje we własnym oknie, kto właśnie startuje – po zezwoleniu na start w zakładce „Obsługa”. Tu ustawia się, co pokazuje. Nigdy nie pokazuje dat urodzenia, wag ani wpisanych wartości.',
  'listopt.anzeige.kopfzeile': 'Nagłówek',
  'listopt.anzeige.kopfzeile.zeigen': 'Pokazuj nagłówek',
  'listopt.anzeige.kopfzeile.hint': 'Puste pole: nazwa i rok zawodów.',
  'listopt.anzeige.bereiche': 'Tory na wspólnej tablicy informacyjnej',
  'listopt.anzeige.bereiche.hint': 'Obok siebie lub jeden pod drugim, zależnie od ekranu. W zakładce „Obsługa” można też otworzyć osobną tablicę informacyjną dla każdego toru.',
  'listopt.anzeige.bereiche.parallel':
    'Wspólna tablica informacyjna pokazuje slalom równoległy sama dopiero wtedy, gdy rozpocznie się tam runda; tutaj można go też na stałe włączyć lub wyłączyć.',
  'listopt.anzeige.davor': 'Pokazuj poprzedni start',
  'listopt.anzeige.parcoursName': 'Pokazuj nazwę toru',
  // Nur unter UIM (Parallelslalom); Entscheidung des Nutzers vom 16.11.2026: Lage von A und B je nach Standort.
  'listopt.anzeige.parallelAnordnung': 'Slalom równoległy: trasy A i B na tablicy informacyjnej',
  'listopt.anzeige.parallelAnordnung.a-links': 'Trasa A z lewej, B z prawej',
  'listopt.anzeige.parallelAnordnung.b-links': 'Trasa B z lewej, A z prawej',
  'listopt.anzeige.parallelAnordnung.a-oben': 'Trasa A u góry, B u dołu',
  'listopt.anzeige.parallelAnordnung.b-oben': 'Trasa B u góry, A u dołu',
  'listopt.anzeige.parallelAnordnung.hint':
    'Zależnie od tego, gdzie stoi tablica informacyjna – tak, jak trasy leżą z perspektywy widzów: obok siebie z pionową linią podziału, jedna pod drugą z poziomą. Zezwolenie na start, kolejność startów i lista dla widzów zachowują A przed B.',
  'listopt.anzeige.namen': 'Nazwiska',
  'listopt.anzeige.namen.aushang': 'jak na wywieszonych wynikach ({art})',
  'listopt.anzeige.skala': 'Rozmiar czcionki (%)',
  'listopt.anzeige.skala.hint': 'Od {min} do {max} %, domyślnie 100 %. Za długie wiersze i tak stają się mniejsze, zamiast zostać obcięte.',
  'listopt.anzeige.sprache': 'Język tablicy informacyjnej',
  'listopt.anzeige.sprache.regelwerk': 'jak listy ({language})',
  'listopt.anzeige.logos': 'Logotypy obok nagłówka',
  'listopt.anzeige.logos.hint': 'Logotypy z „{logos}”, z lewej i z prawej – tylko na tablicy informacyjnej tego komputera.',

  // Startfolge im Betrieb (Plan vom 16.11.2026, E2): wie die Start-Freigabe umstellt; E3: Am/Vor Steg, Startabstände.
  // „Betrieb“ = „obsługa zawodów“, Reiter „Obsługa“; Start-Freigabe = „zezwolenie na start“ (Glossar operation,
  // start_release – beide vorläufig wie en).
  'listopt.betrieb.title': 'Kolejność startów w obsłudze zawodów',
  'listopt.betrieb.hint':
    'Jak zezwolenie na start przestawia kolejność startów, gdy start zostanie przesunięty. Nigdy nie zmienia przeplotu ani arkuszy sędziów.',
  'listopt.betrieb.verzahnungHalten': 'Zachowaj przeplot przy przesuwaniu',
  // „Spur“ der Verzahnung = „ścieżka“ (Glossar lane; en „track“).
  'listopt.betrieb.verzahnungHalten.hint':
    'Gdy start zostanie przesunięty w obrębie swojej próby, przesuwa się z nim jego ścieżka: dwa starty tej samej ścieżki nigdy nie następują tam po sobie, a na pomoście zostaje czas na zmianę łodzi. Do innej próby trafia dokładnie na wskazane miejsce. Należy wyłączyć, jeśli kolejność ma być celowo dokładnie taka, jaka jest.',
  'listopt.betrieb.steg': 'Na pomoście i przy wejściu na pomost',
  'listopt.betrieb.amSteg': 'Starty na pomoście',
  'listopt.betrieb.vorSteg': 'Starty przy wejściu na pomost',
  'listopt.betrieb.steg.hint':
    'Po starcie, który jest w łodzi, tyle startów jest „na pomoście”, a następne „przy wejściu na pomost” (każdorazowo od 0 do {max}) – na liście dla widzów i w kolejności startów. „Do wejścia na pomost”: kto do nich należy, musi być przy wejściu na pomost.',
  'listopt.betrieb.wkr': 'Zaległości we wpisach sędziów',
  'listopt.betrieb.wkrRueckstand': 'Ostrzegaj od … otwartych startów',
  'listopt.betrieb.wkrWarnung': 'Przy zaległościach',
  'listopt.betrieb.wkrWarnung.warnen': 'tylko ostrzegaj',
  'listopt.betrieb.wkrWarnung.nachfragen': 'pytaj przed pokazaniem',
  'listopt.betrieb.wkrAuto': 'Tryb automatyczny: pokaż następny start, gdy tylko wszyscy sędziowie trasy wyślą dane',
  'listopt.betrieb.wkrAuto.hint': 'Tylko jeśli każdą listę trasy wpisuje się cyfrowo na urządzeniu. Zezwolenie na start odlicza {n} s i można je zatrzymać; nowa próba, starty do nadrobienia i starty odłożone nigdy nie pojawiają się same.',
  // „1 = …“ im Passiv: Das Präteritum verlangte sonst das Geschlecht des WKR (Glossar stil.geschlecht).
  'listopt.betrieb.wkr.hint':
    'Tylko dla list, które sędziowie wpisują na urządzeniu: jeśli na liście otwartych jest co najmniej tyle pokazanych startów, ile ustawiono tutaj (od {min} do {max}; 1 = ostatni start nie został jeszcze wysłany), nad „Następny start” pojawia się ostrzeżenie; z opcją „pytaj przed pokazaniem” zezwolenie na start pyta przed każdym pokazaniem – na komputerze sterującym i na telefonie do zezwolenia na start. Kto wpisuje bramkę 5 lub cumowanie cyfrowo przy kilku łodziach na wodzie, ustawia wyższą liczbę. Wstrzymane, wylogowane i papierowe listy nigdy się nie liczą. Nic nigdy nie jest blokowane – inaczej zepsuty telefon zatrzymałby zawody.',
  'listopt.betrieb.abstaende': 'Odstępy między startami',
  'listopt.betrieb.abstaende.hint':
    'Odstęp między dwoma startami w sekundach (od {min} do {max}), przejazd i zmiana łodzi razem – na tej podstawie kolejność startów i lista dla widzów szacują czasy oczekiwania. Od {ab} zmierzonych odstępów klasy obowiązuje średnia z pomiarów, wcześniej własna wartość, w przeciwnym razie wartość domyślna: z regulaminu albo średnie z DM 2025. Wyczyszczenie pola oznacza: znowu wartość domyślna.',
  'listopt.betrieb.abstaende.klasse': 'Klasa',
  'listopt.betrieb.abstaende.vorgabe': 'Domyślnie',
  'listopt.betrieb.abstaende.eigen': 'Własna wartość (s)',
  'listopt.betrieb.abstaende.gemessen': 'Zmierzona',
  'listopt.betrieb.abstaende.gilt': 'Obowiązuje',
  'listopt.betrieb.abstaende.anzahl': '{n} odstęp | {n} odstępy | {n} odstępów',
  'listopt.betrieb.abstaende.zuletzt': 'ostatnio {zeit}',
  'listopt.betrieb.abstaende.quelle.messung': 'zmierzona',
  'listopt.betrieb.abstaende.quelle.eigen': 'własna wartość',
  'listopt.betrieb.abstaende.quelle.vorgabe': 'domyślna',
  'listopt.betrieb.abstaende.messungen': 'Dotąd zmierzono {n} odstęp. | Dotąd zmierzono {n} odstępy. | Dotąd zmierzono {n} odstępów.',
  'listopt.betrieb.abstaende.uebernehmen': 'Przejmij zmierzone wartości jako domyślne',
  'listopt.betrieb.abstaende.uebernehmen.hint':
    'Klasy z co najmniej {ab} zmierzonymi odstępami dostają swoją średnią jako własną wartość – trafia ona razem z szablonem na następne zawody.',
  'listopt.betrieb.abstaende.alleVorgabe': 'Przywróć wszystkie wartości domyślne',
  'listopt.startnr.title': 'Numery startowe według rozmiaru kamizelki',
  'listopt.startnr.hint':
    'Tylko dla numerów startowych według klas: w każdej klasie zakres numerów należy do jednej grupy rozmiarów kamizelek (XS liczy się do S–M, XXXL do XXL). „Przydziel automatycznie” daje każdemu zawodnikowi następny wolny numer z zakresu jego rozmiaru; jeśli klasa ma zakresy tylko jednego rozmiaru, obowiązuje on dla wszystkich. Jeśli zakres jest pełny lub go brak, numer zostaje pusty, a zakładka „Zawodnicy” wskazuje zawodnika – numer należy wtedy przydzielić ręcznie. Istniejące numery zostają, dopóki nie zostaną przydzielone na nowo.',
  'listopt.startnr.klasse': 'Klasa',
  'listopt.startnr.von': 'od',
  'listopt.startnr.bis': 'do',
  'listopt.startnr.gruppe': 'Rozmiar',
  'listopt.startnr.keine': 'bez zakresów – kolejno',
  'listopt.startnr.neu': '+ Zakres',
  'listopt.startnr.entfernen': 'Usuń zakres',
  'listopt.startnr.vorgabe': 'Domyślnie ({rulebook})',
  'listopt.startnr.eigen': 'własne',
  'listopt.startnr.unlesbar': 'To nie jest rosnący ciąg numerów startowych tej klasy – nie zostanie użyty.',
  'listopt.startnr.fehlend': 'Brakujące numery',
  'listopt.startnr.fehlend.hint': 'Kamizelki, których brakuje (zgubione, uszkodzone): tych numerów nigdy się nie przydziela, np. „512, 517, 623”. Obowiązuje przy następnym przydzielaniu.',
  'listopt.startnr.fehlend.unbekannt': 'To nie jest numer startowy żadnej klasy: {werte}',

  // Gerätebetrieb (E6, SettingsView `#geraete`): der ntfy-Server; bedient wird unter Betrieb → Geräte („Obsługa →
  // Urządzenia“). Die verschlüsselten Nachrichten des Transports heißen „wiadomości“ – „komunikat“ ist die Meldung auf
  // der Anzeigetafel (Glossar message).
  'listopt.geraete.title': 'Urządzenia',
  'listopt.geraete.hint':
    'Tablica informacyjna i lista dla widzów na innych urządzeniach przez internet. Zaszyfrowane wiadomości przekazuje serwer ntfy; obsługę urządzeń włącza się w sekcji',
  'listopt.geraete.server': 'Serwer (ntfy)',
  'listopt.geraete.server.vorgabe': 'Puste oznacza: domyślny {server}. Ustawienie przenosi się wraz z szablonem i kopią zapasową.',
  'listopt.geraete.server.zurueck': 'Domyślnie',
  'listopt.geraete.server.ungueltig': '„{eingabe}” nie jest adresem serwera (http lub https, bez zapytania, kotwicy i danych logowania). Zostaje dotychczasowy.',
  // „Raum“ = „kanał“, geschlossen, nicht beendet (Glossar room).
  'listopt.geraete.raumServer':
    'Otwarty kanał utworzono z serwerem {server}; inny serwer obowiązuje dopiero dla nowego kanału (Obsługa → Urządzenia: zamknij kanał, potem włącz ponownie – z nowymi linkami).',
  'listopt.geraete.daten':
    'Przez ten serwer przechodzą – dopiero gdy w sekcji „Obsługa → Urządzenia” włączono obsługę urządzeń – numer startowy, nazwisko (zgodnie z ustawieniem „Nazwiska” tablicy informacyjnej), przynależność i klasa zawodników, kolejność startów z czasami, komunikaty i nazwa zawodów – zaszyfrowane i podpisane. Operator serwera nie widzi treści, widzi jednak czasy, rozmiary i adresy IP. Nigdy nie wychodzą data urodzenia, waga, płeć, wpisane wartości i logotypy. Wyjątek: lista pomostu w cyfrowym wprowadzaniu danych przez sędziów otrzymuje dla każdego zawodnika balast (zaokrąglony do kroku z sekcji „Średnie wagi”) – u lżejszego zawodnika można z niego w przybliżeniu wyliczyć wagę ciała –, a do tego nazwiska współkierowców z sekcji „Obsada” – w pełnym brzmieniu, jak są tam wpisane, niezależnie od ustawienia „Nazwiska” – wraz z ich balastem.',

  // Abstufung des Ausgleichsgewichts (Nutzer 24.11.2026); „balast“ nach Glossar extra_weight (UIM 960 Pkt. 3.7 „extra
  // weight“, auch „ballast required“), die Stufe heißt „krok“: „Balast w krokach co 1 kg“.
  'listopt.ausgleich.stufe': 'Balast w krokach co',
  'listopt.ausgleich.kg': '{kg} kg',
  'listopt.ausgleich.eigen': 'Inna wartość …',
  'listopt.ausgleich.eigenWert': 'Własna wartość w kg',
  'listopt.ausgleich.hint':
    'Krok to najmniejszy ciężarek, który na pomoście wkłada się do łodzi. Balast jest zawsze jego wielokrotnością – zaokrąglony do najbliższego kroku, od połowy w górę (przy 2 kg: 2,9 kg → 2 kg, 3 kg → 4 kg). Zawodnik lżejszy o mniej niż pół kroku nie dostaje balastu. Dotyczy to ważenia, list i urządzenia na pomoście.',
  'listopt.ausgleich.fehler': 'Proszę wpisać liczbę od {min} do {max} kg, np. {beispiel}. Zostaje {kg} kg.',
  // Ausgleich der Co-Piloten (R11-07, 26.11.2026); Co-Pilot = „współkierowca“ (Glossar co_driver).
  'listopt.coPilotAusgleich': 'Balast współkierowców',
  'listopt.coPilotAusgleich.klasse': 'dla każdej klasy – względem najcięższego współkierowcy klasy',
  'listopt.coPilotAusgleich.alle': 'dla wszystkich współkierowców – względem najcięższego współkierowcy klas, w których są zawodnicy',
  'listopt.coPilotAusgleich.hint':
    'Jeśli w klasie zmieniają się współkierowcy, łączna waga powinna być taka sama w każdej próbie. Lżejszy współkierowca dostaje różnicę jako balast – zaokrąglony krokiem ustawionym wyżej (do najbliższego kroku, od połowy w górę), oddzielnie od balastu zawodnika. Listy pokazują go w nawiasie za jego nazwiskiem. Współkierowca bez wagi lub bez nazwiska się nie liczy. Nazwiska i wagi współkierowców:',
  'listopt.coPilotAusgleich.link': 'Zawody → Obsada',

  'origin.style.aus': 'nie pokazywać',
  'origin.style.lang': 'pełna nazwa',
  'origin.style.kurz': 'skrót',
  'origin.style.flagge-lang': 'flaga + pełna nazwa',
  'origin.style.flagge-kurz': 'flaga + skrót',
  'origin.style.flagge': 'tylko flaga',
  // Beispiele der Erkennung: neben „Deutschland“ und „Germany“ auch der polnische Name „Niemcy“ (domain/flaggen.ts
  // staatMap erkennt die Namen in allen Sprachen, A-15).
  'origin.style.flagNote': 'Flagi: niemieckie kraje związkowe i państwa rozpoznaje się po kodzie lub nazwie (BY, Bayern; GER, DE, Niemcy, Germany). Co nie zostanie rozpoznane, jest pokazywane jako tekst – które to dane, pokazuje zakładka „Zawodnicy”. „Tylko flaga” obowiązuje na ekranie: w druku dochodzi skrót, aby lista była jednoznaczna także w czerni i bieli. Dla krajów związkowych pokazywana jest flaga krajowa, której może używać każdy – nie flaga służbowa urzędów.',
  'origin.style.noFlags': 'Flagi są dostępne dla przynależności „Kraj związkowy” i „Kraj” (w zakładce „Zawody”), nie dla klubów.',

  'short.title': 'Skróty',
  'short.hint': 'Domyślnie (szaro w polu): dla niemieckich krajów związkowych kody ISO (BY, NW), dla krajów skróty IOC (GER, SUI, NED) – tak samo według przepisów DM, jak i UIM. Własny wpis ma pierwszeństwo; kluby i grupy dostają tu swój skrót.',
  'short.name': 'Nazwa',
  'short.short': 'Skrót',
  'short.shortFor': 'Skrót dla: {name}',
  'short.newName': 'Kolejna nazwa …',
} satisfies Record<keyof typeof de, string>
