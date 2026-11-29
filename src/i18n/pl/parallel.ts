import type de from '../de/parallel'

// Begriffe nach Glossar pl: heat = runda, preliminary heat = runda eliminacyjna (wie die übrigen Kataloge),
// racecourse = trasa (A/B), attempt = próba, re-run = dogrywka (nie „powtórzenie“ – das ist die Wiederholung nach
// Ausfall), lock = zablokować, run sheet = karta obiegowa, WKR-Liste = arkusz. Ein Rundenname im Satz ({round}) steht
// hinter einem Doppelpunkt oder in Klammern, weil er sich nicht beugen lässt („Zablokuj rundę: Półfinał“).

/** Polnisch zu de/parallel.ts – genau dieselben Schlüssel. */
export default {
  'parallel.title': 'Slalom równoległy',
  'parallel.hint':
    'Dwie równoległe trasy (A i B). W każdym starcie dwóch zawodników z tej samej klasy ściga się ze sobą na czas (przepis 960, pkt 4.4). Rozgrywa się go do klasy 5. Pary tworzy się w każdej klasie według kolejności startów; jeśli klasa ma nieparzystą liczbę zawodników, z ostatnim płynie Dummy (niewliczany do klasyfikacji) – albo, bez ścisłego rozdziału klas, pierwszy zawodnik następnej klasy w tym samym typie łodzi (tego przypadku regulamin nie rozstrzyga). Każda para płynie dwa razy: wcześniejszy start to 1. próba, w 2. próbie trasy i łodzie są zamienione. Typy łodzi występują na zmianę – blok obejmuje czterech zawodników.',
  'parallel.strict': 'Ścisły rozdział klas (tylko pary z tej samej klasy)',
  'parallel.strictTitle':
    'Włączone (domyślnie, przepis 960 pkt 4.4): pary tylko w obrębie jednej klasy, jeden Dummy dla każdej klasy z nieparzystą liczbą zawodników. Wyłączone: pozostały zawodnik takiej klasy płynie przeciw pierwszemu zawodnikowi następnej klasy w tym samym typie łodzi; Dummy jest tylko wtedy, gdy typ łodzi ma nieparzystą liczbę zawodników.',
  'parallel.orderByStartNr': 'Klasy w kolejności ich najniższego numeru startowego',
  'parallel.orderByStartNrTitle':
    'Porządkuje klasy jednego typu łodzi według ich najniższego numeru startowego zamiast stałej kolejności – np. gdy manewrowanie zaczyna się od klasy 3. Klasy pozostają razem. Przeznaczone dla klasycznych numerów startowych (1, 2, 3 …): przy numerach według klas (E01, 101 …) cyfry są sortowane przed literami, więc klasa Dolphin startowałaby po klasach 1–3.',
  // Rundennamen stehen auch auf den WKR-Bögen (config/sprache.ts bogenTexte, A-11). Vorlauf = „Runda eliminacyjna“
  // (Text des Glossars; die Kurzform „Eliminacje“ nur, wo es eng wird), Re-run = „dogrywka“.
  'parallel.round.pre': 'Runda eliminacyjna',
  'parallel.round.semi': 'Półfinał',
  'parallel.round.small': 'Mały finał',
  'parallel.round.final': 'Finał',
  'parallel.round.rerun': 'Dogrywka',
  'parallel.round.rerunOf': '{round} – dogrywka',
  'parallel.round.rerunOfN': '{round} – {n}. dogrywka',
  'parallel.startlist.title': 'Kolejność startów',
  'parallel.startlist.start': 'Start',
  'parallel.startlist.cancelled': 'odwołany',
  'parallel.rounds.title': 'Półfinał, mały finał, finał i dogrywka',
  'parallel.rounds.hint':
    'W każdej klasie (przepis 960, pkt 4.4): czterech najlepszych zawodników rundy eliminacyjnej startuje w półfinale, pary według numerów startowych; wszyscy czterej są klasyfikowani razem według sumy czasów obu prób. 1. i 2. startują w finale, 3. i 4. w małym finale (3. i 4. miejsce) – dwie osobne rundy, każda z własną kolejnością startów, arkuszami, kartami obiegowymi i wynikami; mały finał rozgrywa się jako pierwszy. Jeśli tam, gdzie do ustalenia następnej rundy potrzebne jest rozstrzygnięcie, pozostaje remis, zawodnicy, których to dotyczy, powtarzają obie próby w dogrywce (pkt 5.2.6). Każdą rundę blokuje się ręcznie osobno dla każdej klasy, gdy tylko poprzednia runda jest w całości wpisana – wtedy powstają jej arkusze, karty obiegowe i wprowadzanie danych. Po półfinale przychodzi kolej jednocześnie na mały finał i finał, każdy z własnym przyciskiem.',
  'parallel.rounds.assumptions':
    'Założenia, których przepis 960 nie reguluje (organizacja): przy 3 sklasyfikowanych zawodnikach w rundzie eliminacyjnej półfinał rozgrywa się z Dummy, a trzeci zajmuje wtedy 3. miejsce; małego finału dla tej klasy nie ma; przy 2 sklasyfikowanych od razu rozgrywa się finał; przy 1 sklasyfikowanym obowiązuje 1. miejsce z rundy eliminacyjnej. Zawodnik zdyskwalifikowany w półfinale, małym finale lub finale zajmuje ostatnie miejsce rundy (półfinał: 4. miejsce, mały finał: 4. miejsce, finał: 2. miejsce) i zachowuje punkty tego miejsca; dwóch zdyskwalifikowanych zawodników dzieli to miejsce. Tak samo w dogrywce (w rundzie eliminacyjnej – z decyzji użytkownika): rozstrzyga ona tylko o kolejności zawodników z równym wynikiem, a zawodnik w niej zdyskwalifikowany zajmuje ostatnie miejsce w grupie. Niższy numer startowy zaczyna na trasie A; mały finał rozgrywa się przed finałem.',
  // Nur, solange PARALLEL_ANNAHMEN.finalsZusammen gilt (21.11.2026): sonst stimmte der Satz nicht.
  'parallel.rounds.assumptionFinals': '„Wszystkie klasy dalej” po półfinale blokuje mały finał i finał razem (oba wynikają z tego samego półfinału).',
  'parallel.rounds.none': 'Rundy po rundzie eliminacyjnej są dostępne dopiero, gdy kolejność startów rundy eliminacyjnej jest zablokowana („Zablokuj przeplot”).',
  'parallel.rounds.state.leer': 'zablokowana, jeszcze nic nie wpisano',
  'parallel.rounds.state.laeuft': 'trwa wpisywanie',
  'parallel.rounds.state.fertig': 'kompletna',
  'parallel.rounds.staleShort': 'nie pasuje już do poprzednich wyników',
  // In den Hinweisen der Listen und der Druckdatei: Solange der Plan nicht passt, gibt es kein Gesamtergebnis.
  'parallel.rounds.staleHint': 'kolejność startów nie pasuje już do poprzednich wyników: usuń i zablokuj ponownie',
  'parallel.rounds.stale':
    'Zablokowana kolejność startów tej klasy nie pasuje już do wyników poprzedniej rundy (np. po proteście lub poprawionym wpisie). Pozostaje taka, jak została wydrukowana, i nie zmienia się automatycznie. Aby ustalić ją na nowo: usunąć rundę i zablokować ją ponownie – a potem ponownie wydrukować arkusze tej rundy. Do tego czasu klasa nie ma łącznego wyniku slalomu równoległego ani klasyfikacji indywidualnej.',
  // „Qualified“ steht in Anführung, wo die Oberfläche auf die (unter UIM englische) Wertungsliste zeigt (SP-01).
  'parallel.rounds.rerun':
    'Remis między {numbers} tam, gdzie do ustalenia następnej rundy potrzebne jest rozstrzygnięcie – nie rozdziela ich też lepsza pojedyncza próba. Ci zawodnicy muszą powtórzyć obie próby w dogrywce; potem liczy się tylko czas dogrywki (przepis 960, pkt 5.2.6). Do tego czasu w wynikach rundy nikt nie ma oznaczenia „Qualified” (kwalifikuje się), w półfinale nikt nie ma przydziału do finału; w rundzie eliminacyjnej miejsca za zawodnikami z równym wynikiem mają już swoje punkty UIM – zawodnik zdyskwalifikowany w dogrywce zajmuje ostatnie miejsce w grupie.',
  'parallel.rounds.next': 'Następnie: {round} – {pairs}',
  'parallel.rounds.fix': 'Zablokuj rundę: {round}',
  // „Alle Klassen weiter“ (Wunsch des Nutzers vom 19.11.2026): die nächste Runde aller Klassen in einem Schritt.
  'parallel.rounds.all': 'Wszystkie klasy dalej – zablokuj: {rounds}',
  'parallel.rounds.allHint': 'Blokuje następną rundę w jednym kroku dla klas: {classes}. Runda jest rozgrywana z przeplotem jak runda eliminacyjna: małe i duże łodzie na zmianę.',
  // Zusatz zu allHint, nur wenn „Alle Klassen weiter“ gerade beide Finals einer Klasse festschreibt (21.11.2026).
  'parallel.rounds.allFinals': 'Po półfinale mały finał i finał razem.',
  'parallel.rounds.allStay': 'Na razie pozostają, gdzie są: {classes}',
  'parallel.rounds.stay.laeuft': '{class} ({round} – wyniki jeszcze niekompletne)',
  'parallel.rounds.stay.rerun': '{class} (najpierw {round}, blokowanie osobno dla każdej klasy)',
  'parallel.rounds.stay.veraltet': '{class} ({round} – nie pasuje już do poprzednich wyników)',
  'parallel.rounds.release': 'Usuń rundę: {round} …',
  'parallel.rounds.waiting': '{round}: dalej można przejść dopiero, gdy każdy zawodnik odbędzie obie próby lub zostanie zdyskwalifikowany. Wartości wpisuje się w zakładce',
  'parallel.rounds.done': 'Wszystkie rundy rozegrane – łączny wynik slalomu równoległego jest ustalony:',
  'parallel.rounds.heat': 'Klasa',
  'parallel.rounds.head': 'Kolejność startów · liczba startów: {n} (pary są oddzielone linią)',
  'parallel.rounds.planHint': 'Zablokowana i przeplatana jak runda eliminacyjna: małe i duże łodzie na zmianę, klasy w kolejności z rundy eliminacyjnej – tak starty pojawiają się na arkuszach sędziów. Każda para płynie obie próby w tym samym bloku, w 2. próbie z zamienionymi trasami i łodziami. Gdy arkusze rundy są wydrukowane, w rundzie coś wpisano lub runda rozpoczęła się w obsłudze zawodów, później zablokowana klasa trafia już tylko na koniec.',
  'parallel.rounds.printed': '{round}: arkusze wydrukowane {time} – kolejność rundy pozostaje; później zablokowana klasa trafia tylko na koniec.',
  'parallel.rounds.printedShort': 'arkusze wydrukowane',
  'parallel.rounds.unprint': 'Zdejmij blokadę druku …',
  'parallel.rounds.unprint.heading': 'Zdjąć blokadę druku – {round}?',
  'parallel.rounds.unprint.text': 'Arkusze rundy ({round}) nie będą wtedy już uznawane za wydrukowane. Jeśli potem jakaś klasa zostanie zablokowana lub usunięta, runda zostanie uporządkowana na nowo (małe i duże łodzie na zmianę), a jej arkusze i karty obiegowe trzeba będzie wydrukować ponownie. Jeśli w rundzie wpisano już wartości lub rozpoczęła się ona w obsłudze zawodów, jej kolejność i tak pozostaje stała.',
  'parallel.rounds.unprint.confirm': 'Zdejmij blokadę druku',
  'parallel.rounds.reorder.heading': 'Uporządkować na nowo: {rounds}?',
  'parallel.rounds.reorder.text': 'W tej rundzie są już starty innych klas. Z nową klasą zostanie ona przeplatana na nowo (małe i duże łodzie na zmianę) – starty pozostałych klas się przesuną. Już wydrukowane arkusze i karty obiegowe tej rundy przestaną wtedy pasować i trzeba je wydrukować ponownie.',
  'parallel.rounds.reorder.confirm': 'Zablokuj i uporządkuj na nowo',
  'parallel.rounds.release.heading': 'Usunąć rundę: {round} – {class}?',
  'parallel.rounds.release.text': 'Starty klasy znikają z kolejności startów tej rundy; starty innych klas pozostają, ale przesuwają się na arkuszach (dopóki w rundzie nic nie wpisano, jest ona przeplatana na nowo). Już wydrukowane arkusze i karty obiegowe rundy przestaną wtedy pasować.',
  // {starter} ist eine Zahl ohne eigene Zahlform: hinter einem Doppelpunkt, damit „1“ nicht „1 zawodników“ hieße.
  'parallel.rounds.release.values':
    'Przy tym zostanie utracona {n} wpisana wartość (czasy, kary, dyskwalifikacje i znaczniki „wpisano”; zawodnicy klasy w tej rundzie: {starter}). Odzyskać ją można tylko przez historię. | Przy tym zostaną utracone {n} wpisane wartości (czasy, kary, dyskwalifikacje i znaczniki „wpisano”; zawodnicy klasy w tej rundzie: {starter}). Odzyskać je można tylko przez historię. | Przy tym zostanie utraconych {n} wpisanych wartości (czasy, kary, dyskwalifikacje i znaczniki „wpisano”; zawodnicy klasy w tej rundzie: {starter}). Odzyskać je można tylko przez historię.',
  'parallel.rounds.release.confirm': 'Usuń rundę',
  'parallel.rounds.release.confirmValues': 'Usuń rundę i {n} wartość | Usuń rundę i {n} wartości | Usuń rundę i {n} wartości',
  'parallel.stage.title': 'Wyniki łączne',
  'parallel.stage.open': 'Jeszcze bez łącznego wyniku slalomu równoległego: {classes}. Powstaje on, gdy klasa rozegra wszystkie swoje rundy; rundy blokuje się w zakładce',
  'parallel.stage.done': 'Łączny wynik slalomu równoległego jest ustalony: {classes}. Miejsca 1 i 2 z finału, 3 i 4 z małego finału, od miejsca 5 z rundy eliminacyjnej.',
  'parallel.results.toFinal': 'Finał 1–2',
  'parallel.results.toFinal34': 'Mały finał',
  'parallel.results.rerunNote': 'Miejsce ustalone w dogrywce (pkt 5.2.6): nadal remis tam, gdzie potrzebne było rozstrzygnięcie – po dogrywce liczy się tylko jej czas.',
  'parallel.results.deadHeatSemi': '{class}, półfinał: remis między {numbers} na granicy między finałem a małym finałem (3. i 4. miejsce) – nie rozdziela ich też lepsza pojedyncza próba. O 1. i 2. miejsce walczy tylko {n} zawodników: ci zawodnicy muszą powtórzyć obie próby w dogrywce, a liczy się wtedy tylko dogrywka (przepis 960, pkt 5.2.6); pozostają przy tym na miejscach, na których był remis. Dopóki dogrywka się nie odbędzie, lista w CAŁEJ klasie nie podaje, kto płynie w którym finale. Dogrywkę blokuje się w zakładce',
  'parallel.fixed': 'Zablokowany – ten plan nie jest już przeliczany.',
  'parallel.live': 'Jeszcze otwarty – plan podąża za stawką zawodników, dopóki przeplot nie zostanie zablokowany.',
  'parallel.warn.unplaced': 'Brak w zablokowanym planie: {names}. Aby ich uwzględnić, należy odblokować przeplot i zablokować go ponownie.',
  'parallel.warn.missing': 'Zawodnicy z zablokowanego planu, których już nie ma: {n} – ich miejsce zajmuje Dummy; jeśli brakuje obu zawodników pary, start się nie odbywa. Pozostałe pozycje się nie zmieniają.',
  'parallel.warn.boat': 'Klasa zmieniona po zablokowaniu: {names}. Para i typ łodzi już nie pasują; należy odblokować przeplot i zablokować go ponownie.',
  'parallel.attempt': 'Próba',
  'parallel.smallBoats': 'Małe łodzie:',
  'parallel.largeBoats': 'Duże łodzie:',
  // „Dummy“ bleibt auch in der Mehrzahl unverändert (Glossar, unübersetzt wie „Dolphin“).
  'parallel.plusDummy': '{starters} + {n} Dummy | {starters} + {n} Dummy | {starters} + {n} Dummy',
  'parallel.stats': 'Starty: {starts} · pary: {pairs} · bloki: {blocks}',
  'parallel.empty': 'Brak zawodników do slalomu równoległego – rozgrywa się go tylko do klasy 5.',
  'parallel.head': 'Kolejność startów · liczba startów: {n} (bloki po czterech zawodników są oddzielone linią)',
  'parallel.boat': 'Łódź',
  'parallel.parcoursA': 'Trasa A',
  'parallel.parcoursB': 'Trasa B',
  'parallel.cancelled': 'nie odbywa się – obu zawodników tego startu już nie ma',
  'parallel.swapTitle': '2. próba – trasy i łodzie zamienione',
  'parallel.dummy': 'Dummy',
  'parallel.dummyNote': 'niewliczany · {boat}',
  // Die drei Listen je Racecourse: Zeit, Steg, Fahrweg – der Fahrweg heißt „tor przejazdu“ (course, wie in
  // config/i18n/pl.yaml), die Bahn „trasa“ (racecourse).
  'parallel.lists.hint':
    'Na każdą rundę sześć arkuszy: dla każdej z tras A i B czas, pomost i tor przejazdu. Wiersze to starty zablokowanej kolejności startów, ze wszystkich klas; wiersz n jest na wszystkich sześciu arkuszach tym samym startem. Dummy jest pokazywany jako zakreskowany wiersz bez wpisów, tak samo start, który się nie odbywa.',
  'parallel.lists.needPlan': 'Arkusze slalomu równoległego są dostępne dopiero, gdy jego kolejność startów jest zablokowana („Zablokuj przeplot”) – inaczej na papierze stałaby inna kolejność niż ta, która zostanie później rozegrana:',
  'parallel.lists.round': 'Runda',
  'parallel.lists.racecourse': 'Trasa',
  'parallel.lists.pages': 'Każdy arkusz dzieli się sam, na jak najmniej stron, i rozkłada na nie starty równomiernie (bez prawie pustej ostatniej strony): arkusz czasu mieści na stronie więcej startów niż arkusze pomostu i toru przejazdu tej samej trasy. Strona kończy się tylko na końcu bloku. Które wiersze do siebie należą, mówi kolumna „Start”. Pustych wierszy nie ma – późne zgłoszenie wchodzi przez nową kolejność startów.',
  'parallel.runsheet.hint': 'Na każdą rundę dwie karty obiegowe, po jednej na trasę, z kratką na każdą wydrukowaną stronę jej trzech arkuszy – każda służy do zebrania właściwych stron i utrzymania ich razem. Jej kod QR otwiera we wprowadzaniu danych tylko arkusze tej trasy. Kroki opracowania wyników są tylko na karcie trasy A. Stosy arkuszy trafiają po rundzie do opracowania wyników.',
  'parallel.attempt.1': '1. próba',
  'parallel.attempt.2': '2. próba',
  'parallel.results.hint':
    'Dla każdej rundy i klasy lista prób (dwie tabele, z sekundami karnymi w każdym miejscu trasy) i wyniki rundy, liczone na bieżąco z wpisanych wartości – oraz łączne wyniki slalomu równoległego, gdy tylko klasa rozegra wszystkie rundy. Drukowane jest to, co pokazuje wybór.',
  'parallel.results.needPlan': 'Wyniki slalomu równoległego są dostępne dopiero, gdy jego kolejność startów jest zablokowana („Zablokuj przeplot”) – tylko kolejność startów mówi, kto płynie na której trasie w której próbie:',
  'parallel.results.empty':
    'Jeszcze brak wpisów do slalomu równoległego. Wartości wpisuje się w zakładce',
  'parallel.results.attempts': 'Próby',
  'parallel.results.result': 'Wyniki',
  'parallel.results.combined': 'Suma czasów',
  // Vermerk der Gruppe auf der Liste (wie „Finał 1–2“): das Substantiv, weil „zakwalifikowany/-a“ das Geschlecht verlangte.
  'parallel.results.qualified': 'Kwalifikacja',
  'parallel.results.continued': '{title} (ciąg dalszy)',
  'parallel.results.view': 'Widok prób',
  'parallel.results.view.attempt': 'według próby',
  'parallel.results.view.racecourse': 'według trasy',
  'parallel.results.viewNote':
    'Widok dzieli listę prób na „1. próba” i „2. próba” (z kolumną trasa) albo na „Trasa A” i „Trasa B” (z kolumną próba). Wartości, miejsca i znacznik czasu listy są w obu takie same.',
  'parallel.results.scope.alles': 'próby i wyniki',
  'parallel.results.scope.attempts': 'tylko próby',
  'parallel.results.scope.result': 'tylko wyniki',
  'parallel.results.order': 'Kolejność',
  'parallel.results.rules':
    'Punktacja każdej rundy: liczy się suma obu prób z ich sekundami karnymi; żadna próba nie jest odrzucana. Zawodnik, który jeszcze nie odbył którejś próby, jest pokazywany bez wyniku na 1. miejscu. Runda eliminacyjna: zdyskwalifikowana próba (także X „Brak startu”) dyskwalifikuje z całego slalomu równoległego – wspólne ostatnie miejsce bez punktów; gdy klasa jest kompletna, {n} najlepszych zawodników ma oznaczenie „Qualified” (kwalifikuje się), a przy wszystkich za nimi podane są punkty UIM ich miejsca. Półfinał, mały finał i finał: zawodnik zdyskwalifikowany zajmuje ostatnie miejsce i zachowuje jego punkty. Punkty za miejsca 1 i 2 są podane w wynikach finału, za miejsca 3 i 4 w wynikach małego finału, wszystkie w wynikach łącznych.',
  'parallel.results.tie': 'Przy równej sumie obu prób (z sekundami karnymi) wyższe miejsce zajmuje zawodnik z lepszą pojedynczą próbą (z sekundami karnymi).',
  'parallel.results.deadHeat': '{class}, runda eliminacyjna: remis na granicy kwalifikacji między {numbers} – nie rozdziela ich też lepsza pojedyncza próba. Do półfinału i finałów przechodzi tylko {n} najlepszych zawodników: ci zawodnicy muszą powtórzyć obie próby w dogrywce, a liczy się wtedy tylko dogrywka (przepis 960, pkt 5.2.6); pozostają przy tym na miejscach, na których był remis. Zawodnik zdyskwalifikowany w dogrywce zajmuje ostatnie miejsce w grupie. Dopóki dogrywka się nie odbędzie, w CAŁEJ klasie nikt nie ma oznaczenia „Qualified”, a przed grupą nie ma jeszcze punktów UIM (miejsca za nią już się nie zmienią i mają już swoje punkty); przejście tej klasy do następnej rundy jest zablokowane, dogrywkę blokuje się w zakładce',
  'parallel.results.open': 'Jeszcze niekompletne: {classes}. Oznaczenie „Qualified” (kwalifikuje się) i punkty pojawią się dopiero, gdy w klasie każdy zawodnik odbędzie obie próby lub zostanie zdyskwalifikowany.',
  'parallel.results.decided': 'Kompletne, zakwalifikowani zawodnicy są ustaleni: {classes}.',
  'parallel.results.team': 'Gdy tylko do slalomu równoległego cokolwiek wpisano, klasyfikacja drużynowa według punktów UIM liczy punkty z manewrowania i slalomu równoległego. Klasyfikacja indywidualna każdej klasy jest w części „Klasyfikacja indywidualna” (wybór powyżej), gdy tylko klasa ukończy swoje konkurencje.',
  'parallel.plan.kept': 'Do tego planu wpisano wartości. Dlatego pozostaje on zablokowany, nawet gdy przeplot jest odblokowany, a przełączników powyżej nie można zmienić – inaczej papier, wprowadzanie danych i plan przestałyby się zgadzać. Znika dopiero po „Usuń wszystkie wpisane wartości” (Zawody → Przykładowe dane), a nie już wtedy, gdy zostanie wyczyszczone ostatnie pojedyncze pole.',
} satisfies Record<keyof typeof de, string>
