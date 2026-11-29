[Deutsch](README.md) · [English](README.en.md) · [Čeština](README.cs.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Latviešu](README.lv.md) · **Lietuvių** · [Magyar](README.hu.md) · [Polski](README.pl.md) · [Slovenčina](README.sk.md) · [Suomi](README.fi.md) · [العربية](README.ar.md)

# Alcatraz

*Šis vertimas sukurtas mašininiu būdu ir yra preliminarus – [pataisymai laukiami](https://github.com/Motorbootslalom/alcatraz/issues/new?template=uebersetzung.yml).*

Alcatraz – naršyklėje veikianti programa motorinių valčių slalomo
arba pripučiamų valčių slalomo varžybų rezultatams skaičiuoti (tarptautiniu mastu – UIM Formula Future).
Ji pakeičia skaičiavimą Excel programoje – nuo vairuotojų sąrašo per teisėjų protokolus iki komandinės įskaitos.
Varžybų dieną ji duoda starto leidimą, rodo startus švieslentėje
ir, jei norima, priima teisėjų įvestus duomenis tiesiai iš telefono ar planšetės.
Taisyklės: DM-Reglement (Vokietijos čempionato taisyklės, DM) ir UIM taisyklė 960 „Formula Future“ su lygiagrečiuoju
slalomu.

Čia **nėra serverio, duomenų bazės ir prisijungimo**:
visi duomenys lieka kompiuterio, kuriuo skaičiuojami rezultatai, naršyklėje ir gali būti išsaugoti faile.
Vienintelė išimtis – įrenginių režimas, ir tik tada, kai jis sąmoningai įjungiamas (Eiga → Įrenginiai):
tada šis kompiuteris (programoje – „valdymo kompiuteris“) per trečiosios šalies ntfy serverį keičiasi šifruotais
pranešimais su švieslente, žiūrovų telefonais ir susietais įrenginiais (starto leidimas, teisėjai) –
juose būna, pavyzdžiui, vairuotojų starto numeris, vardas, atstovavimas ir klasė, liepto įrenginiams – kopilotų
vardai, taip pat įvesti duomenys, bet niekada gimimo data ar lytis
([įrenginių režimas](docs/en/betrieb.md#device-operation), anglų kalba).

- **Programa:** <https://motorbootslalom.github.io/alcatraz/> – teikiama per GitHub Pages,
  po pirmojo apsilankymo veikia ir be interneto.
- **Vieno failo versija:** [`alcatraz.html`](https://motorbootslalom.github.io/alcatraz/alcatraz.html) –
  vienas HTML failas, kuris dukart spustelėjus veikia ir be interneto.
- **Pratybos teisėjams:** <https://motorbootslalom.github.io/alcatraz/#/uebung> –
  išbandykite duomenų įvedimą telefone ar planšetėje be ryšio: pasirinkite taisykles ir sąrašą, tada atsiras pratybų
  startai. Niekas nesiunčiama. Nuorodą geriausia atidaryti tame įrenginyje, kuriuo vėliau bus įvedami duomenys.

## Pradžia

1. Atidarykite programą. Viskas prasideda skirtuke „Varžybos“.
2. Norėdami išbandyti, ten pačioje apačioje, skiltyje „Pavyzdiniai duomenys“, sukurkite pavyzdinį vairuotojų sąrašą.
   Tada galima peržiūrėti kaitaliojimą, sąrašus ir duomenų įvedimą,
   o paspaudus „Užfiksuoti kaitaliojimą“ – ir varžybų dienos eigą.
   „Išvalyti viską“ (Nustatymai → Failai) prieš tikrąsias varžybas vėl išvalo naršyklę.
3. Prieš varžybas vieną kartą atidarykite programą prisijungę prie tinklo ir palaukite, kol poraštėje atsiras užrašas
   „Paruošta naudoti be interneto“.
   Žingsniai: [Prieš varžybas](docs/en/betrieb.md#before-the-competition-with-network) (anglų kalba).
4. Varžybų metu vis atsisiųskite atsarginę kopiją (Nustatymai → Failai → „Atsarginė kopija“).

## Ką gali Alcatraz

- **Vairuotojai:** mainai su Excel, starto numeriai, gimimo metų ir klasės patikra.
- **Kaitaliojimas** – klasių paskirstymas distancijoms, srautams ir valtims; lygiagrečiojo slalomo starto tvarka.
- **Svėrimas** su svorio sąrašais ir balastu.
- **Teisėjų protokolai** kiekvienai distancijai, klasei, bandymui ir sąrašui – su trasos schema, QR kodu ir
  kontroliniu lapu.
- **Duomenų įvedimas:** užpildyti protokolai įvedami tokiu pat išdėstymu kaip popieriuje; nuskaičius kodą atsidaro
  atitinkamas protokolas.
- **Rezultatai** pagal bandymus ir bendrieji, su taisyklių rezultatų lygybės taisykle ir versija skelbimų lentai pagal
  taisyklę 960.
- **Lygiagretusis slalomas** su atrankos etapu, pusfinaliu, finalu ir persirungimu;
  asmeninė įskaita iš manevravimo ir lygiagrečiojo slalomo.
- **Komandinė įskaita** pagal klubus, federalines žemes ar šalis; po varžybų – **rezultatų knygelė** visoms grupėms.
- **Varžybų dieną:** starto leidimas, švieslentė antrame lange, starto tvarka su laukimo laiku, žiūrovų sąrašas –
  jei norima, ir kituose įrenginiuose per nuorodą su QR kodu; starto leidimas ir susietame telefone.
- **Teisėjų įrenginiai:** teisėjai savo sąrašo duomenis įveda telefone ar planšetėje, o ne popieriuje –
  mygtukais, trasos schemoje („Paveikslėlis“) arba lentelėje; popierių ir įrenginius galima derinti.
  Pratybos veikia be ryšio: [atidaryti pratybas](https://motorbootslalom.github.io/alcatraz/#/uebung).
- Naudotojo sąsaja – 13 kalbų (juosta pačiame viršuje), arabų kalba – iš dešinės į kairę. Sąrašai pateikiami taisyklių
  kalba; pagal UIM teisėjų protokolai, teisėjų įrenginiai ir švieslentė būna kiekviena iš šių kalbų, protokolai – ir
  dviem kalbomis su anglų.
- Veikia be interneto, su antra saugykla staigiems nutrūkimams ir istorija, iš kurios galima atkurti duomenis.

Visos smulkmenos (anglų kalba): [docs/en/funktionen.md](docs/en/funktionen.md).

## Kaip tai atrodo

Visuose paveikslėliuose – išgalvoti programos pavyzdiniai duomenys (UIM varžybos „Harbour Cup“, atstovavimas – šalis;
lygiagretusis slalomas yra tik pagal UIM), kol kas angliškoje versijoje.
Spustelėjus paveikslėlis atsidaro visu dydžiu; visi paveikslėliai: [docs/bilder/lt/](docs/bilder/lt/).

**Prieš varžybas**

<table>
<tr>
<td valign="top" width="260"><a href="docs/bilder/lt/starter.png"><img src="docs/bilder/lt/starter.png"
width="260" alt="Skirtukas Vairuotojai: klasės su starto numeriais, vardais ir šalimi su vėliava"></a>
<br>Vairuotojai pagal klases, su starto numeriais ir atstovavimu</td>
<td valign="top" width="260"><a href="docs/bilder/lt/verzahnung.png"><img src="docs/bilder/lt/verzahnung.png"
width="260" alt="Kaitaliojimas: klasės distancijos srautuose, užfiksuota"></a>
<br>Klasių kaitaliojimas, užfiksuotas</td>
<td valign="top" width="220"><a href="docs/bilder/lt/wkr-bogen.png"><img src="docs/bilder/lt/wkr-bogen.png"
width="220" alt="Vartų sąrašo teisėjo protokolas su QR kodu, diskvalifikacijų legenda ir trasos schema"></a>
<br>Teisėjo protokolas su QR kodu ir trasos schema</td>
</tr>
</table>

**Varžybų dieną**

<table>
<tr>
<td valign="top" width="260"><a href="docs/bilder/lt/start-freigabe.png"><img src="docs/bilder/lt/start-freigabe.png"
width="260" alt="Eiga: starto leidimas valdymo kompiuteryje, vyksta startas"></a>
<br>Starto leidimas valdymo kompiuteryje</td>
<td valign="top" width="260"><a href="docs/bilder/lt/anzeigetafel.png"><img src="docs/bilder/lt/anzeigetafel.png"
width="260" alt="Švieslentė antrame lange, gulsčia, balti rašmenys juodame fone"></a>
<br>Švieslentė antrame lange</td>
<td valign="top" width="180"><a href="docs/bilder/lt/zuschauer.png"><img src="docs/bilder/lt/zuschauer.png"
width="180" alt="Žiūrovų sąrašas telefono pločio ekrane"></a>
<br>Žiūrovų sąrašas telefone</td>
</tr>
</table>
<table>
<tr>
<td valign="top" width="180"><a href="docs/bilder/lt/wkr-handy.png"><img src="docs/bilder/lt/wkr-handy.png"
width="180" alt="Teisėjo forma telefone, stačia"></a>
<br>Teisėjo forma telefone</td>
<td valign="top" width="300"><a href="docs/bilder/lt/wkr-pad-bild.png"><img src="docs/bilder/lt/wkr-pad-bild.png"
width="300" alt="Teisėjo forma Paveikslėlis planšetėje, gulsčia, su trasos schema"></a>
<br>Teisėjo forma „Paveikslėlis“ planšetėje</td>
<td valign="top" width="260"><a href="docs/bilder/lt/erfassung.png"><img src="docs/bilder/lt/erfassung.png"
width="260" alt="Duomenų įvedimas: teisėjo protokolas kaip įvedimo lentelė su duomenimis"></a>
<br>Duomenų įvedimas: protokolas kaip įvedimo lentelė</td>
</tr>
</table>

**Rezultatai**

<table>
<tr>
<td><a href="docs/bilder/en/wertungsliste.png"><img src="docs/bilder/en/wertungsliste.png"
width="600" alt="Bendrieji klasės rezultatai su dviem bandymais, geriausiu laiku ir UIM taškais"></a>
<br>Rezultatai (bendrieji) su UIM taškais</td>
</tr>
<tr>
<td><a href="docs/bilder/en/mannschaftswertung.png"><img src="docs/bilder/en/mannschaftswertung.png"
width="600" alt="Komandinė įskaita pagal šalis"></a>
<br>Komandinė įskaita</td>
</tr>
<tr>
<td><a href="docs/bilder/en/parallel-results.png"><img src="docs/bilder/en/parallel-results.png"
width="600" alt="Lygiagrečiojo slalomo atrankos etapo rezultatai su Qualified"></a>
<br>Lygiagretusis slalomas (tik UIM): atrankos etapo rezultatai su „Qualified“</td>
</tr>
</table>

## Skaitykite daugiau

Dokumentacija parašyta anglų kalba, dalis – tik vokiečių:

- [Ką gali Alcatraz](docs/en/funktionen.md) – visos funkcijos pagal sritis, taip pat atstovavimas ir vėliavos.
- [Lygiagretusis slalomas ir asmeninė įskaita](docs/en/parallelslalom.md) – ką prideda UIM taisyklė 960.
- [Eiga varžybų vietoje](docs/en/betrieb.md) – be interneto, atsarginė kopija ir istorija, įrenginių režimas,
  varžybų dienos eiga.
- [Įrenginių režimo lauko bandymas](docs/en/feldtest.md) – patikros sąrašas bandymui su tikrais įrenginiais.
- [Technologijos](docs/en/technik.md) – sandara, saugykla darbui be interneto, kūrimas, dokumentacija ir testai.
- [Būklė ir atsiradimas](docs/en/stand.md) – istorija, prototipų sujungimas, kas dar neišspręsta.
- [Sprendimai](docs/entscheidungen.md) (vokiečių kalba) – kas, kada ir kodėl nuspręsta.
- [CLAUDE.md](CLAUDE.md) (vokiečių kalba) – projekto žemėlapis agentams ir kūrėjams.
- **Deutsch:** [README.md](README.md) ir dokumentacija vokiečių kalba aplanke [docs/](docs/).

## Kitos taisyklės

Kol kas Alcatraz palaiko DM-Reglement ir UIM taisyklę 960.
Kiekvienos taisyklės programoje yra atskiras failas (`src/config/regelwerke/`).
Kviečiame kitų šalių federacijas atsiųsti savo taisykles:
kaip „issue“ pagal [šabloną „Regelwerk / Rulebook“](https://github.com/Motorbootslalom/alcatraz/issues/new?template=regelwerk.yml),
su nuoroda arba PDF, klasėmis ir kodais. Klausimai aptariami tame „issue“ GitHub svetainėje.

## Kodėl pavadinimas Alcatraz?

Alcatraz – tai vieno teisėjų posto pavadinimas.
Šiame poste už 5-ųjų vartų skersai trasos stovi dvi valtys.
Vienas teisėjas tada labai taikliai pastebėjo, kad šiame poste žmogus jaučiasi tarsi Alcatraz saloje –
San Francisko įlankoje, kurioje kadaise buvo kalėjimas.

## Kiek visa tai kainuoja?

Nieko …

Programa čia skelbiama su visu pirminiu kodu
kaip [laisvoji programinė įranga](http://fsfe.org/about/basics/freesoftware.en.html).
Daugumoje federalinių žemių sąjungų uolūs pagalbininkai parašė programas rezultatams skaičiuoti
ir saugojo jas kaip valstybės paslaptį.
Nemanau, kad tai teisingas kelias.
Manau, kad daugiau pasiekiama, kai kiekvienas gali prisidėti savo patirtimi
kuriant programą, kuria gali naudotis ir nori naudotis visi.
Kartu dažnai galime pasiekti daugiau.

## Licencijos

- **Programa:** GNU Affero General Public License 3.0 arba vėlesnė versija ([LICENSE](LICENSE)).
- **Trasų schemos:** iš [Motorbootslalom/Parcours](https://github.com/Motorbootslalom/Parcours),
  licencija [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.lt).
  Autoriai ir pakeitimai nurodyti [`src/assets/parcours/LICENSE.md`](src/assets/parcours/LICENSE.md).
  Tai galioja ir schemoms paveikslėliuose aplanke `docs/bilder/` (pvz., `wkr-bogen.png`, `wkr-pad-bild.png`).
- **Vėliavos:** šalių – iš country-flag-icons (MIT), Vokietijos federalinių žemių – viešoji sritis (public domain);
  žr. [Atstovavimas ir vėliavos](docs/en/funktionen.md#origin-and-flags).
