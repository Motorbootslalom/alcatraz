[Deutsch](README.md) · [English](README.en.md) · [Čeština](README.cs.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · **Magyar** · [Polski](README.pl.md) · [Slovenčina](README.sk.md) · [Suomi](README.fi.md) · [العربية](README.ar.md)

# Alcatraz

*Ez a fordítás gépi úton készült, és ideiglenes – [a javításokat szívesen fogadjuk](https://github.com/Motorbootslalom/alcatraz/issues/new?template=uebersetzung.yml).*

Az Alcatraz böngészőben futó szoftver motorcsónak-szlalom, illetve gumicsónak-szlalom versenyek értékeléséhez
(nemzetközileg: UIM Formula Future).
Az Excel-alapú értékelést váltja fel – a versenyzők mezőnyétől a versenybírói listákon át a csapatversenyig.
A verseny napján engedélyezi a rajtokat, megjeleníti őket egy kijelzőtáblán,
és igény szerint a versenybírók értékeit közvetlenül telefonról vagy táblagépről fogadja.
Szabályzatok: a DM-Reglement (a német bajnokság, a DM szabályzata) és az UIM 960. szabálya, „Formula Future”,
párhuzamos szlalommal.

**Nincs szerver, nincs adatbázis és nincs bejelentkezés**:
minden adat az értékelő számítógép böngészőjében marad, és fájlba menthető.
Az egyetlen kivétel az eszközös lebonyolítás, és az is csak akkor, ha tudatosan bekapcsolják (Lebonyolítás → Eszközök):
ekkor ez a számítógép (az alkalmazásban „központi számítógép”) titkosított üzeneteket vált a kijelzőtáblával, a nézők
telefonjaival és a párosított eszközökkel (rajtengedély, versenybírók) egy külső ntfy-szerveren keresztül –
például a versenyzők rajtszámát, nevét, hovatartozását és kategóriáját, a másodpilóták nevét a stégen lévő
eszközöknek, valamint a rögzített értékeket, de soha nem a születési időt vagy a nemet
([eszközös lebonyolítás](docs/en/betrieb.md#device-operation)).

- **Alkalmazás:** <https://motorbootslalom.github.io/alcatraz/> – a GitHub Pages szolgálja ki,
  az első látogatás után internet nélkül is.
- **Egyfájlos változat:** [`alcatraz.html`](https://motorbootslalom.github.io/alcatraz/alcatraz.html) –
  egyetlen HTML-fájl, amely dupla kattintásra internet nélkül is fut.
- **Gyakorlás versenybíróknak:** <https://motorbootslalom.github.io/alcatraz/#/uebung> –
  próbálja ki a rögzítést telefonon vagy táblagépen, kapcsolat nélkül: válasszon szabályzatot és listát, ezután
  gyakorló rajtok jelennek meg. Az alkalmazás semmit sem küld el. A linket legjobb azon az eszközön megnyitni,
  amelyen később rögzíteni fog.

## Első lépések

1. Nyissa meg az alkalmazást. Minden a „Rendezvény” fülön kezdődik.
2. Kipróbáláshoz hozzon létre ott, egészen lent a „Mintaadatok” résznél egy minta versenyzőmezőnyt.
   Ezután megtekinthető az összefésülés, a listák és az adatrögzítés,
   az „Összefésülés zárolása” után pedig a versenynapi lebonyolítás is.
   A „Minden alaphelyzetbe állítása” (Beállítások → Fájlok) a valódi verseny előtt ismét kiüríti a böngészőt.
3. A verseny előtt nyissa meg egyszer az alkalmazást hálózati kapcsolattal, és várjon, amíg a láblécben megjelenik:
   „Offline használatra kész”.
   A lépések: [A verseny előtt](docs/en/betrieb.md#before-the-competition-with-network).
4. A verseny alatt újra és újra töltsön le biztonsági mentést (Beállítások → Fájlok → „Biztonsági mentés”).

## Mit tud az Alcatraz?

- **Versenyzők:** adatcsere Excellel, rajtszámok, a születési év és a kategória ellenőrzése.
- **A kategóriák összefésülése** pályákra, sávokra és csónakokra; a párhuzamos szlalom rajtsorrendje.
- **Mérlegelés** súlylistákkal és pótsúlyokkal.
- **Versenybírói lapok** pályánként, kategóriánként, kísérletenként és listánként – pályarajzzal, QR-kóddal és
  kísérőlappal.
- **Adatrögzítés:** a kitöltött lapok begépelése ugyanabban az elrendezésben, mint papíron; szkenneléskor a megfelelő
  lap nyílik meg.
- **Eredmények** kísérletenként és összesítve, a szabályzat holtversenyszabályával és a 960. szabály szerinti
  hirdetőtáblai változattal.
- **Párhuzamos szlalom** előfutammal, elődöntővel, döntővel és újrafutással;
  egyéni verseny a manőverezésből és a párhuzamos szlalomból.
- **Csapatverseny** egyesületenként, tartományonként vagy országonként; **eredményfüzet** minden csoportról a verseny
  után.
- **A verseny napján:** rajtengedély, kijelzőtábla a második ablakban, rajtsorrend várakozási időkkel, nézői lista –
  igény szerint más eszközökön is, QR-kódos linken keresztül; a rajtengedély párosított telefonon is.
- **Versenybírói eszközök:** a versenybírók papír helyett telefonon vagy táblagépen rögzítik a listájukat –
  gombokkal, a pályarajzon („Kép”) vagy táblázatként; papír és eszközök vegyesen is használhatók.
  A gyakorlás kapcsolat nélkül működik: [a gyakorlás megnyitása](https://motorbootslalom.github.io/alcatraz/#/uebung).
- Kezelőfelület 13 nyelven (sáv a legtetején), az arab jobbról balra. A listák a szabályzat nyelvén készülnek; UIM
  szerint a versenybírói lapok, a versenybírói eszközök és a kijelzőtábla e nyelvek mindegyikén elérhetők, a lapok
  angollal kétnyelvűen is.
- Internet nélkül is fut, hirtelen megszakítások ellen második tárolóval és előzményekkel, amelyekből visszaállítható.

Minden részlet (angolul): [docs/en/funktionen.md](docs/en/funktionen.md).

## Hogyan néz ki?

Minden kép az alkalmazás kitalált mintaadatait mutatja („Harbour Cup” UIM-rendezvény, hovatartozás: ország;
a párhuzamos szlalom csak UIM szerint létezik), egyelőre angol változatban.
Kattintásra a kép teljes méretben nyílik meg; az összes kép: [docs/bilder/hu/](docs/bilder/hu/).

**A verseny előtt**

<table>
<tr>
<td valign="top" width="260"><a href="docs/bilder/hu/starter.png"><img src="docs/bilder/hu/starter.png"
width="260" alt="Versenyzők fül: kategóriák rajtszámokkal, nevekkel és országgal, zászlóval"></a>
<br>Versenyzők kategóriánként, rajtszámmal és hovatartozással</td>
<td valign="top" width="260"><a href="docs/bilder/hu/verzahnung.png"><img src="docs/bilder/hu/verzahnung.png"
width="260" alt="Összefésülés: kategóriák egy pálya sávjain, zárolva"></a>
<br>A kategóriák összefésülése, zárolva</td>
<td valign="top" width="220"><a href="docs/bilder/hu/wkr-bogen.png"><img src="docs/bilder/hu/wkr-bogen.png"
width="220" alt="Egy kapulista versenybírói lapja QR-kóddal, a kizárások jelmagyarázatával és pályarajzzal"></a>
<br>Versenybírói lap QR-kóddal és pályarajzzal</td>
</tr>
</table>

**A verseny napján**

<table>
<tr>
<td valign="top" width="260"><a href="docs/bilder/hu/start-freigabe.png"><img src="docs/bilder/hu/start-freigabe.png"
width="260" alt="Lebonyolítás, rajtengedély a központi számítógépen egy folyamatban lévő rajttal"></a>
<br>Rajtengedély a központi számítógépen</td>
<td valign="top" width="260"><a href="docs/bilder/hu/anzeigetafel.png"><img src="docs/bilder/hu/anzeigetafel.png"
width="260" alt="Kijelzőtábla a második ablakban, fekvő helyzetben, fekete alapon fehér betűkkel"></a>
<br>Kijelzőtábla a második ablakban</td>
<td valign="top" width="180"><a href="docs/bilder/hu/zuschauer.png"><img src="docs/bilder/hu/zuschauer.png"
width="180" alt="Nézői lista telefonszélességben"></a>
<br>Nézői lista a telefonon</td>
</tr>
</table>
<table>
<tr>
<td valign="top" width="180"><a href="docs/bilder/hu/wkr-handy.png"><img src="docs/bilder/hu/wkr-handy.png"
width="180" alt="Versenybírói beviteli felület a telefonon, álló helyzetben"></a>
<br>Versenybírói beviteli felület a telefonon</td>
<td valign="top" width="300"><a href="docs/bilder/hu/wkr-pad-bild.png"><img src="docs/bilder/hu/wkr-pad-bild.png"
width="300" alt="A Kép nevű versenybírói felület a táblagépen, fekvő helyzetben, pályarajzzal"></a>
<br>A „Kép” versenybírói felület a táblagépen</td>
<td valign="top" width="260"><a href="docs/bilder/hu/erfassung.png"><img src="docs/bilder/hu/erfassung.png"
width="260" alt="Adatrögzítés: egy versenybírói lap rögzítési táblázatként, értékekkel"></a>
<br>Adatrögzítés: a lap rögzítési táblázatként</td>
</tr>
</table>

**Eredmények**

<table>
<tr>
<td><a href="docs/bilder/en/wertungsliste.png"><img src="docs/bilder/en/wertungsliste.png"
width="600" alt="Egy kategória összesített eredményei két kísérlettel, legjobb idővel és UIM-pontokkal"></a>
<br>Eredmények (összesítve) UIM-pontokkal</td>
</tr>
<tr>
<td><a href="docs/bilder/en/mannschaftswertung.png"><img src="docs/bilder/en/mannschaftswertung.png"
width="600" alt="Csapatverseny országonként"></a>
<br>Csapatverseny</td>
</tr>
<tr>
<td><a href="docs/bilder/en/parallel-results.png"><img src="docs/bilder/en/parallel-results.png"
width="600" alt="A párhuzamos szlalom előfutamának eredményei Qualified jelöléssel"></a>
<br>Párhuzamos szlalom (csak UIM): az előfutam eredményei „Qualified” jelöléssel</td>
</tr>
</table>

## Bővebben

A dokumentáció angol nyelvű, egy része csak német:

- [Mit tud az Alcatraz?](docs/en/funktionen.md) – minden funkció területenként, a hovatartozással és a zászlókkal
  együtt.
- [Párhuzamos szlalom és egyéni verseny](docs/en/parallelslalom.md) – amit az UIM 960. szabálya hozzátesz.
- [Lebonyolítás a helyszínen](docs/en/betrieb.md) – internet nélkül, biztonsági mentés és előzmények, eszközös
  lebonyolítás, a versenynap menete.
- [Az eszközös lebonyolítás terepi tesztje](docs/en/feldtest.md) – ellenőrző lista a valódi eszközökkel végzett teszthez.
- [Technika](docs/en/technik.md) – felépítés, offline tároló, fejlesztés, dokumentáció és tesztek.
- [Állapot és eredet](docs/en/stand.md) – háttér, a prototípusok összevonása, mi van még nyitva.
- [Döntések](docs/entscheidungen.md) (németül) – mit, mikor és miért döntöttek el.
- [CLAUDE.md](CLAUDE.md) (németül) – projekttérkép ügynököknek és fejlesztőknek.
- **Deutsch:** [README.md](README.md) és a német dokumentáció a [docs/](docs/) mappában.

## További szabályzatok

Az Alcatraz eddig a DM-Reglementet és az UIM 960. szabályát ismeri.
Minden szabályzat külön fájl a programban (`src/config/regelwerke/`).
Más országok szövetségeit is szívesen várjuk, hogy küldjék el szabályzatukat:
issue-ként a [„Regelwerk / Rulebook” sablonnal](https://github.com/Motorbootslalom/alcatraz/issues/new?template=regelwerk.yml),
linkkel vagy PDF-fel, kategóriákkal és kódokkal. A kérdéseket a GitHubon, az issue-ban beszéljük meg.

## Miért Alcatraz a neve?

Az Alcatraz egy versenybírói pozíció neve.
Ezen a pozíción két csónak áll az 5. kapu mögött, keresztben a versenypályán.
Egy versenybíró ekkor nagyon találóan megjegyezte, hogy ezen a pozíción az ember úgy érzi magát, mintha az Alcatrazon
lenne – egy szigeten a San Franciscó-i-öbölben, amely egykor börtön volt.

## Mennyibe kerül mindez?

Semmibe …

A program teljes forráskódjával együtt itt jelenik meg
[szabad szoftverként](http://fsfe.org/about/basics/freesoftware.en.html).
A legtöbb tartományi szövetségben szorgalmas segítők írtak programokat az értékeléshez,
és államtitokként őrzik őket.
Nem hiszem, hogy ez a helyes út.
Úgy hiszem, többet érünk el, ha mindenki hozzáteheti a tapasztalatát
egy olyan szoftver létrehozásához, amelyet mindenki használhat, és használni is akar.
Együtt gyakran többet érhetünk el.

## Licencek

- **Program:** GNU Affero General Public License 3.0 vagy újabb ([LICENSE](LICENSE)).
- **Pályarajzok:** a [Motorbootslalom/Parcours](https://github.com/Motorbootslalom/Parcours) tárolóból,
  licenc: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.hu).
  A szerzők és a módosítások a [`src/assets/parcours/LICENSE.md`](src/assets/parcours/LICENSE.md) fájlban szerepelnek.
  Ez a `docs/bilder/` alatti képeken látható rajzokra is vonatkozik (pl. `wkr-bogen.png`, `wkr-pad-bild.png`).
- **Zászlók:** az országoké a country-flag-icons csomagból (MIT), a német szövetségi tartományoké közkincs (public
  domain) – lásd [Hovatartozás és zászlók](docs/en/funktionen.md#origin-and-flags).
