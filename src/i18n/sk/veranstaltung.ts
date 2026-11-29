import type de from '../de/veranstaltung'

/** Slowakisch zu de/veranstaltung.ts – genau dieselben Schlüssel. */
export default {
  'event.title': 'Podujatie',
  // „Betrieb → Geräte“ = „Riadenie → Zariadenia“ (glossar/sk.yaml stil.feste_wendungen).
  'event.intro':
    'Všetky údaje zostávajú v tomto prehliadači. Nie je tu žiadny server ani prihlasovanie – kto chce údaje uchovať alebo preniesť na iný počítač, stiahne si v časti „Nastavenia“ zálohu. Len keď je v časti „Riadenie → Zariadenia“ zapnutá prevádzka zariadení, idú štartové číslo, meno, príslušnosť a trieda jazdcov šifrovane cez cudzí server na informačnú tabuľu a k divákom.',
  'event.name': 'Názov',
  // Erfundener Name wie de/en „Möwepokal“ (Möwe = čajka).
  'event.namePlaceholder': 'napr. 30. Čajkový pohár',
  'event.year': 'Rok',
  'event.date': 'Dátum',
  'event.dateHint': 'Dátum: prvý súťažný deň, nepovinné.',
  'event.dateHintGeburtstag': 'Karta „Jazdci“ podľa neho kontroluje oprávnenie štartovať podľa narodenín presne na deň ({grenzen}) – len ako upozornenie, nič sa neuzamkne. Pre ročníky narodenia ďalej platí rok.',
  // {class} = „Trieda 1“ bzw. „Dolphin“ im Nominativ am Satzanfang; {jahre} als Ordnungszahl mit Punkt.
  'event.dateGrenzeAb': '{class} od {jahre}. narodenín',
  'event.dateGrenzeBis': '{class} len pred {jahre}. narodeninami',
  'event.dateOtherYear': 'Dátum patrí do roku {year}, podujatie do roku {eventYear}: ročníky narodenia sa počítajú podľa roku {eventYear}, narodeniny podľa dátumu. Nie je jedno z toho chybné?',
  'event.kind': 'Druh',
  'event.kind.meisterschaft': 'Majstrovstvá',
  'event.kind.club': 'Klubové majstrovstvá',
  'event.runs': 'Pokusy',
  'event.origin': 'Príslušnosť',
  'event.origin.verein': 'Klub',
  'event.origin.bundesland': 'Spolková krajina',
  'event.origin.land': 'Krajina',
  'event.origin.none': 'žiadna',
  'event.rulebook': 'Pravidlá',
  'event.rulebookLocked': 'Výsledky sú už zadané – pravidlá už nemožno zmeniť: závisia od nich zoznamy, polia aj hodnotenie. Znova to pôjde, až keď budú vymazané všetky zadané hodnoty („Vymazať všetky zadané hodnoty“ v časti „Ukážkové údaje“).',
  'event.setup': 'Zostava',
  'event.setupManoever': 'Zostava pre manévrovanie',
  'event.parallelSetup': 'Paralelný slalom je samostatná súťaž na inej trati, a preto má vlastnú zostavu: „{setup}“ (čas, mólo a trať pre každú dráhu A a B). Jeho hárky nájdete v časti „Zoznamy“, len čo je štartové poradie uzamknuté.',
  'event.rulebookNote.manoever': 'Podľa týchto pravidiel sa jazdí len manévrovanie.',
  'event.rulebookNote.parallel': 'Podľa týchto pravidiel sú dve samostatné súťaže: manévrovanie a paralelný slalom. Štartové poradie paralelného slalomu nájdete v časti „Prepletenie“.',
  'event.setupNote': 'Zostava určuje, kde sedia rozhodcovia a ktoré zoznamy vedú. Kto sedí pri ktorom zozname, sa nastavuje nižšie v bloku „Obsadenie“. Vlastné zostavy sa vytvárajú v časti „Nastavenia“.',
  'event.foreignClasses': 'Pravidlá {rulebook} tieto triedy nepoznajú, ale stále sú v nich jazdci: {classes}.',
  'event.preview': 'Ukážkové zobrazenie: takto vyzerajú zoznamy tejto zostavy',
  'event.note':
    'Rok určuje, ktoré ročníky narodenia patria do ktorej triedy. Na klubových majstrovstvách sa príslušnosť nezobrazuje.',

  // „zostava“ ist weiblich.
  'event.setupOwn': '{name} (vlastná)',

  'demo.title': 'Ukážkové údaje',
  'demo.intro':
    'Na vyskúšanie možno vytvoriť štartové pole s vymyslenými menami. Skutoční jazdci sa importujú na karte „Jazdci“.',
  'demo.perClass': 'Jazdci podľa tried',
  'demo.perClass.sum': 'spolu {n} (návrh {gesamt})',
  // Hand-Zahlen je Klasse bleiben beim Verteilen (Nutzer 22.11.2026, R7-51, BS3 umgebaut/BS4).
  'demo.perClass.reset': 'Resetovať',
  'demo.perClass.resetTitle': 'Zabudnúť ručne nastavené počty a celkový počet znova rozdeliť do všetkých tried',
  'demo.perClass.handTitle': 'Nastavené ručne – zostane aj pri novom celkovom počte',
  'demo.total': 'Jazdci celkom',
  'demo.total.redraw': 'Nový návrh',
  'demo.total.redrawTitle': 'Vytvoriť nový návrh: celkový počet v rozsahu pre tento druh podujatia, rozdelený do tried – nahradí aj počty v triedach',
  'demo.total.hint': 'Návrh pre {art}: {von}–{bis} jazdcov. Do tried sa rozdelia ako v skutočných štartových poliach – málo v najmladšej, najviac v triedach 4 a 5. Počet v každej triede možno potom zmeniť; nový celkový počet ich rozdelí znova.',
  // {art} steht nach „pre“ im Akkusativ (demo.total.hint); „majstrovstvá“ ist Pluraletantum (Akkusativ = Nominativ).
  'demo.total.art.club': 'klubové majstrovstvá',
  'demo.total.art.verein': 'majstrovstvá s klubmi',
  'demo.total.art.land': 'majstrovstvá podľa spolkovej krajiny alebo krajiny',
  'demo.generate': 'Vytvoriť ukážkové štartové pole',
  // Ohne Zahlform im Deutschen: die Zahl in Klammern, damit sie keine Endung verlangt.
  'demo.confirm': 'Nahradiť existujúcich jazdcov (počet: {n}) vymyslenými?',
  'demo.origins': 'Príslušnosti (prázdne = bez obmedzenia)',
  'demo.origins.unlimited': 'bez obmedzenia',
  'demo.origins.hint': 'S číslom sa jazdci postupne rozdelia len do toľkých príslušností (kluby, spolkové krajiny alebo krajiny – podľa príslušnosti podujatia) – tak možno vyskúšať súťaž družstiev.',
  'demo.origins.none': 'Ukážkoví jazdci nedostanú žiadnu príslušnosť – nie je čo rozdeľovať.',
  'demo.originNote': 'Jazdci dostanú príslušnosť zvolenú vyššie pre podujatie: {origin}.',
  'demo.originNote.club': 'Klubové majstrovstvá – majstrovstvá bez klubov: ukážkoví jazdci nedostanú žiadnu príslušnosť.',
  'demo.originNote.none': 'Pre podujatie nie je vyššie zvolená žiadna príslušnosť („žiadna“): jazdci ju nedostanú.',
  'demo.crew.title': 'Rozhodcovia a váženie',
  'demo.crew.intro': 'Aby sa dali pozrieť hárky s menami a vyrovnávacie záťaže: vymyslení rozhodcovia pre každý zoznam rozdelenia rozhodcov (dvaja až traja ľudia na zoznam) a vymyslené hmotnosti okolo priemernej hmotnosti každej triedy – časť ľahších, aby vznikli vyrovnávacie záťaže. Rovnako ako skutočné mená sa ukladajú do zálohy, nikdy do šablóny.',
  'demo.crew.fill': 'Doplniť ukážkových rozhodcov',
  'demo.crew.count': 'Obsadené zoznamy: {done} / {total}',
  'demo.crew.noLists': 'Žiadny zoznam na obsadenie: zatiaľ nie je žiadna trať.',
  // Zahlformen one | few | other; bei other steht das Verb in der Einzahl („5 zoznamov už má“, glossar/sk.yaml
  // stil.zahlformen.verb).
  'demo.crew.confirm': '{n} zoznam už má meno. Nahradiť ho vymyslenými menami? Ostatné obsadenie zostane. | {n} zoznamy už majú mená. Nahradiť ich vymyslenými menami? Ostatné obsadenie zostane. | {n} zoznamov už má mená. Nahradiť ich vymyslenými menami? Ostatné obsadenie zostane.',
  'demo.weights.fill': 'Doplniť ukážkové hmotnosti',
  'demo.weights.confirm': '{n} jazdec je už odvážený. Nahradiť jeho hmotnosť vymyslenou? | {n} jazdci sú už odvážení. Nahradiť ich hmotnosti vymyslenými? | {n} jazdcov je už odvážených. Nahradiť ich hmotnosti vymyslenými?',
  'demo.values.heatNote': 'Vyplní sa len vybrané; čo tam už je zadané, sa nahradí. Kolo paralelného slalomu možno vybrať, len čo je jeho štartové poradie uzamknuté.',

  'demo.values.roundNote': 'Vyplní v tomto kole len pokusy, ku ktorým ešte nie je nič zadané – všetky ostatné hodnoty zostanú (kolá po predkole sa uzamknú po jednotlivých triedach).',
  'demo.values.what': 'Čo sa vyplní',
  'demo.values.clearSelected': 'Vymazať hodnoty výberu',
  'demo.values.clearSelectedConfirm': 'Vymazať zadané hodnoty výberu? Všetky ostatné hodnoty zostanú.',
  'demo.values.title': 'Ukážkové hodnoty',
  'demo.values.intro': 'Vyplní všetky hárky rozhodcov zvolenej zostavy vierohodnými náhodnými hodnotami (časy, bóje, tresty, diskvalifikácie podľa početnosti z predchádzajúcich súťaží) – na vyskúšanie zadávania údajov a výsledkov.',
  'demo.values.timing': 'Časomiera',
  'demo.values.timing.stoppuhr': 'Stopky (2–3 časy)',
  'demo.values.timing.lichtschranke': 'Fotobunka (jeden čas)',
  'demo.values.runs': 'Pokusy',
  'demo.values.runsUpTo': 'do {n}. pokusu',
  'demo.values.fill': 'Vložiť ukážkové hodnoty',
  'demo.values.confirm': 'Nahradiť zadané hodnoty týchto pokusov ukážkovými hodnotami?',
  'demo.values.clear': 'Vymazať všetky zadané hodnoty',
  'demo.values.clearConfirm': 'Naozaj vymazať všetky zadané časy, tresty a diskvalifikácie?',
  'demo.values.count': 'Zadaná {n} hodnota. | Zadané {n} hodnoty. | Zadaných {n} hodnôt.',

  'crew.title': 'Obsadenie',
  'crew.intro': 'Čo usporiadateľ pre toto podujatie určí: akým člnom jazdí každá trieda, kto jazdí ako spolujazdec a ktorý rozhodca sedí pri ktorom zozname.',
  'crew.status.empty': 'zatiaľ nič nezadané',
  // „von“ als Schrägstrich: „z“/„zo“ vor einer Zahl hinge an der gesprochenen Zahl („zo 7“).
  'crew.status': 'Člny {boats}/{classes} · Spolujazdci {copilots}/{copilotClasses} · Rozhodcovia {judges}',
  'crew.classes.title': 'Člny a spolujazdci',
  'crew.classes.hint': 'Pre každú triedu čln (napr. číslo, typ alebo motor), spolujazdec a – ak môže niekto zaskočiť – náhradný spolujazdec, každý voliteľne s hmotnosťou. Čln a spolujazdci sa tlačia v hlavičke zoznamu „Vyrovnávacie záťaže“ (Zoznamy → Zoznamy hmotností → na mólo), obaja spolujazdci pod sebou, vyrovnávacia záťaž v zátvorke za menom – a rovnako na zariadení pri móle pri digitálnom zadávaní rozhodcov. Klávesom Enter po zadaní prejdete do ďalšieho poľa.',
  'crew.classes.coPilotRule': 'Pravidlá {rulebook} vyžadujú spolujazdca v triedach: {classes}.',
  'crew.boat': 'Čln',
  'crew.coPilot': 'Spolujazdec',
  // {name} = Name der Klasse im Nominativ („Trieda 3“, „Dolphin“) – darum ein Gedankenstrich statt „pre“ mit Akkusativ
  // (glossar/sk.yaml stil.probebilder (4)).
  'crew.boatFor': 'Čln – {name}',
  'crew.coPilotFor': 'Spolujazdec – {name}',
  // Ersatz-Co-Pilot und Gewichte (R11-07, 26.11.2026); „extra weight“ wie UIM 960 Pkt. 3.7 und die Liste „Extra weights“
  // – slowakisch „vyrovnávacia záťaž“ (glossar/sk.yaml extra_weight).
  'crew.coPilotSubstitute': 'Náhradný spolujazdec',
  'crew.coPilotSubstituteFor': 'Náhradný spolujazdec – {name}',
  'crew.weight': 'Hmotnosť',
  'crew.coPilotWeightFor': 'Hmotnosť spolujazdca – {name}',
  'crew.coPilotSubstituteWeightFor': 'Hmotnosť náhradného spolujazdca – {name}',
  'crew.coPilot.ballast': '+{kg} kg vyrovnávacej záťaže',
  'crew.coPilot.weightMissing': 'chýba hmotnosť',
  // Prüfbefund 27.11.2026: Ein Gewicht ohne Namen zählt nicht für den Ausgleich (gelöschter Name = Person fällt weg).
  'crew.coPilot.nameMissing': 'počíta sa až s menom',
  'crew.coPilot.compensationClass':
    'Vyrovnávacia záťaž spolujazdcov podľa triedy: spolujazdec ľahší ako najťažší spolujazdec jeho triedy dostane rozdiel – zaokrúhlený ako pri jazdcoch. Zoznamy ho uvádzajú v zátvorke za jeho menom.',
  'crew.coPilot.compensationAll':
    'Vyrovnávacia záťaž spolujazdcov naprieč všetkými triedami: spolujazdec ľahší ako najťažší spolujazdec tried s jazdcami dostane rozdiel – zaokrúhlený ako pri jazdcoch. Zoznamy ho uvádzajú v zátvorke za jeho menom.',
  'crew.coPilot.compensationChange': 'Zmeniť: Nastavenia → Priemerné hmotnosti',
  'crew.boatPlaceholder': 'napr. čln 1',
  'crew.coPilotNone': 'nevyžaduje sa',
  'crew.sample.boats': 'Ukážkové člny',
  'crew.sample.boatsTitle': 'Doplniť vymyslené názvy člnov pre všetky triedy – na vyskúšanie',
  // „pre“ mit Akkusativ: pre 1 triedu, pre 2 triedy, pre 5 tried.
  'crew.sample.boatsConfirm': 'Pre {n} triedu je už zadaný čln. Nahradiť ho vymysleným názvom? | Pre {n} triedy sú už zadané člny. Nahradiť ich vymyslenými názvami? | Pre {n} tried sú už zadané člny. Nahradiť ich vymyslenými názvami?',
  'crew.sample.coPilots': 'Ukážkoví spolujazdci',
  'crew.sample.coPilotsTitle': 'Doplniť vymyslených spolujazdcov a náhradných spolujazdcov s hmotnosťou pre triedy, v ktorých ich pravidlá vyžadujú – na vyskúšanie',
  'crew.sample.coPilotsConfirm': 'Pre {n} triedu sú už zadaní spolujazdci. Nahradiť ich vymyslenými menami a hmotnosťami? | Pre {n} triedy sú už zadaní spolujazdci. Nahradiť ich vymyslenými menami a hmotnosťami? | Pre {n} tried sú už zadaní spolujazdci. Nahradiť ich vymyslenými menami a hmotnosťami?',
  'crew.sample.noCoPilots': 'Pravidlá nevyžadujú spolujazdca v žiadnej triede.',
  'crew.privacyNote': 'Člny sú aj súčasťou šablóny. Mená a hmotnosti spolujazdcov – rovnako ako mená rozhodcov – sa ukladajú len do zálohy: šablóna neobsahuje žiadne osobné údaje. Zoznamy nikdy neuvádzajú hmotnosť spolujazdca, len jeho vyrovnávaciu záťaž; informačná tabuľa, zoznam pre divákov a zariadenia z toho nedostanú nič.',
  // Dahinter folgt der Verweis „Podujatie → Obsadenie“ (SettingsView.vue), darum „v časti“.
  'crew.moved': 'Rozdelenie rozhodcov k zoznamom, spolujazdcov a člny nastavíte v časti',
} satisfies Record<keyof typeof de, string>
