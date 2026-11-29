import type de from '../de/veranstaltung'

/** Polnisch zu de/veranstaltung.ts – genau dieselben Schlüssel. */
export default {
  'event.title': 'Zawody',
  'event.intro':
    'Wszystkie dane pozostają w tej przeglądarce. Nie ma serwera ani logowania – aby zachować dane lub przenieść je na inny komputer, należy pobrać kopię zapasową w zakładce „Ustawienia”. Tylko gdy w „Obsługa → Urządzenia” włączona jest obsługa urządzeń, numer startowy, imię i nazwisko, przynależność i klasa zawodników są przesyłane w postaci zaszyfrowanej przez zewnętrzny serwer do tablicy informacyjnej i widzów.',
  'event.name': 'Nazwa',
  'event.namePlaceholder': 'np. 30. Puchar Mewy',
  'event.year': 'Rok',
  'event.date': 'Data',
  'event.dateHint': 'Data: pierwszy dzień zawodów, opcjonalnie.',
  'event.dateHintGeburtstag': 'Dzięki niej zakładka „Zawodnicy” sprawdza prawo do startu według daty urodzenia z dokładnością do dnia ({grenzen}) – tylko jako wskazówka, nic nie jest blokowane. Dla roczników nadal liczy się rok.',
  // Ordnungszahl vor „urodziny“ (Mehrzahl): „od 8. urodzin“, „przed 18. urodzinami“ – so passt jede Zahl ohne Zahlform.
  'event.dateGrenzeAb': '{class} od {jahre}. urodzin',
  'event.dateGrenzeBis': '{class} tylko przed {jahre}. urodzinami',
  'event.dateOtherYear': 'Data przypada na rok {year}, zawody na rok {eventYear}: roczniki liczone są według roku {eventYear}, urodziny według daty. Czy któreś z nich jest błędne?',
  'event.kind': 'Rodzaj',
  'event.kind.meisterschaft': 'Mistrzostwa',
  'event.kind.club': 'Mistrzostwa klubu',
  'event.runs': 'Próby',
  'event.origin': 'Przynależność',
  'event.origin.verein': 'Klub',
  'event.origin.bundesland': 'Kraj związkowy',
  'event.origin.land': 'Kraj',
  'event.origin.none': 'brak',
  'event.rulebook': 'Regulamin',
  'event.rulebookLocked': 'Wyniki zostały już wpisane – regulaminu nie można już zmienić: zależą od niego listy, pola i punktacja. Będzie to znów możliwe po usunięciu wszystkich wpisanych wartości („Usuń wszystkie wpisane wartości” w sekcji „Przykładowe dane”).',
  'event.setup': 'Konfiguracja',
  'event.setupManoever': 'Konfiguracja manewrowania',
  'event.parallelSetup': 'Slalom równoległy to osobna konkurencja na innym torze, dlatego ma własną konfigurację: „{setup}” (czas, pomost i tor dla każdej z tras A i B). Jego arkusze są w zakładce „Listy”, gdy tylko kolejność startów zostanie zablokowana.',
  'event.rulebookNote.manoever': 'Według tego regulaminu rozgrywa się tylko manewrowanie.',
  'event.rulebookNote.parallel': 'Według tego regulaminu są dwie osobne konkurencje: manewrowanie i slalom równoległy. Kolejność startów slalomu równoległego jest w zakładce „Przeplot”.',
  'event.setupNote': 'Konfiguracja określa, gdzie siedzą sędziowie i jakie listy prowadzą. Kto siedzi przy której liście, ustawia się niżej w bloku „Obsada”. Własne konfiguracje tworzy się w zakładce „Ustawienia”.',
  'event.foreignClasses': 'Regulamin {rulebook} nie zna tych klas, ale wciąż są w nich zawodnicy: {classes}.',
  'event.preview': 'Widok przykładowy: tak wyglądają listy tej konfiguracji',
  'event.note':
    'Rok decyduje, które roczniki należą do której klasy. Na mistrzostwach klubu przynależność nie jest pokazywana.',

  // „konfiguracja“ ist weiblich: „(własna)“.
  'event.setupOwn': '{name} (własna)',

  'demo.title': 'Przykładowe dane',
  // „Starterfeld“ = „stawka zawodników“ (wie im Rennsport); unsicher gegen „lista zawodników“.
  'demo.intro':
    'Do wypróbowania można wygenerować stawkę zawodników z wymyślonymi nazwiskami. Prawdziwych zawodników importuje się w zakładce „Zawodnicy”.',
  'demo.perClass': 'Zawodnicy według klas',
  'demo.perClass.sum': 'razem {n} (propozycja {gesamt})',
  // Hand-Zahlen je Klasse bleiben beim Verteilen (Nutzer 22.11.2026, R7-51, BS3 umgebaut/BS4).
  'demo.perClass.reset': 'Resetuj',
  'demo.perClass.resetTitle': 'Zapomnij liczby ustawione ręcznie i rozdziel łączną liczbę na wszystkie klasy od nowa',
  'demo.perClass.handTitle': 'Ustawione ręcznie – pozostaje przy zmianie łącznej liczby',
  'demo.total': 'Zawodnicy łącznie',
  'demo.total.redraw': 'Nowa propozycja',
  'demo.total.redrawTitle': 'Utwórz nową propozycję: łączną liczbę z zakresu dla tego rodzaju zawodów, rozdzieloną na klasy – zastępuje też liczby w klasach',
  // Personen nach einer Zahl ab 2 immer im Genitiv Plural („{von}–{bis} zawodników“, glossar/pl.yaml stil.zahlformen).
  'demo.total.hint': 'Propozycja dla {art}: {von}–{bis} zawodników. Rozkładają się na klasy jak w prawdziwych stawkach – niewielu w najmłodszej, najwięcej w klasach 4 i 5. Liczbę w każdej klasie można potem zmienić; nowa łączna liczba rozdziela ich od nowa.',
  // {art} steht nach „dla“ im Genitiv (demo.total.hint).
  'demo.total.art.club': 'mistrzostw klubu',
  'demo.total.art.verein': 'mistrzostw z udziałem klubów',
  'demo.total.art.land': 'mistrzostw według krajów związkowych lub krajów',
  'demo.generate': 'Wygeneruj przykładową stawkę',
  // Zahl in Klammern: so braucht der Satz ohne „ | “ keine Zahlform.
  'demo.confirm': 'Zastąpić istniejących zawodników ({n}) wymyślonymi?',
  'demo.origins': 'Przynależności (puste = bez ograniczeń)',
  'demo.origins.unlimited': 'bez ograniczeń',
  'demo.origins.hint': 'Po podaniu liczby zawodnicy są rozdzielani po kolei tylko na tyle klubów, krajów związkowych lub krajów (zależnie od przynależności zawodów) – w ten sposób można wypróbować klasyfikację drużynową.',
  'demo.origins.none': 'Przykładowi zawodnicy nie otrzymują przynależności – nie ma czego rozdzielać.',
  'demo.originNote': 'Zawodnicy otrzymują przynależność wybraną powyżej dla zawodów: {origin}.',
  'demo.originNote.club': 'Mistrzostwa klubu – mistrzostwa bez klubów: przykładowi zawodnicy nie otrzymują przynależności.',
  'demo.originNote.none': 'Powyżej nie wybrano przynależności dla zawodów („brak”): zawodnicy jej nie otrzymują.',
  'demo.crew.title': 'Sędziowie i ważenie',
  'demo.crew.intro': 'Aby obejrzeć arkusze z nazwiskami i balast: wymyśleni sędziowie dla każdej listy przydziału sędziów (po dwie–trzy osoby na listę) i wymyślone wagi wokół średniej wagi każdej klasy – część lżejsza, aby pojawił się balast. Nazwiska, tak jak prawdziwe, są zapisywane w kopii zapasowej, nigdy w szablonie.',
  'demo.crew.fill': 'Wpisz przykładowych sędziów',
  // Zahl nach dem Doppelpunkt: ohne Zahlform (der Schlüssel hat keine).
  'demo.crew.count': 'Obsadzone listy: {done} z {total}',
  'demo.crew.noLists': 'Brak list do obsadzenia: nie ma jeszcze toru.',
  // „na {n} liście“ (Lokativ Einzahl) | „na {n} listach“ (Lokativ Mehrzahl, für few und many gleich).
  'demo.crew.confirm': 'Na {n} liście jest już nazwisko. Zastąpić je wymyślonymi nazwiskami? Pozostała obsada się nie zmienia. | Na {n} listach są już nazwiska. Zastąpić je wymyślonymi nazwiskami? Pozostała obsada się nie zmienia. | Na {n} listach są już nazwiska. Zastąpić je wymyślonymi nazwiskami? Pozostała obsada się nie zmienia.',
  'demo.weights.fill': 'Wpisz przykładowe wagi',
  // Personen: few = many, Verb in der 3. Person Singular Neutrum („2 zawodników zostało zważonych“).
  'demo.weights.confirm': '{n} zawodnik został już zważony. Zastąpić jego wagę wymyśloną? | {n} zawodników zostało już zważonych. Zastąpić ich wagi wymyślonymi? | {n} zawodników zostało już zważonych. Zastąpić ich wagi wymyślonymi?',
  'demo.values.heatNote': 'Wypełniane jest tylko to, co wybrano; to, co już tam wpisano, zostaje zastąpione. Rundę slalomu równoległego można wybrać, gdy tylko jej kolejność startów zostanie zablokowana.',

  'demo.values.roundNote': 'Wypełnia w tej rundzie tylko próby, dla których nic jeszcze nie wpisano – wszystkie inne wartości zostają (rundy po rundzie eliminacyjnej są blokowane w każdej klasie osobno).',
  'demo.values.what': 'Co wypełnić',
  'demo.values.clearSelected': 'Usuń wartości wybranego zakresu',
  'demo.values.clearSelectedConfirm': 'Usunąć wpisane wartości wybranego zakresu? Wszystkie inne wartości zostają.',
  'demo.values.title': 'Przykładowe wartości',
  'demo.values.intro': 'Wypełnia wszystkie arkusze sędziów wybranej konfiguracji wiarygodnymi wartościami losowymi (czasy, boje, kary, dyskwalifikacje z częstością jak na wcześniejszych zawodach) – do wypróbowania wprowadzania danych i list wyników.',
  'demo.values.timing': 'Pomiar czasu',
  'demo.values.timing.stoppuhr': 'Stopery (2–3 czasy)',
  'demo.values.timing.lichtschranke': 'Fotokomórka (jeden czas)',
  'demo.values.runs': 'Próby',
  'demo.values.runsUpTo': 'do {n}. próby',
  'demo.values.fill': 'Wstaw przykładowe wartości',
  'demo.values.confirm': 'Zastąpić wpisane wartości tych prób wartościami przykładowymi?',
  'demo.values.clear': 'Usuń wszystkie wpisane wartości',
  'demo.values.clearConfirm': 'Na pewno usunąć wszystkie wpisane czasy, kary i dyskwalifikacje?',
  // Unpersönlich „Wpisano“ + Akkusativ: wartość | wartości | wartości (few Nominativ, many Genitiv – gleich geschrieben).
  'demo.values.count': 'Wpisano {n} wartość. | Wpisano {n} wartości. | Wpisano {n} wartości.',

  'crew.title': 'Obsada',
  'crew.intro': 'Co organizator ustala dla tych zawodów: jaką łodzią płynie każda klasa, kto płynie jako współkierowca i który sędzia siedzi przy której liście.',
  'crew.status.empty': 'jeszcze nic nie wpisano',
  'crew.status': 'Łodzie {boats} z {classes} · Współkierowcy {copilots} z {copilotClasses} · Sędziowie {judges}',
  'crew.classes.title': 'Łodzie i współkierowcy',
  'crew.classes.hint': 'Dla każdej klasy łódź (np. numer, typ lub silnik), współkierowca i – jeśli ktoś może go zastąpić – rezerwowy współkierowca, każdy opcjonalnie z wagą. Łódź i współkierowcy są drukowani w nagłówku listy „Balast” (Listy → Listy wagowe → na pomost), obaj współkierowcy jeden pod drugim, balast w nawiasie za nazwiskiem – tak samo na urządzeniu przy pomoście w cyfrowym wprowadzaniu danych przez sędziów. Po wpisaniu klawisz Enter przechodzi do następnego pola.',
  'crew.classes.coPilotRule': 'Regulamin {rulebook} przewiduje współkierowcę w: {classes}.',
  'crew.boat': 'Łódź',
  'crew.coPilot': 'Współkierowca',
  // {name} = Name der Klasse im Nominativ („Klasa 3“, „Dolphin“) – darum Gedankenstrich statt „dla“ mit Genitiv.
  'crew.boatFor': 'Łódź – {name}',
  'crew.coPilotFor': 'Współkierowca – {name}',
  // Ersatz-Co-Pilot und Gewichte (R11-07, 26.11.2026); „extra weight“ wie UIM 960 Pkt. 3.7 und die Liste „Extra weights“
  // – polnisch „balast“ (glossar/pl.yaml extra_weight).
  'crew.coPilotSubstitute': 'Rezerwowy współkierowca',
  'crew.coPilotSubstituteFor': 'Rezerwowy współkierowca – {name}',
  'crew.weight': 'Waga',
  'crew.coPilotWeightFor': 'Waga współkierowcy – {name}',
  'crew.coPilotSubstituteWeightFor': 'Waga rezerwowego współkierowcy – {name}',
  'crew.coPilot.ballast': '+{kg} kg balastu',
  'crew.coPilot.weightMissing': 'brak wagi',
  // Prüfbefund 27.11.2026: Ein Gewicht ohne Namen zählt nicht für den Ausgleich (gelöschter Name = Person fällt weg).
  'crew.coPilot.nameMissing': 'liczy się dopiero z nazwiskiem',
  'crew.coPilot.compensationClass':
    'Balast współkierowców w każdej klasie: współkierowca lżejszy od najcięższego współkierowcy swojej klasy otrzymuje różnicę – zaokrągloną tak jak u zawodników. Listy pokazują ją w nawiasie za nazwiskiem.',
  'crew.coPilot.compensationAll':
    'Balast współkierowców we wszystkich klasach: współkierowca lżejszy od najcięższego współkierowcy klas, w których są zawodnicy, otrzymuje różnicę – zaokrągloną tak jak u zawodników. Listy pokazują ją w nawiasie za nazwiskiem.',
  'crew.coPilot.compensationChange': 'Zmiana: Ustawienia → Średnie wagi',
  'crew.boatPlaceholder': 'np. łódź 1',
  'crew.coPilotNone': 'nie przewidziano',
  'crew.sample.boats': 'Przykładowe łodzie',
  'crew.sample.boatsTitle': 'Wpisz wymyślone nazwy łodzi dla wszystkich klas – do wypróbowania',
  // „dla {n} klasy“ (Genitiv Einzahl) | „dla {n} klas“ (Genitiv Mehrzahl, für few und many gleich).
  'crew.sample.boatsConfirm': 'Dla {n} klasy wpisano już łódź. Zastąpić ją wymyśloną nazwą? | Dla {n} klas wpisano już łodzie. Zastąpić je wymyślonymi nazwami? | Dla {n} klas wpisano już łodzie. Zastąpić je wymyślonymi nazwami?',
  'crew.sample.coPilots': 'Przykładowi współkierowcy',
  'crew.sample.coPilotsTitle': 'Wpisz wymyślonych współkierowców i rezerwowych współkierowców z wagą dla klas, w których regulamin ich przewiduje – do wypróbowania',
  'crew.sample.coPilotsConfirm': 'Dla {n} klasy wpisano już współkierowców. Zastąpić ich wymyślonymi nazwiskami i wagami? | Dla {n} klas wpisano już współkierowców. Zastąpić ich wymyślonymi nazwiskami i wagami? | Dla {n} klas wpisano już współkierowców. Zastąpić ich wymyślonymi nazwiskami i wagami?',
  'crew.sample.noCoPilots': 'Regulamin nie przewiduje współkierowcy w żadnej klasie.',
  'crew.privacyNote': 'Łodzie są też częścią szablonu. Nazwiska i wagi współkierowców – tak jak nazwiska sędziów – są zapisywane tylko w kopii zapasowej: szablon nie zawiera danych osobowych. Listy nigdy nie pokazują wagi współkierowcy, tylko jego balast; tablica informacyjna, lista dla widzów i urządzenia nie otrzymują z tego nic.',
  // Dahinter folgt der Verweis „Zawody → Obsada“ (SettingsView.vue), darum „w sekcji“.
  'crew.moved': 'Sędziów przy listach, współkierowców i łodzie ustawia się w sekcji',
} satisfies Record<keyof typeof de, string>
