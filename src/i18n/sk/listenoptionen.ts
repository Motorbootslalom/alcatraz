import type de from '../de/listenoptionen'

/** Slowakisch zu de/listenoptionen.ts – genau dieselben Schlüssel. */
export default {
  // „WKR-Einteilung“ = „rozdelenie rozhodcov“ (Glossar sk.yaml feste_wendungen, race_official).
  'wkr.title': 'Rozdelenie rozhodcov',
  'wkr.intro':
    'Kto sedí pri ktorom zozname – zadáva sa raz pre všetky triedy a pokusy, nie na každom zozname znova. Každá trať má vlastných rozhodcov; ktoré meno patrí na zoznam, vyplýva z jeho triedy. Klávesom Enter prejdete do ďalšieho poľa. Mená sa spravujú len tu; ukážkové zobrazenie vyššie pri zostave ich zobrazuje v hlavičke zoznamov.',
  'wkr.list': 'Zoznam',
  'wkr.name': 'Meno',
  // Platzhalter mit eigenem Nomen („Bránka 5“, „Trať 1“): Gedankenstrich statt einer Fügung, die einen Fall verlangte.
  'wkr.nameFor': 'Meno – {list}, {parcours}',
  'wkr.moreLists': 'Nepoužívané zoznamy, pri ktorých je ešte meno',
  'wkr.noClasses': 'žiadna trieda',
  'wkr.notUsed': 'Žiadna trieda tejto trate nemá tento zoznam.',
  'wkr.noParcours': 'Zatiaľ neexistuje žiadna trať. Trate a ich triedy sa nastavujú na karte',
  'wkr.classesNote':
    'Zoznamy sú tie zo zvolenej zostavy. Pri inej zostave zostanú mená pri zoznamoch, ktoré sú aj tam. Ktoré triedy jazdia na ktorej trati, sa nastavuje na karte',
  'wkr.privacyNote': 'Mená sú súčasťou zálohy, ale nie šablóny: šablóna neobsahuje mená osôb.',
  'wkr.languageFor': 'Jazyk hárku – {list}, {parcours}',
  'wkr.languageAll': 'Nastaviť všetky na',
  'wkr.languageAllApply': 'Použiť',
  'wkr.languageAllSame': 'Jazyk všetkých hárkov: {language}.',
  'wkr.languageAllParallel': '„Nastaviť všetky na …“ platí pre obe tabuľky, aj pre dráhu A a B.',
  // Sätze ohne Aufzählung genau zweier Sprachen (Plan Sprachen §1.5, 28.11.2026): Das Regelwerk kann mehr anbieten.
  // Ausnahme Aushang der Codes: eigene Sprache unter Einstellungen → Listen (SP-01, Nutzer 28.11.2026).
  'wkr.languageNote': 'Pri každom mene je jazyk jeho hárku ako krátky kód, dvojjazyčne s „+EN“ (napr. SK+EN): pre každý zoznam a trať, pretože na každej trati sedí vlastná skupina, a pre všetky triedy a pokusy. Predvolený je jazyk pravidiel ({language}); ostatné zoznamy sa tlačia v ňom – okrem sprievodiek a prehľadu kódov, ktorých jazyk sa nastavuje v Nastaveniach → Zoznamy.',
  'wkr.parallel.title': 'Paralelný slalom: dráha A a B',
  'wkr.parallel.intro': 'Kto v paralelnom slalome sedí pri ktorom hárku – pre každú dráhu čas, mólo a trať. Jazyk hárku je pri mene, pre každú dráhu a zoznam – oddelene od manévrovania.',

  'preview.title': 'Ako vyzerajú zoznamy',
  'preview.mark': 'Ukážka',
  'preview.tabs': 'Stanovištia zostavy',
  'preview.intro':
    'Zoznamy zvolenej zostavy pre jednu triedu, pre každé stanovište jedna karta – s ukážkovými štartovými číslami namiesto skutočných jazdcov. Ukážkové zobrazenie sa netlačí.',
  'preview.names':
    'V hlavičke je meno pridelené k zoznamu na trati danej triedy – tu len na zobrazenie. Ak nie je nikto pridelený, je tam ako na papieri prázdna čiara. Meno sa dá zadať len v časti',
  'preview.class': 'Trieda',
  'preview.rows': 'Ukážkové riadky',
  'preview.sprache': 'Jazyk',
  'preview.sprache.eingeteilt': 'podľa rozdelenia',
  'preview.uebung': 'Rozhodcovia si môžu zadávanie vyskúšať na telefóne alebo tablete – naskenujte QR kód vlastným zariadením:',
  // Wie M (Muster) bzw. S (Sample): U wie „ukážka“.
  'preview.numberPrefix': 'U',
  'preview.count': '{n} zoznam | {n} zoznamy | {n} zoznamov',
  'preview.countParallel': '{n} zoznam paralelného slalomu | {n} zoznamy paralelného slalomu | {n} zoznamov paralelného slalomu',
  // Zahl im Nominativ als Subjekt („v ktorom je/sú …“), keine Präposition direkt vor {n}; Verb nach der Form
  // (Glossar sk.yaml stil.zahlformen.verb).
  'preview.parallelNote':
    'Paralelný slalom: jedno predkolo, v ktorom je {n} štart, ukážkové štartové čísla v blokoch ako v tlači (4 alebo 2 štarty) a jeden riadok Dummy na ukážku. „Ukážkové riadky“ tu počítajú štarty, zaokrúhlené nahor na celé dvojice (každá dvojica jazdí dva pokusy). | Paralelný slalom: jedno predkolo, v ktorom sú {n} štarty, ukážkové štartové čísla v blokoch ako v tlači (4 alebo 2 štarty) a jeden riadok Dummy na ukážku. „Ukážkové riadky“ tu počítajú štarty, zaokrúhlené nahor na celé dvojice (každá dvojica jazdí dva pokusy). | Paralelný slalom: jedno predkolo, v ktorom je {n} štartov, ukážkové štartové čísla v blokoch ako v tlači (4 alebo 2 štarty) a jeden riadok Dummy na ukážku. „Ukážkové riadky“ tu počítajú štarty, zaokrúhlené nahor na celé dvojice (každá dvojica jazdí dva pokusy).',
  'preview.parallelNoteEmpty':
    'Paralelný slalom: bez ukážkových riadkov zoznamy predkola bez jediného štartu. Od jedného ukážkového riadku sa zobrazia bloky (4 alebo 2 štarty) a riadok Dummy; „Ukážkové riadky“ tu počítajú štarty, zaokrúhlené nahor na celé dvojice.',
  // Steht hinter der Zahl der Listen („3 zoznamy · …“); {parcours} ist ein Name im Nominativ („Trať 1“).
  'preview.parcours': 'trať podľa prepletenia: {parcours}',
  'preview.noParcours': '{class} zatiaľ nejazdí na žiadnej trati – preto v hlavičke nie je meno a hárky sú v jazyku pravidiel. Triedy tratí sa nastavujú na karte',
  'preview.noLists': '{class}: zostava pre túto triedu nemá žiadny zoznam.',

  'sheet.overflow':
    '⚠ Nezmestí sa na jeden hárok A4 (prebýva asi {n} riadok): popis a podpis sa pri tlači presunú na ďalšiu stránku – červená čiara označuje koniec stránky. | ⚠ Nezmestí sa na jeden hárok A4 (prebývajú asi {n} riadky): popis a podpis sa pri tlači presunú na ďalšiu stránku – červená čiara označuje koniec stránky. | ⚠ Nezmestí sa na jeden hárok A4 (prebýva asi {n} riadkov): popis a podpis sa pri tlači presunú na ďalšiu stránku – červená čiara označuje koniec stránky.',
  'sheet.backOverflow':
    '⚠ Popis je vyšší ako polovica hárku, ktorá je viditeľná po preklopení nahor, a pri tlači bude orezaný.',

  'listopt.title': 'Zoznamy',
  'listopt.birthdate': 'Zobraziť dátum narodenia na zoznamoch jazdcov',
  'listopt.origin': 'Príslušnosť na zoznamoch jazdcov',
  'listopt.note': 'Výsledkové listiny uvádzajú príslušnosť ako skratku, ak je zadaná. Bez skratky sa uvádza celý názov.',
  'listopt.language': 'Jazyk zoznamov',
  'listopt.language.rule': 'Všetky zoznamy sa tlačia v jazyku pravidiel {rulebook}: {language} – bez ohľadu na jazyk rozhrania. To platí pre zoznamy jazdcov, zoznamy hmotností, zoznam pre nástup na mólo, výsledkové listiny a – ak nie je zvolené inak – prehľad kódov.',
  'listopt.language.sheets': 'Pri hárkoch rozhodcov sa dá jazyk zvoliť pre každý hárok a trať – ktorýkoľvek jazyk pravidiel, aj dvojjazyčne s angličtinou:',
  'listopt.language.sheetsFixed': 'Aj hárky rozhodcov sa tlačia v tomto jazyku: pravidlá majú svoje texty len v ňom.',
  // Sprache des Aushangs der Codes (SP-01, Nutzer 28.11.2026); „code notice“ wie lists.kind.codes – „prehľad kódov“: das Blatt,
  // nicht das Brett („nástenka“, Glossar notice_board) und nicht die Anzeigetafel („tabuľa“) – Review B3.
  'listopt.codes.sprache': 'Jazyk prehľadu kódov',
  'listopt.codes.sprache.regelwerk': 'podľa pravidiel ({language})',
  'listopt.codes.sprache.hint': 'Prehľad kódov visí pri móle pre jazdcov a rozhodcov – podľa želania v národnom jazyku, samostatne alebo s angličtinou, a rovnako aj v súhrne výsledkov. Výsledkové listiny, zoznamy jazdcov a zoznamy hmotností zostávajú v jazyku pravidiel.',
  'listopt.runsheet.sprache': 'Jazyk sprievodiek',
  'listopt.runsheet.sprache.oberflaeche': 'podľa rozhrania ({language})',
  'listopt.runsheet.sprache.hint': 'Sprievodky zostávajú pri spracovaní výsledkov a nevyvesujú sa: ak nie je zvolené inak, tlačia sa v jazyku rozhrania, ak ho pravidlá ponúkajú, inak v jazyku pravidiel. Zvoliť možno ktorýkoľvek jazyk pravidiel.',
  // Laufzettel = „sprievodka“ (Glossar checklist); Einzahl, weil der Stamm „sprievodk“ den Genitiv Plural
  // („sprievodiek“) nicht trifft.
  'listopt.runsheet': 'Rozloženie sprievodky',
  'listopt.runsheet.seite': 'jeden riadok na stránku (políčko vpredu)',
  'listopt.runsheet.liste': 'jeden riadok na hárok (políčka vedľa seba)',
  'listopt.runsheet.hint': '„Jeden riadok na stránku“: každá vytlačená stránka má vlastný riadok s políčkom vpredu („Bránky 1 / 3 / 5 – stránka 1“); pri mnohých stránkach je zoznam vo viacerých stĺpcoch. „Jeden riadok na hárok“ potrebuje menej miesta: políčka stránok sú vedľa seba, pri každom číslo stránky.',
  'listopt.wkr.title': 'Hárky rozhodcov',
  'listopt.wkr.blank': 'Prázdne riadky na triedu',
  'listopt.wkr.blankHint': 'Kto sa prihlási po tlači, dostane ručne jeden z prázdnych riadkov na konci svojej triedy. Ak hárok pokračuje na ďalších stránkach, prázdne riadky sú na každej stránke.',
  'listopt.wkr.blankPage': 'Prázdne riadky na stránku',
  'listopt.wkr.blankPageHint': 'Úspora papiera: na spoločných hárkoch sa triedy jednej stránky delia o prázdne riadky. Sú raz na konci každej stránky pod nadpisom „Dodat. prihlášky“ namiesto za každou triedou. Ak by samy stáli ďalší hárok, zostane z nich len jeden.',
  'listopt.wkr.blankPageHintFolge': 'Spoločné hárky v štartovom poradí: prázdne riadky sú na konci každej stránky, s prázdnou bunkou triedy – pre dodatočné prihlášky ktorejkoľvek triedy. Ak by samy stáli ďalší hárok, zostane z nich len jeden.',
  'listopt.wkr.blankSingle': 'Prázdne riadky na triedu (hárky len s jednou triedou)',
  'listopt.wkr.perClass': 'Inak pre jednotlivé triedy',
  'listopt.wkr.blankFor': 'Prázdne riadky – {name}',
  'listopt.wkr.reset': 'Pre všetky triedy znova {n}',
  'listopt.wkr.back': 'Tlačiť popis (tresty, diskvalifikácie, nákres trate) na zadnú stranu',
  'listopt.wkr.backHint': 'Vpredu tak zostane viac miesta pre jazdcov – vhodné pri zostavách s rozsiahlym popisom. Tlačí sa obojstranne.',
  'listopt.wkr.clubJoint': 'Úspora papiera: všetky triedy jedného zoznamu na jednom hárku, bez nákresu trate',
  'listopt.wkr.clubJointHint': 'Platí pre klubové majstrovstvá. Stĺpce, ktoré trieda nemá, sú v jej riadkoch šrafované. Bez tejto voľby zostávajú zoznamy s nákresom trate zvlášť pre každú triedu, aby každá trieda videla svoj nákres.',
  // Meisterschaft (DM, UIM): gemeinsame Bögen auf Wunsch, Vorgabe aus (R11-03, 26.11.2026).
  'listopt.wkr.joint': 'Spoločné hárky: triedy s rovnako usporiadaným hárkom spolu na jednej stránke',
  'listopt.wkr.jointHint': 'Inak má na majstrovstvách každá trieda vlastné hárky. Ak je voľba zapnutá, sú triedy, ktorých hárok je rovnako usporiadaný (rovnaké stĺpce, rovnaký nákres trate), spolu na jednej stránke – ako na klubových majstrovstvách. Zoznamy, ktorých nákres sa podľa triedy líši, zostávajú zvlášť pre každú triedu. Sprievodka potom platí pre všetky triedy, ktoré zdieľajú hárky, zvyčajne pre celú trať a pokus. Hodnotí sa ďalej pre každú triedu zvlášť.',
  'listopt.wkr.jointPaperHint': 'Stĺpce, ktoré trieda nemá, sú v jej riadkoch šrafované. Bez nákresu trate má rozhodca len popis – ak triedy jazdia rôzne trate, chýba mu nákres jeho triedy. Bez tejto voľby zostávajú zoznamy s rôznym nákresom zvlášť pre každú triedu.',
  'listopt.wkr.folge': 'Triedy na spoločných hárkoch',
  'listopt.wkr.folge.getrennt': 'oddelene: pre každú triedu jeden blok, nad ním trieda ako nadpis',
  'listopt.wkr.folge.verzahnung': 'podľa prepletenia: zmiešané v štartovom poradí, trieda v stĺpci za štartovým číslom',
  'listopt.wkr.folgeHint': 'Platí pre každý hárok, na ktorom je viac tried – s voľbou „Úspora papiera“ aj bez nej. „Podľa prepletenia“: rozhodca číta hárok zhora nadol v poradí, v akom prichádzajú člny; prázdne riadky pre dodatočné prihlášky sú na konci každej stránky. Zadávanie údajov sa riadi rovnakým poradím riadkov. Hodnotí sa v oboch prípadoch pre každú triedu zvlášť.',
  'listopt.wkr.rows': 'Jazdcov na stránku (0 = automaticky)',
  'listopt.wkr.splitFrom': 'Deliť od … jazdcov (0 = vždy)',
  'listopt.wkr.rowsHint': 'Automaticky: aplikácia zmeria, čo sa zmestí na hárok, a delí rovnomerne po piatich (24 jazdcov → 15 + 9). S pevným počtom (najmenej 5) je na každej stránke toľko jazdcov. „Deliť od“ platí len s pevným počtom: delia sa len triedy s najmenej toľkými jazdcami – pri 15 a 25 teda triedy od 25 jazdcov po 15 na stránku, menšie triedy zostanú na jednom hárku. Ak sa stránka takto na hárok nezmestí, rozdelí sa automaticky. Sprievodky počítajú stránky tak, ako sa tlačia.',
  'listopt.wkr.rowsClub': 'Klubové majstrovstvá: pre spoločné hárky viacerých tried pevný počet neplatí. Delia sa vždy automaticky, aby žiadna trieda zbytočne neprechádzala cez dva hárky.',
  'listopt.wkr.rowsJoint': 'Spoločné hárky viacerých tried: pevný počet pre ne neplatí. Delia sa vždy automaticky, aby žiadna trieda zbytočne neprechádzala cez dva hárky.',
  'listopt.wkr.rowsParallel': 'Paralelný slalom: každý hárok sa delí sám, na čo najmenej stránok, rovnomerne a len na konci bloku (4 alebo 2 štarty). „Jazdcov na stránku“ a „Deliť od“ tam platia ako horná hranica štartov na stránku, zaokrúhlená nadol na celé bloky.',
  'listopt.wkr.parallelZebra': 'Paralelný slalom: každý druhý riadok sivý',
  'listopt.wkr.parallelZebraHint': 'Na hárkoch rozhodcov a štartových listinách v paralelnom slalome. Riadok Dummy zostáva šrafovaný, hrubá čiara na konci každého bloku zostáva.',
  'listopt.wkr.combo': 'Bránka 5 sleduje aj dráhu',
  'listopt.wkr.comboHint': 'Jeden rozhodca sleduje vjazd do bránky 5 a dráhu na jednom hárku („{list}“); samostatný hárok dráhy odpadá. Čo je pre bránku 5 už zapísané (diskvalifikácia, poznámka, zaškrtnutie „zadané“, meno rozhodcu), sa presunie na spoločný hárok a po vypnutí späť. Bóje, tresty a časy zostanú zachované tak či tak.',
  'listopt.wkr.extra': 'Ďalšie hárky',
  'listopt.wkr.extraPreset': '(predvolené: {rulebook})',
  'listopt.wkr.extraHint': 'Hárky, ktoré zostava „{setup}“ sama neobsahuje. Čo je tu zaškrtnuté, sa tlačí, vedie v rozdelení rozhodcov, zadáva, hodnotí a počíta na sprievodke ako hárky zostavy. Hárky, ktoré predpisujú pravidlá, sú vopred zaškrtnuté a dajú sa odškrtnúť.',
  // Nicht „Označenie strán bójí“: Den Genitiv Plural „strán“ trifft der Stamm „stran“ nicht (Glossar side).
  'listopt.wkr.sides': 'Označenie bójí podľa strany',
  'listopt.wkr.sidesHint': 'Tak sa volajú obe bóje bránky na hárkoch rozhodcov a pri zadávaní údajov. Výsledkové listiny ich vždy označujú R a L.',
  'listopt.results.title': 'Výsledkové listiny',
  'listopt.results.hint': 'Sú dve verzie: „Nástenka“ pre verejný zoznam a „Interná“ pre vlastnú potrebu. Prepína sa priamo pri výsledkovej listine.',
  'listopt.results.names': 'Mená',
  'listopt.results.names.voll': 'celé',
  'listopt.results.names.kurz': 'priezvisko skrátené (M.)',
  'listopt.results.names.ohne': 'bez mien',
  'listopt.results.internNames': 'Mená sú tu vždy celé.',

  'listopt.logo.title': 'Logá na zoznamoch',
  'listopt.logo.hint': 'Jedno logo vľavo a jedno vpravo v hlavičke každého vytlačeného zoznamu, aj na hárkoch rozhodcov a sprievodkách. Bez loga zostane hlavička taká, aká je. Obrázok sa pri načítaní zmenší a je súčasťou zálohy aj šablóny.',
  'listopt.logo.links': 'Logo vľavo',
  'listopt.logo.rechts': 'Logo vpravo',
  'listopt.logo.choose': 'Vybrať obrázok …',
  'listopt.logo.replace': 'Nahradiť …',
  'listopt.logo.remove': 'Odstrániť',
  'listopt.logo.preview': 'Náhľad: {seite}',
  'listopt.logo.empty': 'Bez loga',
  'listopt.logo.info': '{breite} × {hoehe} px · {format} · {kb} kB',
  'listopt.logo.lowRes': 'Pri výške {mm} mm len asi {dpi} dpi – v tlači môže byť neostré.',
  'listopt.logo.busy': 'Obrázok sa zmenšuje …',
  'listopt.logo.height': 'Výška loga (mm)',
  'listopt.logo.heightHint': 'Platí pre obe logá na všetkých zoznamoch: {min} až {max} mm, predvolené {vorgabe} mm; na hárkoch rozhodcov najviac {bogen} mm. Šírka sa riadi pomerom strán (najviac {breite} mm). Vyššie logá nechávajú menej miesta pre riadky – zoznamy podľa toho znova rozdelia svoje stránky.',
  'listopt.logo.error.typ': 'Tento formát súboru sa nedá použiť – použite PNG, JPEG, WebP, GIF alebo SVG.',
  'listopt.logo.error.gross': 'Obrázok je príliš veľký (najviac {mb} MB a {mp} megapixelov). Doterajšie logo zostáva.',
  'listopt.logo.error.lesbar': 'Obrázok sa nepodarilo načítať. Doterajšie logo zostáva.',
  'listopt.logo.error.speicher': 'S týmto logom by bolo úložisko prehliadača plné. Doterajšie logo zostáva – vyberte, prosím, menší obrázok.',

  // Anzeigetafel (Plan vom 16.11.2026): „informačná tabuľa“ vorläufig (Glossar display_board; nicht „výsledková
  // tabuľa“, sie zeigt keine Ergebnisse) – das Rulebook hat kein Wort dafür.
  'listopt.anzeige.title': 'Informačná tabuľa',
  'listopt.anzeige.hint':
    'Informačná tabuľa ukazuje vo vlastnom okne, kto práve štartuje – povolené na karte „Riadenie“. Tu sa nastavuje, čo ukazuje. Dátumy narodenia, hmotnosti ani zadané hodnoty nikdy neukazuje.',
  'listopt.anzeige.kopfzeile': 'Hlavička',
  'listopt.anzeige.kopfzeile.zeigen': 'Zobraziť hlavičku',
  'listopt.anzeige.kopfzeile.hint': 'Nechajte prázdne: názov a rok podujatia.',
  'listopt.anzeige.bereiche': 'Trate na spoločnej informačnej tabuli',
  'listopt.anzeige.bereiche.hint': 'Vedľa seba alebo pod sebou, podľa obrazovky. Na karte „Riadenie“ sa dá pre každú trať otvoriť aj vlastná informačná tabuľa.',
  'listopt.anzeige.bereiche.parallel':
    'Paralelný slalom ukáže spoločná informačná tabuľa sama až vtedy, keď sa tam začalo kolo; tu sa dá aj natrvalo zvoliť alebo vypnúť.',
  'listopt.anzeige.davor': 'Zobraziť predchádzajúci štart',
  'listopt.anzeige.parcoursName': 'Zobraziť názov trate',
  // Nur unter UIM (Parallelslalom); Entscheidung des Nutzers vom 16.11.2026: Lage von A und B je nach Standort.
  'listopt.anzeige.parallelAnordnung': 'Paralelný slalom: dráha A a B na informačnej tabuli',
  'listopt.anzeige.parallelAnordnung.a-links': 'Dráha A vľavo, B vpravo',
  'listopt.anzeige.parallelAnordnung.b-links': 'Dráha B vľavo, A vpravo',
  'listopt.anzeige.parallelAnordnung.a-oben': 'Dráha A hore, B dole',
  'listopt.anzeige.parallelAnordnung.b-oben': 'Dráha B hore, A dole',
  'listopt.anzeige.parallelAnordnung.hint':
    'Podľa toho, kde informačná tabuľa stojí – tak, ako dráhy ležia z pohľadu divákov: vedľa seba so zvislou deliacou čiarou, pod sebou s vodorovnou. Povolenie štartu, štartové poradie a zoznam pre divákov ponechávajú A pred B.',
  'listopt.anzeige.namen': 'Mená',
  'listopt.anzeige.namen.aushang': 'ako na vyvesených výsledkoch ({art})',
  'listopt.anzeige.skala': 'Veľkosť písma (%)',
  'listopt.anzeige.skala.hint': '{min} až {max} %, predvolené 100 %. Príliš dlhé riadky sa aj tak zmenšia, namiesto toho, aby boli orezané.',
  'listopt.anzeige.sprache': 'Jazyk informačnej tabule',
  'listopt.anzeige.sprache.regelwerk': 'ako zoznamy ({language})',
  'listopt.anzeige.logos': 'Logá vedľa hlavičky',
  'listopt.anzeige.logos.hint': 'Logá z „{logos}“, vľavo a vpravo – len na informačnej tabuli tohto počítača.',

  // Startfolge im Betrieb (Plan vom 16.11.2026, E2): wie die Start-Freigabe umstellt; E3: Am/Vor Steg, Startabstände.
  // Betrieb = „riadenie“ (Glossar operation), Vorsteg = „nástup“ (Glossar pontoon_entry).
  'listopt.betrieb.title': 'Štartové poradie pri riadení pretekov',
  'listopt.betrieb.hint':
    'Ako povolenie štartu preusporiada poradie štartov, keď sa štart presunie. Prepletenie ani hárky rozhodcov nikdy nemení.',
  'listopt.betrieb.verzahnungHalten': 'Pri presúvaní zachovať prepletenie',
  'listopt.betrieb.verzahnungHalten.hint':
    'Ak sa štart presunie v rámci svojho pokusu, posunie sa s ním jeho pruh: dva štarty toho istého pruhu tak nikdy nejdú po sebe a na móle zostane čas na výmenu člna. Do iného pokusu ide presne na zvolené miesto. Vypnite, ak je poradie želané presne tak, ako je.',
  'listopt.betrieb.steg': 'Na móle a na nástupe',
  'listopt.betrieb.amSteg': 'Štarty na móle',
  'listopt.betrieb.vorSteg': 'Štarty na nástupe',
  'listopt.betrieb.steg.hint':
    'Po štarte, ktorý je práve v člne, je toľko štartov „na móle“, ďalšie „na nástupe“ (vždy 0 až {max}) – v zozname pre divákov a v štartovom poradí. „Na nástup“ (stĺpec štartového poradia): kto k nim patrí, musí byť na nástupe.',
  'listopt.betrieb.wkr': 'Sklz v zadávaní rozhodcov',
  'listopt.betrieb.wkrRueckstand': 'Varovať od … otvorených štartov',
  'listopt.betrieb.wkrWarnung': 'Pri sklze',
  'listopt.betrieb.wkrWarnung.warnen': 'len varovať',
  'listopt.betrieb.wkrWarnung.nachfragen': 'pred zobrazením sa opýtať',
  'listopt.betrieb.wkrAuto': 'Automatický režim: zobraziť ďalší štart, len čo všetci rozhodcovia dráhy odoslali',
  'listopt.betrieb.wkrAuto.hint': 'Len ak sa každý zoznam dráhy zadáva digitálne so zariadením. Povolenie štartu odpočítava {n} s a dá sa zastaviť; nový pokus, štarty na dohnanie a odložené štarty nikdy neprídu samy.',
  'listopt.betrieb.wkr.hint':
    'Len pre zoznamy, ktoré rozhodcovia zadávajú na zariadení: ak je pri zozname otvorených aspoň toľko zobrazených štartov, koľko je tu nastavené ({min} až {max}; 1 = rozhodca ešte neodoslal posledný štart), objaví sa nad „Ďalší štart“ varovanie; s voľbou „pred zobrazením sa opýtať“ sa povolenie štartu opýta pred každým zobrazením – na riadiacom počítači aj na telefóne povolenia štartu. Kto zadáva bránku 5 alebo pristátie digitálne s viacerými člnmi na vode, nastaví vyššie číslo. Pozastavené, odpojené a papierové zoznamy sa nikdy nepočítajú. Nič sa nikdy neblokuje – vypadnutý telefón by inak zastavil súťaž.',
  'listopt.betrieb.abstaende': 'Intervaly medzi štartmi',
  'listopt.betrieb.abstaende.hint':
    'Interval medzi dvoma štartmi v sekundách ({min} až {max}), jazda a výmena člna spolu – z toho štartové poradie a zoznam pre divákov odhadujú čakacie doby. Od {ab} nameraných intervalov triedy platí priemer merania, predtým vlastná hodnota, inak predvolená: tá z pravidiel alebo priemery DM 2025. Vyprázdniť pole znamená: znova predvolená hodnota.',
  'listopt.betrieb.abstaende.klasse': 'Trieda',
  'listopt.betrieb.abstaende.vorgabe': 'Predvolené',
  'listopt.betrieb.abstaende.eigen': 'Vlastná hodnota (s)',
  'listopt.betrieb.abstaende.gemessen': 'Namerané',
  'listopt.betrieb.abstaende.gilt': 'Platí',
  'listopt.betrieb.abstaende.anzahl': '{n} interval | {n} intervaly | {n} intervalov',
  'listopt.betrieb.abstaende.zuletzt': 'naposledy {zeit}',
  'listopt.betrieb.abstaende.quelle.messung': 'namerané',
  'listopt.betrieb.abstaende.quelle.eigen': 'vlastná hodnota',
  'listopt.betrieb.abstaende.quelle.vorgabe': 'predvolené',
  // Jede Form ein ganzer Satz: Verb nach der Zahlform (one Singular, few Plural, other Neutrum Singular).
  'listopt.betrieb.abstaende.messungen': 'Doteraz bol nameraný {n} interval. | Doteraz boli namerané {n} intervaly. | Doteraz bolo nameraných {n} intervalov.',
  'listopt.betrieb.abstaende.uebernehmen': 'Prevziať namerané hodnoty ako predvolené',
  'listopt.betrieb.abstaende.uebernehmen.hint':
    'Triedy s najmenej {ab} nameranými intervalmi dostanú svoj priemer ako vlastnú hodnotu – putuje so šablónou na ďalšie podujatie.',
  'listopt.betrieb.abstaende.alleVorgabe': 'Všetko na predvolené hodnoty',
  'listopt.startnr.title': 'Štartové čísla podľa veľkosti vesty',
  'listopt.startnr.hint':
    'Len pre štartové čísla podľa tried: v každej triede patrí rozsah čísel k jednej veľkostnej skupine viest (XS sa počíta k S–M, XXXL k XXL). „Prideliť automaticky“ dá každému jazdcovi ďalšie voľné číslo z rozsahu jeho veľkosti; ak má trieda len rozsahy jednej veľkosti, platí pre všetkých. Ak je rozsah plný alebo chýba, číslo zostane prázdne a karta „Jazdci“ jazdca uvedie – číslo potom prideľte ručne. Existujúce čísla zostanú, kým sa znova nepridelia.',
  'listopt.startnr.klasse': 'Trieda',
  'listopt.startnr.von': 'od',
  'listopt.startnr.bis': 'do',
  'listopt.startnr.gruppe': 'Veľkosť',
  'listopt.startnr.keine': 'žiadne rozsahy – priebežne',
  'listopt.startnr.neu': '+ Rozsah',
  'listopt.startnr.entfernen': 'Odstrániť rozsah',
  'listopt.startnr.vorgabe': 'Predvolené ({rulebook})',
  'listopt.startnr.eigen': 'vlastné',
  'listopt.startnr.unlesbar': 'Nejde o vzostupný rad štartových čísel tejto triedy – nepoužije sa.',
  'listopt.startnr.fehlend': 'Chýbajúce čísla',
  'listopt.startnr.fehlend.hint': 'Vesty, ktoré chýbajú (stratené, poškodené): tieto čísla sa nikdy nepridelia, napr. „512, 517, 623“. Platí pri najbližšom prideľovaní.',
  'listopt.startnr.fehlend.unbekannt': 'Nie je štartové číslo žiadnej triedy: {werte}',

  // Gerätebetrieb (E6, SettingsView `#geraete`): der ntfy-Server; bedient wird unter Betrieb → Geräte
  // (= „Riadenie → Zariadenia“, Glossar sk.yaml feste_wendungen).
  'listopt.geraete.title': 'Zariadenia',
  'listopt.geraete.hint':
    'Informačná tabuľa a zoznam pre divákov na iných zariadeniach cez internet. Šifrované správy odovzdáva server ntfy; prevádzka zariadení sa zapína v časti',
  'listopt.geraete.server': 'Server ntfy',
  'listopt.geraete.server.vorgabe': 'Prázdne znamená: predvolený server {server}. Nastavenie putuje so šablónou aj zálohou.',
  'listopt.geraete.server.zurueck': 'Predvolené',
  'listopt.geraete.server.ungueltig': '„{eingabe}“ nie je adresa servera (http alebo https, bez dopytu, kotvy a prihlasovacích údajov). Zostáva doterajšia.',
  'listopt.geraete.raumServer':
    'Otvorená miestnosť bola založená so serverom {server}; iný server platí až pre novú miestnosť (Riadenie → Zariadenia: ukončiť miestnosť, potom znova zapnúť – s novými odkazmi).',
  'listopt.geraete.daten':
    'Cez tento server ide až vtedy, keď je v časti „Riadenie → Zariadenia“ zapnutá prevádzka zariadení: štartové číslo, meno (podľa nastavenia „Mená“ informačnej tabule), príslušnosť a trieda jazdcov, poradie štartov s časmi, oznamy a názov podujatia – šifrovane a s podpisom. Prevádzkovateľ servera nevidí žiadny obsah, vidí však časy, veľkosti a IP adresy. Nikdy neodchádza dátum narodenia, hmotnosť, pohlavie, zadané hodnoty a logá. Výnimka: zoznam móla pri zadávaní rozhodcov dostáva pri každom jazdcovi vyrovnávaciu záťaž (zaokrúhlenú na krok v časti „Priemerné hmotnosti“) – pri ľahšom jazdcovi sa z nej dá približne spätne vypočítať telesná hmotnosť –, k tomu mená spolujazdcov z časti „Obsadenie“ – úplné, ako sú tam zadané, bez ohľadu na nastavenie „Mená“ – s ich vyrovnávacou záťažou.',

  // Abstufung des Ausgleichsgewichts (Nutzer 24.11.2026); „vyrovnávacia záťaž“ nach Glossar extra_weight (UIM 960 Pkt.
  // 3.7 „extra weight“ und die Liste „Extra weights“), die Stufe heißt „krok“.
  'listopt.ausgleich.stufe': 'Vyrovnávacia záťaž v krokoch po',
  'listopt.ausgleich.kg': '{kg} kg',
  'listopt.ausgleich.eigen': 'Iná hodnota …',
  'listopt.ausgleich.eigenWert': 'Vlastná hodnota v kg',
  'listopt.ausgleich.hint':
    'Krok je najmenšie závažie, ktoré sa na móle vkladá do člna. Vyrovnávacia záťaž je vždy jeho násobkom – zaokrúhlená na najbližší krok, od polovice nahor (pri 2 kg: 2,9 kg → 2 kg, 3 kg → 4 kg). Jazdec, ktorý je ľahší o menej ako polovicu kroku, nedostane žiadnu. Platí to pri vážení, na zoznamoch aj na zariadení pri móle.',
  'listopt.ausgleich.fehler': 'Zadajte, prosím, číslo od {min} do {max} kg, napr. {beispiel}. Zostáva {kg} kg.',
  // Ausgleich der Co-Piloten (R11-07, 26.11.2026).
  'listopt.coPilotAusgleich': 'Vyrovnávacia záťaž spolujazdcov',
  'listopt.coPilotAusgleich.klasse': 'pre každú triedu – voči najťažšiemu spolujazdcovi triedy',
  'listopt.coPilotAusgleich.alle': 'cez všetkých spolujazdcov – voči najťažšiemu spolujazdcovi tried, v ktorých sú jazdci',
  'listopt.coPilotAusgleich.hint':
    'Ak sa v triede striedajú spolujazdci, má celková hmotnosť zostať v každom pokuse rovnaká. Ľahší spolujazdec dostane rozdiel ako vyrovnávaciu záťaž – zaokrúhlenú krokom nastaveným vyššie (na najbližší krok, od polovice nahor), oddelene od vyrovnávacej záťaže jazdca. Zoznamy ju uvádzajú v zátvorke za jeho menom. Spolujazdec bez hmotnosti alebo bez mena sa nepočíta. Mená a hmotnosti spolujazdcov:',
  'listopt.coPilotAusgleich.link': 'Podujatie → Obsadenie',

  'origin.style.aus': 'nezobrazovať',
  'origin.style.lang': 'celý názov',
  'origin.style.kurz': 'skratka',
  'origin.style.flagge-lang': 'vlajka + celý názov',
  'origin.style.flagge-kurz': 'vlajka + skratka',
  'origin.style.flagge': 'len vlajka',
  // Erkannt werden die Namen der Staaten in jeder Sprache von SPRACH_CODES (A-15) – darum „Nemecko“ als Beispiel.
  'origin.style.flagNote': 'Vlajky: nemecké spolkové krajiny a štáty sa rozpoznajú podľa kódu alebo názvu (BY, Bayern; GER, DE, Nemecko, Germany). Čo sa nerozpozná, je uvedené ako text – ktoré údaje to sú, ukazuje karta „Jazdci“. „Len vlajka“ platí na obrazovke: pri tlači je vedľa aj skratka, aby bol zoznam jednoznačný aj čiernobielo. Pre spolkové krajiny sa ukazuje krajinská vlajka, ktorú smie používať ktokoľvek – nie služobná vlajka úradov.',
  'origin.style.noFlags': 'Vlajky sú k dispozícii pre príslušnosť „Spolková krajina“ a „Krajina“ (v časti „Podujatie“), nie pre kluby.',

  'short.title': 'Skratky',
  'short.hint': 'Predvolené (sivé v poli): pre nemecké spolkové krajiny kódy ISO (BY, NW), pre krajiny skratky IOC (GER, SUI, NED) – podľa pravidiel DM aj UIM. Vlastný záznam má prednosť; kluby a skupiny dostanú svoju skratku tu.',
  'short.name': 'Názov',
  'short.short': 'Skratka',
  'short.shortFor': 'Skratka pre {name}',
  'short.newName': 'Ďalší názov …',
} satisfies Record<keyof typeof de, string>
