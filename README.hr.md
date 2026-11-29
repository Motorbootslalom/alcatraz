[Deutsch](README.md) · [English](README.en.md) · [Čeština](README.cs.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · **Hrvatski** · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Polski](README.pl.md) · [Slovenčina](README.sk.md) · [Suomi](README.fi.md) · [العربية](README.ar.md)

# Alcatraz

*Ovaj je prijevod izrađen strojno i privremen je – [ispravci su dobrodošli](https://github.com/Motorbootslalom/alcatraz/issues/new?template=uebersetzung.yml).*

Alcatraz je softver u pregledniku za obradu rezultata natjecanja u slalomu motornih čamaca
odnosno slalomu gumenjaka (međunarodno: UIM Formula Future).
Zamjenjuje obradu u Excelu – od startnog polja vozača preko lista sudaca do ekipnog poretka.
Na dan natjecanja odobrava startove, prikazuje ih na semaforu
i po želji prima vrijednosti sudaca izravno s mobitela ili tableta.
Pravilnici: DM-Reglement (pravila njemačkog prvenstva, DM) i UIM pravilo 960 „Formula Future” s paralelnim
slalomom.

Nema **poslužitelja, baze podataka ni prijave**:
svi podaci ostaju u pregledniku računala za obradu rezultata i mogu se spremiti kao datoteka.
Jedina je iznimka rad s uređajima, i to samo kad se svjesno uključi (Provedba → Uređaji):
tada ovo računalo (u aplikaciji „upravljačko računalo”) razmjenjuje šifrirane poruke sa semaforom, mobitelima
gledatelja i uparenim uređajima (odobrenje starta, suci) preko vanjskog ntfy poslužitelja –
primjerice startni broj, ime, pripadnost i klasu vozača, imena suvozača za uređaje na pontonu
i unesene vrijednosti, nikad datum rođenja ni spol
([rad s uređajima](docs/en/betrieb.md#device-operation)).

- **Aplikacija:** <https://motorbootslalom.github.io/alcatraz/> – poslužuje se preko GitHub Pages,
  nakon prvog posjeta i bez interneta.
- **Verzija u jednoj datoteci:** [`alcatraz.html`](https://motorbootslalom.github.io/alcatraz/alcatraz.html) –
  jedna HTML datoteka koja se dvoklikom pokreće i bez interneta.
- **Vježba za suce:** <https://motorbootslalom.github.io/alcatraz/#/uebung> –
  isprobajte unos na mobitelu ili tabletu izvan mreže: odaberite pravilnik i listu, zatim se pojavljuju startovi za
  vježbu. Ništa se ne šalje. Poveznicu najbolje otvorite na uređaju na kojem ćete poslije unositi podatke.

## Prvi koraci

1. Otvorite aplikaciju. Sve počinje na kartici „Natjecanje”.
2. Za isprobavanje ondje sasvim dolje pod „Ogledni podaci” izradite ogledno startno polje vozača.
   Tada se mogu pogledati preplitanje, liste i unos podataka,
   a nakon „Zaključaj preplitanje” i provedba na dan natjecanja.
   „Vrati sve na početak” (Postavke → Datoteke) prije pravog natjecanja ponovno čisti preglednik.
3. Prije natjecanja jednom otvorite aplikaciju s mrežnom vezom i pričekajte da u podnožju piše
   „Spremno za rad izvan mreže”.
   Koraci: [Prije natjecanja](docs/en/betrieb.md#before-the-competition-with-network).
4. Tijekom natjecanja uvijek iznova preuzimajte sigurnosnu kopiju (Postavke → Datoteke → „Sigurnosna kopija”).

## Što Alcatraz može

- **Vozači:** razmjena s Excelom, startni brojevi, provjera godine rođenja i klase.
- **Preplitanje** klasa na poligone, linije i čamce; startni redoslijed paralelnog slaloma.
- **Vaganje** s listama vaganja i balastom.
- **Sudački zapisnici** za svaki poligon, klasu, pokušaj i listu – sa skicom staze, QR kôdom i kontrolnom listom.
- **Unos podataka:** prepisivanje ispunjenih zapisnika u istom rasporedu kao na papiru; skeniranje otvara pripadni
  zapisnik.
- **Rezultati** po pokušaju i ukupno, s pravilom za izjednačeni rezultat iz pravilnika i inačicom za oglasnu ploču
  prema pravilu 960.
- **Paralelni slalom** s kvalifikacijama, polufinalom, finalom i razigravanjem;
  pojedinačni poredak iz manevriranja i paralelnog slaloma.
- **Ekipni poredak** po klubu, saveznoj zemlji ili državi; **bilten rezultata** za sve skupine nakon natjecanja.
- **Na dan natjecanja:** odobrenje starta, semafor u drugom prozoru, startni redoslijed s vremenima čekanja, lista za
  gledatelje – po želji i na drugim uređajima preko poveznice s QR kôdom; odobrenje starta i na uparenom mobitelu.
- **Uređaji sudaca:** suci unose svoju listu na mobitelu ili tabletu umjesto na papiru –
  gumbima, na skici staze („Slika”) ili kao tablicu; papir i uređaji mogu se kombinirati.
  Vježba radi izvan mreže: [otvori vježbu](https://motorbootslalom.github.io/alcatraz/#/uebung).
- Sučelje na 13 jezika (traka na samom vrhu), arapski zdesna nalijevo. Liste su na jeziku pravilnika; prema UIM-u
  sudački zapisnici, uređaji sudaca i semafor dolaze na svakom od tih jezika, zapisnici i dvojezično s engleskim.
- Radi bez interneta, s drugom pohranom za slučaj naglih prekida i s poviješću iz koje se može vratiti stanje.

Sve pojedinosti (na engleskom): [docs/en/funktionen.md](docs/en/funktionen.md).

## Kako izgleda

Sve slike prikazuju izmišljene ogledne podatke iz aplikacije (UIM natjecanje „Harbour Cup”, pripadnost po državi;
paralelni slalom postoji samo prema UIM-u), zasad u engleskoj verziji.
Klik otvara sliku u punoj veličini; sve slike: [docs/bilder/en/](docs/bilder/en/).

**Prije natjecanja**

<table>
<tr>
<td valign="top" width="260"><a href="docs/bilder/en/starter.png"><img src="docs/bilder/en/starter.png"
width="260" alt="Kartica Vozači: klase sa startnim brojevima, imenima i državom sa zastavom"></a>
<br>Vozači po klasama, sa startnim brojevima i pripadnošću</td>
<td valign="top" width="260"><a href="docs/bilder/en/verzahnung.png"><img src="docs/bilder/en/verzahnung.png"
width="260" alt="Preplitanje: klase na linijama poligona, zaključano"></a>
<br>Preplitanje klasa, zaključano</td>
<td valign="top" width="220"><a href="docs/bilder/en/wkr-bogen.png"><img src="docs/bilder/en/wkr-bogen.png"
width="220" alt="Sudački zapisnik liste vrata s QR kôdom, opisom diskvalifikacija i skicom staze"></a>
<br>Sudački zapisnik s QR kôdom i skicom staze</td>
</tr>
</table>

**Na dan natjecanja**

<table>
<tr>
<td valign="top" width="260"><a href="docs/bilder/en/start-freigabe.png"><img src="docs/bilder/en/start-freigabe.png"
width="260" alt="Provedba, odobrenje starta na upravljačkom računalu sa startom u tijeku"></a>
<br>Odobrenje starta na upravljačkom računalu</td>
<td valign="top" width="260"><a href="docs/bilder/en/anzeigetafel.png"><img src="docs/bilder/en/anzeigetafel.png"
width="260" alt="Semafor u drugom prozoru, vodoravno, bijeli tekst na crnoj podlozi"></a>
<br>Semafor u drugom prozoru</td>
<td valign="top" width="180"><a href="docs/bilder/en/zuschauer.png"><img src="docs/bilder/en/zuschauer.png"
width="180" alt="Lista za gledatelje u širini mobitela"></a>
<br>Lista za gledatelje na mobitelu</td>
</tr>
</table>
<table>
<tr>
<td valign="top" width="180"><a href="docs/bilder/en/wkr-handy.png"><img src="docs/bilder/en/wkr-handy.png"
width="180" alt="Maska suca na mobitelu, uspravno"></a>
<br>Maska suca na mobitelu</td>
<td valign="top" width="300"><a href="docs/bilder/en/wkr-pad-bild.png"><img src="docs/bilder/en/wkr-pad-bild.png"
width="300" alt="Maska suca Slika na tabletu, vodoravno, sa skicom staze"></a>
<br>Maska suca „Slika” na tabletu</td>
<td valign="top" width="260"><a href="docs/bilder/en/erfassung.png"><img src="docs/bilder/en/erfassung.png"
width="260" alt="Unos podataka: sudački zapisnik kao tablica za unos s vrijednostima"></a>
<br>Unos podataka: zapisnik kao tablica za unos</td>
</tr>
</table>

**Rezultati**

<table>
<tr>
<td><a href="docs/bilder/en/wertungsliste.png"><img src="docs/bilder/en/wertungsliste.png"
width="600" alt="Ukupni rezultati klase s dva pokušaja, najboljim vremenom i UIM bodovima"></a>
<br>Rezultati (ukupno) s UIM bodovima</td>
</tr>
<tr>
<td><a href="docs/bilder/en/mannschaftswertung.png"><img src="docs/bilder/en/mannschaftswertung.png"
width="600" alt="Ekipni poredak po državama"></a>
<br>Ekipni poredak</td>
</tr>
<tr>
<td><a href="docs/bilder/en/parallel-results.png"><img src="docs/bilder/en/parallel-results.png"
width="600" alt="Rezultati kvalifikacijske runde paralelnog slaloma s Qualified"></a>
<br>Paralelni slalom (samo UIM): rezultati kvalifikacijske runde s „Qualified”</td>
</tr>
</table>

## Pročitajte više

Dokumentacija je na engleskom, dio samo na njemačkom:

- [Što Alcatraz može](docs/en/funktionen.md) – sve funkcije po područjima, uključujući pripadnost i zastave.
- [Paralelni slalom i pojedinačni poredak](docs/en/parallelslalom.md) – što dodaje UIM pravilo 960.
- [Provedba na mjestu natjecanja](docs/en/betrieb.md) – bez interneta, sigurnosna kopija i povijest, rad s uređajima,
  tijek dana natjecanja.
- [Terenski test rada s uređajima](docs/en/feldtest.md) – popis provjera za test sa stvarnim uređajima.
- [Tehnika](docs/en/technik.md) – građa, izvanmrežna pohrana, razvoj, dokumentacija i testovi.
- [Stanje i nastanak](docs/en/stand.md) – pozadina, spajanje prototipova, što je još otvoreno.
- [Odluke](docs/entscheidungen.md) (na njemačkom) – što je kada i zašto odlučeno.
- [CLAUDE.md](CLAUDE.md) (na njemačkom) – karta projekta za agente i programere.
- **Deutsch:** [README.md](README.md) i njemačka dokumentacija u [docs/](docs/).

## Ostali pravilnici

Zasad Alcatraz poznaje DM-Reglement i UIM pravilo 960.
Svaki je pravilnik u programu zasebna datoteka (`src/config/regelwerke/`).
Savezi iz drugih zemalja pozvani su da pošalju svoj pravilnik:
kao issue preko [predloška „Regelwerk / Rulebook”](https://github.com/Motorbootslalom/alcatraz/issues/new?template=regelwerk.yml),
s poveznicom ili PDF-om, klasama i šiframa. Pitanja se rješavaju u issueu na GitHubu.

## Zašto ime Alcatraz?

Alcatraz je naziv jedne sudačke pozicije.
Na toj poziciji dva čamca stoje iza vrata 5, poprijeko staze.
Jedan je sudac tada vrlo umjesno primijetio da se na toj poziciji osjećaš kao na Alcatrazu –
otoku u zaljevu San Francisca na kojem je nekad bio zatvor.

## Koliko sve to stoji?

Ništa …

Program je ovdje objavljen s potpunim izvornim kodom
kao [slobodni softver](http://fsfe.org/about/basics/freesoftware.en.html).
U većini zemaljskih saveza marljivi su pomagači napisali programe za obradu rezultata
i čuvali ih kao državnu tajnu.
Ne vjerujem da je to pravi put.
Vjerujem da se postiže više ako svatko može pridonijeti svojim iskustvom
kako bi nastao softver koji svatko može koristiti i koji svatko želi koristiti.
Zajedno često možemo postići više.

## Licencije

- **Program:** GNU Affero General Public License 3.0 ili novija ([LICENSE](LICENSE)).
- **Skice staza:** iz [Motorbootslalom/Parcours](https://github.com/Motorbootslalom/Parcours),
  licencija [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.hr).
  Autori i izmjene navedeni su u [`src/assets/parcours/LICENSE.md`](src/assets/parcours/LICENSE.md).
  To vrijedi i za crteže na slikama u `docs/bilder/` (npr. `wkr-bogen.png`, `wkr-pad-bild.png`).
- **Zastave:** države iz country-flag-icons (MIT), njemačke savezne zemlje kao javno dobro (public domain) –
  vidi [Pripadnost i zastave](docs/en/funktionen.md#origin-and-flags).
