[Deutsch](README.md) · [English](README.en.md) · [Čeština](README.cs.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · **Polski** · [Slovenčina](README.sk.md) · [Suomi](README.fi.md) · [العربية](README.ar.md)

# Alcatraz

*To tłumaczenie zostało wykonane maszynowo i jest tymczasowe – [poprawki są mile widziane](https://github.com/Motorbootslalom/alcatraz/issues/new?template=uebersetzung.yml).*

Alcatraz to program działający w przeglądarce, który oblicza wyniki zawodów w slalomie łodzi motorowych
lub w slalomie łodzi pneumatycznych (międzynarodowo: UIM Formula Future).
Zastępuje obliczanie wyników w Excelu – od listy zawodników przez listy sędziów aż po klasyfikację drużynową.
W dniu zawodów zezwala na start, pokazuje starty na tablicy informacyjnej
i w razie potrzeby odbiera wartości od sędziów bezpośrednio z telefonu lub tabletu.
Regulaminy: DM-Reglement (regulamin mistrzostw Niemiec, DM) i przepis UIM 960 „Formula Future” ze slalomem
równoległym.

Nie ma **serwera, bazy danych ani logowania**:
wszystkie dane pozostają w przeglądarce komputera, na którym oblicza się wyniki, i można je zapisać do pliku.
Jedynym wyjątkiem jest obsługa urządzeń, i to tylko wtedy, gdy zostanie świadomie włączona (Obsługa → Urządzenia):
wtedy ten komputer (w aplikacji „komputer sterujący”) wymienia zaszyfrowane wiadomości z tablicą informacyjną,
z telefonami widzów i ze sparowanymi urządzeniami (zezwolenie na start, sędziowie) przez zewnętrzny serwer ntfy –
na przykład numer startowy, nazwisko, przynależność i klasę zawodników, nazwiska współkierowców dla urządzeń
na pomoście i wpisane wartości, nigdy datę urodzenia ani płeć
([obsługa urządzeń](docs/en/betrieb.md#device-operation)).

- **Aplikacja:** <https://motorbootslalom.github.io/alcatraz/> – udostępniana przez GitHub Pages,
  po pierwszej wizycie także bez internetu.
- **Wersja w jednym pliku:** [`alcatraz.html`](https://motorbootslalom.github.io/alcatraz/alcatraz.html) –
  pojedynczy plik HTML, który po dwukrotnym kliknięciu działa bez internetu.
- **Trening dla sędziów:** <https://motorbootslalom.github.io/alcatraz/#/uebung> –
  wypróbowanie wpisywania na telefonie lub tablecie bez połączenia: po wybraniu regulaminu i listy pojawiają się
  starty treningowe. Nic nie jest wysyłane. Link najlepiej otworzyć na urządzeniu, na którym później będą wpisywane
  wartości.

## Pierwsze kroki

1. Otworzyć aplikację. Wszystko zaczyna się w zakładce „Zawody”.
2. Aby wypróbować, utworzyć tam na samym dole, w części „Przykładowe dane”, przykładową listę zawodników.
   Potem można obejrzeć przeplot, listy i wprowadzanie danych,
   a po „Zablokuj przeplot” także obsługę w dniu zawodów.
   „Zresetuj wszystko” (Ustawienia → Pliki) przed prawdziwymi zawodami znów czyści przeglądarkę.
3. Przed zawodami raz otworzyć aplikację z połączeniem z siecią i poczekać, aż w stopce pojawi się
   „Gotowe do pracy offline”.
   Kroki: [Przed zawodami](docs/en/betrieb.md#before-the-competition-with-network).
4. W trakcie zawodów raz po raz pobierać kopię zapasową (Ustawienia → Pliki → „Kopia zapasowa”).

## Co potrafi Alcatraz

- **Zawodnicy:** wymiana danych z Excelem, numery startowe, sprawdzanie rocznika i klasy.
- **Przeplot** klas na tory, ścieżki i łodzie; kolejność startów slalomu równoległego.
- **Ważenie** z listami wagowymi i balastem.
- **Arkusze sędziów** dla każdego toru, klasy, próby i listy – z rysunkiem toru, kodem QR i kartą obiegową.
- **Wprowadzanie danych:** przepisywanie wypełnionych arkuszy w takim samym układzie jak na papierze; skan przenosi
  do właściwego arkusza.
- **Wyniki** każdej próby i łączne, z zasadą rozstrzygania remisów z regulaminu i wersją na tablicę ogłoszeń według
  przepisu 960.
- **Slalom równoległy** z rundą eliminacyjną, półfinałem, finałem i dogrywką;
  klasyfikacja indywidualna z manewrowania i slalomu równoległego.
- **Klasyfikacja drużynowa** według klubów, krajów związkowych lub krajów; **zestawienie wyników** wszystkich grup
  po zawodach.
- **W dniu zawodów:** zezwolenie na start, tablica informacyjna w drugim oknie, kolejność startów z czasami
  oczekiwania, lista dla widzów – w razie potrzeby także na innych urządzeniach przez link z kodem QR; zezwolenie na
  start także na sparowanym telefonie.
- **Urządzenia sędziów:** sędziowie wpisują swoją listę na telefonie lub tablecie zamiast na papierze –
  przyciskami, na rysunku toru („Rysunek”) albo jako tabelę; papier i urządzenia można łączyć.
  Trening działa bez połączenia: [otwórz trening](https://motorbootslalom.github.io/alcatraz/#/uebung).
- Interfejs w 13 językach (pasek na samej górze), arabski od prawej do lewej. Listy są w języku regulaminu;
  według UIM arkusze sędziów, urządzenia sędziów i tablica informacyjna są dostępne w każdym z tych języków, arkusze
  także dwujęzycznie z angielskim.
- Działa bez internetu, z drugą pamięcią na wypadek nagłych przerw i z historią, z której można przywracać dane.

Wszystkie szczegóły (po angielsku): [docs/en/funktionen.md](docs/en/funktionen.md).

## Jak to wygląda

Wszystkie obrazy pokazują zmyślone przykładowe dane z aplikacji (zawody UIM „Harbour Cup”, przynależność: kraj;
slalom równoległy istnieje tylko według UIM), na razie w wersji angielskiej.
Kliknięcie otwiera obraz w pełnym rozmiarze; wszystkie obrazy: [docs/bilder/en/](docs/bilder/en/).

**Przed zawodami**

<table>
<tr>
<td valign="top" width="260"><a href="docs/bilder/en/starter.png"><img src="docs/bilder/en/starter.png"
width="260" alt="Zakładka Zawodnicy: klasy z numerami startowymi, nazwiskami i krajem z flagą"></a>
<br>Zawodnicy według klas, z numerami startowymi i przynależnością</td>
<td valign="top" width="260"><a href="docs/bilder/en/verzahnung.png"><img src="docs/bilder/en/verzahnung.png"
width="260" alt="Przeplot: klasy na ścieżkach toru, zablokowany"></a>
<br>Przeplot klas, zablokowany</td>
<td valign="top" width="220"><a href="docs/bilder/en/wkr-bogen.png"><img src="docs/bilder/en/wkr-bogen.png"
width="220" alt="Arkusz sędziego dla listy bramki z kodem QR, legendą dyskwalifikacji i rysunkiem toru"></a>
<br>Arkusz sędziego z kodem QR i rysunkiem toru</td>
</tr>
</table>

**W dniu zawodów**

<table>
<tr>
<td valign="top" width="260"><a href="docs/bilder/en/start-freigabe.png"><img src="docs/bilder/en/start-freigabe.png"
width="260" alt="Obsługa, zezwolenie na start na komputerze sterującym z trwającym startem"></a>
<br>Zezwolenie na start na komputerze sterującym</td>
<td valign="top" width="260"><a href="docs/bilder/en/anzeigetafel.png"><img src="docs/bilder/en/anzeigetafel.png"
width="260" alt="Tablica informacyjna w drugim oknie, poziomo, biały tekst na czarnym tle"></a>
<br>Tablica informacyjna w drugim oknie</td>
<td valign="top" width="180"><a href="docs/bilder/en/zuschauer.png"><img src="docs/bilder/en/zuschauer.png"
width="180" alt="Lista dla widzów o szerokości telefonu"></a>
<br>Lista dla widzów na telefonie</td>
</tr>
</table>
<table>
<tr>
<td valign="top" width="180"><a href="docs/bilder/en/wkr-handy.png"><img src="docs/bilder/en/wkr-handy.png"
width="180" alt="Formularz sędziego na telefonie, pionowo"></a>
<br>Formularz sędziego na telefonie</td>
<td valign="top" width="300"><a href="docs/bilder/en/wkr-pad-bild.png"><img src="docs/bilder/en/wkr-pad-bild.png"
width="300" alt="Formularz sędziego Rysunek na tablecie, poziomo, z rysunkiem toru"></a>
<br>Formularz sędziego „Rysunek” na tablecie</td>
<td valign="top" width="260"><a href="docs/bilder/en/erfassung.png"><img src="docs/bilder/en/erfassung.png"
width="260" alt="Wprowadzanie danych: arkusz sędziego jako tabela do wpisywania z wartościami"></a>
<br>Wprowadzanie danych: arkusz jako tabela do wpisywania</td>
</tr>
</table>

**Wyniki**

<table>
<tr>
<td><a href="docs/bilder/en/wertungsliste.png"><img src="docs/bilder/en/wertungsliste.png"
width="600" alt="Wyniki łączne klasy z dwiema próbami, najlepszym czasem i punktami UIM"></a>
<br>Wyniki (łączne) z punktami UIM</td>
</tr>
<tr>
<td><a href="docs/bilder/en/mannschaftswertung.png"><img src="docs/bilder/en/mannschaftswertung.png"
width="600" alt="Klasyfikacja drużynowa według krajów"></a>
<br>Klasyfikacja drużynowa</td>
</tr>
<tr>
<td><a href="docs/bilder/en/parallel-results.png"><img src="docs/bilder/en/parallel-results.png"
width="600" alt="Wyniki rundy eliminacyjnej slalomu równoległego z Qualified"></a>
<br>Slalom równoległy (tylko UIM): wyniki rundy eliminacyjnej z „Qualified”</td>
</tr>
</table>

## Więcej informacji

Dokumentacja jest po angielsku, częściowo tylko po niemiecku:

- [Co potrafi Alcatraz](docs/en/funktionen.md) – wszystkie funkcje według obszarów, także przynależność i flagi.
- [Slalom równoległy i klasyfikacja indywidualna](docs/en/parallelslalom.md) – co dodaje przepis UIM 960.
- [Obsługa na miejscu](docs/en/betrieb.md) – bez internetu, kopia zapasowa i historia, obsługa urządzeń,
  przebieg dnia zawodów.
- [Test terenowy obsługi urządzeń](docs/en/feldtest.md) – lista kontrolna do testu z prawdziwymi urządzeniami.
- [Technika](docs/en/technik.md) – budowa, pamięć offline, rozwój, dokumentacja i testy.
- [Stan i historia](docs/en/stand.md) – tło, połączenie prototypów, co jest jeszcze otwarte.
- [Decyzje](docs/entscheidungen.md) (po niemiecku) – co zdecydowano, kiedy i dlaczego.
- [CLAUDE.md](CLAUDE.md) (po niemiecku) – mapa projektu dla agentów i programistów.
- **Deutsch:** [README.md](README.md) i niemiecka dokumentacja w [docs/](docs/).

## Inne regulaminy

Na razie Alcatraz zna DM-Reglement i przepis UIM 960.
Każdy regulamin jest w programie osobnym plikiem (`src/config/regelwerke/`).
Związki z innych krajów są zaproszone do przesłania swojego regulaminu:
jako issue przez [szablon „Regelwerk / Rulebook”](https://github.com/Motorbootslalom/alcatraz/issues/new?template=regelwerk.yml),
z linkiem lub plikiem PDF, klasami i kodami. Pytania są omawiane w issue na GitHubie.

## Skąd nazwa Alcatraz?

Alcatraz to nazwa jednego ze stanowisk sędziów.
Na tym stanowisku za bramką 5, w poprzek trasy, stoją dwie łodzie.
Jeden z sędziów zauważył wtedy bardzo trafnie, że na tym stanowisku człowiek czuje się jak na Alcatraz –
wyspie w Zatoce San Francisco, na której dawniej było więzienie.

## Ile to wszystko kosztuje?

Nic …

Program jest tu opublikowany wraz z pełnym kodem źródłowym
jako [wolne oprogramowanie](http://fsfe.org/about/basics/freesoftware.en.html).
W większości związków regionalnych pilni pomocnicy napisali programy do obliczania wyników
i strzegą ich jak tajemnicy państwowej.
Nie wierzę, że to właściwa droga.
Wierzę, że więcej się osiąga, gdy każdy może wnieść swoje doświadczenie,
aby powstało oprogramowanie, z którego każdy może korzystać i także chce korzystać.
Razem często możemy osiągnąć więcej.

## Licencje

- **Program:** GNU Affero General Public License 3.0 lub nowsza ([LICENSE](LICENSE)).
- **Rysunki torów:** z [Motorbootslalom/Parcours](https://github.com/Motorbootslalom/Parcours),
  licencja [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.pl).
  Autorzy i zmiany są wymienieni w [`src/assets/parcours/LICENSE.md`](src/assets/parcours/LICENSE.md).
  Dotyczy to także rysunków na obrazach w `docs/bilder/` (np. `wkr-bogen.png`, `wkr-pad-bild.png`).
- **Flagi:** kraje z country-flag-icons (MIT), niemieckie kraje związkowe jako domena publiczna –
  zob. [Przynależność i flagi](docs/en/funktionen.md#origin-and-flags).
