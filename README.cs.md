[Deutsch](README.md) · [English](README.en.md) · **Čeština** · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Polski](README.pl.md) · [Slovenčina](README.sk.md) · [Suomi](README.fi.md) · [العربية](README.ar.md)

# Alcatraz

*Tento překlad byl vytvořen strojově a je předběžný – [opravy jsou vítány](https://github.com/Motorbootslalom/alcatraz/issues/new?template=uebersetzung.yml).*

Alcatraz je software běžící v prohlížeči pro vyhodnocování závodů ve slalomu motorových člunů,
resp. ve slalomu nafukovacích člunů (mezinárodně: UIM Formula Future).
Nahrazuje vyhodnocení v Excelu – od startovního pole jezdců přes seznamy rozhodčích až po soutěž družstev.
V den závodu povoluje starty, zobrazuje je na informační tabuli
a podle potřeby přijímá hodnoty rozhodčích přímo z telefonu nebo tabletu.
Pravidla: DM-Reglement (pravidla mistrovství Německa, DM) a pravidlo UIM 960 „Formula Future“ s paralelním
slalomem.

Není tu **žádný server, žádná databáze ani přihlašování**:
všechna data zůstávají v prohlížeči počítače, na kterém se vyhodnocuje, a lze je uložit do souboru.
Jedinou výjimkou je provoz zařízení, a to jen tehdy, když je vědomě zapnut (Provoz → Zařízení):
pak si tento počítač (v aplikaci „řídicí počítač“) vyměňuje šifrované zprávy s informační tabulí, s telefony diváků
a se spárovanými zařízeními (povolení startu, rozhodčí) přes cizí server ntfy –
například startovní číslo, jméno, příslušnost a kategorii jezdců, jména spolujezdců pro zařízení na molu
a zapsané hodnoty, nikdy datum narození ani pohlaví
([provoz zařízení](docs/en/betrieb.md#device-operation)).

- **Aplikace:** <https://motorbootslalom.github.io/alcatraz/> – běží na GitHub Pages,
  po první návštěvě i bez internetu.
- **Verze v jednom souboru:** [`alcatraz.html`](https://motorbootslalom.github.io/alcatraz/alcatraz.html) –
  jediný soubor HTML, který se dvojklikem spustí i bez internetu.
- **Cvičení pro rozhodčí:** <https://motorbootslalom.github.io/alcatraz/#/uebung> –
  vyzkoušejte si zápis na telefonu nebo tabletu bez připojení: zvolte pravidla a seznam, pak se objeví cvičné
  starty. Nic se neodesílá. Odkaz nejlépe otevřete na zařízení, na kterém budete později zapisovat.

## Začínáme

1. Otevřete aplikaci. Vše začíná na kartě „Závod“.
2. Pro vyzkoušení tam úplně dole v části „Ukázková data“ vytvořte ukázkové startovní pole jezdců.
   Pak si lze prohlédnout prokládání, seznamy a zápis,
   a po „Uzamknout prokládání“ také provoz v den závodu.
   „Resetovat vše“ (Nastavení → Soubory) před skutečným závodem prohlížeč zase vyčistí.
3. Před závodem aplikaci jednou otevřete s připojením k síti a počkejte, až se v zápatí objeví
   „Připraveno pro offline“.
   Postup: [Před závodem](docs/en/betrieb.md#before-the-competition-with-network).
4. Během závodu si opakovaně stahujte zálohu (Nastavení → Soubory → „Záloha“).

## Co Alcatraz umí

- **Jezdci:** výměna s Excelem, startovní čísla, kontrola ročníku narození a kategorie.
- **Prokládání** kategorií na parkury, pruhy a čluny; startovní pořadí paralelního slalomu.
- **Vážení** se seznamy hmotností a vyrovnávací zátěží.
- **Archy rozhodčích** pro každý parkur, kategorii, jízdu a seznam – s nákresem parkuru, QR kódem a průvodkou.
- **Zápis:** přepis vyplněných archů ve stejném rozvržení jako na papíře; po naskenování se otevře příslušný arch.
- **Výsledky** za jednotlivé jízdy i celkové, s rozhodováním při rovnosti podle pravidel a s verzí pro vývěsku podle
  pravidla 960.
- **Paralelní slalom** s rozjížďkou, semifinále, finále a rozjezdem;
  soutěž jednotlivců z manévrování a paralelního slalomu.
- **Soutěž družstev** podle klubů, spolkových zemí nebo států; **sborník výsledků** všech skupin po závodě.
- **V den závodu:** povolení startu, informační tabule ve druhém okně, startovní pořadí s čekacími dobami, seznam
  pro diváky – podle potřeby i na dalších zařízeních přes odkaz s QR kódem; povolení startu také na spárovaném telefonu.
- **Zařízení rozhodčích:** rozhodčí zapisují svůj seznam na telefonu nebo tabletu místo na papír –
  tlačítky, na nákresu parkuru („Obrázek“) nebo jako tabulku; papír a zařízení lze kombinovat.
  Cvičení funguje bez připojení: [otevřít cvičení](https://motorbootslalom.github.io/alcatraz/#/uebung).
- Uživatelské rozhraní ve 13 jazycích (lišta úplně nahoře), arabština zprava doleva. Seznamy jsou v jazyce pravidel;
  podle UIM jsou archy rozhodčích, zařízení rozhodčích a informační tabule v každém z těchto jazyků, archy také
  dvojjazyčně s angličtinou.
- Běží bez internetu, s druhým úložištěm pro případ náhlého přerušení a s historií, ze které lze obnovovat.

Všechny podrobnosti (anglicky): [docs/en/funktionen.md](docs/en/funktionen.md).

## Jak to vypadá

Všechny obrázky ukazují smyšlená ukázková data z aplikace (závod UIM „Harbour Cup“, příslušnost podle státu;
paralelní slalom existuje jen podle UIM), zatím v anglické verzi.
Kliknutím se obrázek otevře v plné velikosti; všechny obrázky: [docs/bilder/en/](docs/bilder/en/).

**Před závodem**

<table>
<tr>
<td valign="top" width="260"><a href="docs/bilder/en/starter.png"><img src="docs/bilder/en/starter.png"
width="260" alt="Karta Jezdci: kategorie se startovními čísly, jmény a státem s vlajkou"></a>
<br>Jezdci podle kategorií se startovními čísly a příslušností</td>
<td valign="top" width="260"><a href="docs/bilder/en/verzahnung.png"><img src="docs/bilder/en/verzahnung.png"
width="260" alt="Prokládání: kategorie v pruzích trati, uzamčeno"></a>
<br>Prokládání kategorií, uzamčeno</td>
<td valign="top" width="220"><a href="docs/bilder/en/wkr-bogen.png"><img src="docs/bilder/en/wkr-bogen.png"
width="220" alt="Arch rozhodčího pro seznam branky s QR kódem, legendou diskvalifikací a nákresem parkuru"></a>
<br>Arch rozhodčího s QR kódem a nákresem parkuru</td>
</tr>
</table>

**V den závodu**

<table>
<tr>
<td valign="top" width="260"><a href="docs/bilder/en/start-freigabe.png"><img src="docs/bilder/en/start-freigabe.png"
width="260" alt="Provoz, povolení startu na řídicím počítači s probíhajícím startem"></a>
<br>Povolení startu na řídicím počítači</td>
<td valign="top" width="260"><a href="docs/bilder/en/anzeigetafel.png"><img src="docs/bilder/en/anzeigetafel.png"
width="260" alt="Informační tabule ve druhém okně, na šířku, bílé písmo na černém"></a>
<br>Informační tabule ve druhém okně</td>
<td valign="top" width="180"><a href="docs/bilder/en/zuschauer.png"><img src="docs/bilder/en/zuschauer.png"
width="180" alt="Seznam pro diváky v šířce telefonu"></a>
<br>Seznam pro diváky na telefonu</td>
</tr>
</table>
<table>
<tr>
<td valign="top" width="180"><a href="docs/bilder/en/wkr-handy.png"><img src="docs/bilder/en/wkr-handy.png"
width="180" alt="Formulář rozhodčího na telefonu, na výšku"></a>
<br>Formulář rozhodčího na telefonu</td>
<td valign="top" width="300"><a href="docs/bilder/en/wkr-pad-bild.png"><img src="docs/bilder/en/wkr-pad-bild.png"
width="300" alt="Formulář rozhodčího Obrázek na tabletu, na šířku, s nákresem parkuru"></a>
<br>Formulář rozhodčího „Obrázek“ na tabletu</td>
<td valign="top" width="260"><a href="docs/bilder/en/erfassung.png"><img src="docs/bilder/en/erfassung.png"
width="260" alt="Zápis: arch rozhodčího jako tabulka k zápisu s hodnotami"></a>
<br>Zápis: arch jako tabulka k zápisu</td>
</tr>
</table>

**Výsledky**

<table>
<tr>
<td><a href="docs/bilder/en/wertungsliste.png"><img src="docs/bilder/en/wertungsliste.png"
width="600" alt="Celkové výsledky kategorie se dvěma jízdami, nejlepším časem a body UIM"></a>
<br>Výsledky (celkové) s body UIM</td>
</tr>
<tr>
<td><a href="docs/bilder/en/mannschaftswertung.png"><img src="docs/bilder/en/mannschaftswertung.png"
width="600" alt="Soutěž družstev podle států"></a>
<br>Soutěž družstev</td>
</tr>
<tr>
<td><a href="docs/bilder/en/parallel-results.png"><img src="docs/bilder/en/parallel-results.png"
width="600" alt="Výsledky rozjížďky paralelního slalomu s Qualified"></a>
<br>Paralelní slalom (jen UIM): výsledky rozjížďky s „Qualified“</td>
</tr>
</table>

## Čtěte dále

Dokumentace je anglicky, část jen německy:

- [Co Alcatraz umí](docs/en/funktionen.md) – všechny funkce podle oblastí, včetně příslušnosti a vlajek.
- [Paralelní slalom a soutěž jednotlivců](docs/en/parallelslalom.md) – co přidává pravidlo UIM 960.
- [Provoz na místě](docs/en/betrieb.md) – bez internetu, záloha a historie, provoz zařízení,
  průběh dne závodu.
- [Polní test provozu zařízení](docs/en/feldtest.md) – kontrolní seznam pro test se skutečnými zařízeními.
- [Technika](docs/en/technik.md) – stavba, offline úložiště, vývoj, dokumentace a testy.
- [Stav a vznik](docs/en/stand.md) – pozadí, sloučení prototypů, co je ještě otevřené.
- [Rozhodnutí](docs/entscheidungen.md) (německy) – co bylo kdy a proč rozhodnuto.
- [CLAUDE.md](CLAUDE.md) (německy) – mapa projektu pro agenty a vývojáře.
- **Deutsch:** [README.md](README.md) a německá dokumentace v [docs/](docs/).

## Další pravidla

Zatím Alcatraz zná DM-Reglement a pravidlo UIM 960.
Každá pravidla jsou v programu samostatným souborem (`src/config/regelwerke/`).
Svazy z dalších zemí jsou zvány, aby poslaly svá pravidla:
jako issue přes [šablonu „Regelwerk / Rulebook“](https://github.com/Motorbootslalom/alcatraz/issues/new?template=regelwerk.yml),
s odkazem nebo PDF, kategoriemi a kódy. Dotazy se řeší v issue na GitHubu.

## Proč název Alcatraz?

Alcatraz je název jednoho stanoviště rozhodčích.
Na tomto stanovišti stojí za brankou 5 napříč tratí dva čluny.
Jeden rozhodčí pak velmi výstižně poznamenal, že se na tomto stanovišti člověk cítí jako na Alcatrazu –
ostrově v Sanfranciském zálivu, kde dříve bývala věznice.

## Kolik to stojí?

Nic …

Program je zde zveřejněn s úplným zdrojovým kódem
jako [svobodný software](http://fsfe.org/about/basics/freesoftware.en.html).
Ve většině zemských svazů napsali pilní pomocníci programy pro vyhodnocení
a střeží je jako státní tajemství.
Nevěřím, že je to správná cesta.
Věřím, že se dosáhne víc, když každý může přispět svými zkušenostmi
k vytvoření softwaru, který může používat každý a který také každý používat chce.
Společně toho často dosáhneme víc.

## Licence

- **Program:** GNU Affero General Public License 3.0 nebo novější ([LICENSE](LICENSE)).
- **Nákresy parkurů:** z [Motorbootslalom/Parcours](https://github.com/Motorbootslalom/Parcours),
  licence [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.cs).
  Autoři a změny jsou uvedeni v [`src/assets/parcours/LICENSE.md`](src/assets/parcours/LICENSE.md).
  To platí i pro nákresy na obrázcích v `docs/bilder/` (např. `wkr-bogen.png`, `wkr-pad-bild.png`).
- **Vlajky:** státy z country-flag-icons (MIT), německé spolkové země jako volné dílo (public domain) –
  viz [Příslušnost a vlajky](docs/en/funktionen.md#origin-and-flags).
