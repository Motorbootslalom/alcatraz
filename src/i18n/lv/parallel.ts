import type de from '../de/parallel'

/** Lettisch zu de/parallel.ts – genau dieselben Schlüssel. */
export default {
  'parallel.title': 'Paralēlais slaloms',
  'parallel.hint':
    'Divas paralēlas trases (A un B). Katrā startā divi vienas klases braucēji sacenšas uz laiku (noteikums 960, 4.4. punkts). Brauc klases līdz 5. klasei ieskaitot. Pāri tiek veidoti katrā klasē pēc starta secības; ja klasē ir nepāra skaits braucēju, ar pēdējo brauc Dummy (netiek vērtēts) – vai, bez stingras klašu nošķiršanas, nākamās klases pirmais braucējs tāda paša tipa laivā (šo gadījumu noteikumi neregulē). Katrs pāris brauc divreiz: agrākais starts ir 1. mēģinājums, 2. mēģinājumā trases un laivas tiek samainītas. Laivu tipi mijas – bloks sastāv no četriem braucējiem.',
  'parallel.strict': 'Stingra klašu nošķiršana (tikai vienas klases pāri)',
  'parallel.strictTitle':
    'Ieslēgts (noklusējums, noteikums 960, 4.4. punkts): pāri tikai vienas klases ietvaros, viens Dummy katrai klasei ar nepāra braucēju skaitu. Izslēgts: šādas klases atlikušais braucējs sacenšas ar nākamās klases pirmo braucēju tāda paša tipa laivā; Dummy ir tikai tad, ja kādam laivas tipam ir nepāra braucēju skaits.',
  'parallel.orderByStartNr': 'Klases pēc to mazākā starta numura',
  'parallel.orderByStartNrTitle':
    'Kārto laivas tipa klases pēc to mazākā starta numura, nevis noteiktā secībā – piem., ja manevrēšana sākas ar 3. klasi. Klases paliek kopā. Paredzēts klasiskiem starta numuriem (1, 2, 3 …): ja numuri ir pa klasēm (E01, 101 …), cipari tiek kārtoti pirms burtiem, tāpēc Dolphin brauktu aiz 1.–3. klases.',
  // Rundennamen stehen auch auf den WKR-Bögen (config/sprache.ts bogenTexte, A-11). Re-run = „papildbrauciens“,
  // Vorlauf = „priekšsacīkstes“ (nur Plural) – Glossar lv; „atkārtojums“ ist die Wiederholung nach Ausfall (repeat),
  // nicht dieser Re-run. Im Satz stehen die Namen im Nominativ, darum dort „kārtas “{round}”“ oder ein Doppelpunkt.
  'parallel.round.pre': 'Priekšsacīkstes',
  'parallel.round.semi': 'Pusfināls',
  'parallel.round.small': 'Mazais fināls',
  'parallel.round.final': 'Fināls',
  'parallel.round.rerun': 'Papildbrauciens',
  'parallel.round.rerunOf': '{round} – papildbrauciens',
  'parallel.round.rerunOfN': '{round} – {n}. papildbrauciens',
  'parallel.startlist.title': 'Starta secība',
  'parallel.startlist.start': 'Start',
  'parallel.startlist.cancelled': 'nenotiek',
  'parallel.rounds.title': 'Pusfināls, mazais fināls, fināls un papildbrauciens',
  'parallel.rounds.hint':
    'Katrā klasē (noteikums 960, 4.4. punkts): četri labākie priekšsacīkšu braucēji brauc pusfinālā, pāri pēc starta numura; visi četri tiek sarindoti kopā pēc abu mēģinājumu laiku summas. 1. un 2. vietas ieguvēji brauc finālā, 3. un 4. – mazajā finālā (3. un 4. vieta) – divas atsevišķas kārtas, katrai sava starta secība, saraksti, pavadlapas un rezultāti; mazo finālu brauc vispirms. Ja vietā, kur nākamās kārtas izveidei vajadzīgs lēmums, saglabājas neizšķirts, iesaistītie braucēji abus mēģinājumus brauc vēlreiz papildbraucienā (5.2.6. punkts). Katru kārtu katrai klasei fiksē manuāli, tiklīdz iepriekšējā kārta ir pilnībā ievadīta – tad ir pieejami tās saraksti, pavadlapas un datu ievade. Pēc pusfināla vienlaikus jāfiksē gan mazais fināls, gan fināls – katram sava poga.',
  'parallel.rounds.assumptions':
    'Pieņēmumi, ko noteikums 960 neregulē (organizācija): ja priekšsacīkstēs vērtēti 3 braucēji, pusfinālu brauc ar Dummy, un trešais tad ieņem 3. vietu, mazā fināla klasei nav; ja vērtēti 2 braucēji, uzreiz brauc finālu; ja vērtēts 1 braucējs, spēkā ir 1. vieta no priekšsacīkstēm. Braucējs, kas diskvalificēts pusfinālā, mazajā finālā vai finālā, kārtā ieņem pēdējo vietu (pusfināls: 4. vieta, mazais fināls: 4. vieta, fināls: 2. vieta) un saglabā šīs vietas punktus; divi diskvalificēti braucēji dala vietu. Tāpat papildbraucienā (priekšsacīkstēm pēc lietotāja lēmuma): tas izšķir tikai neizšķirto braucēju secību, tajā diskvalificēts braucējs ieņem grupas pēdējo vietu. Mazākais starta numurs sāk trasē A; mazo finālu brauc pirms fināla.',
  // Nur, solange PARALLEL_ANNAHMEN.finalsZusammen gilt (21.11.2026): sonst stimmte der Satz nicht.
  'parallel.rounds.assumptionFinals': '“Visas klases tālāk” pēc pusfināla fiksē mazo finālu un finālu kopā (abi izriet no tā paša pusfināla).',
  'parallel.rounds.none': 'Kārtas pēc priekšsacīkstēm ir pieejamas tikai tad, kad priekšsacīkšu starta secība ir fiksēta (“Fiksēt mijkārtojumu”).',
  'parallel.rounds.state.leer': 'fiksēts, vēl nekas nav ievadīts',
  'parallel.rounds.state.laeuft': 'tiek ievadīts',
  'parallel.rounds.state.fertig': 'pabeigts',
  'parallel.rounds.staleShort': 'vairs neatbilst iepriekšējiem rezultātiem',
  // In den Hinweisen der Listen und der Druckdatei: Solange der Plan nicht passt, gibt es kein Gesamtergebnis.
  'parallel.rounds.staleHint': 'starta secība vairs neatbilst iepriekšējiem rezultātiem: dzēst un fiksēt no jauna',
  'parallel.rounds.stale':
    'Šīs klases fiksētā starta secība vairs neatbilst iepriekšējās kārtas rezultātiem (piemēram, pēc protesta vai izlabotas ievades). Tā paliek tāda, kāda izdrukāta, un netiek mainīta automātiski. Lai to izveidotu no jauna: dzēsiet kārtu un fiksējiet to vēlreiz – tad kārtas sarakstus izdrukājiet vēlreiz. Līdz tam klasei nav paralēlā slaloma kopvērtējuma un individuālā vērtējuma.',
  // „Qualified“ steht in Anführung, wo die Oberfläche auf die (unter UIM englische) Wertungsliste zeigt (SP-01).
  'parallel.rounds.rerun':
    'Neizšķirts starp {numbers} vietā, kur nākamās kārtas izveidei vajadzīgs lēmums, – arī labākais atsevišķais mēģinājums viņus nešķir. Viņiem abi mēģinājumi jābrauc vēlreiz; pēc tam vērā ņem tikai papildbrauciena laiku (noteikums 960, 5.2.6. punkts). Līdz tam kārtas rezultātos neviens nav atzīmēts kā kvalificējies (“Qualified”), pusfinālā – neviens finālam; priekšsacīkstēs vietām aiz neizšķirtajiem braucējiem jau ir savi UIM punkti – papildbraucienā diskvalificēts braucējs ieņem grupas pēdējo vietu.',
  'parallel.rounds.next': 'Tālāk: {round} – pāri: {pairs}',
  'parallel.rounds.fix': 'Fiksēt: {round}',
  // „Alle Klassen weiter“ (Wunsch des Nutzers vom 19.11.2026): die nächste Runde aller Klassen in einem Schritt.
  'parallel.rounds.all': 'Visas klases tālāk – fiksēt: {rounds}',
  'parallel.rounds.allHint': 'Vienā solī fiksē nākamo kārtu šīm klasēm: {classes}. Kārtu brauc mijkārtoti kā priekšsacīkstes: mazās un lielās laivas mijas.',
  // Zusatz zu allHint, nur wenn „Alle Klassen weiter“ gerade beide Finals einer Klasse festschreibt (21.11.2026).
  'parallel.rounds.allFinals': 'Pēc pusfināla – mazais fināls un fināls kopā.',
  'parallel.rounds.allStay': 'Pagaidām paliek savā vietā šīs klases: {classes}',
  'parallel.rounds.stay.laeuft': '{class} ({round} – kārta vēl nav pabeigta)',
  'parallel.rounds.stay.rerun': '{class} (vispirms {round}, fiksē katrai klasei atsevišķi)',
  'parallel.rounds.stay.veraltet': '{class} ({round} – vairs neatbilst iepriekšējiem rezultātiem)',
  'parallel.rounds.release': 'Dzēst: {round} …',
  'parallel.rounds.waiting': '{round}: turpināt var tikai tad, kad katrs braucējs ir braucis abus mēģinājumus vai ir diskvalificēts. Datus ievada sadaļā',
  'parallel.rounds.done': 'Visas kārtas aizvadītas – paralēlā slaloma kopvērtējums ir noteikts:',
  'parallel.rounds.heat': 'Klase',
  'parallel.rounds.head': 'Starta secība · starti: {n} (pārus atdala līnija)',
  'parallel.rounds.planHint': 'Fiksēts un mijkārtots kā priekšsacīkstes: mazās un lielās laivas mijas, klases tādā secībā kā priekšsacīkstēs – tā starti ir redzami tiesnešu protokolos. Katrs pāris savus abus mēģinājumus brauc tajā pašā blokā, 2. mēģinājumā ar samainītām trasēm un laivām. Tiklīdz kārtas saraksti ir izdrukāti, kārtā ir kaut kas ievadīts vai tā norisē ir sākta, vēlāk fiksētu klasi pievieno tikai beigās.',
  'parallel.rounds.printed': '{round}: saraksti izdrukāti {time} – kārtas secība paliek; vēlāk fiksētu klasi pievieno tikai beigās.',
  'parallel.rounds.printedShort': 'saraksti izdrukāti',
  'parallel.rounds.unprint': 'Atbrīvot drukas fiksāciju …',
  'parallel.rounds.unprint.heading': '{round}: vai atbrīvot drukas fiksāciju?',
  'parallel.rounds.unprint.text': 'Kārtas “{round}” saraksti tad vairs netiek uzskatīti par izdrukātiem. Ja pēc tam kāda klase tiek fiksēta vai dzēsta, kārta tiek sakārtota no jauna (mazās un lielās laivas mijas), un tās saraksti un pavadlapas jāizdrukā vēlreiz. Ja kārtā jau ir ievadītas vērtības vai tā norisē ir sākta, tās secība tik un tā paliek fiksēta.',
  'parallel.rounds.unprint.confirm': 'Atbrīvot drukas fiksāciju',
  'parallel.rounds.reorder.heading': 'Vai sakārtot no jauna: {rounds}?',
  'parallel.rounds.reorder.text': 'Šajā kārtā jau ir citu klašu starti. Ar jauno klasi tā tiek mijkārtota no jauna (mazās un lielās laivas mijas) – pārējo klašu starti pārvietojas. Jau izdrukātie šīs kārtas saraksti un pavadlapas tad vairs neatbilst, un tie jāizdrukā vēlreiz.',
  'parallel.rounds.reorder.confirm': 'Fiksēt un sakārtot no jauna',
  'parallel.rounds.release.heading': 'Vai dzēst kārtu “{round}” (klase: {class})?',
  'parallel.rounds.release.text': 'Klases starti tiek izņemti no šīs kārtas starta secības; citu klašu starti paliek, taču sarakstos pārvietojas uz augšu (kamēr kārtā nekas nav ievadīts, tā tiek mijkārtota no jauna). Jau izdrukātie kārtas saraksti un pavadlapas tad vairs neatbilst.',
  // Aktives Verb („pazudīs“) – gleich in Einzahl und Mehrzahl; zero im Genitiv Plural (Glossar lv satzbau).
  'parallel.rounds.release.values':
    'Dzēšot pazudīs {n} ievadīto vērtību (laiki, kļūdas, diskvalifikācijas un atzīmes “ievadīts”; skartie klases braucēji šajā kārtā: {starter}). Atgūt tās var tikai no vēstures. | Dzēšot pazudīs {n} ievadītā vērtība (laiki, kļūdas, diskvalifikācijas un atzīmes “ievadīts”; skartie klases braucēji šajā kārtā: {starter}). Atgūt to var tikai no vēstures. | Dzēšot pazudīs {n} ievadītās vērtības (laiki, kļūdas, diskvalifikācijas un atzīmes “ievadīts”; skartie klases braucēji šajā kārtā: {starter}). Atgūt tās var tikai no vēstures.',
  'parallel.rounds.release.confirm': 'Dzēst kārtu',
  'parallel.rounds.release.confirmValues': 'Dzēst kārtu un {n} vērtību | Dzēst kārtu un {n} vērtību | Dzēst kārtu un {n} vērtības',
  'parallel.stage.title': 'Kopvērtējums',
  'parallel.stage.open': 'Paralēlā slaloma kopvērtējuma vēl nav: {classes}. Tas rodas, tiklīdz klase ir aizvadījusi visas savas kārtas; kārtas fiksē sadaļā',
  'parallel.stage.done': 'Paralēlā slaloma kopvērtējums ir noteikts klasēm: {classes}. 1. un 2. vieta no fināla, 3. un 4. – no mazā fināla, sākot ar 5. vietu – no priekšsacīkstēm.',
  'parallel.results.toFinal': 'Fināls 1–2',
  'parallel.results.toFinal34': 'Mazais fināls',
  'parallel.results.rerunNote': 'Vieta izšķirta papildbraucienā (5.2.6. punkts): neizšķirts saglabājās vietā, kur bija vajadzīgs lēmums, – pēc papildbrauciena vērā ņem tikai tā laiku.',
  'parallel.results.deadHeatSemi': '{class}, pusfināls: neizšķirts starp {numbers} uz robežas starp finālu un mazo finālu (3. un 4. vieta) – arī labākais atsevišķais mēģinājums viņus nešķir. Par 1. un 2. vietu brauc tikai {n}: šiem braucējiem abi mēģinājumi jābrauc vēlreiz, un vērā ņem tikai papildbrauciena laiku (noteikums 960, 5.2.6. punkts); viņi saglabā vietas, par kurām bija neizšķirts. Kamēr papildbrauciens nav aizvadīts, sarakstā NEVIENAM klases braucējam nav norādīts, kurā finālā viņš brauc. Papildbraucienu fiksē sadaļā',
  'parallel.fixed': 'Fiksēts – šis plāns vairs netiek pārrēķināts.',
  'parallel.live': 'Vēl atvērts – plāns seko braucēju sastāvam, līdz mijkārtojums tiek fiksēts.',
  'parallel.warn.unplaced': 'Nav fiksētajā plānā: {names}. Lai viņus iekļautu, atbrīvojiet mijkārtojumu un fiksējiet to no jauna.',
  'parallel.warn.missing': 'Fiksētā plāna braucēji, kuru vairs nav: {n} – viņu vietā ir Dummy; ja nav abu pāra braucēju, starts nenotiek. Pārējo braucēju vietas paliek.',
  'parallel.warn.boat': 'Klase mainīta pēc fiksēšanas: {names}. Pāris un laivas tips vairs neatbilst; atbrīvojiet mijkārtojumu un fiksējiet to no jauna.',
  'parallel.attempt': 'Mēģinājums',
  'parallel.smallBoats': 'Mazās laivas:',
  'parallel.largeBoats': 'Lielās laivas:',
  // „Dummy“ bleibt auch in der Mehrzahl unverändert und ungebeugt (Glossar lv stil.unuebersetzt, wie „Dolphin“).
  'parallel.plusDummy': '{starters} + {n} Dummy | {starters} + {n} Dummy | {starters} + {n} Dummy',
  'parallel.stats': 'Starti: {starts} · pāri: {pairs} · bloki: {blocks}',
  'parallel.empty': 'Paralēlajam slalomam nav braucēju – to brauc tikai līdz 5. klasei.',
  'parallel.head': 'Starta secība · starti: {n} (četru braucēju blokus atdala līnija)',
  'parallel.boat': 'Laiva',
  'parallel.parcoursA': 'Trase A',
  'parallel.parcoursB': 'Trase B',
  'parallel.cancelled': 'nenotiek – abu šī starta braucēju vairs nav',
  'parallel.swapTitle': '2. mēģinājums – trases un laivas samainītas',
  'parallel.dummy': 'Dummy',
  'parallel.dummyNote': 'netiek vērtēts · {boat}',
  // Die drei Listen je Racecourse: Zeit, Steg, Fahrweg – der Fahrweg heißt hier „maršruts“ (course), die Bahn „trase“.
  'parallel.lists.hint':
    'Katrā kārtā seši protokoli: katrai trasei A un B laiks, pontons un maršruts. Rindas ir fiksētās starta secības starti tās secībā, visām klasēm kopā; rinda n visos sešos protokolos ir viens un tas pats starts. Dummy ir redzams kā šrafēta rinda bez ievades, tāpat arī starts, kas nenotiek.',
  'parallel.lists.needPlan': 'Paralēlā slaloma protokoli ir pieejami tikai tad, kad tā starta secība ir fiksēta (“Fiksēt mijkārtojumu”) – citādi uz papīra būtu cita secība nekā tā, kurā vēlāk brauks:',
  'parallel.lists.round': 'Kārta',
  'parallel.lists.racecourse': 'Trase',
  'parallel.lists.pages': 'Katrs protokols tiek sadalīts atsevišķi, uz iespējami mazāk lappusēm, un starti tiek vienmērīgi sadalīti pa tām (bez gandrīz tukšas pēdējās lappuses): laika protokolā vienā lappusē ietilpst vairāk startu nekā tās pašas trases pontona un maršruta protokolā. Lappuse beidzas tikai bloka beigās. Kuras rindas pieder kopā, norāda kolonna “Start”. Tukšu rindu nav – papildpieteikums tiek iekļauts ar jaunu starta secību.',
  'parallel.runsheet.hint': 'Katrā kārtā divas pavadlapas, viena katrai trasei, ar rūtiņu katrai izdrukātajai tās trīs protokolu lappusei – tā palīdz savākt pareizās lappuses un turēt tās kopā. Tās QR kods datu ievadē atver tikai šīs trases protokolus. Vērtēšanas soļi ir tikai trases A pavadlapā. Pēc kārtas protokolu kaudzes nonāk vērtēšanā.',
  'parallel.attempt.1': '1. mēģinājums',
  'parallel.attempt.2': '2. mēģinājums',
  'parallel.results.hint':
    'Katrai kārtai un klasei mēģinājumu saraksts (divas tabulas, ar soda sekundēm katrā maršruta vietā) un kārtas rezultāti, kas tiek nepārtraukti aprēķināti no ievadītajām vērtībām, – un paralēlā slaloma kopvērtējums, tiklīdz klase ir aizvadījusi visas kārtas. Tiek drukāts tas, ko rāda izvēle.',
  'parallel.results.needPlan': 'Paralēlā slaloma rezultāti ir pieejami tikai tad, kad tā starta secība ir fiksēta (“Fiksēt mijkārtojumu”) – tikai starta secībā redzams, kurš kurā mēģinājumā brauc kurā trasē:',
  'parallel.results.empty':
    'Paralēlajam slalomam vēl nekas nav ievadīts. Datus ievada sadaļā',
  'parallel.results.attempts': 'Mēģinājumi',
  'parallel.results.result': 'Rezultāti',
  'parallel.results.combined': 'Kopējais laiks',
  'parallel.results.qualified': 'Kvalificējās',
  'parallel.results.continued': '{title} (turpinājums)',
  'parallel.results.view': 'Mēģinājumu skats',
  'parallel.results.view.attempt': 'pēc mēģinājuma',
  'parallel.results.view.racecourse': 'pēc trases',
  'parallel.results.viewNote':
    'Skats sadala mēģinājumu sarakstu daļās “1. mēģinājums” un “2. mēģinājums” (ar kolonnu “Trase”) vai “Trase A” un “Trase B” (ar kolonnu “Mēģinājums”). Vērtības, vietas un saraksta laika zīmogs abos ir vienādi.',
  'parallel.results.scope.alles': 'mēģinājumi un rezultāti',
  'parallel.results.scope.attempts': 'tikai mēģinājumi',
  'parallel.results.scope.result': 'tikai rezultāti',
  'parallel.results.order': 'Secība',
  // „Qualified“ steht in Anführung, wo die Oberfläche auf die (unter UIM englische) Wertungsliste zeigt (SP-01).
  'parallel.results.rules':
    'Katras kārtas vērtēšana: tiek summēti abu mēģinājumu laiki ar soda sekundēm; nekas netiek atmests. Braucējs, kas vēl nav braucis kādu mēģinājumu, ir redzams 1. vietā bez rezultāta. Priekšsacīkstes: diskvalificēts mēģinājums (arī X “Nestartēja”) diskvalificē braucēju visā paralēlajā slalomā – kopīga pēdējā vieta bez punktiem; kad klase ir pabeigta, labākie {n} ir kvalificējušies (“Qualified”), un visiem aiz viņiem ir norādīti viņu vietas UIM punkti. Pusfināls, mazais fināls un fināls: diskvalificēts braucējs kārtā ieņem pēdējo vietu un saglabā šīs vietas punktus. 1. un 2. vietas punkti ir norādīti fināla rezultātos, 3. un 4. vietas – mazā fināla rezultātos, visi – kopvērtējumā.',
  'parallel.results.tie': 'Ja abu mēģinājumu laiku summa (ar sodiem) ir vienāda, augstākā vietā ir braucējs, kuram ir labāks atsevišķā mēģinājuma laiks (ar sodiem).',
  'parallel.results.deadHeat': '{class}, priekšsacīkstes: neizšķirts starp {numbers} uz robežas, kas nosaka iekļūšanu tālāk, – arī labākais atsevišķais mēģinājums viņus nešķir. Pusfinālā un finālos brauc tikai labākie {n}: šiem braucējiem abi mēģinājumi jābrauc vēlreiz, un vērā ņem tikai papildbrauciena laiku (noteikums 960, 5.2.6. punkts); viņi saglabā vietas, par kurām bija neizšķirts. Papildbraucienā diskvalificēts braucējs ieņem grupas pēdējo vietu. Kamēr papildbrauciens nav aizvadīts, VISĀ klasē neviens nav kvalificējies (“Qualified”), un braucējiem pirms grupas vēl nav UIM punktu (vietas aiz tās vairs nemainās, un tām punkti jau ir); šīs klases virzība tālāk ir bloķēta, papildbraucienu fiksē sadaļā',
  'parallel.results.open': 'Vēl nav pabeigts: {classes}. “Qualified” (kvalificējās) un punkti parādās tikai tad, kad katrs klases braucējs ir braucis abus mēģinājumus vai ir diskvalificēts.',
  'parallel.results.decided': 'Pabeigts – klasēs ir noteikti braucēji, kas iekļūst tālāk: {classes}.',
  'parallel.results.team': 'Tiklīdz paralēlajam slalomam ir kaut kas ievadīts, komandu vērtējums pēc UIM punktiem ņem vērā manevrēšanas un paralēlā slaloma punktus. Katras klases individuālais vērtējums ir sadaļā “Individuālais vērtējums” (izvēle augšā), tiklīdz klases disciplīnas ir pabeigtas.',
  'parallel.plan.kept': 'Šim plānam ir ievadītas vērtības. Tāpēc tas paliek fiksēts, arī ja mijkārtojums ir atbrīvots, un augšējos slēdžus nevar mainīt – citādi papīrs, datu ievade un plāns vairs nesakristu. Tas tiek atcelts tikai ar “Dzēst visas ievadītās vērtības” (Sacensības → Parauga dati), nevis jau tad, kad tiek iztukšots pēdējais atsevišķais lauks.',
} satisfies Record<keyof typeof de, string>
