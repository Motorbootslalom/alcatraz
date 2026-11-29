import type de from '../de/parallel'

/** Ungarisch zu de/parallel.ts – genau dieselben Schlüssel. */
export default {
  'parallel.title': 'Párhuzamos szlalom',
  'parallel.hint':
    'Két párhuzamos versenypálya (A és B). Minden rajtnál két, azonos kategóriájú versenyző versenyez egymás ellen időre (960. szabály, 4.4. pont). Az 5-ös kategóriáig rendezik. A párok kategóriánként a rajtsorrend szerint alakulnak; ha egy kategóriában páratlan számú versenyző van, az utolsóval egy dummy fut (nem értékelt) – vagy szigorú kategóriaelválasztás nélkül a következő kategória első versenyzője ugyanabban a csónaktípusban (ezt az esetet a szabályzat nem rendezi). Minden pár kétszer versenyez: a korábbi rajt az 1. kísérlet, a 2. kísérletben a versenypályák és a csónakok felcserélődnek. A csónaktípusok váltakoznak – egy blokk négy versenyzőből áll.',
  'parallel.strict': 'Szigorú kategóriaelválasztás (csak azonos kategóriájú párok)',
  'parallel.strictTitle':
    'Be (alapérték, 960. szabály 4.4. pont): párok csak egy kategórián belül, minden páratlan létszámú kategóriához egy dummy. Ki: az ilyen kategória megmaradt versenyzője a következő kategória első versenyzője ellen versenyez ugyanabban a csónaktípusban; dummy csak akkor van, ha egy csónaktípusban páratlan a versenyzők száma.',
  'parallel.orderByStartNr': 'Kategóriák a legkisebb rajtszámuk sorrendjében',
  'parallel.orderByStartNrTitle':
    'Egy csónaktípus kategóriáit a kötött sorrend helyett a legkisebb rajtszámuk szerint rendezi – pl. ha a manőverezés a 3-as kategóriával kezdődik. A kategóriák együtt maradnak. Klasszikus rajtszámokhoz készült (1, 2, 3 …): kategóriánkénti számoknál (E01, 101 …) a számjegyek a betűk elé kerülnek, így a Dolphin az 1-es, 2-es és 3-as kategória után futna.',
  // Rundennamen stehen auch auf den WKR-Bögen (config/sprache.ts bogenTexte, A-11). Re-run = „újrafutás“ (nach
  // Gleichstand), die Wiederholung nach Ausfall heißt „ismétlés“ (repeat) – nie vertauschen (Glossar hu).
  'parallel.round.pre': 'Előfutam',
  'parallel.round.semi': 'Elődöntő',
  'parallel.round.small': 'Kisdöntő',
  'parallel.round.final': 'Döntő',
  'parallel.round.rerun': 'Újrafutás',
  'parallel.round.rerunOf': '{round} – újrafutás',
  'parallel.round.rerunOfN': '{round} – {n}. újrafutás',
  'parallel.startlist.title': 'Rajtsorrend',
  // Spaltenkopf wie auf den Bögen: „Start“ bleibt (Glossar hu, start.kurz; A-22).
  'parallel.startlist.start': 'Start',
  'parallel.startlist.cancelled': 'elmarad',
  'parallel.rounds.title': 'Elődöntő, kisdöntő, döntő és újrafutás',
  'parallel.rounds.hint':
    'Kategóriánként (960. szabály, 4.4. pont): az előfutam négy legjobb versenyzője jut az elődöntőbe, a párok rajtszám szerint alakulnak; mind a négyük helyezését együtt állapítják meg a két kísérlet összeadott ideje alapján. Az 1. és a 2. a döntőben, a 3. és a 4. a kisdöntőben (3. és 4. hely) versenyez – két önálló forduló, mindegyik saját rajtsorrenddel, listákkal, kísérőlapokkal és eredményekkel; elsőként a kisdöntőt rendezik. Ha ott marad holtverseny, ahol a következő forduló összeállításához döntés szükséges, az érintett versenyzők újrafutásban teljesítik újra mindkét kísérletet (5.2.6. pont). Minden fordulót kategóriánként kézzel kell zárolni, amint az előző forduló teljesen rögzítve van – ekkor jönnek létre a listái, a kísérőlapjai és az adatrögzítése. Az elődöntő után a kisdöntő és a döntő egyszerre esedékes, mindkettő saját gombbal.',
  'parallel.rounds.assumptions':
    'Feltételezések, amelyeket a 960. szabály nem rendez (szervezés): ha az előfutamban 3 versenyző kap helyezést, az elődöntőt egy dummyval rendezik, a harmadik ekkor a 3. helyen áll, a kategóriában nincs kisdöntő; 2 helyezett versenyzőnél egyből a döntőt rendezik; 1 helyezett versenyzőnél az előfutam 1. helye érvényes. Aki az elődöntőben, a kisdöntőben vagy a döntőben kizárást kap, a forduló utolsó helyezését kapja (elődöntő: 4. hely, kisdöntő: 4. hely, döntő: 2. hely), és megtartja az ahhoz tartozó pontokat; két kizárt versenyző osztozik a helyen. Ugyanígy az újrafutásban (az előfutamnál a felhasználó döntése szerint): az csak az azonos eredményűek sorrendjéről dönt, aki benne kizárást kap, a csoporton belül a hátsó helyezést kapja. A kisebb rajtszámú versenyző az A-versenypályán kezd; a kisdöntőt a döntő előtt rendezik.',
  // Nur, solange PARALLEL_ANNAHMEN.finalsZusammen gilt (21.11.2026): sonst stimmte der Satz nicht.
  'parallel.rounds.assumptionFinals': 'Az „Összes kategória tovább” az elődöntő után a kisdöntőt és a döntőt együtt zárolja (mindkettő ugyanabból az elődöntőből következik).',
  'parallel.rounds.none': 'Az előfutam utáni fordulók csak akkor jönnek létre, ha az előfutam rajtsorrendje zárolva van („Összefésülés zárolása”).',
  'parallel.rounds.state.leer': 'zárolva, még semmi sincs rögzítve',
  'parallel.rounds.state.laeuft': 'rögzítés folyamatban',
  'parallel.rounds.state.fertig': 'teljes',
  'parallel.rounds.staleShort': 'már nem illik az előző eredményekhez',
  // In den Hinweisen der Listen und der Druckdatei: Solange der Plan nicht passt, gibt es kein Gesamtergebnis.
  'parallel.rounds.staleHint': 'a rajtsorrend már nem illik az előző eredményekhez: törlés és új zárolás',
  'parallel.rounds.stale':
    'Ennek a kategóriának egy zárolt rajtsorrendje már nem illik az előző forduló eredményeihez (például egy óvás vagy egy javított bejegyzés után). Úgy marad, ahogy kinyomtatták, és nem változik automatikusan. Ha új rajtsorrend kell: törölje a fordulót, és zárolja újra – ezután nyomtassa ki újra a forduló listáit. Addig a kategóriának nincs összesített eredménye a párhuzamos szlalomban, és nincs egyéni versenye.',
  // „Qualified“ steht in Anführung, wo die Oberfläche auf die (unter UIM englische) Wertungsliste zeigt (SP-01).
  'parallel.rounds.rerun':
    'Holtverseny a következő versenyzők között: {numbers} – ott, ahol a következő forduló összeállításához döntés szükséges; a jobb egyedi kísérlet sem választja el őket. Mindkét kísérletet újrafutásban kell teljesíteniük; ezután csak az újrafutás ideje számít (960. szabály, 5.2.6. pont). Addig a forduló eredményében senki sincs továbbjutottként („Qualified”) jelölve (az elődöntőben a döntőbe sem); az előfutamban az azonos eredményűek mögötti helyek már megkapták UIM-pontjaikat – aki az újrafutásban kizárást kap, a csoporton belül a hátsó helyezést kapja.',
  'parallel.rounds.next': 'Következő: {round} – {pairs}',
  'parallel.rounds.fix': '{round} zárolása',
  // „Alle Klassen weiter“ (Wunsch des Nutzers vom 19.11.2026): die nächste Runde aller Klassen in einem Schritt.
  'parallel.rounds.all': 'Összes kategória tovább: {rounds} zárolása',
  'parallel.rounds.allHint': 'Egy lépésben zárolja a következő fordulót ezekben a kategóriákban: {classes}. A forduló az előfutamhoz hasonlóan összefésülve fut: kis és nagy csónakok váltakozva.',
  // Zusatz zu allHint, nur wenn „Alle Klassen weiter“ gerade beide Finals einer Klasse festschreibt (21.11.2026).
  'parallel.rounds.allFinals': 'Az elődöntő után a kisdöntő és a döntő együtt.',
  'parallel.rounds.allStay': 'Egyelőre maradnak, ahol vannak: {classes}',
  'parallel.rounds.stay.laeuft': '{class} ({round} még nem teljes)',
  'parallel.rounds.stay.rerun': '{class} (előbb {round}, kategóriánként zárolandó)',
  'parallel.rounds.stay.veraltet': '{class} ({round} már nem illik az előző eredményekhez)',
  'parallel.rounds.release': '{round} törlése …',
  // Dahinter steht ein Verweis auf „Adatrögzítés“ – darum endet der Satz mit dem Doppelpunkt.
  'parallel.rounds.waiting': '{round}: csak akkor folytatódik, ha minden versenyző teljesítette mindkét kísérletet, vagy kizárták. Rögzítés itt:',
  'parallel.rounds.done': 'Minden forduló lezajlott – a párhuzamos szlalom összesített eredménye végleges:',
  'parallel.rounds.heat': 'Kategória',
  'parallel.rounds.head': 'Rajtsorrend · {n} rajt (a párokat vonal választja el)',
  'parallel.rounds.planHint': 'Zárolva és összefésülve az előfutamhoz hasonlóan: kis és nagy csónakok váltakozva, a kategóriák az előfutambeli sorrendjükben – így szerepelnek a rajtok a versenybírók listáin. Minden pár ugyanabban a blokkban teljesíti két kísérletét, a 2. kísérletben felcserélt versenypályákkal és csónakokkal. Ha a forduló listáit már kinyomtatták, ha már van benne rögzített adat, vagy ha a lebonyolításban már elkezdődött, egy később zárolt kategória csak a végére kerül.',
  'parallel.rounds.printed': '{round}: listák kinyomtatva ({time}) – a forduló sorrendje marad; egy később zárolt kategória csak a végére kerül.',
  'parallel.rounds.printedShort': 'listák kinyomtatva',
  'parallel.rounds.unprint': 'Nyomtatási zárolás feloldása …',
  'parallel.rounds.unprint.heading': 'Nyomtatási zárolás feloldása – {round}?',
  'parallel.rounds.unprint.text': 'A forduló ({round}) listái ezután már nem számítanak kinyomtatottnak. Ha ezt követően egy kategóriát zárolnak vagy törölnek, a forduló sorrendje újraképződik (kis és nagy csónak váltakozva), és a listáit és kísérőlapjait újra ki kell nyomtatni. Ha a fordulóban már vannak rögzített értékek, vagy a lebonyolításban már elkezdődött, a sorrendje mindenképp változatlan marad.',
  'parallel.rounds.unprint.confirm': 'Nyomtatási zárolás feloldása',
  'parallel.rounds.reorder.heading': 'Újrarendezés – {rounds}?',
  'parallel.rounds.reorder.text': 'Ebben a fordulóban már más kategóriák rajtjai is szerepelnek. Az új kategóriával újra összefésülődik (kis és nagy csónak váltakozva) – a többi kategória rajtjai elmozdulnak. A forduló már kinyomtatott listái és kísérőlapjai ezután nem egyeznek, és újra ki kell nyomtatni őket.',
  'parallel.rounds.reorder.confirm': 'Zárolás és újrarendezés',
  // {class} bringt sein Nomen mit („3 kategória“) – darum der Gedankenstrich (Glossar hu, stil.probebilder 4).
  'parallel.rounds.release.heading': '{round} törlése – {class}?',
  'parallel.rounds.release.text': 'A kategória rajtjai kikerülnek a forduló rajtsorrendjéből; a többi kategória rajtjai megmaradnak, de a listákon feljebb lépnek (amíg a fordulóban nincs semmi rögzítve, újra összefésülődik). A forduló már kinyomtatott listái és kísérőlapjai ezután nem egyeznek.',
  'parallel.rounds.release.values':
    '{n} rögzített érték elvész (a kategória {starter} versenyzőjének időeredményei, hibái, kizárásai és „rögzítve” jelölései ebben a fordulóban). Csak az előzményeken keresztül állítható vissza. | {n} rögzített érték elvész (a kategória {starter} versenyzőjének időeredményei, hibái, kizárásai és „rögzítve” jelölései ebben a fordulóban). Csak az előzményeken keresztül állíthatók vissza.',
  'parallel.rounds.release.confirm': 'Forduló törlése',
  'parallel.rounds.release.confirmValues': 'Forduló és {n} érték törlése | Forduló és {n} érték törlése',
  'parallel.stage.title': 'Összesített eredmények',
  'parallel.stage.open': 'A párhuzamos szlalomnak még nincs összesített eredménye: {classes}. Akkor jön létre, amikor a kategória minden fordulóját lefutotta; a fordulók zárolása itt:',
  'parallel.stage.done': 'A párhuzamos szlalom összesített eredménye végleges: {classes}. Az 1. és 2. hely a döntőből, a 3. és 4. a kisdöntőből, az 5. helytől az előfutamból.',
  'parallel.results.toFinal': 'Döntő 1–2',
  'parallel.results.toFinal34': 'Kisdöntő',
  'parallel.results.rerunNote': 'A helyezést az újrafutás döntötte el (5.2.6. pont): továbbra is holtverseny állt fenn ott, ahol döntés kellett – az újrafutás után csak annak ideje számít.',
  'parallel.results.deadHeatSemi': '{class}, elődöntő: holtverseny a döntő és a kisdöntő (3. és 4. hely) határán a következők között: {numbers} – a jobb egyedi kísérlet sem választja el őket. Az 1. és 2. helyért csak {n} versenyző versenyezhet: ezeknek a versenyzőknek mindkét kísérletet újrafutásban kell teljesíteniük, és csak az újrafutás ideje számít (960. szabály, 5.2.6. pont); közben azokon a helyeken maradnak, amelyeken holtversenyben álltak. Amíg az újrafutás le nem zajlott, a lista a kategória EGYETLEN versenyzőjénél sem mondja meg, melyik döntőben versenyez. Az újrafutás zárolása itt:',
  'parallel.fixed': 'Zárolva – ezt a tervet már nem számolja újra.',
  'parallel.live': 'Még nyitott – a terv követi a versenyzői mezőnyt, amíg az összefésülés nincs zárolva.',
  'parallel.warn.unplaced': 'Nincs benne a zárolt tervben: {names}. A felvételükhöz oldja fel az összefésülés zárolását, és zárolja újra.',
  'parallel.warn.missing': 'A zárolt terv már nem létező versenyzői: {n} – helyükre egy dummy kerül; ha egy pár mindkét versenyzője hiányzik, a rajt elmarad. A többi pozíció marad.',
  'parallel.warn.boat': 'Kategória módosítva a zárolás után: {names}. A pár és a csónaktípus már nem egyezik; oldja fel az összefésülés zárolását, és zárolja újra.',
  'parallel.attempt': 'Kísérlet',
  'parallel.smallBoats': 'Kis csónakok:',
  'parallel.largeBoats': 'Nagy csónakok:',
  // „dummy“ bleibt unübersetzt (Glossar); nach einer Zahl steht es im Ungarischen ohnehin in der Einzahl.
  'parallel.plusDummy': '{starters} + {n} dummy | {starters} + {n} dummy',
  'parallel.stats': '{starts} rajt · {pairs} pár · {blocks} blokk',
  'parallel.empty': 'Nincs versenyző a párhuzamos szlalomhoz – csak az 5-ös kategóriáig rendezik.',
  'parallel.head': 'Rajtsorrend · {n} rajt (a négy versenyzőből álló blokkokat vonal választja el)',
  'parallel.boat': 'Csónak',
  // Buchstaben-Kennung mit Bindestrich („A-versenypálya“), sonst läse sich „A versenypálya“ als „die Rennbahn“ (Glossar hu).
  'parallel.parcoursA': 'A-versenypálya',
  'parallel.parcoursB': 'B-versenypálya',
  'parallel.cancelled': 'elmarad – e rajt mindkét versenyzője már nem létezik',
  'parallel.swapTitle': '2. kísérlet – versenypályák és csónakok felcserélve',
  'parallel.dummy': 'Dummy',
  'parallel.dummyNote': 'nem értékelt · {boat}',
  // Die drei Listen je Racecourse: Zeit, Steg, Fahrweg – der Fahrweg heißt „pálya“ (course), die Bahn „versenypálya“
  // (racecourse); Glossar hu.
  'parallel.lists.hint':
    'Fordulónként hat lap: az A és a B versenypályához egyaránt idő, stég és pálya. A sorok a zárolt rajtsorrend rajtjai, az összes kategórián át; az n. sor mind a hat lapon ugyanaz a rajt. A dummy bejegyzés nélküli, sraffozott sorként jelenik meg, ugyanúgy, mint egy elmaradó rajt.',
  'parallel.lists.needPlan': 'A párhuzamos szlalom lapjai csak akkor jönnek létre, ha a rajtsorrendje zárolva van („Összefésülés zárolása”) – különben a papíron más sorrend állna, mint amelyet később lefutnak:',
  'parallel.lists.round': 'Forduló',
  'parallel.lists.racecourse': 'Versenypálya',
  // Englisch „than pontoon and racecourse“, gemeint ist wie im Deutschen „als Steg und Fahrweg“ derselben Bahn.
  'parallel.lists.pages': 'Minden lapot külön oszt fel, a lehető legkevesebb oldalra, és a rajtokat egyenletesen osztja el rajtuk (nincs majdnem üres utolsó oldal): az időlap oldalanként több rajtot fogad be, mint ugyanazon versenypálya stég- és pályalapja. Oldal csak egy blokk végén ér véget. Hogy mely sorok tartoznak össze, azt a „Start” oszlop mutatja. Üres sorok nincsenek – egy pótnevezés új rajtsorrenddel kerül be.',
  'parallel.runsheet.hint': 'Fordulónként két kísérőlap, versenypályánként egy, három listájának minden kinyomtatott lapjához egy-egy négyzettel – arra szolgál, hogy a megfelelő lapokat összegyűjtsék és együtt tartsák. QR-kódja az adatrögzítésben csak ennek a versenypályának a listáit nyitja meg. Az értékelés lépései csak az A-versenypálya kísérőlapján szerepelnek. A kötegek a forduló után az értékeléshez kerülnek.',
  'parallel.attempt.1': '1. kísérlet',
  'parallel.attempt.2': '2. kísérlet',
  'parallel.results.hint':
    'Fordulónként és kategóriánként a kísérletek listája (két táblázat, amely megmutatja, hol keletkeztek a büntetőmásodpercek) és a forduló eredményei, folyamatosan számolva a bejegyzésekből – valamint a párhuzamos szlalom összesített eredményei, amint egy kategória minden fordulóját lefutotta. Azt nyomtatja ki, amit a kiválasztás mutat.',
  'parallel.results.needPlan': 'A párhuzamos szlalom eredményei csak akkor jönnek létre, ha a rajtsorrendje zárolva van („Összefésülés zárolása”) – csak a rajtsorrendből derül ki, ki melyik kísérletben melyik versenypályán fut:',
  'parallel.results.empty':
    'A párhuzamos szlalomhoz még nincs bejegyzés. Rögzítés itt:',
  'parallel.results.attempts': 'Kísérletek',
  'parallel.results.result': 'Eredmények',
  // Wie individual.col.time (hu/wertung.ts): derselbe englische Text „Combined time“, dasselbe Wort.
  'parallel.results.combined': 'Összesített idő',
  'parallel.results.qualified': 'Továbbjutott',
  'parallel.results.continued': '{title} (folytatás)',
  'parallel.results.view': 'A kísérletek nézete',
  'parallel.results.view.attempt': 'kísérlet szerint',
  'parallel.results.view.racecourse': 'versenypálya szerint',
  'parallel.results.viewNote':
    'A nézet a kísérletek listáját „1. kísérlet” és „2. kísérlet” részre osztja (versenypálya oszloppal), vagy „A-versenypálya” és „B-versenypálya” részre (kísérlet oszloppal). Az értékek, a helyezések és a lista időbélyege mindkettőben azonos.',
  'parallel.results.scope.alles': 'kísérletek és eredmények',
  // Ohne Artikel wie results.scope.* (hu/wertung.ts).
  'parallel.results.scope.attempts': 'csak kísérletek',
  'parallel.results.scope.result': 'csak eredmények',
  'parallel.results.order': 'Sorrend',
  // „Qualified“ steht in Anführung, wo die Oberfläche auf die (unter UIM englische) Wertungsliste zeigt (SP-01).
  'parallel.results.rules':
    'Az egyes fordulók értékelése: a két kísérlet idejét összeadják, a büntetőmásodpercekkel együtt; egyik kísérlet sem marad figyelmen kívül. Aki még nem teljesített egy kísérletet, eredmény nélkül az 1. helyen szerepel. Előfutam: egy kizárással végződött kísérlet (az X „Nem rajtolt” is) az egész párhuzamos szlalomból kizárja a versenyzőt – közös utolsó hely pont nélkül; amint a kategória teljes, a legjobb {n} versenyző továbbjutott („Qualified”), a mögöttük állóknál pedig a helyezésüknek megfelelő UIM-pontok jelennek meg. Elődöntő, kisdöntő és döntő: a kizárt versenyző a forduló utolsó helyezését kapja, és megtartja az ahhoz tartozó pontokat. Az 1. és 2. hely pontjai a döntő eredményeiben, a 3. és 4. hely pontjai a kisdöntő eredményeiben, az összes pedig az összesített eredményekben jelenik meg.',
  'parallel.results.tie': 'Ha a két kísérlet összeadott ideje azonos (büntetésekkel együtt), az a versenyző kerül előbbre a helyezésben, akinek jobb az egyedi kísérleti ideje (büntetésekkel együtt).',
  'parallel.results.deadHeat': '{class}, előfutam: holtverseny a továbbjutás határán a következők között: {numbers} – a jobb egyedi kísérlet sem választja el őket. Az elődöntőben és a döntőkben csak a legjobb {n} versenyző vesz részt: ezeknek a versenyzőknek mindkét kísérletet újrafutásban kell teljesíteniük, és csak az újrafutás ideje számít (960. szabály, 5.2.6. pont); közben azokon a helyeken maradnak, amelyeken holtversenyben álltak. Aki az újrafutásban kizárást kap, a csoporton belül a hátsó helyezést kapja. Amíg az újrafutás le nem zajlott, a kategóriában SENKI sincs továbbjutottként („Qualified”) jelölve, és a csoport előtt állóknak még nincsenek UIM-pontjaik (a mögötte lévő helyek már nem változnak, és megvannak a pontjaik); a kategória továbbjutása le van tiltva, az újrafutás zárolása itt:',
  'parallel.results.open': 'Még nem teljes: {classes}. A továbbjutott („Qualified”) jelölés és a pontok csak akkor jelennek meg, ha a kategóriában minden versenyző teljesítette mindkét kísérletet, vagy kizárták.',
  'parallel.results.decided': 'Teljes, a továbbjutó versenyzők véglegesek: {classes}.',
  'parallel.results.team': 'Amint a párhuzamos szlalomhoz bármi rögzítve van, az UIM-pontok szerinti csapatverseny a manőverezés és a párhuzamos szlalom pontjaival számol. A kategóriánkénti egyéni verseny az „Egyéni verseny” alatt található (fent választható), amint a kategória versenyszámai befejeződtek.',
  'parallel.plan.kept': 'Ehhez a tervhez már rögzítettek értékeket. Ezért zárolva marad akkor is, ha az összefésülés zárolását feloldják, és a fenti kapcsolók nem módosíthatók – különben a papír, az adatrögzítés és a terv már nem egyezne. Csak a „Minden rögzített érték törlése” (Rendezvény → Mintaadatok) szünteti meg, az utolsó egyes mező kiürítése még nem.',
} satisfies Record<keyof typeof de, string>
