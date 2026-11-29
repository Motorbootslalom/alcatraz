[Deutsch](README.md) · [English](README.en.md) · [Čeština](README.cs.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Polski](README.pl.md) · [Slovenčina](README.sk.md) · **Suomi** · [العربية](README.ar.md)

# Alcatraz

*Tämä käännös on tehty koneellisesti ja on alustava – [korjaukset ovat tervetulleita](https://github.com/Motorbootslalom/alcatraz/issues/new?template=uebersetzung.yml).*

Alcatraz on selaimessa toimiva ohjelmisto moottoriveneslalomin
eli kumiveneslalomin (kansainvälisesti: UIM Formula Future) kilpailujen tulosten laskentaan.
Se korvaa Excel-laskennan – kuljettajakentästä tuomarilistojen kautta joukkuekilpailuun.
Kilpailupäivänä se antaa lähtöluvat, näyttää lähdöt näyttötaululla
ja vastaanottaa halutessa tuomareiden arvot suoraan puhelimesta tai tabletista.
Säännöt: DM-Reglement (Saksan mestaruuskilpailujen säännöt, DM) ja UIM:n sääntö 960 ”Formula Future” rinnakkaispujotteluineen.

**Palvelinta, tietokantaa tai kirjautumista ei ole**:
kaikki tiedot pysyvät laskentatietokoneen selaimessa, ja ne voi tallentaa tiedostoksi.
Ainoa poikkeus on laitekäyttö, ja vain silloin, kun se kytketään päälle tietoisesti (Kilpailupäivä → Laitteet):
tällöin tämä tietokone (sovelluksessa ”ohjaustietokone”) vaihtaa salattuja viestejä näyttötaulun, katsojien puhelinten
ja pariliitettyjen laitteiden (lähtölupa, tuomarit) kanssa vieraan ntfy-palvelimen kautta –
esimerkiksi kuljettajien kilpailunumero, nimi, edustus ja luokka, apukuljettajien nimet laituripäädyn laitteille
sekä kirjatut arvot, ei koskaan syntymäaikaa eikä sukupuolta
([laitekäyttö](docs/en/betrieb.md#device-operation)).

- **Sovellus:** <https://motorbootslalom.github.io/alcatraz/> – tarjotaan GitHub Pagesin kautta,
  ensimmäisen käyntikerran jälkeen myös ilman internetiä.
- **Yhden tiedoston versio:** [`alcatraz.html`](https://motorbootslalom.github.io/alcatraz/alcatraz.html) –
  yksi HTML-tiedosto, joka toimii ilman internetiä kaksoisnapsautuksella.
- **Harjoitus tuomareille:** <https://motorbootslalom.github.io/alcatraz/#/uebung> –
  kokeile kirjaamista puhelimella tai tabletilla ilman yhteyttä: valitse säännöt ja lista, sitten harjoituslähdöt
  ilmestyvät. Mitään ei lähetetä. Avaa linkki parhaiten laitteella, jolla kirjaat myöhemmin.

## Aloitus

1. Avaa sovellus. Kaikki alkaa välilehdeltä ”Kilpailu”.
2. Kokeilua varten luo siellä aivan alhaalla kohdassa ”Esimerkkitiedot” esimerkkikuljettajakenttä.
   Sen jälkeen voi tarkastella lomitusta, listoja ja kirjaamista,
   ja ”Lukitse lomitus” -toiminnon jälkeen myös kilpailupäivän toimintaa.
   ”Nollaa kaikki” (Asetukset → Tiedostot) tyhjentää selaimen taas ennen varsinaista kilpailua.
3. Avaa sovellus ennen kilpailua kerran verkkoyhteydellä ja odota, kunnes alatunnisteessa lukee
   ”Valmis ilman verkkoa”.
   Ohjeet: [Ennen kilpailua](docs/en/betrieb.md#before-the-competition-with-network).
4. Lataa kilpailun aikana varmuuskopio yhä uudelleen (Asetukset → Tiedostot → ”Varmuuskopio”).

## Mitä Alcatraz osaa

- **Kuljettajat:** tiedonvaihto Excelin kanssa, kilpailunumerot, syntymävuoden ja luokan tarkistus.
- **Lomitus:** luokat radoille, kaistoille ja veneille; rinnakkaispujottelun lähtöjärjestys.
- **Punnitus** painolistoineen ja lisäpainoineen.
- **Tuomarilomakkeet** jokaiselle kilparadalle, luokalle, suoritukselle ja listalle – ratapiirroksen, QR-koodin ja tarkistuslistan kera.
- **Kirjaus:** täytettyjen lomakkeiden syöttö samassa asettelussa kuin paperilla; skannaus avaa oikean lomakkeen.
- **Tulokset** suorituksittain ja yhteensä, sääntöjen tasatulossäännöllä ja säännön 960 mukaisella ilmoitustaulun
  versiolla.
- **Rinnakkaispujottelu** alkuerineen, välierineen, finaaleineen ja uusintaerineen;
  henkilökohtainen kilpailu ohjailusta ja rinnakkaispujottelusta.
- **Joukkuekilpailu** seuroittain, osavaltioittain tai maittain; **tuloskooste** kaikista ryhmistä kilpailun jälkeen.
- **Kilpailupäivänä:** lähtölupa, näyttötaulu toisessa ikkunassa, lähtölista odotusaikoineen, katsojalista
  – halutessa myös muilla laitteilla QR-koodilinkin kautta; lähtölupa myös pariliitetyllä puhelimella.
- **Tuomarilaitteet:** tuomarit kirjaavat listansa puhelimella tai tabletilla paperin sijaan –
  painikkeilla, ratapiirroksessa (”Kuva”) tai taulukkona; paperia ja laitteita voi yhdistellä.
  Harjoitus toimii ilman yhteyttä: [avaa harjoitus](https://motorbootslalom.github.io/alcatraz/#/uebung).
- Käyttöliittymä 13 kielellä (palkki aivan ylhäällä), arabia oikealta vasemmalle. Listat ovat sääntöjen kielellä;
  UIM-sääntöjen mukaan tuomarilomakkeet, tuomarilaitteet ja näyttötaulu tulevat kullakin näistä kielistä,
  lomakkeet myös kaksikielisinä englannin kanssa.
- Toimii ilman internetiä, toisella tallennuspaikalla äkillisten keskeytysten varalta ja historialla, josta voi palauttaa.

Kaikki yksityiskohdat (englanniksi): [docs/en/funktionen.md](docs/en/funktionen.md).

## Miltä se näyttää

Kaikki kuvat näyttävät sovelluksen keksittyjä esimerkkitietoja (UIM-kilpailu ”Harbour Cup”, edustuksena maa;
rinnakkaispujottelu on vain UIM-säännöissä).
Napsautus avaa kuvan täysikokoisena; kaikki kuvat: [docs/bilder/fi/](docs/bilder/fi/).

**Ennen kilpailua**

<table>
<tr>
<td valign="top" width="260"><a href="docs/bilder/fi/starter.png"><img src="docs/bilder/fi/starter.png"
width="260" alt="Välilehti Kuljettajat: luokat kilpailunumeroineen, nimineen ja lippuineen"></a>
<br>Kuljettajat luokittain, kilpailunumeroineen ja edustuksineen</td>
<td valign="top" width="260"><a href="docs/bilder/fi/verzahnung.png"><img src="docs/bilder/fi/verzahnung.png"
width="260" alt="Lomitus: luokat kilparadan kaistoilla, lukittu"></a>
<br>Luokkien lomitus, lukittu</td>
<td valign="top" width="220"><a href="docs/bilder/fi/wkr-bogen.png"><img src="docs/bilder/fi/wkr-bogen.png"
width="220" alt="Porttilistan tuomarilomake QR-koodin, hylkäysten selitteen ja ratapiirroksen kera"></a>
<br>Tuomarilomake QR-koodin ja ratapiirroksen kera</td>
</tr>
</table>

**Kilpailupäivänä**

<table>
<tr>
<td valign="top" width="260"><a href="docs/bilder/fi/start-freigabe.png"><img src="docs/bilder/fi/start-freigabe.png"
width="260" alt="Kilpailupäivä, lähtölupa ohjaustietokoneella, lähtö käynnissä"></a>
<br>Lähtölupa ohjaustietokoneella</td>
<td valign="top" width="260"><a href="docs/bilder/fi/anzeigetafel.png"><img src="docs/bilder/fi/anzeigetafel.png"
width="260" alt="Näyttötaulu toisessa ikkunassa, vaakasuunta, valkoinen teksti mustalla"></a>
<br>Näyttötaulu toisessa ikkunassa</td>
<td valign="top" width="180"><a href="docs/bilder/fi/zuschauer.png"><img src="docs/bilder/fi/zuschauer.png"
width="180" alt="Katsojalista puhelimen leveydellä"></a>
<br>Katsojalista puhelimella</td>
</tr>
</table>
<table>
<tr>
<td valign="top" width="180"><a href="docs/bilder/fi/wkr-handy.png"><img src="docs/bilder/fi/wkr-handy.png"
width="180" alt="Tuomarin syöttönäkymä puhelimella, pystysuunta"></a>
<br>Tuomarin syöttönäkymä puhelimella</td>
<td valign="top" width="300"><a href="docs/bilder/fi/wkr-pad-bild.png"><img src="docs/bilder/fi/wkr-pad-bild.png"
width="300" alt="Tuomarin syöttönäkymä Kuva tabletilla, vaakasuunta, ratapiirroksen kera"></a>
<br>Tuomarin syöttönäkymä ”Kuva” tabletilla</td>
<td valign="top" width="260"><a href="docs/bilder/fi/erfassung.png"><img src="docs/bilder/fi/erfassung.png"
width="260" alt="Kirjaus: tuomarilomake syöttötaulukkona arvoineen"></a>
<br>Kirjaus: lomake syöttötaulukkona</td>
</tr>
</table>

**Tulokset**

<table>
<tr>
<td><a href="docs/bilder/en/wertungsliste.png"><img src="docs/bilder/en/wertungsliste.png"
width="600" alt="Luokan kokonaistulokset kahdella suorituksella, paras aika ja UIM-pisteet"></a>
<br>Tulokset (yhteensä) UIM-pisteineen</td>
</tr>
<tr>
<td><a href="docs/bilder/en/mannschaftswertung.png"><img src="docs/bilder/en/mannschaftswertung.png"
width="600" alt="Joukkuekilpailu maittain"></a>
<br>Joukkuekilpailu</td>
</tr>
<tr>
<td><a href="docs/bilder/en/parallel-results.png"><img src="docs/bilder/en/parallel-results.png"
width="600" alt="Rinnakkaispujottelun alkuerän tulokset merkinnällä Jatkoon"></a>
<br>Rinnakkaispujottelu (vain UIM): alkuerän tulokset merkinnällä ”Jatkoon”</td>
</tr>
</table>

## Lue lisää

- [Mitä Alcatraz osaa](docs/en/funktionen.md) – kaikki toiminnot alueittain, myös edustus ja liput.
- [Rinnakkaispujottelu ja henkilökohtainen kilpailu](docs/en/parallelslalom.md) – mitä UIM:n sääntö 960 lisää.
- [Toiminta kilpailupaikalla](docs/en/betrieb.md) – ilman internetiä, varmuuskopio ja historia, laitekäyttö,
  kilpailupäivän kulku.
- [Laitekäytön kenttäkoe](docs/en/feldtest.md) – tarkistuslista kokeeseen oikeilla laitteilla.
- [Tekniikka](docs/en/technik.md) – rakenne, tallennus ilman verkkoa, kehitys, dokumentaatio ja testit.
- [Tilanne ja tausta](docs/en/stand.md) – tausta, prototyyppien yhdistäminen, mikä on vielä avoinna.
- [Päätökset](docs/entscheidungen.md) (saksaksi) – mitä päätettiin milloin ja miksi.
- [CLAUDE.md](CLAUDE.md) (saksaksi) – projektikartta agenteille ja kehittäjille.
- **Deutsch:** [README.md](README.md) ja saksankielinen dokumentaatio kansiossa [docs/](docs/).

## Muut säännöt

Toistaiseksi Alcatraz tuntee DM-Reglementin ja UIM:n säännön 960.
Jokainen sääntökokoelma on ohjelmassa oma tiedostonsa (`src/config/regelwerke/`).
Muiden maiden liittoja kutsutaan lähettämään omat sääntönsä:
issuena [”Regelwerk / Rulebook” -pohjan](https://github.com/Motorbootslalom/alcatraz/issues/new?template=regelwerk.yml) kautta,
linkin tai PDF:n, luokkien ja koodien kera. Kysymykset käsitellään GitHubin issuessa.

## Miksi nimi Alcatraz?

Alcatraz on erään tuomaripaikan nimi.
Tällä paikalla seisoo portin 5 takana, radan poikki, kaksi venettä.
Eräs tuomari huomautti sitten erittäin osuvasti, että tällä paikalla tuntuu kuin olisi Alcatrazissa –
San Franciscon lahdella sijaitsevalla saarella, jossa oli ennen vankila.

## Mitä tämä kaikki maksaa?

Ei mitään …

Ohjelma julkaistaan tässä täydellisine lähdekoodeineen
[vapaana ohjelmistona](http://fsfe.org/about/basics/freesoftware.en.html).
Useimmissa osavaltioliitoissa ahkerat auttajat ovat kirjoittaneet tulosten laskentaan ohjelmia
ja vartioineet niitä kuin valtiosalaisuutta.
En usko, että se on oikea tapa.
Uskon, että saadaan enemmän aikaan, kun jokainen voi tuoda kokemuksensa mukaan
ja syntyy ohjelmisto, jota jokainen voi käyttää ja jota jokainen myös haluaa käyttää.
Yhdessä saamme usein enemmän aikaan.

## Lisenssit

- **Ohjelma:** GNU Affero General Public License 3.0 tai uudempi ([LICENSE](LICENSE)).
- **Ratapiirrokset:** [Motorbootslalom/Parcours](https://github.com/Motorbootslalom/Parcours) -projektista,
  lisenssi [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fi).
  Tekijät ja muutokset on lueteltu tiedostossa [`src/assets/parcours/LICENSE.md`](src/assets/parcours/LICENSE.md).
  Tämä koskee myös kansion `docs/bilder/` kuvien piirroksia (kuten `wkr-bogen.png`, `wkr-pad-bild.png`).
- **Liput:** maat country-flag-icons-kirjastosta (MIT), Saksan osavaltiot public domain –
  katso [Edustus ja liput](docs/en/funktionen.md#origin-and-flags).
