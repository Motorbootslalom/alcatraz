import type de from '../de/allgemein'

/** Polnisch zu de/allgemein.ts – genau dieselben Schlüssel. */
export default {
  'app.toTop': 'Do góry',
  // „Formula Future“ bleibt unübersetzt (glossar/begriffe.yaml `unuebersetzt`), darum ungebeugt nach „wyników“.
  'app.subtitle': 'Obliczanie wyników Formula Future',
  // Personen (męskoosobowe): few = many im Genitiv Plural (glossar/pl.yaml stil.zahlformen).
  'app.starters': '{n} zawodnik | {n} zawodników | {n} zawodników',
  'app.footer': 'Wersja kodu {commit} · zbudowano {time}',
  // Steht für eine unbekannte „wersja kodu“ (OfflinePanel), darum weiblich.
  'app.unknown': 'nieznana',
  'app.guide': 'Instrukcja na GitHubie',
  'app.guide.title': 'Otwiera instrukcję (README) w repozytorium na GitHubie w nowej karcie – wymaga dostępu do internetu.',
  'app.language': 'Język',
  'app.notSaved':
    'Nie udało się zapisać danych w tej przeglądarce. Proszę teraz pobrać kopię zapasową w zakładce „Ustawienia”.',
  'app.recovered':
    'Przywrócono po przerwaniu: przeglądarce brakowało ostatnich zmian; pobrano je z drugiego magazynu (zapisano {time}). Proszę sprawdzić ostatnio wpisane wartości.',
  'app.recovered.ok': 'Rozumiem',

  'nav.veranstaltung': 'Zawody',
  'nav.starter': 'Zawodnicy',
  'nav.verwiegung': 'Ważenie',
  'nav.verzahnung': 'Przeplot',
  'nav.listen': 'Listy',
  // Vorläufig (Plan vom 16.11.2026): Das Rulebook hat kein Wort für den Ablauf am Steg.
  'nav.betrieb': 'Obsługa',
  'nav.einstellungen': 'Ustawienia',
  'nav.erfassung': 'Wprowadzanie',

  'common.copied': '✓ Skopiowano',
  'common.remove': 'Usuń',
  'common.cancel': 'Anuluj',
  'common.add': 'Dodaj',
  'common.print': 'Drukuj',
  'common.class': 'Klasa {id}',
  // Feste Kurzform aus glossar/pl.yaml (class: kurz „kl.“), als Spaltenkopf groß – gleicht dem deutschen Text.
  'common.classShort': 'Kl.',
  'common.lastName': 'Nazwisko',
  'common.firstName': 'Imię',
  'common.nameBoth': 'Nazwisko, imię',
  'common.club': 'Klub',
  'common.state': 'Kraj związkowy',
  'common.country': 'Kraj',
  'common.size': 'Rozmiar',
  'common.birthdate': 'Data urodzenia',
  // „Nr“ ohne Punkt im Spaltenkopf (glossar/pl.yaml race_number).
  'common.startNr': 'Nr',
  // Beide sprechen von der Łódź (weiblich): „mała“/„duża“, auch in parallel.dummyNote.
  'common.boat.klein': 'mała',
  'common.boat.gross': 'duża',
  'common.and': 'i',

  // Datumsfelder: Muster DD.MM.RRRR (dzień, miesiąc, rok) zu SPRACHDATEN.pl.datum = punkt (glossar/pl.yaml stil.datum);
  // gelesen wird auch ISO, ohne führende Null und mit Schrägstrich (A-4).
  'date.pattern': 'DD.MM.RRRR',
  'date.title': 'Data w formacie {pattern} – rozpoznawane są też 2019-12-01, 1.12.2019 i 01/12/2019 (z ukośnikiem zawsze najpierw dzień).',
  'date.invalid': 'Nieprawidłowa data: {text} nie istnieje.',
  'date.invalidSlash': 'Nieprawidłowa data: {text} – z ukośnikiem zawsze najpierw jest dzień (dzień/miesiąc/rok).',
  'date.unknown': 'Nie rozpoznano daty: „{text}”. Proszę wpisać datę w formacie {pattern}, np. {example}.',

  'licences.title': 'Komponenty zewnętrzne i licencje',
  'licences.programm': 'Sam Alcatraz: wolne oprogramowanie na licencji GNU Affero General Public License 3.0 lub nowszej. Kod źródłowy, instrukcja i licencja w repozytorium:',
  'licences.flags.countries': 'Flagi krajów: pakiet „country-flag-icons”, © 2020 @catamphetamine, na licencji MIT:',
  'licences.flags.states': 'Flagi niemieckich krajów związkowych: rysunki z Wikimedia Commons, w domenie publicznej (utwory urzędowe) – dla każdego kraju flaga, której może używać każdy.',
  'licences.tweetnacl': 'Szyfrowanie i podpisy podczas pracy z innymi urządzeniami: pakiet „tweetnacl” (TweetNaCl.js), przekazany do domeny publicznej na zasadach „The Unlicense”.',
  'licences.parcours': 'Rysunki torów na arkuszach sędziów i w kreatorze:',

  // --- Darstellung: Farbschema und Hell/Dunkel ---
  'settings.jump': 'Przejdź do sekcji',

  'theme.title': 'Wygląd',
  'theme.hint': 'Schemat kolorów oraz tryb jasny/ciemny dotyczą tylko tego urządzenia, podobnie jak język. Wydrukowane listy pozostają czarno-białe.',
  'theme.scheme': 'Schemat kolorów',
  'theme.mode': 'Jasność',
  'theme.mode.auto': 'Jak w urządzeniu',
  'theme.mode.light': 'Jasny',
  'theme.mode.dark': 'Ciemny',
  'theme.toDark': 'Przełącz na ciemny wygląd',
  'theme.toLight': 'Przełącz na jasny wygląd',
  // Namen der Farbschemata als Farbnomen (turkus, miedź, brąz …); „Brązowy“ hieße braun, „Jagoda“ eher Heidelbeere –
  // darum „Brąz“ und „Malina“ (Ton 350, wie cs „Malinová“).
  'theme.scheme.steg': 'Turkus',
  'theme.scheme.blau': 'Błękit',
  'theme.scheme.indigo': 'Indygo',
  'theme.scheme.violett': 'Fiolet',
  'theme.scheme.beere': 'Malina',
  'theme.scheme.rot': 'Czerwień',
  'theme.scheme.kupfer': 'Miedź',
  'theme.scheme.bronze': 'Brąz',
  'theme.scheme.wald': 'Leśna zieleń',
  'theme.scheme.graphit': 'Grafit',
} satisfies Record<keyof typeof de, string>
