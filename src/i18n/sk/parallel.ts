import type de from '../de/parallel'

/** Slowakisch zu de/parallel.ts – genau dieselben Schlüssel. */
export default {
  'parallel.title': 'Paralelný slalom',
  'parallel.hint':
    'Dve paralelné dráhy (A a B). V každom štarte jazdia proti sebe na čas dvaja jazdci z tej istej triedy (pravidlo 960, bod 4.4). Jazdí sa do triedy 5. Dvojice sa tvoria v každej triede podľa štartového poradia; ak má trieda nepárny počet jazdcov, jazdí s posledným Dummy (nehodnotený) – alebo, bez prísneho oddelenia tried, prvý jazdec ďalšej triedy v rovnakom type člna (tento prípad pravidlá neriešia). Každá dvojica jazdí dvakrát: skorší štart je 1. pokus, v 2. pokuse sa dráhy a člny vymenia. Typy člnov sa striedajú – blok tvoria štyria jazdci.',
  'parallel.strict': 'Prísne oddelenie tried (len dvojice z tej istej triedy)',
  'parallel.strictTitle':
    'Zapnuté (predvolené, pravidlo 960 bod 4.4): dvojice len v rámci jednej triedy, jeden Dummy pre každú triedu s nepárnym počtom jazdcov. Vypnuté: zvyšný jazdec takej triedy jazdí proti prvému jazdcovi ďalšej triedy v rovnakom type člna; Dummy je len vtedy, ak má typ člna nepárny počet jazdcov.',
  'parallel.orderByStartNr': 'Triedy v poradí podľa najnižšieho štartového čísla',
  'parallel.orderByStartNrTitle':
    'Zoradí triedy jedného typu člna podľa ich najnižšieho štartového čísla namiesto pevného poradia – napr. keď manévrovanie začína triedou 3. Triedy zostávajú pohromade. Určené pre klasické štartové čísla (1, 2, 3 …): pri číslach podľa tried (E01, 101 …) sa číslice radia pred písmená, Dolphin by potom išiel až za triedami 1 až 3.',
  // Rundennamen stehen auch auf den WKR-Bögen (config/sprache.ts bogenTexte, A-11). Re-run = „baráž“, Vorlauf =
  // „predkolo“ (Glossar sk); „opakovanie“ ist die Wiederholung nach Ausfall (repeat), nicht dieser Re-run. Alle
  // Rundennamen sind sächlich oder weiche Feminina: Ihr Akkusativ gleicht dem Nominativ („pre {round}“ passt immer).
  'parallel.round.pre': 'Predkolo',
  'parallel.round.semi': 'Semifinále',
  'parallel.round.small': 'Malé finále',
  'parallel.round.final': 'Finále',
  'parallel.round.rerun': 'Baráž',
  'parallel.round.rerunOf': '{round} – baráž',
  'parallel.round.rerunOfN': '{round} – {n}. baráž',
  'parallel.startlist.title': 'Štartové poradie',
  // Spaltenkopf der Liste: „Start“ bleibt wie auf den Bögen (A-22, Glossar sk start).
  'parallel.startlist.start': 'Start',
  'parallel.startlist.cancelled': 'odpadá',
  'parallel.rounds.title': 'Semifinále, malé finále, finále a baráž',
  'parallel.rounds.hint':
    'Pre každú triedu (pravidlo 960, bod 4.4): štyria najlepší jazdci predkola jazdia semifinále, dvojice podľa štartového čísla; všetci štyria sa zoradia spoločne podľa súčtu časov oboch pokusov. 1. a 2. v poradí jazdia finále, 3. a 4. malé finále (3. a 4. miesto) – dve samostatné kolá, každé s vlastným štartovým poradím, hárkami, sprievodkami a výsledkami; malé finále sa jazdí ako prvé. Ak zostane rovnosť tam, kde je na zostavenie ďalšieho kola potrebné rozhodnutie, dotknutí jazdci jazdia oba pokusy znova v baráži (bod 5.2.6). Každé kolo sa pre každú triedu uzamkne ručne, len čo je predchádzajúce kolo úplne zadané – potom vzniknú jeho hárky, sprievodky a zadávanie údajov. Po semifinále sú na rade malé finále aj finále zároveň, každé s vlastným tlačidlom.',
  'parallel.rounds.assumptions':
    'Predpoklady, ktoré pravidlo 960 neupravuje (organizácia): pri 3 hodnotených jazdcoch v predkole sa semifinále jazdí s Dummy a tretí jazdec potom drží 3. miesto, malé finále pre triedu odpadá; pri 2 hodnotených jazdcoch sa jazdí priamo finále; pri 1 hodnotenom jazdcovi platí 1. miesto z predkola. Jazdec diskvalifikovaný v semifinále, malom finále alebo finále sa v poradí kola zaradí na posledné miesto (semifinále: 4. miesto, malé finále: 4. miesto, finále: 2. miesto) a ponechá si body tohto miesta; dvaja diskvalifikovaní jazdci sa o miesto delia. To isté platí v baráži (pre predkolo podľa rozhodnutia používateľa): rozhoduje len o poradí jazdcov s rovnakým výsledkom, jazdec v nej diskvalifikovaný sa zaradí na zadné miesto skupiny. Nižšie štartové číslo začína na dráhe A; malé finále sa jazdí pred finále.',
  // Nur, solange PARALLEL_ANNAHMEN.finalsZusammen gilt (21.11.2026): sonst stimmte der Satz nicht.
  'parallel.rounds.assumptionFinals': '„Všetky triedy ďalej“ po semifinále uzamkne malé finále a finále spoločne (obe vychádzajú z toho istého semifinále).',
  'parallel.rounds.none': 'Kolá po predkole existujú, až keď je uzamknuté štartové poradie predkola („Uzamknúť prepletenie“).',
  'parallel.rounds.state.leer': 'uzamknuté, zatiaľ nič nezadané',
  'parallel.rounds.state.laeuft': 'zadáva sa',
  'parallel.rounds.state.fertig': 'kompletné',
  'parallel.rounds.staleShort': 'už nezodpovedá predchádzajúcim výsledkom',
  // In den Hinweisen der Listen und der Druckdatei: Solange der Plan nicht passt, gibt es kein Gesamtergebnis.
  'parallel.rounds.staleHint': 'štartové poradie už nezodpovedá predchádzajúcim výsledkom: vymazať a znova uzamknúť',
  'parallel.rounds.stale':
    'Uzamknuté štartové poradie tejto triedy už nezodpovedá výsledkom predchádzajúceho kola (napríklad po proteste alebo opravenom zadaní). Zostáva tak, ako bolo vytlačené, a automaticky sa nemení. Ak sa má zostaviť nanovo: kolo vymažte a znova uzamknite – potom hárky kola vytlačte znova. Dovtedy nemá trieda žiadny celkový výsledok paralelného slalomu ani súťaž jednotlivcov.',
  'parallel.rounds.rerun':
    'Rovnosť medzi {numbers} tam, kde je na zostavenie ďalšieho kola potrebné rozhodnutie – nerozhodne ani lepší jednotlivý pokus. Títo jazdci musia oba pokusy jazdiť znova v baráži; potom sa počíta len čas baráže (pravidlo 960, bod 5.2.6). Dovtedy nie je vo výsledkoch kola nikto označený ako postupujúci („Qualified“), v semifinále nikto pre finále; v predkole už majú miesta za jazdcami s rovnakým výsledkom svoje body UIM – jazdec diskvalifikovaný v baráži sa v poradí zaradí na zadné miesto skupiny.',
  'parallel.rounds.next': 'Na rade: {round} – {pairs}',
  'parallel.rounds.fix': 'Uzamknúť: {round}',
  // „Alle Klassen weiter“ (Wunsch des Nutzers vom 19.11.2026): die nächste Runde aller Klassen in einem Schritt.
  'parallel.rounds.all': 'Všetky triedy ďalej: uzamknúť {rounds}',
  'parallel.rounds.allHint': 'Uzamkne ďalšie kolo v jednom kroku pre tieto triedy: {classes}. Kolo sa jazdí prepletene ako predkolo: malé a veľké člny sa striedajú.',
  // Zusatz zu allHint, nur wenn „Alle Klassen weiter“ gerade beide Finals einer Klasse festschreibt (21.11.2026).
  'parallel.rounds.allFinals': 'Po semifinále malé finále a finále spoločne.',
  'parallel.rounds.allStay': 'Zatiaľ zostávajú, kde sú: {classes}',
  'parallel.rounds.stay.laeuft': '{class} ({round}: ešte nie je kompletné)',
  'parallel.rounds.stay.rerun': '{class} (najprv {round}, uzamknúť pre každú triedu zvlášť)',
  'parallel.rounds.stay.veraltet': '{class} ({round}: už nezodpovedá predchádzajúcim výsledkom)',
  'parallel.rounds.release': 'Vymazať: {round} …',
  'parallel.rounds.waiting': '{round}: pokračuje sa, až keď každý jazdec odjazdí oba pokusy alebo bude diskvalifikovaný. Zadáva sa na karte',
  'parallel.rounds.done': 'Všetky kolá odjazdené – celkový výsledok paralelného slalomu je stanovený:',
  'parallel.rounds.heat': 'Trieda',
  'parallel.rounds.head': 'Štartové poradie · počet štartov: {n} (dvojice sú oddelené čiarou)',
  'parallel.rounds.planHint': 'Uzamknuté a prepletené ako predkolo: malé a veľké člny sa striedajú, triedy v poradí z predkola – tak sú štarty uvedené na hárkoch rozhodcov. Každá dvojica jazdí svoje dva pokusy v tom istom bloku, v 2. pokuse s vymenenými dráhami a člnmi. Len čo sú hárky kola vytlačené, je v kole niečo zadané alebo sa kolo v riadení začalo, pridá sa neskôr uzamknutá trieda už len na koniec.',
  'parallel.rounds.printed': '{round}: hárky vytlačené {time} – poradie kola zostáva; neskôr uzamknutá trieda sa pridá len na koniec.',
  'parallel.rounds.printedShort': 'hárky vytlačené',
  'parallel.rounds.unprint': 'Zrušiť uzamknutie tlače …',
  'parallel.rounds.unprint.heading': 'Zrušiť uzamknutie tlače pre {round}?',
  'parallel.rounds.unprint.text': 'Hárky pre {round} potom už nebudú považované za vytlačené. Ak sa potom nejaká trieda uzamkne alebo vymaže, kolo sa znova zoradí (malé a veľké člny striedavo) a jeho hárky a sprievodky sa musia vytlačiť znova. Len čo sú v kole zadané hodnoty alebo sa kolo v riadení začalo, jeho poradie zostáva pevné tak či tak.',
  'parallel.rounds.unprint.confirm': 'Zrušiť uzamknutie tlače',
  'parallel.rounds.reorder.heading': 'Znova zoradiť {rounds}?',
  'parallel.rounds.reorder.text': 'Toto kolo už obsahuje štarty iných tried. S novou triedou sa kolo prepletie nanovo (malé a veľké člny striedavo) – štarty ostatných tried sa posunú. Už vytlačené hárky a sprievodky tohto kola potom nesúhlasia a musia sa vytlačiť znova.',
  'parallel.rounds.reorder.confirm': 'Uzamknúť a znova zoradiť',
  'parallel.rounds.release.heading': 'Vymazať {round} – {class}?',
  'parallel.rounds.release.text': 'Štarty triedy sa odstránia zo štartového poradia tohto kola; štarty ostatných tried zostanú, na hárkoch sa však posunú (kým v kole nie je nič zadané, prepletie sa nanovo). Už vytlačené hárky a sprievodky kola potom nebudú súhlasiť.',
  'parallel.rounds.release.values':
    'Pritom sa stratí {n} zadaná hodnota (časy, chyby, diskvalifikácie a zaškrtnutia „zadané“; dotknutí jazdci triedy v tomto kole: {starter}). Obnoviť ju možno len cez históriu. | Pritom sa stratia {n} zadané hodnoty (časy, chyby, diskvalifikácie a zaškrtnutia „zadané“; dotknutí jazdci triedy v tomto kole: {starter}). Obnoviť ich možno len cez históriu. | Pritom sa stratí {n} zadaných hodnôt (časy, chyby, diskvalifikácie a zaškrtnutia „zadané“; dotknutí jazdci triedy v tomto kole: {starter}). Obnoviť ich možno len cez históriu.',
  'parallel.rounds.release.confirm': 'Vymazať kolo',
  'parallel.rounds.release.confirmValues': 'Vymazať kolo a {n} hodnotu | Vymazať kolo a {n} hodnoty | Vymazať kolo a {n} hodnôt',
  'parallel.stage.title': 'Celkové výsledky',
  'parallel.stage.open': 'Zatiaľ bez celkového výsledku paralelného slalomu: {classes}. Vznikne, len čo trieda odjazdí všetky svoje kolá; kolá možno uzamknúť na karte',
  'parallel.stage.done': 'Celkový výsledok paralelného slalomu je stanovený: {classes}. Miesta 1 a 2 z finále, 3 a 4 z malého finále, od 5. miesta z predkola.',
  'parallel.results.toFinal': 'Finále 1–2',
  'parallel.results.toFinal34': 'Malé finále',
  'parallel.results.rerunNote': 'Poradie rozhodla baráž (bod 5.2.6): rovnosť trvala tam, kde bolo potrebné rozhodnutie – po baráži sa počíta len jej čas.',
  'parallel.results.deadHeatSemi': '{class}, semifinále: rovnosť medzi {numbers} na hranici medzi finále a malým finále (3. a 4. miesto) – nerozhodne ani lepší jednotlivý pokus. O 1. a 2. miesto jazdia len {n}, preto musia jazdci s rovnakým výsledkom oba pokusy jazdiť znova v baráži a počíta sa len čas baráže (pravidlo 960, bod 5.2.6); zostávajú pritom na miestach, o ktoré sa delili. Kým baráž neprebehne, zoznam pri ŽIADNOM jazdcovi triedy neuvádza, ktoré finále jazdí. Baráž možno uzamknúť na karte',
  'parallel.fixed': 'Uzamknuté – tento plán sa už neprepočítava.',
  'parallel.live': 'Ešte otvorené – plán sleduje pole jazdcov, kým nie je prepletenie uzamknuté.',
  'parallel.warn.unplaced': 'Nie je v uzamknutom pláne: {names}. Ak ich chcete zahrnúť, zrušte uzamknutie prepletenia a znova ho uzamknite.',
  // „Positionen“ sind hier die Plätze im Plan, nicht die WKR-Positionen (Glossar position = stanovište).
  'parallel.warn.missing': 'Jazdci z uzamknutého plánu, ktorí už neexistujú: {n} – ich miesto zaujme Dummy; ak chýbajú obaja jazdci dvojice, štart odpadá. Miesta ostatných zostávajú.',
  'parallel.warn.boat': 'Trieda zmenená po uzamknutí: {names}. Dvojica a typ člna už nesúhlasia; zrušte uzamknutie prepletenia a znova ho uzamknite.',
  'parallel.attempt': 'Pokus',
  'parallel.smallBoats': 'Malé člny:',
  'parallel.largeBoats': 'Veľké člny:',
  // „dummy“ bleibt auch in der Mehrzahl unverändert (Glossar sk: im Satz unverändert, ohne Endung, wie „Dolphin“).
  'parallel.plusDummy': '{starters} + {n} Dummy | {starters} + {n} Dummy | {starters} + {n} Dummy',
  'parallel.stats': 'Štarty: {starts} · dvojice: {pairs} · bloky: {blocks}',
  'parallel.empty': 'Žiadni jazdci pre paralelný slalom – jazdí sa len do triedy 5.',
  'parallel.head': 'Štartové poradie · počet štartov: {n} (bloky po štyroch jazdcoch sú oddelené čiarou)',
  'parallel.boat': 'Čln',
  'parallel.parcoursA': 'Dráha A',
  'parallel.parcoursB': 'Dráha B',
  'parallel.cancelled': 'odpadá – obaja jazdci tohto štartu už neexistujú',
  'parallel.swapTitle': '2. pokus – dráhy a člny vymenené',
  'parallel.dummy': 'Dummy',
  'parallel.dummyNote': 'nehodnotené · {boat}',
  // Die drei Listen je Racecourse: Zeit, Steg, Fahrweg – der Fahrweg heißt hier „trať“ (course), die Bahn „dráha“
  // (racecourse, Glossar sk).
  'parallel.lists.hint':
    'Šesť hárkov na každé kolo: pre každú z dráh A a B čas, mólo a trať. Riadky sú štarty uzamknutého štartového poradia, naprieč všetkými triedami; riadok n je na všetkých šiestich hárkoch ten istý štart. Dummy sa zobrazí ako šrafovaný riadok bez zadania, rovnako ako štart, ktorý odpadá.',
  'parallel.lists.needPlan': 'Hárky paralelného slalomu existujú, až keď je jeho štartové poradie uzamknuté („Uzamknúť prepletenie“) – inak by na papieri bolo iné poradie, než v akom sa neskôr bude jazdiť:',
  'parallel.lists.round': 'Kolo',
  'parallel.lists.racecourse': 'Dráha',
  'parallel.lists.pages': 'Každý hárok sa delí sám, na čo najmenej stránok, a štarty sa na ne rozdelia rovnomerne (žiadna takmer prázdna posledná stránka): na stránku hárku času sa zmestí viac štartov než na stránku hárku móla alebo trate tej istej dráhy. Stránka končí len na konci bloku. Ktoré riadky patria k sebe, ukazuje stĺpec „Start“. Prázdne riadky nie sú – dodatočná prihláška sa dostane dnu cez nové štartové poradie.',
  'parallel.runsheet.hint': 'Na každé kolo dve sprievodky, jedna pre každú dráhu, s políčkom pre každú vytlačenú stránku jej troch hárkov – slúži na to, aby sa zozbierali správne stránky a držali pohromade. Jej QR kód otvorí v zadávaní údajov len hárky tejto dráhy. Kroky vyhodnotenia sú len na sprievodke dráhy A. Stohy hárkov idú po kole na vyhodnotenie.',
  'parallel.attempt.1': '1. pokus',
  'parallel.attempt.2': '2. pokus',
  'parallel.results.hint':
    'Pre každé kolo a triedu zoznam pokusov (dve tabuľky, s trestnými sekundami na každom mieste trate) a výsledky kola, priebežne počítané zo zadaných hodnôt – a celkové výsledky paralelného slalomu, len čo trieda odjazdí všetky kolá. Vytlačí sa to, čo ukazuje výber.',
  'parallel.results.needPlan': 'Výsledky paralelného slalomu existujú, až keď je jeho štartové poradie uzamknuté („Uzamknúť prepletenie“) – len zo štartového poradia vyplýva, kto jazdí v ktorom pokuse na ktorej dráhe:',
  'parallel.results.empty':
    'Zatiaľ žiadne zadania k paralelnému slalomu. Zadáva sa na karte',
  'parallel.results.attempts': 'Pokusy',
  'parallel.results.result': 'Výsledky',
  'parallel.results.combined': 'Súčet časov',
  'parallel.results.qualified': 'Postupuje',
  'parallel.results.continued': '{title} (pokračovanie)',
  'parallel.results.view': 'Zobrazenie pokusov',
  'parallel.results.view.attempt': 'podľa pokusu',
  'parallel.results.view.racecourse': 'podľa dráhy',
  'parallel.results.viewNote':
    'Zobrazenie rozdelí zoznam pokusov na „1. pokus“ a „2. pokus“ (so stĺpcom dráha) alebo na „Dráha A“ a „Dráha B“ (so stĺpcom pokus). Hodnoty, poradie a časová pečiatka zoznamu sú v oboch rovnaké.',
  'parallel.results.scope.alles': 'pokusy a výsledky',
  'parallel.results.scope.attempts': 'len pokusy',
  'parallel.results.scope.result': 'len výsledky',
  'parallel.results.order': 'Poradie',
  // „Qualified“ steht in Anführung, wo die Oberfläche auf die (unter UIM englische) Wertungsliste zeigt (SP-01).
  'parallel.results.rules':
    'Hodnotenie každého kola: sčítajú sa časy oboch pokusov vrátane trestných sekúnd; nič sa neškrtá. Jazdec, ktorý ešte nejazdil niektorý pokus, je uvedený na 1. mieste bez výsledku. Predkolo: diskvalifikovaný pokus (aj X „Neštartoval“) diskvalifikuje jazdca z celého paralelného slalomu – spoločné posledné miesto bez bodov; len čo je trieda kompletná, jazdci na miestach 1–{n} postupujú („Qualified“) a pri všetkých za nimi sa uvedú body UIM podľa ich poradia. Semifinále, malé finále a finále: diskvalifikovaný jazdec sa v poradí kola zaradí na posledné miesto a ponechá si body tohto miesta. Body za 1. a 2. miesto sú uvedené vo výsledkoch finále, za 3. a 4. miesto vo výsledkoch malého finále, všetky v celkových výsledkoch.',
  'parallel.results.tie': 'Pri rovnakom súčte časov oboch pokusov (vrátane trestov) je v poradí vyššie jazdec s lepším časom jednotlivého pokusu (vrátane trestov).',
  'parallel.results.deadHeat': '{class}, predkolo: rovnosť na hranici postupu medzi {numbers} – nerozhodne ani lepší jednotlivý pokus. Do semifinále a finále postupujú len jazdci na miestach 1–{n}, preto musia jazdci s rovnakým výsledkom oba pokusy jazdiť znova v baráži a počíta sa len čas baráže (pravidlo 960, bod 5.2.6); zostávajú pritom na miestach, o ktoré sa delili. Jazdec diskvalifikovaný v baráži sa v poradí zaradí na zadné miesto skupiny. Kým baráž neprebehne, nie je v CELEJ triede nikto označený ako postupujúci („Qualified“) a miesta pred skupinou zatiaľ nemajú body UIM (miesta za ňou sa už nezmenia a svoje body už majú); postup tejto triedy je zablokovaný, baráž možno uzamknúť na karte',
  'parallel.results.open': 'Ešte nie je kompletné: {classes}. Označenie „Qualified“ (postupuje) a body sa objavia, až keď v triede každý jazdec odjazdí oba pokusy alebo je diskvalifikovaný.',
  'parallel.results.decided': 'Kompletné, postupujúci jazdci sú stanovení: {classes}.',
  'parallel.results.team': 'Len čo je k paralelnému slalomu niečo zadané, počíta súťaž družstiev podľa bodov UIM s bodmi z manévrovania a paralelného slalomu. Súťaž jednotlivcov pre každú triedu je v časti „Súťaž jednotlivcov“ (výber hore), len čo trieda dokončí svoje disciplíny.',
  'parallel.plan.kept': 'K tomuto plánu sú zadané hodnoty. Preto zostáva uzamknutý, aj keď je uzamknutie prepletenia zrušené, a prepínače hore nemožno meniť – inak by papier, zadávanie údajov a plán už nesúhlasili. Zanikne až príkazom „Vymazať všetky zadané hodnoty“ (Podujatie → Ukážkové údaje), nie už vyprázdnením posledného jednotlivého poľa.',
} satisfies Record<keyof typeof de, string>
