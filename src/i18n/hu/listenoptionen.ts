import type de from '../de/listenoptionen'

/** Ungarisch zu de/listenoptionen.ts – genau dieselben Schlüssel. */
export default {
  'wkr.title': 'Versenybírók',
  'wkr.intro':
    'Ki melyik listánál ül – egyszer megadva az összes kategóriára és kísérletre, nem minden listán újra. Minden pályának saját versenybírói vannak; hogy melyik név kerül egy listára, az a lista kategóriájából következik. Az Enter billentyűvel a következő mezőre léphet. A neveket csak itt lehet kezelni; a fentebb, az összeállításnál látható mintanézet a listák fejlécében mutatja őket.',
  'wkr.list': 'Lista',
  'wkr.name': 'Név',
  // Platzhalter im Nominativ, ohne Endung (glossar/hu.yaml stil.platzhalter).
  'wkr.nameFor': 'Név: {list}, {parcours}',
  'wkr.moreLists': 'Nem használt listák, amelyeken még név áll',
  'wkr.noClasses': 'nincs kategória',
  'wkr.notUsed': 'Ennek a pályának egyik kategóriája sem használja ezt a listát.',
  // Dahinter folgt der Verweis auf den Reiter „Összefésülés“.
  'wkr.noParcours': 'Még nincs pálya. A pályák és kategóriáik itt állíthatók be:',
  'wkr.classesNote':
    'A listák a kiválasztott összeállítás listái. Más összeállításnál a nevek megmaradnak azoknál a listáknál, amelyek ott is megvannak. Hogy melyik kategória melyik pályán versenyez, itt állítható be:',
  'wkr.privacyNote': 'A nevek benne vannak a biztonsági mentésben, de a sablonban nem: a sablon nem tartalmaz személyneveket.',
  'wkr.languageFor': 'Lap nyelve: {list}, {parcours}',
  'wkr.languageAll': 'Az összes lap nyelve:',
  'wkr.languageAllApply': 'Alkalmazás',
  'wkr.languageAllSame': 'Minden lap ezen a nyelven áll: {language}.',
  'wkr.languageAllParallel': 'Az összes lap nyelvének beállítása mindkét táblázatra vonatkozik, az A- és a B-versenypályára is.',
  // Sätze ohne Aufzählung genau zweier Sprachen (Plan Sprachen §1.5, 28.11.2026): Das Regelwerk kann mehr anbieten.
  'wkr.languageNote': 'Minden név mellett ott áll a lapja nyelve rövid kódként, kétnyelvű lapnál „+EN” toldással (pl. HU+EN): listánként és pályánként, mert minden pályán külön csoport ül, és az összes kategóriára és kísérletre. Az alapértelmezés a szabályzat nyelve ({language}); a többi lista is ezen a nyelven készül – kivéve a kísérőlapokat és a kódok hirdetményét, ezek nyelve a Beállítások → Listák alatt állítható.',
  'wkr.parallel.title': 'Párhuzamos szlalom: A- és B-versenypálya',
  'wkr.parallel.intro': 'Ki melyik lapnál ül a párhuzamos szlalomban – versenypályánként az idő, a stég és a pálya listája. A lap nyelve a név mellett áll, versenypályánként és listánként – a manőverezéstől külön.',

  'preview.title': 'Így néznek ki a listák',
  'preview.mark': 'Mintanézet',
  'preview.tabs': 'Az összeállítás pozíciói',
  'preview.intro':
    'A kiválasztott összeállítás listái egy kategóriára, pozíciónként egy fül – valódi versenyzők helyett minta-rajtszámokkal. A mintanézet nem kerül nyomtatásra.',
  // Dahinter folgt der Verweis auf „Versenybírók“ (wkr.title) und ein Punkt.
  'preview.names':
    'A fejlécben az a név áll, amelyet a kategória pályáján ehhez a listához beosztottak – itt csak megjelenítésre. Ha senki sincs beosztva, a papírhoz hasonlóan az üres vonal látszik. A nevet csak itt lehet megadni:',
  'preview.class': 'Kategória',
  'preview.rows': 'Mintasorok',
  'preview.sprache': 'Nyelv',
  'preview.sprache.eingeteilt': 'a beosztás szerint',
  'preview.uebung': 'A versenybírók telefonon vagy táblagépen gyakorolhatják a rögzítést – olvassák be a QR-kódot a saját eszközükkel:',
  // „M“ wie „minta“ (Muster).
  'preview.numberPrefix': 'M',
  // Nach einer Zahl steht das Nomen in der Einzahl – beide Formen gleich (glossar/hu.yaml stil.zahlformen).
  'preview.count': '{n} lista | {n} lista',
  'preview.countParallel': '{n} lista (párhuzamos szlalom) | {n} lista (párhuzamos szlalom)',
  'preview.parallelNote':
    'Párhuzamos szlalom: egy előfutam {n} rajttal, minta-rajtszámok blokkokban, mint a nyomtatásban (4 vagy 2 rajt), és egy Dummy-sor a szemléltetéshez. A „Mintasorok” itt a rajtokat számolja, egész párokra felfelé kerekítve (minden pár két kísérletet teljesít). | Párhuzamos szlalom: egy előfutam {n} rajttal, minta-rajtszámok blokkokban, mint a nyomtatásban (4 vagy 2 rajt), és egy Dummy-sor a szemléltetéshez. A „Mintasorok” itt a rajtokat számolja, egész párokra felfelé kerekítve (minden pár két kísérletet teljesít).',
  'preview.parallelNoteEmpty':
    'Párhuzamos szlalom: mintasorok nélkül egy rajt nélküli előfutam listái. Egy mintasortól kezdve megjelennek a blokkok (4 vagy 2 rajt) és a Dummy-sor; a „Mintasorok” itt a rajtokat számolja, egész párokra felfelé kerekítve.',
  // Steht hinter „{n} lista ·“; der Name des Parcours im Nominativ ans Ende.
  'preview.parcours': 'pálya az összefésülés szerint: {parcours}',
  'preview.noParcours': '{class} még egyik pályán sem versenyez – ezért a fejlécben nincs név, és a lapok a szabályzat nyelvén állnak. A pályák kategóriái itt állíthatók be:',
  'preview.noLists': 'Az összeállításban nincs lista ehhez: {class}.',

  'sheet.overflow':
    '⚠ Nem fér el egy A4-es lapon (kb. {n} sorral több): a leírás és az aláírás nyomtatáskor egy további oldalra csúszik – a piros vonal jelzi az oldal végét. | ⚠ Nem fér el egy A4-es lapon (kb. {n} sorral több): a leírás és az aláírás nyomtatáskor egy további oldalra csúszik – a piros vonal jelzi az oldal végét.',
  'sheet.backOverflow':
    '⚠ A leírás magasabb, mint a lapnak felfelé hajtva látható fele, ezért nyomtatáskor levágódik.',

  'listopt.title': 'Listák',
  'listopt.birthdate': 'Születési idő megjelenítése a versenyzőlistákon',
  'listopt.origin': 'Hovatartozás a versenyzőlistákon',
  'listopt.note': 'Az eredménylisták a hovatartozást rövidítésként mutatják, ha van megadva. Rövidítés nélkül a teljes név áll ott.',
  'listopt.language': 'A listák nyelve',
  // Ohne „a(z)“ vor dem Platzhalter (glossar/hu.yaml stil.platzhalter): der Name des Regelwerks in Klammern.
  'listopt.language.rule': 'Minden lista a szabályzat ({rulebook}) nyelvén készül: {language} – a felület nyelvétől függetlenül. Ez vonatkozik a versenyzőlistákra, a súlylistákra, a stégbejáró-listára, az eredménylistákra és – ha nincs más választva – a kódok hirdetményére.',
  'listopt.language.sheets': 'A versenybírói lapok nyelve laponként és pályánként választható – a szabályzat bármely nyelve, angollal kétnyelvűen is:',
  'listopt.language.sheetsFixed': 'A versenybírói lapok is ezen a nyelven készülnek: a szabályzat szövegei csak ezen a nyelven vannak meg.',
  // Sprache des Aushangs der Codes (SP-01, Nutzer 28.11.2026); „a kódok hirdetménye“ für „code notice“ wie lists.kind.codes
  // („Kódok hirdetménye“, listen.ts) – nicht „kifüggesztés“, das ist der Aushang der Ergebnisse (Glossar posting).
  'listopt.codes.sprache': 'A kódok hirdetményének nyelve',
  'listopt.codes.sprache.regelwerk': 'mint a szabályzat ({language})',
  'listopt.codes.sprache.hint': 'A kódok hirdetménye a stégnél függ a versenyzők és a versenybírók számára – kívánság szerint valamely nemzeti nyelven, önállóan vagy angollal együtt, és ugyanígy az eredményfüzetben is. Az eredménylisták, a versenyzőlisták és a súlylisták a szabályzat nyelvén maradnak.',
  'listopt.runsheet.sprache': 'A kísérőlapok nyelve',
  'listopt.runsheet.sprache.oberflaeche': 'mint a felület ({language})',
  'listopt.runsheet.sprache.hint': 'A kísérőlapok az eredmények feldolgozásánál maradnak, nem kerülnek kifüggesztésre: ha nincs más választva, a felület nyelvén nyomtatják őket, ha a szabályzat kínálja, egyébként a szabályzat nyelvén. A szabályzat bármely nyelve választható.',
  'listopt.runsheet': 'A kísérőlapok formája',
  'listopt.runsheet.seite': 'oldalanként egy sor (négyzet elöl)',
  'listopt.runsheet.liste': 'laponként egy sor (négyzetek egymás mellett)',
  'listopt.runsheet.hint': '„Oldalanként egy sor”: minden nyomtatott oldalnak saját sora van, elöl a négyzettel („1. / 3. / 5. kapu – 1. oldal”); sok oldalnál a sorok több oszlopban állnak. A „Laponként egy sor” kevesebb helyet igényel: az oldalak négyzetei egymás mellett állnak, mindegyik mellett az oldalszámmal.',
  'listopt.wkr.title': 'Versenybírói lapok',
  'listopt.wkr.blank': 'Üres sorok kategóriánként',
  'listopt.wkr.blankHint': 'A nyomtatás után nevezett versenyzők a kategóriájuk végén lévő üres sorok egyikét kapják, kézzel kitöltve. Ha egy lap több oldalra terjed, az üres sorok minden oldalon ott vannak.',
  'listopt.wkr.blankPage': 'Üres sorok oldalanként',
  'listopt.wkr.blankPageHint': 'Papírtakarékosság: közös lapokon egy oldal kategóriái osztoznak az üres sorokon. Ezek minden oldal végén egyszer, „Pótnevezések” cím alatt állnak, nem minden kategória után. Ha egymagukban még egy lapba kerülnének, egy kivételével elmaradnak.',
  'listopt.wkr.blankPageHintFolge': 'Közös lapok rajtsorrendben: az üres sorok minden oldal végén állnak, üres kategóriacellával – bármely kategória pótnevezéseihez. Ha egymagukban még egy lapba kerülnének, egy kivételével elmaradnak.',
  'listopt.wkr.blankSingle': 'Üres sorok kategóriánként (csak egy kategóriát tartalmazó lapok)',
  'listopt.wkr.perClass': 'Egyes kategóriáknál eltérően',
  // {name} bringt sein Nomen mit („1 kategória“): davor ein Gedankenstrich (glossar/hu.yaml stil.probebilder).
  'listopt.wkr.blankFor': 'Üres sorok – {name}',
  'listopt.wkr.reset': 'Minden kategóriánál újra {n}',
  'listopt.wkr.back': 'A leírás (büntetések, kizárások, pályarajz) nyomtatása a hátoldalra',
  'listopt.wkr.backHint': 'Így elöl több hely marad a versenyzőknek – nagy leírású összeállításoknál hasznos. Kétoldalas nyomtatás szükséges.',
  'listopt.wkr.clubJoint': 'Papírtakarékosság: egy lista összes kategóriája egy lapon, pályarajz nélkül',
  'listopt.wkr.clubJointHint': 'Egyesületi bajnokságra vonatkozik. Azok az oszlopok, amelyek egy kategóriának nincsenek, a sorában sraffozva vannak. E beállítás nélkül a pályarajzos listák kategóriánként külön maradnak, hogy minden kategória a saját rajzát lássa.',
  // Meisterschaft (DM, UIM): gemeinsame Bögen auf Wunsch, Vorgabe aus (R11-03, 26.11.2026).
  'listopt.wkr.joint': 'Közös lapok: az azonos felépítésű lappal rendelkező kategóriák együtt egy oldalon',
  'listopt.wkr.jointHint': 'Egyébként bajnokságon minden kategóriának saját lapjai vannak. Bekapcsolva az azonos felépítésű lappal rendelkező kategóriák (azonos oszlopok, azonos pályarajz) egy oldalon osztoznak – mint az egyesületi bajnokságon. Azok a listák, amelyeknek rajza kategóriánként eltér, kategóriánként külön maradnak. A kísérőlap ilyenkor minden olyan kategóriára vonatkozik, amely lapokon osztozik, többnyire a teljes pályára és kísérletre. Az értékelés továbbra is kategóriánként történik.',
  'listopt.wkr.jointPaperHint': 'Azok az oszlopok, amelyek egy kategóriának nincsenek, a sorában sraffozva vannak. Pályarajz nélkül a versenybírónak csak a leírás áll rendelkezésére – ha a kategóriák különböző pályákon versenyeznek, hiányzik a kategóriája rajza. E beállítás nélkül a különböző rajzú listák kategóriánként külön maradnak.',
  'listopt.wkr.folge': 'Kategóriák a közös lapokon',
  'listopt.wkr.folge.getrennt': 'külön: kategóriánként egy blokk, fölötte címként a kategória',
  'listopt.wkr.folge.verzahnung': 'az összefésülés szerint: rajtsorrendben vegyesen, a kategória a rajtszám melletti oszlopban',
  'listopt.wkr.folgeHint': 'Minden olyan lapra vonatkozik, amelyen több kategória áll – „Papírtakarékosság” mellett és anélkül is. „Az összefésülés szerint”: a versenybíró fentről lefelé olvassa a lapot, abban a sorrendben, ahogy a csónakok jönnek; a pótnevezések üres sorai minden oldal végén állnak. Az adatrögzítés ugyanezt a sorrendet követi. Az értékelés mindkét esetben kategóriánként történik.',
  'listopt.wkr.rows': 'Versenyzők oldalanként (0 = automatikus)',
  'listopt.wkr.splitFrom': 'Felosztás … versenyzőtől (0 = mindig)',
  'listopt.wkr.rowsHint': 'Automatikus: az alkalmazás megméri, mi fér el egy lapon, és egyenletesen, ötös lépésekben oszt fel (24 versenyző → 15 + 9). Megadott számmal (legalább 5) minden oldalon ennyi versenyző áll. A „Felosztás … versenyzőtől” csak megadott számmal érvényes: csak azokat a kategóriákat osztja fel, amelyekben legalább ennyi versenyző van – 15 és 25 esetén tehát a legalább 25 versenyzős kategóriák oldalanként 15 versenyzőt kapnak, a kisebb kategóriák egy lapon maradnak. Ha egy oldal így nem fér el a lapon, automatikusan felosztja. A kísérőlapok úgy számolják az oldalakat, ahogy nyomtatásra kerülnek.',
  'listopt.wkr.rowsClub': 'Egyesületi bajnokság: több kategória közös lapjaira a megadott szám nem érvényes. Ezeket mindig automatikusan osztja fel, hogy egyik kategória se terjedjen feleslegesen két lapra.',
  'listopt.wkr.rowsJoint': 'Több kategória közös lapjai: rájuk a megadott szám nem érvényes. Mindig automatikusan osztja fel őket, hogy egyik kategória se terjedjen feleslegesen két lapra.',
  'listopt.wkr.rowsParallel': 'Párhuzamos szlalom: minden lapot külön oszt fel, a lehető legkevesebb oldalra, egyenletesen elosztva és csak egy blokk végén (4 vagy 2 rajt). A „Versenyzők oldalanként” és a „Felosztás … versenyzőtől” ott a rajtok oldalankénti felső határa, egész blokkokra lefelé kerekítve.',
  'listopt.wkr.parallelZebra': 'Párhuzamos szlalom: minden második sor szürke',
  'listopt.wkr.parallelZebraHint': 'A versenybírók lapjain és a rajtsorrendeken a párhuzamos szlalomban. A Dummy sora sraffozott marad, és az erős vonal minden blokk végén megmarad.',
  'listopt.wkr.combo': 'Az 5. kapu a versenypályát is figyeli',
  'listopt.wkr.comboHint': 'Egy versenybíró egyetlen lapon („{list}”) figyeli a behajtást az 5. kapuba és a versenypályát; a versenypálya külön lapja elmarad. Ami az 5. kapuhoz már rögzítve van (kizárás, megjegyzés, „rögzítve” pipa, a versenybíró neve), átkerül a közös lapra, kikapcsoláskor pedig vissza. A bóják, a büntetések és az idők így is megmaradnak.',
  'listopt.wkr.extra': 'További lapok',
  'listopt.wkr.extraPreset': '(alapértelmezés: {rulebook})',
  'listopt.wkr.extraHint': 'Lapok, amelyek nincsenek benne magában az összeállításban („{setup}”). Ami itt be van jelölve, azt kinyomtatja, szerepel a „Versenybírók” részben, rögzíti, értékeli és a kísérőlapon számolja, ugyanúgy, mint az összeállítás lapjait. A szabályzat által előírt lapok alapból be vannak jelölve, és a jelölés levehető.',
  'listopt.wkr.sides': 'A bójaoldalak megnevezése',
  'listopt.wkr.sidesHint': 'Így hívják egy kapu két bóját a versenybírói lapokon és az adatrögzítésben. Az eredménylisták mindig R és L betűvel jelölik őket.',
  'listopt.results.title': 'Eredménylisták',
  'listopt.results.hint': 'Két változat van: „Hirdetőtábla” a nyilvános listához és „Belső” a saját használatra. Közvetlenül az eredménylistánál lehet váltani.',
  'listopt.results.names': 'Nevek',
  'listopt.results.names.voll': 'teljes',
  'listopt.results.names.kurz': 'vezetéknév rövidítve (M.)',
  'listopt.results.names.ohne': 'nevek nélkül',
  'listopt.results.internNames': 'Itt a nevek mindig teljes alakban állnak.',

  'listopt.logo.title': 'Logók a listákon',
  'listopt.logo.hint': 'Egy-egy logó balra és jobbra minden nyomtatott lista fejlécében, a versenybírói lapokon és a kísérőlapokon is. Logó nélkül a fejléc változatlan marad. A kép beolvasáskor kicsinyítésre kerül, és benne van a biztonsági mentésben és a sablonban.',
  'listopt.logo.links': 'Bal oldali logó',
  'listopt.logo.rechts': 'Jobb oldali logó',
  'listopt.logo.choose': 'Kép kiválasztása …',
  'listopt.logo.replace': 'Csere …',
  'listopt.logo.remove': 'Eltávolítás',
  'listopt.logo.preview': 'Előnézet: {seite}',
  'listopt.logo.empty': 'Nincs logó',
  'listopt.logo.info': '{breite} × {hoehe} px · {format} · {kb} kB',
  'listopt.logo.lowRes': '{mm} mm magasságnál csak kb. {dpi} dpi – nyomtatásban elmosódott lehet.',
  'listopt.logo.busy': 'A kép kicsinyítése …',
  'listopt.logo.height': 'A logók magassága (mm)',
  'listopt.logo.heightHint': 'Mindkét logóra vonatkozik az összes listán: {min} és {max} mm között, alapértelmezés {vorgabe} mm; a versenybírói lapokon legfeljebb {bogen} mm. A szélesség a méretaránytól függ (legfeljebb {breite} mm). A magasabb logók kevesebb helyet hagynak a soroknak – a listák ennek megfelelően újra elosztják az oldalaikat.',
  'listopt.logo.error.typ': 'Ez a fájlformátum nem használható – PNG, JPEG, WebP, GIF vagy SVG formátumot válasszon.',
  'listopt.logo.error.gross': 'A kép túl nagy (legfeljebb {mb} MB és {mp} megapixel). A korábbi logó marad.',
  'listopt.logo.error.lesbar': 'A képet nem sikerült beolvasni. A korábbi logó marad.',
  'listopt.logo.error.speicher': 'Ezzel a logóval megtelne a böngésző tárhelye. A korábbi logó marad – válasszon kisebb képet.',

  // Anzeigetafel (Plan vom 16.11.2026): „kijelzőtábla“ vorläufig (Glossar display_board, nicht „hirdetőtábla“ – das ist
  // der Aushang) – das Rulebook hat kein Wort dafür.
  'listopt.anzeige.title': 'Kijelzőtábla',
  'listopt.anzeige.hint':
    'A kijelzőtábla saját ablakban mutatja, ki rajtol éppen – a „Lebonyolítás” fülön engedélyezve. Itt állítható be, mit mutasson. Születési időt, súlyt és rögzített értékeket soha nem mutat.',
  'listopt.anzeige.kopfzeile': 'Fejléc',
  'listopt.anzeige.kopfzeile.zeigen': 'Fejléc megjelenítése',
  'listopt.anzeige.kopfzeile.hint': 'Üresen hagyva: a rendezvény neve és éve.',
  'listopt.anzeige.bereiche': 'Pályák a közös kijelzőtáblán',
  'listopt.anzeige.bereiche.hint': 'Egymás mellett vagy egymás alatt, a képernyőtől függően. A „Lebonyolítás” fülön minden pályához saját kijelzőtábla is nyitható.',
  'listopt.anzeige.bereiche.parallel':
    'A párhuzamos szlalomot a közös kijelzőtábla magától csak akkor mutatja, ha ott elkezdődött egy forduló; itt tartósan be- vagy kikapcsolható is.',
  'listopt.anzeige.davor': 'Előző rajt megjelenítése',
  'listopt.anzeige.parcoursName': 'A pálya nevének megjelenítése',
  // Nur unter UIM (Parallelslalom); Entscheidung des Nutzers vom 16.11.2026: Lage von A und B je nach Standort.
  'listopt.anzeige.parallelAnordnung': 'Párhuzamos szlalom: az A- és a B-versenypálya a kijelzőtáblán',
  'listopt.anzeige.parallelAnordnung.a-links': 'A-versenypálya balra, B jobbra',
  'listopt.anzeige.parallelAnordnung.b-links': 'B-versenypálya balra, A jobbra',
  'listopt.anzeige.parallelAnordnung.a-oben': 'A-versenypálya fent, B lent',
  'listopt.anzeige.parallelAnordnung.b-oben': 'B-versenypálya fent, A lent',
  'listopt.anzeige.parallelAnordnung.hint':
    'A kijelzőtábla helyétől függően – ahogy a versenypályák a nézők felől fekszenek: egymás mellett függőleges, egymás alatt vízszintes elválasztó vonallal. A rajtengedély, a rajtsorrend és a nézői lista az A-t a B elé teszi.',
  'listopt.anzeige.namen': 'Nevek',
  'listopt.anzeige.namen.aushang': 'mint a kifüggesztett eredményeken ({art})',
  'listopt.anzeige.skala': 'Betűméret (%)',
  'listopt.anzeige.skala.hint': '{min} és {max} % között, alapértelmezés 100 %. A túl hosszú sorok levágás helyett amúgy is kisebbek lesznek.',
  'listopt.anzeige.sprache': 'A kijelzőtábla nyelve',
  'listopt.anzeige.sprache.regelwerk': 'mint a listák ({language})',
  'listopt.anzeige.logos': 'Logók a fejléc mellett',
  'listopt.anzeige.logos.hint': 'A logók a „{logos}” részből, balra és jobbra – csak ennek a számítógépnek a kijelzőtábláján.',

  // Startfolge im Betrieb (Plan vom 16.11.2026, E2): wie die Start-Freigabe umstellt; E3: Am/Vor Steg, Startabstände.
  'listopt.betrieb.title': 'Rajtsorrend a lebonyolítás során',
  'listopt.betrieb.hint':
    'Hogyan rendezi át a rajtengedély a rajtsorrendet, ha egy rajtot áthelyeznek. Az összefésülést és a versenybírói lapokat soha nem változtatja meg.',
  'listopt.betrieb.verzahnungHalten': 'Az összefésülés megtartása áthelyezéskor',
  'listopt.betrieb.verzahnungHalten.hint':
    'Ha egy rajtot a saját kísérletén belül helyeznek át, a sávja vele mozdul: így ott soha nem követi egymást két rajt ugyanabból a sávból, és a stégnél marad idő a csónakcserére. Másik kísérletbe pontosan a célhelyre kerül. Kapcsolja ki, ha egy sorrendet szándékosan pontosan így szeretne.',
  'listopt.betrieb.steg': 'A stégnél és a stégbejárónál',
  'listopt.betrieb.amSteg': 'Rajtok a stégnél',
  'listopt.betrieb.vorSteg': 'Rajtok a stégbejárónál',
  // „Stégbejáróig“ wie die Spalte der Startliste (betrieb.liste.col.vorsteg, betrieb.ts).
  'listopt.betrieb.steg.hint':
    'A csónakban lévő rajt után ennyi rajt áll „a stégnél”, a következők „a stégbejárónál” (mindkettő 0 és {max} között) – a nézői listán és a rajtsorrendben. „Stégbejáróig”: aki közéjük tartozik, annak már a stégbejárónál kell lennie.',
  'listopt.betrieb.wkr': 'A versenybírói adatrögzítés lemaradása',
  'listopt.betrieb.wkrRueckstand': 'Figyelmeztetés … nyitott rajttól',
  'listopt.betrieb.wkrWarnung': 'Lemaradás esetén',
  'listopt.betrieb.wkrWarnung.warnen': 'csak figyelmeztetés',
  'listopt.betrieb.wkrWarnung.nachfragen': 'rákérdezés a megjelenítés előtt',
  'listopt.betrieb.wkrAuto': 'Automatikus mód: a következő rajt megjelenítése, amint a versenypálya összes versenybírója elküldte az adatait',
  'listopt.betrieb.wkrAuto.hint': 'Csak ha a versenypálya minden listáját eszközzel, digitálisan rögzítik. A rajtengedély {n} másodpercet számol vissza, és megállítható; új kísérlet, pótolandó és hátrébb sorolt rajtok soha nem jönnek maguktól.',
  'listopt.betrieb.wkr.hint':
    'Csak olyan listákra, amelyeket a versenybírók eszközön rögzítenek: ha egy listán legalább annyi megjelenített rajt nyitott, amennyi itt be van állítva ({min} és {max} között; 1 = a versenybíró még nem küldte el az utolsó rajtot), a „Következő rajt” fölött figyelmeztetés jelenik meg; „rákérdezés” esetén a rajtengedély minden megjelenítés előtt rákérdez – a központi számítógépen és a rajtengedély-telefonon is. Aki az 5. kaput vagy a kikötést úgy rögzíti digitálisan, hogy több csónak van a vízen, állítson be nagyobb számot. A szüneteltetett, kijelentkezett és papíralapú listák soha nem számítanak. Soha semmi nem tiltódik le – egy kiesett telefon különben megállítaná a versenyt.',
  'listopt.betrieb.abstaende': 'Rajtok közötti időközök',
  'listopt.betrieb.abstaende.hint':
    'Két rajt közötti időköz másodpercben ({min} és {max} között), menetidő és csónakcsere együtt – ebből becsüli meg a rajtsorrend és a nézői lista a várakozási időket. Ha egy kategóriának legalább {ab} mért időköze van, a mérés átlaga érvényes, előtte a saját érték, egyébként az alapértelmezés: a szabályzaté vagy a DM 2025 átlagai. Egy mező kiürítése azt jelenti: ismét az alapértelmezés.',
  'listopt.betrieb.abstaende.klasse': 'Kategória',
  'listopt.betrieb.abstaende.vorgabe': 'Alapértelmezés',
  'listopt.betrieb.abstaende.eigen': 'Saját érték (s)',
  'listopt.betrieb.abstaende.gemessen': 'Mért',
  'listopt.betrieb.abstaende.gilt': 'Érvényes',
  'listopt.betrieb.abstaende.anzahl': '{n} időköz | {n} időköz',
  'listopt.betrieb.abstaende.zuletzt': 'utoljára {zeit}',
  'listopt.betrieb.abstaende.quelle.messung': 'mért',
  'listopt.betrieb.abstaende.quelle.eigen': 'saját érték',
  'listopt.betrieb.abstaende.quelle.vorgabe': 'alapértelmezés',
  'listopt.betrieb.abstaende.messungen': 'Eddig {n} mért időköz. | Eddig {n} mért időköz.',
  'listopt.betrieb.abstaende.uebernehmen': 'Mért értékek átvétele alapértelmezésként',
  'listopt.betrieb.abstaende.uebernehmen.hint':
    'A legalább {ab} mért időközzel rendelkező kategóriák saját értékként megkapják az átlagukat – ez a sablonnal együtt a következő rendezvényre is átkerül.',
  'listopt.betrieb.abstaende.alleVorgabe': 'Mind vissza az alapértelmezésre',
  // „Automatikus kiosztás“ wie der Knopf numbers.assign (verzahnung.ts).
  'listopt.startnr.title': 'Rajtszámok mellényméret szerint',
  'listopt.startnr.hint':
    'Csak kategóriánkénti rajtszámokhoz: minden kategóriában egy számtartomány a mellények egy méretcsoportjához tartozik (az XS az S–M-hez, az XXXL az XXL-hez számít). Az „Automatikus kiosztás” minden versenyzőnek a mérete szerinti tartomány következő szabad számát adja; ha egy kategóriának csak egy méret tartományai vannak, az mindenkire érvényes. Ha a tartomány betelt vagy hiányzik, a szám üres marad, és a „Versenyzők” fül megnevezi a versenyzőt – a számot ilyenkor kézzel kell kiosztani. A meglévő számok az új kiosztásig megmaradnak.',
  'listopt.startnr.klasse': 'Kategória',
  // Nur als Beschriftung der Eingabefelder („… – 1 kategória“), darum mit Nomen.
  'listopt.startnr.von': 'tartomány eleje',
  'listopt.startnr.bis': 'tartomány vége',
  'listopt.startnr.gruppe': 'Méret',
  'listopt.startnr.keine': 'nincsenek tartományok – folyamatos',
  'listopt.startnr.neu': '+ Tartomány',
  'listopt.startnr.entfernen': 'Tartomány eltávolítása',
  'listopt.startnr.vorgabe': 'Alapértelmezés ({rulebook})',
  'listopt.startnr.eigen': 'saját',
  'listopt.startnr.unlesbar': 'Nem e kategória rajtszámainak növekvő sora – nem kerül felhasználásra.',
  'listopt.startnr.fehlend': 'Hiányzó számok',
  'listopt.startnr.fehlend.hint': 'Hiányzó mellények (elveszett, sérült): ezeket a számokat soha nem osztja ki, pl. „512, 517, 623”. A következő kiosztástól érvényes.',
  'listopt.startnr.fehlend.unbekannt': 'Egyik kategóriának sem rajtszáma: {werte}',

  // Gerätebetrieb (E6, SettingsView `#geraete`): der ntfy-Server; bedient wird unter Betrieb → Geräte. „Gerätebetrieb“
  // = „eszközös lebonyolítás“ (Glossar operation, device).
  'listopt.geraete.title': 'Eszközök',
  'listopt.geraete.hint':
    'A kijelzőtábla és a nézői lista más eszközökön, az interneten keresztül. A titkosított üzeneteket egy ntfy-szerver továbbítja; az eszközös lebonyolítás itt kapcsolható be:',
  'listopt.geraete.server': 'Szerver (ntfy)',
  'listopt.geraete.server.vorgabe': 'Üresen: az alapértelmezett {server}. A beállítás a sablonnal és a biztonsági mentéssel együtt átkerül.',
  'listopt.geraete.server.zurueck': 'Alapértelmezés',
  'listopt.geraete.server.ungueltig': '„{eingabe}” nem szervercím (http vagy https, lekérdezés, horgony és hitelesítő adatok nélkül). A korábbi marad.',
  'listopt.geraete.raumServer':
    'A nyitott szoba ezzel a szerverrel jött létre: {server}; más szerver csak új szobára érvényes (Lebonyolítás → Eszközök: a szoba bezárása, majd újbóli bekapcsolás – új linkekkel).',
  'listopt.geraete.daten':
    'Csak ha a „Lebonyolítás → Eszközök” alatt be van kapcsolva az eszközös lebonyolítás, megy át ezen a szerveren: a versenyzők rajtszáma, neve (a kijelzőtábla „Nevek” beállítása szerint), hovatartozása és kategóriája, a rajtsorrend időpontokkal, az üzenetek és a rendezvény neve – titkosítva és aláírva. A szerver üzemeltetője tartalmat nem lát, de időpontokat, méreteket és IP-címeket igen. Soha nem kerül ki a születési idő, a súly, a nem, a rögzített értékek és a logók. Kivétel: a versenybírói adatrögzítés stéglistája minden versenyzőnél megkapja a pótsúlyt (az „Átlagsúlyok” alatti lépésközre kerekítve) – könnyebb versenyzőnél ebből a testsúly nagyjából visszaszámolható –, továbbá a „Beosztás” másodpilótáinak nevét – teljes alakban, ahogy ott meg vannak adva, a „Nevek” beállítástól függetlenül – a pótsúlyukkal együtt.',

  // Abstufung des Ausgleichsgewichts (Nutzer 24.11.2026); „pótsúly“ nach Glossar extra_weight (UIM 960 Pkt. 3.7
  // „extra weight“, auch „ballast“), die Stufe heißt „lépésköz“.
  'listopt.ausgleich.stufe': 'A pótsúly lépésköze',
  'listopt.ausgleich.kg': '{kg} kg',
  'listopt.ausgleich.eigen': 'Más érték …',
  'listopt.ausgleich.eigenWert': 'Saját érték (kg)',
  'listopt.ausgleich.hint':
    'A lépésköz a legkisebb súlydarab, amelyet a stégnél a csónakba tesznek. A pótsúly mindig ennek többszöröse – a legközelebbi lépésre kerekítve, a felétől felfelé (2 kg-nál: 2,9 kg → 2 kg, 3 kg → 4 kg). Az a versenyző, aki fél lépésköznél kevesebbel könnyebb, nem kap pótsúlyt. Ez vonatkozik a mérlegelésre, a listákra és a stégnél használt eszközre.',
  'listopt.ausgleich.fehler': 'Adjon meg egy számot {min} és {max} kg között, pl. {beispiel}. Az érték marad: {kg} kg.',
  // Ausgleich der Co-Piloten (R11-07, 26.11.2026).
  'listopt.coPilotAusgleich': 'A másodpilóták pótsúlya',
  'listopt.coPilotAusgleich.klasse': 'kategóriánként – a kategória legnehezebb másodpilótájához képest',
  'listopt.coPilotAusgleich.alle': 'az összes másodpilóta alapján – a versenyzőkkel rendelkező kategóriák legnehezebb másodpilótájához képest',
  'listopt.coPilotAusgleich.hint':
    'Ha egy kategóriában változnak a másodpilóták, az összsúlynak minden kísérletben azonosnak kell maradnia. A könnyebb másodpilóta a különbséget pótsúlyként kapja meg – a fent beállított lépésközzel kerekítve (a legközelebbi lépésre, a felétől felfelé), a versenyző pótsúlyától külön. A listák zárójelben, a neve után mutatják. Súly vagy név nélküli másodpilóta nem számít. A másodpilóták neve és súlya:',
  'listopt.coPilotAusgleich.link': 'Rendezvény → Beosztás',

  'origin.style.aus': 'elrejtve',
  'origin.style.lang': 'teljes név',
  'origin.style.kurz': 'rövidítés',
  'origin.style.flagge-lang': 'zászló + teljes név',
  'origin.style.flagge-kurz': 'zászló + rövidítés',
  'origin.style.flagge': 'csak zászló',
  'origin.style.flagNote': 'Zászlók: a német szövetségi tartományokat és az országokat rövidítésük vagy nevük alapján ismeri fel (BY, Bayern; GER, DE, Németország, Germany). Amit nem ismer fel, szövegként jelenik meg – hogy melyek ezek az adatok, azt a „Versenyzők” fül mutatja. A „Csak zászló” a képernyőn érvényes: nyomtatásban a rövidítés is ott áll mellette, hogy a lista fekete-fehérben is egyértelmű legyen. A szövetségi tartományoknál a mindenki által használható polgári zászló jelenik meg – nem a hatóságoknak fenntartott hivatali zászló.',
  'origin.style.noFlags': 'Zászló a „Tartomány” és az „Ország” hovatartozásnál van (a „Rendezvény” alatt), egyesületeknél nincs.',

  'short.title': 'Rövidítések',
  'short.hint': 'Alapértelmezés (szürkén a mezőben): a német szövetségi tartományoknál az ISO-kódok (BY, NW), az országoknál az IOC rövidítései (GER, SUI, NED) – a DM és az UIM szabályai szerint egyaránt. A saját bejegyzés elsőbbséget élvez; az egyesületek és csoportok itt kapják meg a rövidítésüket.',
  'short.name': 'Név',
  'short.short': 'Rövidítés',
  'short.shortFor': 'Rövidítés: {name}',
  'short.newName': 'További név …',
} satisfies Record<keyof typeof de, string>
