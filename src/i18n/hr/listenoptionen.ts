import type de from '../de/listenoptionen'

/** Kroatisch zu de/listenoptionen.ts – genau dieselben Schlüssel. */
export default {
  // WKR-Einteilung = „raspored sudaca“ (Glossar race_official); der Titel ist zugleich der Text der Verweise darauf.
  'wkr.title': 'Raspored sudaca',
  'wkr.intro':
    'Tko sjedi za kojom listom – unesite to jednom za sve klase i pokušaje, a ne na svakoj listi iznova. Svaki poligon ima vlastite suce; koje ime dolazi na listu, proizlazi iz njezine klase. Tipkom Enter prelazi se u sljedeće polje. Imena se održavaju samo ovdje; ogledni prikaz iznad, uz shemu, prikazuje ih u zaglavlju lista.',
  'wkr.list': 'Lista',
  'wkr.name': 'Ime',
  // Platzhalter im Nominativ (Stilregel glossar/hr.yaml `platzhalter`): Gedankenstrich statt „za {list}“.
  'wkr.nameFor': 'Ime – {list}, {parcours}',
  'wkr.moreLists': 'Liste koje se ne koriste, a uz koje još stoji ime',
  'wkr.noClasses': 'nema klase',
  'wkr.notUsed': 'Nijedna klasa ovog poligona nema ovu listu.',
  // Dahinter steht der Verweis auf den Reiter (nav.verzahnung) im Nominativ: „na kartici Preplitanje“.
  'wkr.noParcours': 'Još nema nijednog poligona. Poligoni i njihove klase postavljaju se na kartici',
  'wkr.classesNote':
    'Liste su one iz odabrane sheme. Uz drugu shemu imena ostaju sačuvana za liste koje postoje i ondje. Koje klase voze na kojem poligonu, postavlja se na kartici',
  'wkr.privacyNote': 'Imena su dio sigurnosne kopije, ali ne i predloška: predložak ne sadrži imena osoba.',
  'wkr.languageFor': 'Jezik zapisnika – {list}, {parcours}',
  'wkr.languageAll': 'Svi zapisnici na',
  'wkr.languageAllApply': 'Primijeni',
  'wkr.languageAllSame': 'Jezik svih zapisnika: {language}.',
  'wkr.languageAllParallel': '„Svi zapisnici na …” vrijedi za obje tablice, i za stazu A i B.',
  // Sätze ohne Aufzählung genau zweier Sprachen (Plan Sprachen §1.5, 28.11.2026): Das Regelwerk kann mehr anbieten.
  // Ausnahme Aushang der Codes: eigene Sprache unter Einstellungen → Listen (SP-01, Nutzer 28.11.2026).
  'wkr.languageNote': 'Uz svako ime stoji jezik njegova zapisnika kao kratica, dvojezično s „+EN” (npr. HR+EN): za svaku listu i poligon, jer na svakom poligonu sjedi zasebna skupina, te za sve klase i pokušaje. Zadan je jezik pravilnika ({language}); na njemu se ispisuju i ostale liste – osim kontrolnih lista i oglasa sa šiframa, čiji se jezik bira pod Postavke → Liste.',
  'wkr.parallel.title': 'Paralelni slalom: staza A i B',
  // „Fahrweg“ (en „course“) ist hier die Liste des Durchfahrens, nicht ein Parcours der Verzahnung („poligon“): „prolaz“.
  'wkr.parallel.intro': 'Tko u paralelnom slalomu sjedi za kojim zapisnikom – za svaku stazu vrijeme, ponton i prolaz. Jezik zapisnika stoji uz ime, za svaku stazu i listu – odvojeno od manevriranja.',

  'preview.title': 'Kako liste izgledaju',
  'preview.mark': 'Ogledni prikaz',
  'preview.tabs': 'Pozicije sheme',
  'preview.intro':
    'Liste odabrane sheme za jednu klasu, za svaku poziciju jedna kartica – s oglednim startnim brojevima umjesto stvarnih vozača. Ogledni prikaz se ne ispisuje.',
  // Dahinter der Verweis „Raspored sudaca“ (wkr.title) im Nominativ: „u odjeljku Raspored sudaca“.
  'preview.names':
    'U zaglavlju stoji ime koje je za listu raspoređeno na poligonu klase – ovdje samo za prikaz. Ako nitko nije raspoređen, stoji prazna crta kao na papiru. Ime unesite samo u odjeljku',
  'preview.class': 'Klasa',
  'preview.rows': 'Ogledni retci',
  'preview.sprache': 'Jezik',
  'preview.sprache.eingeteilt': 'prema rasporedu',
  'preview.uebung': 'Suci mogu uvježbati unos na mobitelu ili tabletu – skenirajte QR kod vlastitim uređajem:',
  // „P“ wie „primjer“ (Beispiel); nicht „O“, das neben der 0 einer Startnummer verwechselt würde.
  'preview.numberPrefix': 'P',
  'preview.count': '{n} lista | {n} liste | {n} lista',
  'preview.countParallel': '{n} lista paralelnog slaloma | {n} liste paralelnog slaloma | {n} lista paralelnog slaloma',
  // Zahl im Nominativ mit dem Verb in der Kongruenz der Zahlform (glossar/hr.yaml `zahlformen`: je | su | je).
  'preview.parallelNote':
    'Paralelni slalom: jedna kvalifikacijska runda u kojoj je {n} start, ogledni startni brojevi u blokovima kao u ispisu (4 odnosno 2 starta) i jedan redak s dummyjem za ilustraciju. „Ogledni retci” ovdje broje startove, zaokruženo naviše na cijele parove (svaki par vozi dva pokušaja). | Paralelni slalom: jedna kvalifikacijska runda u kojoj su {n} starta, ogledni startni brojevi u blokovima kao u ispisu (4 odnosno 2 starta) i jedan redak s dummyjem za ilustraciju. „Ogledni retci” ovdje broje startove, zaokruženo naviše na cijele parove (svaki par vozi dva pokušaja). | Paralelni slalom: jedna kvalifikacijska runda u kojoj je {n} startova, ogledni startni brojevi u blokovima kao u ispisu (4 odnosno 2 starta) i jedan redak s dummyjem za ilustraciju. „Ogledni retci” ovdje broje startove, zaokruženo naviše na cijele parove (svaki par vozi dva pokušaja).',
  'preview.parallelNoteEmpty':
    'Paralelni slalom: bez oglednih redaka liste kvalifikacijske runde bez ijednog starta. Od jednog oglednog retka prikazuju se blokovi (4 odnosno 2 starta) i redak s dummyjem; „Ogledni retci” ovdje broje startove, zaokruženo naviše na cijele parove.',
  // {parcours} im Nominativ (Stilregel `platzhalter`): nach dem Doppelpunkt statt „na {parcours}“ (Lokativ).
  'preview.parcours': 'prema preplitanju vozi na poligonu: {parcours}',
  // {class} bringt sein Nomen mit („Klasa 3“, „Klasa Dolphin“) und steht als Subjekt im Nominativ (Probebilder B1).
  'preview.noParcours': '{class} još ne vozi ni na jednom poligonu – zato u zaglavlju nema imena, a zapisnici su na jeziku pravilnika. Klase poligona postavljaju se na kartici',
  'preview.noLists': '{class}: shema nema nijednu listu za ovu klasu.',

  'sheet.overflow':
    '⚠ Zapisnik ne staje na jedan list A4 (oko {n} redak viška): opis i potpis pri ispisu prelaze na sljedeću stranicu – crvena crta označava kraj stranice. | ⚠ Zapisnik ne staje na jedan list A4 (oko {n} retka viška): opis i potpis pri ispisu prelaze na sljedeću stranicu – crvena crta označava kraj stranice. | ⚠ Zapisnik ne staje na jedan list A4 (oko {n} redaka viška): opis i potpis pri ispisu prelaze na sljedeću stranicu – crvena crta označava kraj stranice.',
  'sheet.backOverflow':
    '⚠ Opis je viši od polovice lista koja je vidljiva kad se zapisnik preklopi prema gore, pa će u ispisu biti odrezan.',

  'listopt.title': 'Liste',
  'listopt.birthdate': 'Prikaži datum rođenja na listama vozača',
  'listopt.origin': 'Pripadnost na listama vozača',
  'listopt.note': 'Liste rezultata prikazuju pripadnost kao kraticu ako je zadana. Bez kratice stoji puni naziv.',
  // Die Namen der Sprachen stehen nicht im Katalog: Eigennamen aus i18n/sprachen.ts sprachName (A-20, 28.11.2026).
  'listopt.language': 'Jezik lista',
  'listopt.language.rule': 'Sve liste ispisuju se na jeziku pravilnika {rulebook}: {language} – neovisno o jeziku sučelja. To vrijedi za liste vozača, liste vaganja, listu ulaza na ponton, liste rezultata i – ako nije drukčije odabrano – za oglas sa šiframa.',
  'listopt.language.sheets': 'Za sudačke zapisnike jezik se može odabrati za svaki zapisnik i poligon – bilo koji jezik pravilnika, i dvojezično s engleskim:',
  'listopt.language.sheetsFixed': 'I sudački zapisnici ispisuju se na tom jeziku: pravilnik ima svoje tekstove samo na njemu.',
  // Sprache des Aushangs der Codes (SP-01, Nutzer 28.11.2026); „oglas sa šiframa“ – „šifra“ nach Glossar penalty_code
  // (en „code notice“ wie lists.kind.codes).
  'listopt.codes.sprache': 'Jezik oglasa sa šiframa',
  'listopt.codes.sprache.regelwerk': 'kao pravilnik ({language})',
  'listopt.codes.sprache.hint': 'Oglas sa šiframa visi na pontonu za vozače i suce – po želji na nacionalnom jeziku, samostalno ili s engleskim, i isto tako u biltenu rezultata. Liste rezultata, liste vozača i liste vaganja ostaju na jeziku pravilnika.',
  'listopt.runsheet.sprache': 'Jezik kontrolnih lista',
  'listopt.runsheet.sprache.oberflaeche': 'kao sučelje ({language})',
  'listopt.runsheet.sprache.hint': 'Kontrolne liste ostaju kod obrade rezultata i ne objavljuju se: ako nije drukčije odabrano, ispisuju se na jeziku sučelja ako ga pravilnik nudi, inače na jeziku pravilnika. Može se odabrati bilo koji jezik pravilnika.',
  'listopt.runsheet': 'Oblik kontrolnih lista',
  'listopt.runsheet.seite': 'jedan redak po stranici (kvadratić sprijeda)',
  'listopt.runsheet.liste': 'jedan redak po zapisniku (kvadratići jedan do drugoga)',
  'listopt.runsheet.hint': '„Jedan redak po stranici”: svaka ispisana stranica ima vlastiti redak s kvadratićem sprijeda („Vrata 1 / 3 / 5 – stranica 1”); kod mnogo stranica retci stoje u više stupaca. „Jedan redak po zapisniku” treba manje mjesta: kvadratići stranica stoje jedan do drugoga, uz svaki broj stranice.',
  'listopt.wkr.title': 'Sudački zapisnici',
  'listopt.wkr.blank': 'Prazni retci po klasi',
  'listopt.wkr.blankHint': 'Tko se naknadno prijavi nakon ispisa, dobiva rukom jedan od praznih redaka na kraju svoje klase. Ako zapisnik ima više stranica, prazni retci stoje na svakoj stranici.',
  'listopt.wkr.blankPage': 'Prazni retci po stranici',
  'listopt.wkr.blankPageHint': 'Ušteda papira: na zajedničkim zapisnicima klase jedne stranice dijele prazne retke. Stoje jednom na kraju svake stranice pod naslovom „Naknadne prijave” umjesto iza svake klase. Ako bi sami zahtijevali još jedan list, ostaje samo jedan od njih.',
  'listopt.wkr.blankPageHintFolge': 'Zajednički zapisnici u startnom redoslijedu: prazni retci stoje na kraju svake stranice, s praznom ćelijom klase – za naknadne prijave bilo koje klase. Ako bi sami zahtijevali još jedan list, ostaje samo jedan od njih.',
  'listopt.wkr.blankSingle': 'Prazni retci po klasi (zapisnici sa samo jednom klasom)',
  'listopt.wkr.perClass': 'Drukčije za pojedine klase',
  // {name} ist der Name der Klasse mit seinem Nomen (Probebilder B1): Gedankenstrich davor.
  'listopt.wkr.blankFor': 'Prazni retci – {name}',
  'listopt.wkr.reset': 'Za sve klase ponovno {n}',
  'listopt.wkr.back': 'Ispiši opis (kazne, diskvalifikacije, skica staze) na poleđini',
  'listopt.wkr.backHint': 'Sprijeda tada ostaje više mjesta za vozače – korisno kod shema s opsežnim opisom. Ispisuje se obostrano.',
  'listopt.wkr.clubJoint': 'Ušteda papira: sve klase jedne liste na jednom zapisniku, bez skice staze',
  'listopt.wkr.clubJointHint': 'Vrijedi za klupsko prvenstvo. Stupci koje klasa nema šrafirani su u njezinim retcima. Bez ove opcije liste sa skicom staze ostaju zasebno za svaku klasu, kako bi svaka klasa vidjela svoju skicu.',
  // Meisterschaft (DM, UIM): gemeinsame Bögen auf Wunsch, Vorgabe aus (R11-03, 26.11.2026).
  'listopt.wkr.joint': 'Zajednički zapisnici: klase s jednako građenim zapisnikom zajedno na jednoj stranici',
  'listopt.wkr.jointHint': 'Inače na prvenstvu svaka klasa ima vlastite zapisnike. Kad je uključeno, klase čiji je zapisnik jednako građen (isti stupci, ista skica staze) stoje zajedno na jednoj stranici – kao na klupskom prvenstvu. Liste čija se skica razlikuje po klasama ostaju zasebno za svaku klasu. Kontrolna lista tada vrijedi za sve klase koje dijele zapisnike, obično za cijeli poligon i pokušaj. Boduje se i dalje po klasama.',
  // „verschiedene Kurse“ sind Kursvarianten mit eigener Zeichnung, also die abzufahrende Strecke: „staze“, nicht „poligoni“.
  'listopt.wkr.jointPaperHint': 'Stupci koje klasa nema šrafirani su u njezinim retcima. Bez skice staze sudac ima samo opis – ako klase voze različite staze, ne vidi skicu svoje klase. Bez ove opcije liste s različitom skicom ostaju zasebno za svaku klasu.',
  'listopt.wkr.folge': 'Klase na zajedničkim zapisnicima',
  'listopt.wkr.folge.getrennt': 'odvojeno: za svaku klasu jedan blok, iznad njega klasa kao naslov',
  'listopt.wkr.folge.verzahnung': 'prema preplitanju: izmiješano u startnom redoslijedu, klasa u stupcu iza startnog broja',
  'listopt.wkr.folgeHint': 'Vrijedi za svaki zapisnik na kojem stoji više klasa – s opcijom „Ušteda papira” i bez nje. „Prema preplitanju”: sudac čita zapisnik odozgo prema dolje redoslijedom kojim dolaze čamci; prazni retci za naknadne prijave stoje na kraju svake stranice. Unos podataka slijedi isti redoslijed redaka. Boduje se u oba slučaja po klasama.',
  'listopt.wkr.rows': 'Vozača po stranici (0 = automatski)',
  'listopt.wkr.splitFrom': 'Podijeli od … vozača (0 = uvijek)',
  'listopt.wkr.rowsHint': 'Automatski: aplikacija mjeri što stane na list zapisnika i dijeli ravnomjerno u koracima po pet (24 vozača → 15 + 9). Uz fiksni broj (najmanje 5) na svakoj stranici stoji toliko vozača. „Podijeli od” vrijedi samo uz fiksni broj: dijele se samo klase s najmanje toliko vozača – uz 15 i 25 dakle klase od 25 i više vozača dobivaju po 15 na stranici, manje klase ostaju na jednom listu. Ako stranica tako ne stane na list, dijeli se automatski. Kontrolne liste broje stranice onako kako se ispisuju.',
  'listopt.wkr.rowsClub': 'Klupsko prvenstvo: za zajedničke zapisnike više klasa fiksni broj ne vrijedi. Uvijek se dijele automatski, kako nijedna klasa ne bi bez potrebe prelazila na dva lista.',
  'listopt.wkr.rowsJoint': 'Zajednički zapisnici više klasa: za njih fiksni broj ne vrijedi. Uvijek se dijele automatski, kako nijedna klasa ne bi bez potrebe prelazila na dva lista.',
  'listopt.wkr.rowsParallel': 'Paralelni slalom: svaki se zapisnik dijeli zasebno, na što manje stranica, ravnomjerno i samo na kraju bloka (4 odnosno 2 starta). „Vozača po stranici” i „Podijeli od” ondje vrijede kao gornja granica startova po stranici, zaokruženo naniže na cijele blokove.',
  'listopt.wkr.parallelZebra': 'Paralelni slalom: svaki drugi redak siv',
  'listopt.wkr.parallelZebraHint': 'Na sudačkim zapisnicima i na listama startnog redoslijeda u paralelnom slalomu. Redak s dummyjem ostaje šrafiran, debela crta na kraju svakog bloka ostaje.',
  'listopt.wkr.combo': 'Vrata 5 preuzimaju nadzor staze',
  'listopt.wkr.comboHint': 'Jedan sudac promatra ulazak u vrata 5 i prolaz kroz stazu na jednom zapisniku („{list}”); zasebni zapisnik staze otpada. Ono što je za vrata 5 već uneseno (diskvalifikacija, napomena, kvačica „uneseno”, ime suca) seli se na zajednički zapisnik, a kad se isključi, natrag. Plutače, kazne i vremena ionako ostaju sačuvani.',
  'listopt.wkr.extra': 'Dodatni zapisnici',
  'listopt.wkr.extraPreset': '(zadano: {rulebook})',
  'listopt.wkr.extraHint': 'Zapisnici koje shema „{setup}” sama ne sadrži. Ono što je ovdje označeno ispisuje se, vodi u rasporedu sudaca, unosi, boduje i broji na kontrolnoj listi kao zapisnici sheme. Zapisnici koje propisuje pravilnik unaprijed su označeni, a oznaka se može ukloniti.',
  'listopt.wkr.sides': 'Oznake strana plutača',
  'listopt.wkr.sidesHint': 'Tako se zovu dvije plutače vrata na sudačkim zapisnicima i pri unosu podataka. Liste rezultata uvijek ih označavaju s R i L.',
  'listopt.results.title': 'Liste rezultata',
  // Die beiden Fassungen heißen wie results.version.* (Glossar notice_board: „Oglasna ploča“, Gegenstück „Interna“).
  'listopt.results.hint': 'Postoje dvije inačice: „Oglasna ploča” za javnu listu i „Interna” za vlastitu uporabu. Prebacuje se izravno kod liste rezultata.',
  'listopt.results.names': 'Imena',
  'listopt.results.names.voll': 'puna',
  'listopt.results.names.kurz': 'prezime skraćeno (M.)',
  'listopt.results.names.ohne': 'bez imena',
  'listopt.results.internNames': 'Imena su ovdje uvijek puna.',

  'listopt.logo.title': 'Logotipi na listama',
  'listopt.logo.hint': 'Po jedan logotip lijevo i desno u zaglavlju svake ispisane liste, i na sudačkim zapisnicima i kontrolnim listama. Bez logotipa zaglavlje ostaje kakvo jest. Slika se pri učitavanju smanjuje i sprema u sigurnosnu kopiju i predložak.',
  'listopt.logo.links': 'Lijevi logotip',
  'listopt.logo.rechts': 'Desni logotip',
  'listopt.logo.choose': 'Odaberi sliku …',
  'listopt.logo.replace': 'Zamijeni …',
  'listopt.logo.remove': 'Ukloni',
  'listopt.logo.preview': 'Pregled: {seite}',
  'listopt.logo.empty': 'Nema logotipa',
  'listopt.logo.info': '{breite} × {hoehe} px · {format} · {kb} kB',
  'listopt.logo.lowRes': 'Pri visini od {mm} mm samo oko {dpi} dpi – u ispisu može biti mutno.',
  'listopt.logo.busy': 'Slika se smanjuje …',
  'listopt.logo.height': 'Visina logotipa (mm)',
  'listopt.logo.heightHint': 'Vrijedi za oba logotipa na svim listama: {min} do {max} mm, zadano {vorgabe} mm; na sudačkim zapisnicima najviše {bogen} mm. Širina slijedi omjer stranica (najviše {breite} mm). Viši logotipi ostavljaju manje mjesta za retke – liste prema tome iznova dijele svoje stranice.',
  'listopt.logo.error.typ': 'Ovaj format datoteke nije podržan – upotrijebite PNG, JPEG, WebP, GIF ili SVG.',
  'listopt.logo.error.gross': 'Slika je prevelika (najviše {mb} MB i {mp} megapiksela). Dosadašnji logotip ostaje.',
  'listopt.logo.error.lesbar': 'Sliku nije bilo moguće pročitati. Dosadašnji logotip ostaje.',
  'listopt.logo.error.speicher': 'S ovim logotipom spremište preglednika bilo bi puno. Dosadašnji logotip ostaje – odaberite manju sliku.',

  // Anzeigetafel (Plan vom 16.11.2026): „semafor“ vorläufig (Glossar display_board, das kroatische Sportwort) – das
  // Rulebook hat kein Wort dafür.
  'listopt.anzeige.title': 'Semafor',
  'listopt.anzeige.hint':
    'Semafor u zasebnom prozoru prikazuje tko upravo starta – odobreno na kartici „Provedba”. Ovdje se postavlja što prikazuje. Datume rođenja, težine i unesene vrijednosti nikad ne prikazuje.',
  'listopt.anzeige.kopfzeile': 'Zaglavlje',
  'listopt.anzeige.kopfzeile.zeigen': 'Prikaži zaglavlje',
  'listopt.anzeige.kopfzeile.hint': 'Ostavite prazno: naziv i godina natjecanja.',
  'listopt.anzeige.bereiche': 'Poligoni na zajedničkom semaforu',
  'listopt.anzeige.bereiche.hint': 'Jedan do drugoga ili jedan ispod drugoga, ovisno o zaslonu. Na kartici „Provedba” za svaki se poligon može otvoriti i vlastiti semafor.',
  'listopt.anzeige.bereiche.parallel':
    'Paralelni slalom zajednički semafor sam prikazuje tek kad je ondje započela runda; ovdje se može i trajno uključiti ili isključiti.',
  'listopt.anzeige.davor': 'Prikaži prethodni start',
  'listopt.anzeige.parcoursName': 'Prikaži naziv poligona',
  // Nur unter UIM (Parallelslalom); Entscheidung des Nutzers vom 16.11.2026: Lage von A und B je nach Standort.
  'listopt.anzeige.parallelAnordnung': 'Paralelni slalom: staze A i B na semaforu',
  'listopt.anzeige.parallelAnordnung.a-links': 'Staza A lijevo, B desno',
  'listopt.anzeige.parallelAnordnung.b-links': 'Staza B lijevo, A desno',
  'listopt.anzeige.parallelAnordnung.a-oben': 'Staza A gore, B dolje',
  'listopt.anzeige.parallelAnordnung.b-oben': 'Staza B gore, A dolje',
  'listopt.anzeige.parallelAnordnung.hint':
    'Ovisno o tome gdje semafor stoji – onako kako staze leže gledano s mjesta gledatelja: jedna do druge s okomitom razdjelnom crtom, jedna ispod druge s vodoravnom. Odobrenje starta, startna lista i lista za gledatelje zadržavaju A ispred B.',
  'listopt.anzeige.namen': 'Imena',
  'listopt.anzeige.namen.aushang': 'kao na objavljenim rezultatima ({art})',
  'listopt.anzeige.skala': 'Veličina slova (%)',
  'listopt.anzeige.skala.hint': '{min} do {max} %, zadano 100 %. Predugi retci ionako se smanjuju umjesto da budu odrezani.',
  'listopt.anzeige.sprache': 'Jezik semafora',
  'listopt.anzeige.sprache.regelwerk': 'kao liste ({language})',
  'listopt.anzeige.logos': 'Logotipi uz zaglavlje',
  'listopt.anzeige.logos.hint': 'Logotipi iz „{logos}”, lijevo i desno – samo na semaforu ovog računala.',

  // Startfolge im Betrieb (Plan vom 16.11.2026, E2): wie die Start-Freigabe umstellt; E3: Am/Vor Steg, Startabstände.
  'listopt.betrieb.title': 'Startni redoslijed u provedbi',
  'listopt.betrieb.hint':
    'Kako odobrenje starta preslaže redoslijed startova kad se neki start premjesti. Preplitanje i sudačke zapisnike nikad ne mijenja.',
  'listopt.betrieb.verzahnungHalten': 'Zadrži preplitanje pri premještanju',
  // „Spur“ (en „track“, in der Verzahnung „lane“) = „linija“ (Glossar lane).
  'listopt.betrieb.verzahnungHalten.hint':
    'Ako se start premjesti unutar svojeg pokušaja, s njim se pomiče i njegova linija: tako ondje nikad ne slijede dva starta iste linije jedan za drugim, a na pontonu ostaje vremena za zamjenu čamca. U drugi pokušaj ide točno na odabrano mjesto. Isključite ako je redoslijed željen točno takav kakav jest.',
  'listopt.betrieb.steg': 'Na pontonu i na ulazu na ponton',
  'listopt.betrieb.amSteg': 'Startovi na pontonu',
  'listopt.betrieb.vorSteg': 'Startovi na ulazu na ponton',
  'listopt.betrieb.steg.hint':
    'Nakon starta koji je u čamcu toliko startova stoji „na pontonu”, sljedeći „na ulazu na ponton” (svaki put 0 do {max}) – na listi za gledatelje i u startnom redoslijedu. „Do ulaza na ponton”: tko pripada njima, mora biti na ulazu na ponton.',
  'listopt.betrieb.wkr': 'Zaostatak sudačkog unosa',
  'listopt.betrieb.wkrRueckstand': 'Upozori od … otvorenih startova',
  'listopt.betrieb.wkrWarnung': 'Pri zaostatku',
  'listopt.betrieb.wkrWarnung.warnen': 'samo upozori',
  'listopt.betrieb.wkrWarnung.nachfragen': 'pitaj prije prikaza',
  'listopt.betrieb.wkrAuto': 'Automatski način: prikaži sljedeći start čim svi suci staze pošalju unos',
  'listopt.betrieb.wkrAuto.hint': 'Samo ako se za svaku listu staze podaci unesu digitalno na uređaju. Odobrenje starta odbrojava {n} s i može se zaustaviti; novi pokušaj, startovi za nadoknadu i odgođeni startovi nikad ne dolaze sami.',
  // „sign off“ eines WKR-Geräts = „predati listu“ (Glossar withdraw), nicht „odjaviti“ (das ist das Abmelden eines Starters).
  'listopt.betrieb.wkr.hint':
    'Samo za liste koje suci unose na uređaju: ako je kod neke liste otvoreno najmanje onoliko prikazanih startova koliko je ovdje postavljeno ({min} do {max}; 1 = sudac još nije poslao posljednji start), iznad „Sljedeći start” pojavljuje se upozorenje; uz „pitaj prije prikaza” odobrenje starta pita prije svakog prikaza – na upravljačkom računalu i na telefonu za odobrenje starta. Ako se vrata 5 ili pristajanje unose digitalno dok je na vodi više čamaca, postavite veći broj. Pauzirane, predane i papirnate liste nikad se ne broje. Ništa se nikad ne blokira – telefon koji zakaže inače bi zaustavio natjecanje.',
  'listopt.betrieb.abstaende': 'Razmaci između startova',
  'listopt.betrieb.abstaende.hint':
    'Razmak između dva starta u sekundama ({min} do {max}), vožnja i zamjena čamca zajedno – iz toga startna lista i lista za gledatelje procjenjuju vremena čekanja. Od {ab} izmjerenih razmaka neke klase vrijedi prosjek mjerenja, prije toga vlastita vrijednost, inače zadana: ona iz pravilnika ili prosjeci DM 2025. Prazno polje znači: opet zadana vrijednost.',
  'listopt.betrieb.abstaende.klasse': 'Klasa',
  'listopt.betrieb.abstaende.vorgabe': 'Zadano',
  'listopt.betrieb.abstaende.eigen': 'Vlastita vrijednost (s)',
  'listopt.betrieb.abstaende.gemessen': 'Izmjereno',
  'listopt.betrieb.abstaende.gilt': 'Vrijedi',
  'listopt.betrieb.abstaende.anzahl': '{n} razmak | {n} razmaka | {n} razmaka',
  'listopt.betrieb.abstaende.zuletzt': 'posljednji: {zeit}',
  'listopt.betrieb.abstaende.quelle.messung': 'izmjereno',
  'listopt.betrieb.abstaende.quelle.eigen': 'vlastita vrijednost',
  'listopt.betrieb.abstaende.quelle.vorgabe': 'zadano',
  // Kongruenz je Zahlform (glossar/hr.yaml `zahlformen`): one „je izmjeren“, few „su izmjerena“, other „je izmjereno“.
  'listopt.betrieb.abstaende.messungen': 'Dosad je izmjeren {n} razmak. | Dosad su izmjerena {n} razmaka. | Dosad je izmjereno {n} razmaka.',
  'listopt.betrieb.abstaende.uebernehmen': 'Preuzmi izmjerene vrijednosti kao zadane',
  'listopt.betrieb.abstaende.uebernehmen.hint':
    'Klase s najmanje {ab} izmjerenih razmaka dobivaju svoj prosjek kao vlastitu vrijednost – ona putuje s predloškom na sljedeće natjecanje.',
  'listopt.betrieb.abstaende.alleVorgabe': 'Sve na zadane vrijednosti',
  'listopt.startnr.title': 'Startni brojevi prema veličini prsluka',
  'listopt.startnr.hint':
    'Samo za startne brojeve po klasama: u svakoj klasi raspon brojeva pripada jednoj skupini veličina prsluka (XS se računa u S–M, XXXL u XXL). „Dodijeli automatski” svakom vozaču daje sljedeći slobodni broj iz raspona njegove veličine; ako klasa ima samo raspone jedne veličine, on vrijedi za sve. Ako je raspon pun ili ga nema, broj ostaje prazan, a kartica „Vozači” navodi vozača – broj tada dodijelite ručno. Postojeći brojevi ostaju dok se ponovno ne dodijele.',
  'listopt.startnr.klasse': 'Klasa',
  'listopt.startnr.von': 'od',
  'listopt.startnr.bis': 'do',
  'listopt.startnr.gruppe': 'Veličina',
  'listopt.startnr.keine': 'bez raspona – redom',
  'listopt.startnr.neu': '+ Raspon',
  'listopt.startnr.entfernen': 'Ukloni raspon',
  'listopt.startnr.vorgabe': 'Zadano ({rulebook})',
  'listopt.startnr.eigen': 'vlastito',
  'listopt.startnr.unlesbar': 'Nije uzlazni niz startnih brojeva ove klase – ne koristi se.',
  'listopt.startnr.fehlend': 'Brojevi koji nedostaju',
  'listopt.startnr.fehlend.hint': 'Prsluci koji nedostaju (izgubljeni, oštećeni): ti se brojevi nikad ne dodjeljuju, npr. „512, 517, 623”. Vrijedi pri sljedećem dodjeljivanju.',
  'listopt.startnr.fehlend.unbekannt': 'Nije startni broj nijedne klase: {werte}',

  // Gerätebetrieb (E6, SettingsView `#geraete`): der ntfy-Server; bedient wird unter Betrieb → Geräte. „poslužitelj“ wie
  // in kroatischer Software (Microsoft hr), „kanal“ für den Raum (Glossar room).
  'listopt.geraete.title': 'Uređaji',
  // Dahinter der Verweis „Provedba → Uređaji“ im Nominativ: „u odjeljku Provedba → Uređaji“.
  'listopt.geraete.hint':
    'Semafor i lista za gledatelje na drugim uređajima putem interneta. Šifrirane poruke prosljeđuje poslužitelj ntfy; rad s uređajima uključuje se u odjeljku',
  'listopt.geraete.server': 'Poslužitelj (ntfy)',
  'listopt.geraete.server.vorgabe': 'Prazno znači: zadani {server}. Postavka putuje s predloškom i sigurnosnom kopijom.',
  'listopt.geraete.server.zurueck': 'Zadano',
  'listopt.geraete.server.ungueltig': '„{eingabe}” nije adresa poslužitelja (http ili https, bez upita, sidra i pristupnih podataka). Ostaje dosadašnja.',
  'listopt.geraete.raumServer':
    'Otvoreni kanal stvoren je s poslužiteljem {server}; drugi poslužitelj vrijedi tek za novi kanal (Provedba → Uređaji: zatvori kanal, zatim ponovno uključi – s novim poveznicama).',
  'listopt.geraete.daten':
    'Preko ovog poslužitelja ide tek kad je u odjeljku „Provedba → Uređaji” uključen rad s uređajima: startni broj, ime (prema postavci „Imena” semafora), pripadnost i klasa vozača, redoslijed startova s vremenima, poruke i naziv natjecanja – šifrirano i potpisano. Upravitelj poslužitelja ne vidi sadržaj, ali vidi vremena, veličine i IP adrese. Nikad ne odlaze datum rođenja, težina, spol, unesene vrijednosti i logotipi. Iznimka: lista pontona u unosu sudaca dobiva za svakog vozača balast (zaokružen na korak iz odjeljka „Prosječne težine”) – kod lakšeg vozača iz njega se može približno izračunati tjelesna težina –, uz to imena suvozača iz odjeljka „Raspodjela” – potpuna, kako su ondje unesena, neovisno o postavci „Imena” – s njihovim balastom.',

  // Abstufung des Ausgleichsgewichts (Nutzer 24.11.2026); „balast“ nach Glossar extra_weight (UIM 960 Pkt. 3.7 „extra
  // weight“, „ballast required“), die Stufe heißt „korak“.
  'listopt.ausgleich.stufe': 'Balast u koracima od',
  'listopt.ausgleich.kg': '{kg} kg',
  'listopt.ausgleich.eigen': 'Druga vrijednost …',
  'listopt.ausgleich.eigenWert': 'Vlastita vrijednost u kg',
  'listopt.ausgleich.hint':
    'Korak je najmanji uteg koji se na pontonu stavlja u čamac. Balast je uvijek njegov višekratnik – zaokružen na najbliži korak, od polovice naviše (uz 2 kg: 2,9 kg → 2 kg, 3 kg → 4 kg). Vozač koji je lakši za manje od pola koraka ne dobiva balast. To vrijedi pri vaganju, na listama i na uređaju na pontonu.',
  'listopt.ausgleich.fehler': 'Unesite broj od {min} do {max} kg, npr. {beispiel}. Ostaje {kg} kg.',
  // Ausgleich der Co-Piloten (R11-07, 26.11.2026).
  'listopt.coPilotAusgleich': 'Balast suvozača',
  'listopt.coPilotAusgleich.klasse': 'po klasi – prema najtežem suvozaču klase',
  'listopt.coPilotAusgleich.alle': 'preko svih suvozača – prema najtežem suvozaču klasa u kojima ima vozača',
  'listopt.coPilotAusgleich.hint':
    'Ako se u klasi izmjenjuju suvozači, ukupna težina treba u svakom pokušaju ostati ista. Lakši suvozač dobiva razliku kao balast – zaokružen korakom postavljenim gore (na najbliži korak, od polovice naviše), odvojeno od balasta vozača. Liste ga navode u zagradi iza njegova imena. Suvozač bez težine ili bez imena ne računa se. Imena i težine suvozača:',
  'listopt.coPilotAusgleich.link': 'Natjecanje → Raspodjela',

  'origin.style.aus': 'ne prikazuj',
  'origin.style.lang': 'puni naziv',
  'origin.style.kurz': 'kratica',
  'origin.style.flagge-lang': 'zastava + puni naziv',
  'origin.style.flagge-kurz': 'zastava + kratica',
  'origin.style.flagge': 'samo zastava',
  // „code“ ist hier das Kürzel eines Landes, nicht ein Fehlercode: „kratica“ (Glossar abbreviation), nicht „šifra“.
  'origin.style.flagNote': 'Zastave: njemačke savezne zemlje i države prepoznaju se po kratici ili nazivu (BY, Bayern; GER, DE, Deutschland, Germany). Što se ne prepozna, stoji kao tekst – koji su to podaci, pokazuje kartica „Vozači”. „Samo zastava” vrijedi na zaslonu: u ispisu uz nju stoji i kratica kako bi lista bila jednoznačna i u crno-bijelom ispisu. Za savezne zemlje prikazuje se zastava zemlje koju smije isticati svatko – ne službena zastava vlasti.',
  // Die Herkunftsarten heißen wie unter „Veranstaltung“ (event.origin.bundesland/land: „Savezna zemlja“, „Država“).
  'origin.style.noFlags': 'Zastave postoje za pripadnost „Savezna zemlja” i „Država” (na kartici „Natjecanje”), ne za klubove.',

  'short.title': 'Kratice',
  'short.hint': 'Zadano (sivo u polju): za njemačke savezne zemlje ISO kratice (BY, NW), za države kratice IOC-a (GER, SUI, NED) – i prema DM i prema UIM pravilima. Vlastiti unos ima prednost; klubovi i skupine ovdje dobivaju svoju kraticu.',
  'short.name': 'Naziv',
  'short.short': 'Kratica',
  'short.shortFor': 'Kratica – {name}',
  'short.newName': 'Dodatni naziv …',
} satisfies Record<keyof typeof de, string>
