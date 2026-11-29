[Deutsch](README.md) · [English](README.en.md) · [Čeština](README.cs.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · **Latviešu** · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Polski](README.pl.md) · [Slovenčina](README.sk.md) · [Suomi](README.fi.md) · [العربية](README.ar.md)

# Alcatraz

*Šis tulkojums ir veikts ar mašīntulkošanu un ir provizorisks – [labojumi ir laipni gaidīti](https://github.com/Motorbootslalom/alcatraz/issues/new?template=uebersetzung.yml).*

Alcatraz ir pārlūkprogrammā darbināma programmatūra sacensību vērtēšanai motorlaivu slalomā jeb piepūšamo laivu
slalomā (starptautiski: UIM Formula Future).
Tā aizstāj vērtēšanu programmā Excel – no braucēju sastāva caur tiesnešu sarakstiem līdz komandu vērtējumam.
Sacensību dienā tā dod starta atļauju, parāda startus uz tablo
un pēc vajadzības saņem tiesnešu vērtības tieši no tālruņa vai planšetdatora.
Noteikumi: DM-Reglement (Vācijas čempionāta noteikumi, DM) un UIM noteikums 960 “Formula Future” ar paralēlo
slalomu.

Nav **ne servera, ne datubāzes, ne pieteikšanās**:
visi dati glabājas vērtēšanas datora pārlūkprogrammā, un tos var saglabāt failā.
Vienīgais izņēmums ir darbs ar ierīcēm, turklāt tikai tad, ja tas ir apzināti ieslēgts (Norise → Ierīces):
tad šis dators (lietotnē – “vadības dators”) caur trešās puses ntfy serveri apmainās ar šifrētiem ziņojumiem ar tablo,
skatītāju tālruņiem un pārī savienotām ierīcēm (starta atļauja, tiesneši) –
piemēram, ar braucēju starta numuru, vārdu, piederību un klasi, līdzbraucēju vārdiem pontona ierīcēm
un ievadītajām vērtībām, nekad ar dzimšanas datumu vai dzimumu
([darbs ar ierīcēm](docs/en/betrieb.md#device-operation)).

- **Lietotne:** <https://motorbootslalom.github.io/alcatraz/> – darbojas caur GitHub Pages,
  pēc pirmā apmeklējuma arī bez interneta.
- **Viena faila versija:** [`alcatraz.html`](https://motorbootslalom.github.io/alcatraz/alcatraz.html) –
  viens HTML fails, kas ar dubultklikšķi darbojas bez interneta.
- **Treniņš tiesnešiem:** <https://motorbootslalom.github.io/alcatraz/#/uebung> –
  izmēģiniet datu ievadi tālrunī vai planšetdatorā bez savienojuma: izvēlieties noteikumus un sarakstu, tad parādās
  treniņa starti. Nekas netiek sūtīts. Saiti vislabāk atvērt tajā ierīcē, kuru vēlāk izmantosiet datu ievadei.

## Kā sākt

1. Atveriet lietotni. Viss sākas cilnē “Sacensības”.
2. Lai izmēģinātu, izveidojiet tur pašā apakšā sadaļā “Parauga dati” parauga braucēju sastāvu.
   Tad var apskatīt mijkārtojumu, sarakstus un datu ievadi,
   un pēc “Fiksēt mijkārtojumu” arī norisi sacensību dienā.
   “Atiestatīt visu” (Iestatījumi → Faili) pirms īstajām sacensībām atkal iztīra pārlūkprogrammu.
3. Pirms sacensībām vienreiz atveriet lietotni ar tīkla savienojumu un pagaidiet, līdz kājenē parādās
   “Gatavs darbam bezsaistē”.
   Soļi: [Pirms sacensībām](docs/en/betrieb.md#before-the-competition-with-network).
4. Sacensību laikā regulāri lejupielādējiet rezerves kopiju (Iestatījumi → Faili → “Rezerves kopija”).

## Ko Alcatraz prot

- **Braucēji:** apmaiņa ar Excel, starta numuri, dzimšanas gada un klases pārbaude.
- **Mijkārtojums** – klašu sadale pa trasēm, joslām un laivām; paralēlā slaloma starta secība.
- **Svēršana** ar svaru sarakstiem un papildsvaru.
- **Tiesnešu protokoli** katrai trasei, klasei, mēģinājumam un sarakstam – ar trases shēmu, QR kodu un pavadlapu.
- **Datu ievade:** aizpildīto protokolu pārrakstīšana tādā pašā izkārtojumā kā uz papīra; pēc skenēšanas atveras
  attiecīgais protokols.
- **Rezultāti** katram mēģinājumam un kopvērtējumā, ar noteikumos paredzēto kārtību neizšķirta rezultāta gadījumā un
  ar versiju informācijas stendam pēc noteikuma 960.
- **Paralēlais slaloms** ar priekšsacīkstēm, pusfinālu, finālu un papildbraucienu;
  individuālais vērtējums pēc manevrēšanas un paralēlā slaloma.
- **Komandu vērtējums** pa klubiem, federālajām zemēm vai valstīm; **rezultātu krājums** visām grupām pēc sacensībām.
- **Sacensību dienā:** starta atļauja, tablo otrā logā, starta secība ar gaidīšanas laikiem, skatītāju saraksts –
  pēc vajadzības arī citās ierīcēs, izmantojot saiti ar QR kodu; starta atļauja arī pārī savienotā tālrunī.
- **Tiesnešu ierīces:** tiesneši ievada savu sarakstu tālrunī vai planšetdatorā, nevis uz papīra –
  ar pogām, trases shēmā (“Attēls”) vai kā tabulu; papīru un ierīces var kombinēt.
  Treniņš darbojas bez savienojuma: [atvērt treniņu](https://motorbootslalom.github.io/alcatraz/#/uebung).
- Lietotāja saskarne 13 valodās (josla pašā augšā), arābu valoda – no labās uz kreiso. Saraksti ir noteikumu valodā;
  pēc UIM noteikumiem tiesnešu protokoli, tiesnešu ierīces un tablo ir pieejami katrā no šīm valodām, protokoli arī
  divās valodās kopā ar angļu.
- Darbojas bez interneta, ar otru krātuvi pēkšņu pārtraukumu gadījumam un ar vēsturi, no kuras var atjaunot.

Visas detaļas (angliski): [docs/en/funktionen.md](docs/en/funktionen.md).

## Kā tas izskatās

Visos attēlos ir izdomāti lietotnes parauga dati (UIM sacensības “Harbour Cup”, piederība – valsts;
paralēlais slaloms ir tikai pēc UIM noteikumiem), pagaidām angļu valodā.
Ar klikšķi attēls atveras pilnā izmērā; visi attēli: [docs/bilder/en/](docs/bilder/en/).

**Pirms sacensībām**

<table>
<tr>
<td valign="top" width="260"><a href="docs/bilder/en/starter.png"><img src="docs/bilder/en/starter.png"
width="260" alt="Cilne Braucēji: klases ar starta numuriem, vārdiem un valsti ar karogu"></a>
<br>Braucēji pa klasēm ar starta numuriem un piederību</td>
<td valign="top" width="260"><a href="docs/bilder/en/verzahnung.png"><img src="docs/bilder/en/verzahnung.png"
width="260" alt="Mijkārtojums: klases trases joslās, fiksēts"></a>
<br>Klašu mijkārtojums, fiksēts</td>
<td valign="top" width="220"><a href="docs/bilder/en/wkr-bogen.png"><img src="docs/bilder/en/wkr-bogen.png"
width="220" alt="Vārtu saraksta tiesneša protokols ar QR kodu, diskvalifikāciju leģendu un trases shēmu"></a>
<br>Tiesneša protokols ar QR kodu un trases shēmu</td>
</tr>
</table>

**Sacensību dienā**

<table>
<tr>
<td valign="top" width="260"><a href="docs/bilder/en/start-freigabe.png"><img src="docs/bilder/en/start-freigabe.png"
width="260" alt="Norise, starta atļauja vadības datorā ar notiekošu startu"></a>
<br>Starta atļauja vadības datorā</td>
<td valign="top" width="260"><a href="docs/bilder/en/anzeigetafel.png"><img src="docs/bilder/en/anzeigetafel.png"
width="260" alt="Tablo otrā logā, ainavas orientācijā, balts teksts uz melna"></a>
<br>Tablo otrā logā</td>
<td valign="top" width="180"><a href="docs/bilder/en/zuschauer.png"><img src="docs/bilder/en/zuschauer.png"
width="180" alt="Skatītāju saraksts tālruņa platumā"></a>
<br>Skatītāju saraksts tālrunī</td>
</tr>
</table>
<table>
<tr>
<td valign="top" width="180"><a href="docs/bilder/en/wkr-handy.png"><img src="docs/bilder/en/wkr-handy.png"
width="180" alt="Tiesneša veidlapa tālrunī, portreta orientācijā"></a>
<br>Tiesneša veidlapa tālrunī</td>
<td valign="top" width="300"><a href="docs/bilder/en/wkr-pad-bild.png"><img src="docs/bilder/en/wkr-pad-bild.png"
width="300" alt="Tiesneša veidlapa Attēls planšetdatorā, ainavas orientācijā, ar trases shēmu"></a>
<br>Tiesneša veidlapa “Attēls” planšetdatorā</td>
<td valign="top" width="260"><a href="docs/bilder/en/erfassung.png"><img src="docs/bilder/en/erfassung.png"
width="260" alt="Datu ievade: tiesneša protokols kā ievades tabula ar vērtībām"></a>
<br>Datu ievade: protokols kā ievades tabula</td>
</tr>
</table>

**Rezultāti**

<table>
<tr>
<td><a href="docs/bilder/en/wertungsliste.png"><img src="docs/bilder/en/wertungsliste.png"
width="600" alt="Klases kopvērtējums ar diviem mēģinājumiem, labāko laiku un UIM punktiem"></a>
<br>Rezultāti (kopvērtējums) ar UIM punktiem</td>
</tr>
<tr>
<td><a href="docs/bilder/en/mannschaftswertung.png"><img src="docs/bilder/en/mannschaftswertung.png"
width="600" alt="Komandu vērtējums pa valstīm"></a>
<br>Komandu vērtējums</td>
</tr>
<tr>
<td><a href="docs/bilder/en/parallel-results.png"><img src="docs/bilder/en/parallel-results.png"
width="600" alt="Paralēlā slaloma priekšsacīkšu rezultāti ar Qualified"></a>
<br>Paralēlais slaloms (tikai UIM): priekšsacīkšu rezultāti ar “Qualified”</td>
</tr>
</table>

## Lasīt vairāk

Dokumentācija ir angļu valodā, daļa – tikai vācu valodā:

- [Ko Alcatraz prot](docs/en/funktionen.md) – visas funkcijas pa jomām, ieskaitot piederību un karogus.
- [Paralēlais slaloms un individuālais vērtējums](docs/en/parallelslalom.md) – ko pievieno UIM noteikums 960.
- [Norise sacensību vietā](docs/en/betrieb.md) – bez interneta, rezerves kopija un vēsture, darbs ar ierīcēm,
  sacensību dienas gaita.
- [Darba ar ierīcēm lauka tests](docs/en/feldtest.md) – pārbaudes saraksts testam ar īstām ierīcēm.
- [Tehnoloģija](docs/en/technik.md) – uzbūve, bezsaistes krātuve, izstrāde, dokumentācija un testi.
- [Stāvoklis un izcelsme](docs/en/stand.md) – fons, prototipu apvienošana, kas vēl nav izdarīts.
- [Lēmumi](docs/entscheidungen.md) (vāciski) – kas, kad un kāpēc tika nolemts.
- [CLAUDE.md](CLAUDE.md) (vāciski) – projekta karte aģentiem un izstrādātājiem.
- **Deutsch:** [README.md](README.md) un dokumentācija vācu valodā mapē [docs/](docs/).

## Citi noteikumi

Pagaidām Alcatraz zina DM-Reglement un UIM noteikumu 960.
Katrs noteikumu kopums programmā ir atsevišķs fails (`src/config/regelwerke/`).
Citu valstu federācijas aicinām atsūtīt savus noteikumus:
kā issue, izmantojot [veidni “Regelwerk / Rulebook”](https://github.com/Motorbootslalom/alcatraz/issues/new?template=regelwerk.yml),
ar saiti vai PDF, klasēm un kodiem. Jautājumi tiek risināti šajā issue vietnē GitHub.

## Kāpēc nosaukums Alcatraz?

Alcatraz ir viena tiesnešu posteņa nosaukums.
Šajā postenī aiz 5. vārtiem šķērsām trasei novietotas divas laivas.
Kāds tiesnesis toreiz ļoti trāpīgi piezīmēja, ka šajā postenī cilvēks jūtas kā Alcatraz salā –
salā Sanfrancisko līcī, kur agrāk atradās cietums.

## Cik tas viss maksā?

Neko …

Programma šeit ir publicēta ar pilnu pirmkodu
kā [brīvā programmatūra](http://fsfe.org/about/basics/freesoftware.en.html).
Lielākajā daļā federālo zemju asociāciju čakli palīgi ir uzrakstījuši vērtēšanas programmas
un sargājuši tās kā valsts noslēpumu.
Es neticu, ka tas ir pareizais ceļš.
Es ticu, ka var panākt vairāk, ja ikviens var dot savu pieredzi,
lai radītu programmatūru, ko var izmantot un arī grib izmantot ikviens.
Kopā mēs bieži varam panākt vairāk.

## Licences

- **Programma:** GNU Affero General Public License 3.0 vai jaunāka ([LICENSE](LICENSE)).
- **Trašu shēmas:** no [Motorbootslalom/Parcours](https://github.com/Motorbootslalom/Parcours),
  licence [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.lv).
  Autori un izmaiņas ir norādīti failā [`src/assets/parcours/LICENSE.md`](src/assets/parcours/LICENSE.md).
  Tas attiecas arī uz shēmām attēlos mapē `docs/bilder/` (piemēram, `wkr-bogen.png`, `wkr-pad-bild.png`).
- **Karogi:** valstis no country-flag-icons (MIT), Vācijas federālās zemes – sabiedrības īpašums (public domain) –
  sk. [Piederība un karogi](docs/en/funktionen.md#origin-and-flags).
