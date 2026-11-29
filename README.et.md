[Deutsch](README.md) · [English](README.en.md) · [Čeština](README.cs.md) · **Eesti** · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Polski](README.pl.md) · [Slovenčina](README.sk.md) · [Suomi](README.fi.md) · [العربية](README.ar.md)

# Alcatraz

*See tõlge on tehtud masinaga ja on esialgne – [parandused on teretulnud](https://github.com/Motorbootslalom/alcatraz/issues/new?template=uebersetzung.yml).*

Alcatraz on brauseris töötav tarkvara mootorpaadislaalomi
ehk täispuhutavate paatide slaalomi (rahvusvaheliselt: UIM Formula Future) võistluste arvestamiseks.
See asendab Exceli-põhise arvestuse – sõitjate nimekirjast kohtunikuprotokollide kaudu võistkonnaarvestuseni.
Võistluspäeval annab see stardiloa, näitab starte tablool
ja võtab soovi korral kohtunike andmed vastu otse telefonist või tahvelarvutist.
Reeglistikud: DM-Reglement (Saksamaa meistrivõistluste reeglid, DM) ja UIM-i reegel 960 „Formula Future“ koos
paralleelslaalomiga.

**Serverit, andmebaasi ega sisselogimist ei ole**:
kõik andmed jäävad arvestusarvuti brauserisse ja need saab salvestada failina.
Ainus erand on seadmerežiim ja sedagi ainult siis, kui see on teadlikult sisse lülitatud (Võistluspäev → Seadmed):
siis vahetab see arvuti (rakenduses „juhtarvuti“) kolmanda osapoole ntfy serveri kaudu krüpteeritud sõnumeid tabloo,
pealtvaatajate telefonide ja seotud seadmetega (stardiluba, kohtunikud) –
näiteks sõitjate stardinumbrit, nime, kuuluvust ja klassi, pontooni seadmetele kaassõitjate nimesid
ning sisestatud andmeid, kuid mitte kunagi sünniaega ega sugu
([seadmerežiim](docs/en/betrieb.md#device-operation)).

- **Rakendus:** <https://motorbootslalom.github.io/alcatraz/> – GitHub Pagesi kaudu,
  pärast esimest külastust ka ilma internetita.
- **Ühe faili versioon:** [`alcatraz.html`](https://motorbootslalom.github.io/alcatraz/alcatraz.html) –
  üksainus HTML-fail, mis käivitub topeltklõpsuga ka ilma internetita.
- **Harjutus kohtunikele:** <https://motorbootslalom.github.io/alcatraz/#/uebung> –
  proovige sisestamist telefonis või tahvelarvutis ilma ühenduseta: valige reeglistik ja protokoll, seejärel ilmuvad
  harjutusstardid. Midagi ei saadeta. Kõige parem on avada link seadmes, millega hiljem sisestatakse.

## Alustamine

1. Avage rakendus. Kõik algab vahekaardil „Võistlus“.
2. Proovimiseks looge seal päris all jaotises „Näidisandmed“ näidissõitjate koosseis.
   Seejärel saab vaadata põimimist, nimekirju ja sisestamist
   ning pärast „Lukusta põimimine“ ka võistluspäeva juhtimist.
   „Lähtesta kõik“ (Sätted → Failid) tühjendab brauseri enne päris võistlust uuesti.
3. Avage rakendus enne võistlust üks kord võrguühendusega ja oodake, kuni jaluses on kirjas
   „Valmis võrguühenduseta kasutuseks“.
   Sammud: [Enne võistlust](docs/en/betrieb.md#before-the-competition-with-network).
4. Laadige võistluse ajal ikka ja jälle alla varukoopia (Sätted → Failid → „Varukoopia“).

## Mida Alcatraz oskab

- **Sõitjad:** andmevahetus Exceliga, stardinumbrid, sünniaasta ja klassi kontroll.
- **Klasside põimimine** trassidele, rividesse ja paatidele; paralleelslaalomi stardijärjekord.
- **Kaalumine** kaalunimekirjade ja lisakaaludega.
- **Kohtunikuprotokollid** iga trassi, klassi, katse ja positsiooni kohta – parkuuri joonise, QR-koodi ja saatelehega.
- **Sisestus:** täidetud protokollide sisestamine samas küljenduses nagu paberil; skannimine viib otse protokollini.
- **Tulemused** katsete kaupa ja kokku, reeglistiku võrdse tulemuse reegliga ning teadetetahvli versiooniga reegli 960
  järgi.
- **Paralleelslaalom** eelvooru, poolfinaali, finaali ja lisasõiduga;
  individuaalarvestus manööverdamise ja paralleelslaalomi põhjal.
- **Võistkonnaarvestus** klubide, liidumaade või riikide kaupa; pärast võistlust **tulemuste kogumik** kõigi rühmade
  kohta.
- **Võistluspäeval:** stardiluba, tabloo teises aknas, stardijärjekord ooteaegadega, pealtvaatajate nimekiri –
  soovi korral ka teistes seadmetes QR-koodiga lingi kaudu; stardiluba ka seotud telefonis.
- **Kohtunike seadmed:** kohtunikud sisestavad oma protokolli paberi asemel telefonis või tahvelarvutis –
  nuppudega, parkuuri joonisel („Pilt“) või tabelina; paberit ja seadmeid saab kombineerida.
  Harjutus töötab ilma ühenduseta: [ava harjutus](https://motorbootslalom.github.io/alcatraz/#/uebung).
- Kasutajaliides 13 keeles (riba päris üleval), araabia keel paremalt vasakule. Nimekirjad on reeglistiku keeles;
  UIM-i järgi on kohtunikuprotokollid, kohtunike seadmed ja tabloo saadaval igas neist keeltest, protokollid ka
  kakskeelsena koos inglise keelega.
- Töötab ilma internetita, teise salvestuskohaga äkiliste katkestuste vastu ja ajalooga, millest saab taastada.

Kõik üksikasjad (inglise keeles): [docs/en/funktionen.md](docs/en/funktionen.md).

## Kuidas see välja näeb

Kõik pildid näitavad rakenduse väljamõeldud näidisandmeid (UIM-i võistlus „Harbour Cup“, kuuluvus riigi järgi;
paralleelslaalom on olemas ainult UIM-i järgi), praegu ingliskeelses versioonis.
Klõps avab pildi täissuuruses; kõik pildid: [docs/bilder/et/](docs/bilder/et/).

**Enne võistlust**

<table>
<tr>
<td valign="top" width="260"><a href="docs/bilder/et/starter.png"><img src="docs/bilder/et/starter.png"
width="260" alt="Vahekaart Sõitjad: klassid stardinumbrite, nimede ja riigiga koos lipuga"></a>
<br>Sõitjad klasside kaupa, stardinumbrite ja kuuluvusega</td>
<td valign="top" width="260"><a href="docs/bilder/et/verzahnung.png"><img src="docs/bilder/et/verzahnung.png"
width="260" alt="Põimimine: klassid trassi rivides, lukustatud"></a>
<br>Klasside põimimine, lukustatud</td>
<td valign="top" width="220"><a href="docs/bilder/et/wkr-bogen.png"><img src="docs/bilder/et/wkr-bogen.png"
width="220" alt="Väravapositsiooni kohtunikuprotokoll QR-koodi, diskvalifikatsioonide legendi ja parkuuri joonisega"></a>
<br>Kohtunikuprotokoll QR-koodi ja parkuuri joonisega</td>
</tr>
</table>

**Võistluspäeval**

<table>
<tr>
<td valign="top" width="260"><a href="docs/bilder/et/start-freigabe.png"><img src="docs/bilder/et/start-freigabe.png"
width="260" alt="Võistluspäev, stardiluba juhtarvutis käimasoleva stardiga"></a>
<br>Stardiluba juhtarvutis</td>
<td valign="top" width="260"><a href="docs/bilder/et/anzeigetafel.png"><img src="docs/bilder/et/anzeigetafel.png"
width="260" alt="Tabloo teises aknas, rõhtpaigutus, valge kiri mustal"></a>
<br>Tabloo teises aknas</td>
<td valign="top" width="180"><a href="docs/bilder/et/zuschauer.png"><img src="docs/bilder/et/zuschauer.png"
width="180" alt="Pealtvaatajate nimekiri telefoni laiuses"></a>
<br>Pealtvaatajate nimekiri telefonis</td>
</tr>
</table>
<table>
<tr>
<td valign="top" width="180"><a href="docs/bilder/et/wkr-handy.png"><img src="docs/bilder/et/wkr-handy.png"
width="180" alt="Kohtuniku vorm telefonis, püstpaigutus"></a>
<br>Kohtuniku vorm telefonis</td>
<td valign="top" width="300"><a href="docs/bilder/et/wkr-pad-bild.png"><img src="docs/bilder/et/wkr-pad-bild.png"
width="300" alt="Kohtuniku vorm Pilt tahvelarvutis, rõhtpaigutus, parkuuri joonisega"></a>
<br>Kohtuniku vorm „Pilt“ tahvelarvutis</td>
<td valign="top" width="260"><a href="docs/bilder/et/erfassung.png"><img src="docs/bilder/et/erfassung.png"
width="260" alt="Sisestus: kohtunikuprotokoll sisestustabelina koos väärtustega"></a>
<br>Sisestus: protokoll sisestustabelina</td>
</tr>
</table>

**Tulemused**

<table>
<tr>
<td><a href="docs/bilder/en/wertungsliste.png"><img src="docs/bilder/en/wertungsliste.png"
width="600" alt="Klassi koondtulemused kahe katse, parima aja ja UIM-punktidega"></a>
<br>Tulemused (kokku) UIM-punktidega</td>
</tr>
<tr>
<td><a href="docs/bilder/en/mannschaftswertung.png"><img src="docs/bilder/en/mannschaftswertung.png"
width="600" alt="Võistkonnaarvestus riikide kaupa"></a>
<br>Võistkonnaarvestus</td>
</tr>
<tr>
<td><a href="docs/bilder/en/parallel-results.png"><img src="docs/bilder/en/parallel-results.png"
width="600" alt="Paralleelslaalomi eelvooru tulemused märkega Qualified"></a>
<br>Paralleelslaalom (ainult UIM): eelvooru tulemused märkega „Qualified“</td>
</tr>
</table>

## Loe edasi

Dokumentatsioon on inglise keeles, osa ainult saksa keeles:

- [Mida Alcatraz oskab](docs/en/funktionen.md) – kõik funktsioonid valdkondade kaupa, sealhulgas kuuluvus ja lipud.
- [Paralleelslaalom ja individuaalarvestus](docs/en/parallelslalom.md) – mida lisab UIM-i reegel 960.
- [Töö võistluspaigas](docs/en/betrieb.md) – ilma internetita, varukoopia ja ajalugu, seadmerežiim,
  võistluspäeva käik.
- [Seadmerežiimi välikatse](docs/en/feldtest.md) – kontrollnimekiri katseks päris seadmetega.
- [Tehnika](docs/en/technik.md) – ülesehitus, võrguühenduseta salvestus, arendus, dokumentatsioon ja testid.
- [Seis ja tekkelugu](docs/en/stand.md) – taust, prototüüpide ühendamine, mis on veel lahtine.
- [Otsused](docs/entscheidungen.md) (saksa keeles) – mida, millal ja miks otsustati.
- [CLAUDE.md](CLAUDE.md) (saksa keeles) – projekti kaart agentidele ja arendajatele.
- **Deutsch:** [README.md](README.md) ja saksakeelne dokumentatsioon kaustas [docs/](docs/).

## Muud reeglistikud

Seni tunneb Alcatraz DM-Reglementi ja UIM-i reeglit 960.
Iga reeglistik on programmis eraldi fail (`src/config/regelwerke/`).
Teiste riikide liitusid kutsutakse oma reeglistikku saatma:
GitHubi issue'na [malli „Regelwerk / Rulebook“](https://github.com/Motorbootslalom/alcatraz/issues/new?template=regelwerk.yml)
kaudu, lingi või PDF-iga, klasside ja koodidega. Küsimusi arutatakse GitHubi issue's.

## Miks nimi Alcatraz?

Alcatraz on ühe kohtunikupositsiooni nimi.
Sellel positsioonil on värava 5 taha paigutatud kaks paati, risti üle trassi.
Üks kohtunik märkis seepeale väga tabavalt, et sellel positsioonil tunneb end nagu Alcatrazil –
saarel San Francisco lahes, kus varem asus vangla.

## Mis see kõik maksab?

Mitte midagi …

Programm on siin avaldatud koos täieliku lähtekoodiga
[vaba tarkvarana](http://fsfe.org/about/basics/freesoftware.en.html).
Enamikus liidumaade liitudes on usinad abilised kirjutanud arvestamiseks programme
ja hoidnud neid nagu riigisaladust.
Ma ei usu, et see on õige tee.
Usun, et rohkem saavutatakse siis, kui igaüks saab oma kogemusega kaasa aidata,
et luua tarkvara, mida igaüks saab kasutada ja ka tahab kasutada.
Koos saavutame sageli rohkem.

## Litsentsid

- **Programm:** GNU Affero General Public License 3.0 või uuem ([LICENSE](LICENSE)).
- **Parkuuri joonised:** pärit hoidlast [Motorbootslalom/Parcours](https://github.com/Motorbootslalom/Parcours),
  litsents [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.et).
  Autorid ja muudatused on loetletud failis [`src/assets/parcours/LICENSE.md`](src/assets/parcours/LICENSE.md).
  See kehtib ka jooniste kohta kausta `docs/bilder/` piltidel (nt `wkr-bogen.png`, `wkr-pad-bild.png`).
- **Lipud:** riigid paketist country-flag-icons (MIT), Saksamaa liidumaad avalikus omandis (public domain) –
  vt [Kuuluvus ja lipud](docs/en/funktionen.md#origin-and-flags).
