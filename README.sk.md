[Deutsch](README.md) · [English](README.en.md) · [Čeština](README.cs.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Polski](README.pl.md) · **Slovenčina** · [Suomi](README.fi.md) · [العربية](README.ar.md)

# Alcatraz

*Tento preklad bol vytvorený strojovo a je predbežný – [opravy sú vítané](https://github.com/Motorbootslalom/alcatraz/issues/new?template=uebersetzung.yml).*

Alcatraz je softvér bežiaci v prehliadači na vyhodnocovanie pretekov v slalome motorových člnov,
resp. v slalome nafukovacích člnov (medzinárodne: UIM Formula Future).
Nahrádza vyhodnocovanie v Exceli – od štartového poľa jazdcov cez zoznamy rozhodcov až po súťaž družstiev.
V deň pretekov povoľuje štarty, zobrazuje ich na informačnej tabuli
a podľa potreby prijíma hodnoty rozhodcov priamo z telefónu alebo tabletu.
Pravidlá: DM-Reglement (pravidlá majstrovstiev Nemecka, DM) a pravidlo UIM 960 „Formula Future“ s paralelným
slalomom.

Nie je tu **žiadny server, žiadna databáza ani prihlasovanie**:
všetky údaje zostávajú v prehliadači počítača, na ktorom sa vyhodnocuje, a dajú sa uložiť do súboru.
Jedinou výnimkou je prevádzka zariadení, a to len vtedy, keď je vedome zapnutá (Riadenie → Zariadenia):
potom si tento počítač (v aplikácii „riadiaci počítač“) vymieňa šifrované správy s informačnou tabuľou, s telefónmi
divákov a so spárovanými zariadeniami (povolenie štartu, rozhodcovia) cez cudzí server ntfy –
napríklad štartové číslo, meno, príslušnosť a triedu jazdcov, mená spolujazdcov pre zariadenia na móle
a zadané hodnoty, nikdy dátum narodenia ani pohlavie
([prevádzka zariadení](docs/en/betrieb.md#device-operation)).

- **Aplikácia:** <https://motorbootslalom.github.io/alcatraz/> – beží na GitHub Pages,
  po prvej návšteve aj bez internetu.
- **Verzia v jednom súbore:** [`alcatraz.html`](https://motorbootslalom.github.io/alcatraz/alcatraz.html) –
  jediný súbor HTML, ktorý sa dvojklikom spustí aj bez internetu.
- **Cvičenie pre rozhodcov:** <https://motorbootslalom.github.io/alcatraz/#/uebung> –
  vyskúšajte si zadávanie na telefóne alebo tablete bez pripojenia: zvoľte pravidlá a zoznam, potom sa objavia cvičné
  štarty. Nič sa neodosiela. Odkaz najlepšie otvorte na zariadení, na ktorom budete neskôr zadávať.

## Začíname

1. Otvorte aplikáciu. Všetko začína na karte „Podujatie“.
2. Na vyskúšanie tam úplne dole v časti „Ukážkové údaje“ vytvorte ukážkové štartové pole jazdcov.
   Potom si môžete pozrieť prepletenie, zoznamy a zadávanie údajov,
   a po „Uzamknúť prepletenie“ aj riadenie v deň pretekov.
   „Resetovať všetko“ (Nastavenia → Súbory) pred skutočnými pretekmi prehliadač opäť vyčistí.
3. Pred pretekmi aplikáciu raz otvorte s pripojením k sieti a počkajte, kým sa v päte stránky objaví
   „Pripravené na použitie offline“.
   Postup: [Pred pretekmi](docs/en/betrieb.md#before-the-competition-with-network).
4. Počas pretekov si opakovane sťahujte zálohu (Nastavenia → Súbory → „Záloha“).

## Čo Alcatraz dokáže

- **Jazdci:** výmena s Excelom, štartové čísla, kontrola ročníka narodenia a triedy.
- **Prepletenie** tried na trate, pruhy a člny; štartové poradie paralelného slalomu.
- **Váženie** so zoznamami hmotností a vyrovnávacou záťažou.
- **Hárky rozhodcov** pre každú trať, triedu, pokus a zoznam – s nákresom trate, QR kódom a sprievodkou.
- **Zadávanie údajov:** prepis vyplnených hárkov v rovnakom rozložení ako na papieri; po naskenovaní sa otvorí
  príslušný hárok.
- **Výsledky** za jednotlivé pokusy aj celkové, s pravidlom pri rovnosti podľa pravidiel a s verziou pre nástenku
  podľa pravidla 960.
- **Paralelný slalom** s predkolom, semifinále, finále a barážou;
  súťaž jednotlivcov z manévrovania a paralelného slalomu.
- **Súťaž družstiev** podľa klubov, spolkových krajín alebo krajín; **súhrn výsledkov** všetkých skupín po pretekoch.
- **V deň pretekov:** povolenie štartu, informačná tabuľa v druhom okne, štartové poradie s čakacími dobami, zoznam
  pre divákov – podľa potreby aj na ďalších zariadeniach cez odkaz s QR kódom; povolenie štartu aj na spárovanom
  telefóne.
- **Zariadenia rozhodcov:** rozhodcovia zadávajú svoj zoznam na telefóne alebo tablete namiesto na papier –
  tlačidlami, na nákrese trate („Obrázok“) alebo ako tabuľku; papier a zariadenia sa dajú kombinovať.
  Cvičenie funguje bez pripojenia: [otvoriť cvičenie](https://motorbootslalom.github.io/alcatraz/#/uebung).
- Používateľské rozhranie v 13 jazykoch (lišta úplne hore), arabčina sprava doľava. Zoznamy sú v jazyku pravidiel;
  podľa UIM sú hárky rozhodcov, zariadenia rozhodcov a informačná tabuľa v každom z týchto jazykov, hárky aj
  dvojjazyčne s angličtinou.
- Beží bez internetu, s druhým úložiskom pre prípad náhleho prerušenia a s históriou, z ktorej sa dá obnovovať.

Všetky podrobnosti (v angličtine): [docs/en/funktionen.md](docs/en/funktionen.md).

## Ako to vyzerá

Všetky obrázky ukazujú vymyslené ukážkové údaje z aplikácie (podujatie UIM „Harbour Cup“, príslušnosť podľa krajiny;
paralelný slalom existuje len podľa UIM), zatiaľ v anglickej verzii.
Kliknutím sa obrázok otvorí v plnej veľkosti; všetky obrázky: [docs/bilder/en/](docs/bilder/en/).

**Pred pretekmi**

<table>
<tr>
<td valign="top" width="260"><a href="docs/bilder/en/starter.png"><img src="docs/bilder/en/starter.png"
width="260" alt="Karta Jazdci: triedy so štartovými číslami, menami a krajinou s vlajkou"></a>
<br>Jazdci podľa tried, so štartovými číslami a príslušnosťou</td>
<td valign="top" width="260"><a href="docs/bilder/en/verzahnung.png"><img src="docs/bilder/en/verzahnung.png"
width="260" alt="Prepletenie: triedy v pruhoch trate, uzamknuté"></a>
<br>Prepletenie tried, uzamknuté</td>
<td valign="top" width="220"><a href="docs/bilder/en/wkr-bogen.png"><img src="docs/bilder/en/wkr-bogen.png"
width="220" alt="Hárok rozhodcu pre zoznam bránky s QR kódom, legendou diskvalifikácií a nákresom trate"></a>
<br>Hárok rozhodcu s QR kódom a nákresom trate</td>
</tr>
</table>

**V deň pretekov**

<table>
<tr>
<td valign="top" width="260"><a href="docs/bilder/en/start-freigabe.png"><img src="docs/bilder/en/start-freigabe.png"
width="260" alt="Riadenie, povolenie štartu na riadiacom počítači s prebiehajúcim štartom"></a>
<br>Povolenie štartu na riadiacom počítači</td>
<td valign="top" width="260"><a href="docs/bilder/en/anzeigetafel.png"><img src="docs/bilder/en/anzeigetafel.png"
width="260" alt="Informačná tabuľa v druhom okne, na šírku, biele písmo na čiernom"></a>
<br>Informačná tabuľa v druhom okne</td>
<td valign="top" width="180"><a href="docs/bilder/en/zuschauer.png"><img src="docs/bilder/en/zuschauer.png"
width="180" alt="Zoznam pre divákov v šírke telefónu"></a>
<br>Zoznam pre divákov na telefóne</td>
</tr>
</table>
<table>
<tr>
<td valign="top" width="180"><a href="docs/bilder/en/wkr-handy.png"><img src="docs/bilder/en/wkr-handy.png"
width="180" alt="Formulár rozhodcu na telefóne, na výšku"></a>
<br>Formulár rozhodcu na telefóne</td>
<td valign="top" width="300"><a href="docs/bilder/en/wkr-pad-bild.png"><img src="docs/bilder/en/wkr-pad-bild.png"
width="300" alt="Formulár rozhodcu Obrázok na tablete, na šírku, s nákresom trate"></a>
<br>Formulár rozhodcu „Obrázok“ na tablete</td>
<td valign="top" width="260"><a href="docs/bilder/en/erfassung.png"><img src="docs/bilder/en/erfassung.png"
width="260" alt="Zadávanie údajov: hárok rozhodcu ako tabuľka na zadávanie s hodnotami"></a>
<br>Zadávanie údajov: hárok ako tabuľka na zadávanie</td>
</tr>
</table>

**Výsledky**

<table>
<tr>
<td><a href="docs/bilder/en/wertungsliste.png"><img src="docs/bilder/en/wertungsliste.png"
width="600" alt="Celkové výsledky triedy s dvoma pokusmi, najlepším časom a bodmi UIM"></a>
<br>Výsledky (celkové) s bodmi UIM</td>
</tr>
<tr>
<td><a href="docs/bilder/en/mannschaftswertung.png"><img src="docs/bilder/en/mannschaftswertung.png"
width="600" alt="Súťaž družstiev podľa krajín"></a>
<br>Súťaž družstiev</td>
</tr>
<tr>
<td><a href="docs/bilder/en/parallel-results.png"><img src="docs/bilder/en/parallel-results.png"
width="600" alt="Výsledky predkola paralelného slalomu s Qualified"></a>
<br>Paralelný slalom (len UIM): výsledky predkola s „Qualified“</td>
</tr>
</table>

## Čítajte ďalej

Dokumentácia je v angličtine, časť len v nemčine:

- [Čo Alcatraz dokáže](docs/en/funktionen.md) – všetky funkcie podľa oblastí, vrátane príslušnosti a vlajok.
- [Paralelný slalom a súťaž jednotlivcov](docs/en/parallelslalom.md) – čo pridáva pravidlo UIM 960.
- [Riadenie pretekov na mieste](docs/en/betrieb.md) – bez internetu, záloha a história, prevádzka zariadení,
  priebeh dňa pretekov.
- [Test prevádzky zariadení v teréne](docs/en/feldtest.md) – kontrolný zoznam pre test so skutočnými zariadeniami.
- [Technika](docs/en/technik.md) – štruktúra, offline úložisko, vývoj, dokumentácia a testy.
- [Stav a vznik](docs/en/stand.md) – pozadie, zlúčenie prototypov, čo je ešte otvorené.
- [Rozhodnutia](docs/entscheidungen.md) (po nemecky) – čo bolo kedy a prečo rozhodnuté.
- [CLAUDE.md](CLAUDE.md) (po nemecky) – mapa projektu pre agentov a vývojárov.
- **Deutsch:** [README.md](README.md) a nemecká dokumentácia v [docs/](docs/).

## Ďalšie pravidlá

Zatiaľ Alcatraz pozná DM-Reglement a pravidlo UIM 960.
Pravidlá sú v programe uložené ako samostatné súbory (`src/config/regelwerke/`).
Zväzy z iných krajín sú pozvané, aby poslali svoje pravidlá:
ako issue cez [šablónu „Regelwerk / Rulebook“](https://github.com/Motorbootslalom/alcatraz/issues/new?template=regelwerk.yml),
s odkazom alebo PDF, triedami a kódmi. Otázky sa riešia v issue na GitHube.

## Prečo názov Alcatraz?

Alcatraz je názov jedného stanovišťa rozhodcov.
Na tomto stanovišti stoja za bránkou 5 naprieč dráhou dva člny.
Jeden rozhodca potom veľmi výstižne poznamenal, že na tomto stanovišti sa človek cíti ako na Alcatraze –
ostrove v Sanfranciskom zálive, kde kedysi bývala väznica.

## Koľko to stojí?

Nič …

Program je tu zverejnený s úplným zdrojovým kódom
ako [slobodný softvér](http://fsfe.org/about/basics/freesoftware.en.html).
Vo väčšine krajinských zväzov napísali usilovní pomocníci programy na vyhodnocovanie
a strážia ich ako štátne tajomstvo.
Neverím, že je to správna cesta.
Verím, že sa dosiahne viac, keď každý môže prispieť svojimi skúsenosťami
k vytvoreniu softvéru, ktorý môže používať každý a ktorý aj každý chce používať.
Spoločne toho často dosiahneme viac.

## Licencie

- **Program:** GNU Affero General Public License 3.0 alebo novšia ([LICENSE](LICENSE)).
- **Nákresy tratí:** z [Motorbootslalom/Parcours](https://github.com/Motorbootslalom/Parcours),
  licencia [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.sk).
  Autori a zmeny sú uvedení v [`src/assets/parcours/LICENSE.md`](src/assets/parcours/LICENSE.md).
  To platí aj pre nákresy na obrázkoch v `docs/bilder/` (napr. `wkr-bogen.png`, `wkr-pad-bild.png`).
- **Vlajky:** krajiny z country-flag-icons (MIT), nemecké spolkové krajiny ako voľné dielo (public domain) –
  pozri [Príslušnosť a vlajky](docs/en/funktionen.md#origin-and-flags).
