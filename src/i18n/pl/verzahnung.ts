import type de from '../de/verzahnung'

/** Polnisch zu de/verzahnung.ts – genau dieselben Schlüssel. */
export default {
  'numbers.dolphinPrefix': 'Litera numerów Dolphin',
  'numbers.ePrefix': 'Litera klasy E',
  'numbers.dolphinPrefix.hint': 'E01 lub D01. Dotyczy numerów przydzielanych na nowo; istniejące pozostają, dopóki nie zastąpi ich „Przydziel numery startowe od nowa”. Zakresy według rozmiaru kamizelki podążają za literą (z E01–E30 powstaje D01–D30); E i D są odczytywane tak samo. W obu przypadkach są sortowane tak, jakby miały 0 na początku – czyli przed pozostałymi klasami.',

  'numbers.title': 'Numery startowe',
  // Personen: few = many im Genitiv Plural (glossar/pl.yaml stil.zahlformen).
  'numbers.abweichung': 'Sprawdzić ręcznie ({n} zawodnik): | Sprawdzić ręcznie ({n} zawodników): | Sprawdzić ręcznie ({n} zawodników):',
  'numbers.abweichung.fehlend': 'brak kamizelki',
  'numbers.abweichung.fremd': 'zakres innego rozmiaru',
  'numbers.abweichung.ausserhalb': 'poza zakresami',
  'numbers.abweichung.ohneGroesse': 'bez rozmiaru',
  'numbers.abweichung.voll': 'brak numeru – zakres jego rozmiaru jest pełny, proszę przydzielić ręcznie',
  'numbers.abweichung.keinBereich': 'brak numeru – brak zakresu dla jego rozmiaru, proszę przydzielić ręcznie',
  'numbers.abweichung.keineGroesse': 'brak numeru – bez rozmiaru, proszę wpisać rozmiar lub przydzielić ręcznie',
  'numbers.mode.klasse': 'Według klas',
  // Wie en „Consecutive“: eine durchlaufende Nummernfolge („numeracja ciągła“).
  'numbers.mode.klassisch': 'Ciągłe',
  'numbers.hint.klasse':
    'Każda klasa ma własną pulę numerów. Jeśli klasa ma zakresy według rozmiaru kamizelki (Ustawienia, „Numery startowe według rozmiaru kamizelki”), każdy zawodnik otrzymuje w bieżącej kolejności następny wolny numer z zakresu swojego rozmiaru (np. 501, 511, 529); brakujące kamizelki są pomijane. Bez zakresów „Przydziel automatycznie” numeruje każdą klasę kolejno od 01. Pojedyncze numery można ustawić ręcznie przyciskiem „Edytuj”.',
  'numbers.hint.klassisch':
    'Wszyscy zawodnicy mają jedną ciągłą pulę numerów (1, 2, 3 …). „Przydziel automatycznie” numeruje ich w kolejności przeplotu. Pojedyncze numery można ustawić ręcznie przyciskiem „Edytuj”.',
  'numbers.assign': 'Przydziel automatycznie',
  'numbers.confirm.klasse':
    'Przydzielić wszystkie numery startowe od nowa?\n\nW każdej klasie w bieżącej kolejności: z zakresami według rozmiaru kamizelki – z zakresu rozmiaru, z pominięciem brakujących kamizelek; bez zakresów – kolejno od 01. Dotychczasowe numery zostaną nadpisane.',
  'numbers.confirm.klassisch':
    'Przydzielić wszystkie numery startowe od nowa?\n\nKolejno według przeplotu. Dotychczasowe numery zostaną nadpisane.',

  'running.source': 'Kolejność według',
  'running.source.manoever': 'Manewrowanie',
  'running.source.parallel': 'Slalom równoległy',
  'running.start': 'Pierwszy numer',
  'running.skip': 'Pomiń brakujące numery',
  'running.skipPlaceholder': 'np. 7, 13, 20',

  'vz.title': 'Przeplot torów',
  'vz.hint':
    'Klasy są rozdzielane na ścieżki możliwie równo według liczby zawodników, tak aby po każdym starcie zmieniała się łódź. Bloki klas można przeciągać między ścieżkami i zmieniać ich kolejność. Pauza sprawia, że ścieżka opuszcza podaną liczbę startów – następna klasa włącza się wtedy później.',
  'vz.open': 'Przeplot jeszcze otwarty.',
  'vz.openNote': 'Decyduje o numerach startowych, a tym samym o wszystkich listach. Gdy jest już ustalony – zwykle po zamknięciu rejestracji – proszę go zablokować.',
  'vz.lock': 'Zablokuj przeplot',
  'vz.locked': 'Przeplot zablokowany.',
  'vz.numbers.stale': 'Numery startowe nie pasują do przeplotu.',
  'vz.numbers.ok': 'Numery startowe są zgodne z przeplotem.',
  'vz.numbers.note': 'Ciągłe numery startowe są nadawane kolejno według przeplotu. Są przydzielane od nowa tylko po naciśnięciu przycisku, nigdy samoczynnie.',
  'vz.numbers.assign': 'Przydziel numery startowe od nowa',
  'vz.lockedNote': 'Tory, ścieżki i łodzie są zablokowane, aby numery startowe i listy pozostały ważne.',
  'vz.lockedNote.parallel': 'Tory, ścieżki, łodzie i kolejność startów slalomu równoległego są zablokowane, aby numery startowe i listy pozostały ważne.',
  'vz.unlock': 'Odblokuj ponownie …',
  'vz.unlockConfirm': 'Odblokować przeplot ponownie?\n\nKażda zmiana może unieważnić numery startowe, a tym samym wszystkie już wydrukowane listy.',
  'vz.presets': 'Szybki wybór:',
  'vz.preset.all': '1 tor (wszystkie)',
  'vz.preset.split': '2 tory ({e}–3 · 4–7)',
  'vz.presetActive': 'Ten podział jest już aktywny',
  'vz.presetApply': 'Ustaw tory według tego podziału (zastępuje bieżący)',
  'vz.unassigned': 'Nieprzypisane (nie płyną na żadnym torze): {classes}',
  'vz.addParcours': '+ Dodaj tor',

  'boats.title': 'Łodzie',
  'boats.small': 'Małe łodzie ({e}–3)',
  'boats.large': 'Duże łodzie (4–7)',
  'boats.class4Small': 'Klasa 4 płynie małą łodzią',
  // Mit „×“ bleibt das Adjektiv in der Grundform (łódź, weiblich): „3× mała“.
  'boats.demand': '{klein}× mała · {gross}× duża',
  'boats.available': 'dostępne {klein}/{gross}',
  // {missing} = boats.extra.* im Nominativ (mit common.and verbunden), darum in Klammern statt mit „o“ + Akkusativ.
  'boats.short':
    'Przeplot jest ograniczony liczbą dostępnych łodzi. Pokazano: {demand} ({available}). Z dodatkowymi łodziami ({missing}) możliwy byłby lepszy przeplot (optymalnie {optimal}).',
  'boats.ok': '✓ Łodzi wystarczy na najlepszy przeplot. Potrzeba: {demand} ({available}).',
  'boats.extra.klein': '{n} mała łódź | {n} małe łodzie | {n} małych łodzi',
  'boats.extra.gross': '{n} duża łódź | {n} duże łodzie | {n} dużych łodzi',

  'parcours.factor': '×{n}',
  'parcours.factorHint.1': 'Bez przeplotu – klasy płyną blokami jedna po drugiej.',
  'parcours.factorHint.2': 'Dwie ścieżki na zmianę: A, B, A, B …',
  'parcours.factorHint.3': 'Trzy ścieżki na zmianę: A, B, C, A, B, C …',
  'parcours.factorHint.4': 'Cztery ścieżki na zmianę: A, B, C, D, A, B, C, D …',
  'parcours.auto': '↺ Automatycznie',
  'parcours.autoTitle': 'Przywróć automatyczny podział (usuwa też pauzy)',
  'parcours.removeConfirm': 'Usunąć tor „{name}”?',
  'parcours.classesHead': 'Klasy na tym torze · zmiana ×{n}',
  'parcours.demand': 'Potrzebne łodzie: {demand}',
  // „do {n} ścieżki“ (Genitiv Einzahl) | „do {n} ścieżek“ (Genitiv Mehrzahl, für few und many gleich).
  'parcours.reduced': 'zmniejszono do {n} ścieżki z powodu łodzi | zmniejszono do {n} ścieżek z powodu łodzi | zmniejszono do {n} ścieżek z powodu łodzi',
  'parcours.tracksHead': 'Ścieżki (przeciągaj klasy i pauzy)',
  'parcours.noStarters': 'Brak zawodników – należy wybrać klasy powyżej lub dodać zawodników.',
  // {count} = app.starters („12 zawodników“).
  'parcours.seqHead': 'Kolejność startów z przeplotem · {count}',
  'parcours.seqEmpty': 'Na tym torze nie ma jeszcze zawodników.',
  'parcours.track': 'Ścieżka {letter}',
  'parcours.addPause': '+ Pauza',
  'parcours.addPauseTitle': 'Dodaj pauzę do tej ścieżki',
  'parcours.dropHere': 'Przeciągnij klasę tutaj …',
  'parcours.pause': '⏸ Pauza',
  'parcours.pauseMove': 'Przesuń pauzę',
  'parcours.pauseShorter': 'Krócej',
  'parcours.pauseLonger': 'Dłużej',
  'parcours.pauseBeats': 'Starty, które ścieżka opuszcza',
  'parcours.pauseRemove': 'Usuń pauzę',
  // Nicht „podgląd“: das Wort gehört dem Lese-Link (glossar/pl.yaml read_link).
  'parcours.flow': 'Przebieg zmian',
  'parcours.flowTruncated': 'Przebieg zmian (pierwsze 50 i ostatnie 50)',
  'parcours.flowMore': '… jeszcze {n} …',
  'parcours.credit': 'Rysunek toru: {author}, dostosowany dla Alcatraz.',
  'parcours.creditSource': 'Źródło:',
  'parcours.creditRevision': 'wersja {commit}',
  'parcours.creditLicense': 'Licencja:',
} satisfies Record<keyof typeof de, string>
