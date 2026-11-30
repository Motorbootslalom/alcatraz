import type de from '../de/starter'

/**
 * Kroatisch zu de/starter.ts – genau dieselben Schlüssel. Die Wörter folgen dem Glossar (src/i18n/glossar/hr.yaml):
 * vozač = driver, startni broj = race number, klasa = class, godište = Jahrgang, preplitanje = interleaving,
 * pokušaj = attempt, odjava = withdrawal, balast = extra weight, prosječna težina = average weight.
 * Platzhalter stehen im Nominativ und lassen sich nicht beugen (Stilregel `platzhalter`): {class} bringt sein Wort mit
 * („Klasa 1“, „Dolphin“), darum steht davor ein Gedankenstrich oder ein Doppelpunkt statt „u klasu …“ (Probebilder B1).
 */
export default {
  // {origin} ist die Spaltenüberschrift der Herkunft („Klub“, „Država“, „Savezna zemlja“) – in Klammern, damit sie im
  // Nominativ bleiben kann.
  'starters.spellings': 'Različiti zapisi iste pripadnosti ({origin}): {list}. Imaju istu zastavu i kraticu i u ekipnom poretku računaju se kao jedna ekipa.',
  'starters.noFlag': 'Bez zastave – nije prepoznato kao {origin}: {list}. Na listama se ti podaci prikazuju kao tekst.',

  'starters.title': 'Upravljanje vozačima',
  'starters.hint':
    'Startni brojevi ostaju kakvi jesu – i uvezeni. Premještanje, „Promijeni redoslijed” i „Nasumično” mijenjaju redoslijed vozača i pritom samo preraspodjeljuju postojeće brojeve; sve tri mogućnosti rade samo dok preplitanje nije zaključano. Vozač kojemu se broj promijeni ručno ostaje na svom mjestu dok se lista ponovno ne posloži gumbom „Sortiraj”.',
  'starters.birthdateMissing': 'nedostaje',
  'starters.birthOutOfRange': 'Nije preuzeto – {class}: godina rođenja {year} ne odgovara, ondje startaju godišta {from}–{to} (mjerodavna je godina natjecanja).',
  'starters.birthOutOfRangeFor': 'Nije preuzeto za vozača {name} – {class}: godina rođenja {year} ne odgovara, ondje startaju godišta {from}–{to} (mjerodavna je godina natjecanja).',
  'starters.dateNotTaken': 'Nije preuzeto za vozača {name} – {reason}',
  'starters.birthNoClass': 'Ovo godište ne pripada nijednoj klasi: startaju godišta {years}.',
  'starters.addInClass': 'Dodaj u: {class}',
  'starters.addInClassTitle': 'Dodaje vozača {name} sa svim podacima u drugu klasu – {class}: ondje startaju godišta {from}–{to}.',
  'starters.addedIn': 'Dodano: {name} – {class}.',
  'starters.moveToClass': 'Premjesti u: {class}',
  'starters.jahrgang.badge': 'Pogrešno godište: {n}',
  'starters.jahrgang.titel': 'Pozor, godište ne odgovara klasi – {jahr}. u klasi {class} startaju godišta {from}–{to}; ništa nije zaključano:',
  'starters.jahrgang.andereKlasse': '{name}: godište {jahr} pripada klasi {class}.',
  'starters.jahrgang.keineKlasse': '{name}: godište {jahr} ne pripada nijednoj klasi – startaju godišta {years}.',
  'starters.moveToClassTitle': 'Preuzima datum rođenja i premješta vozača {name} u drugu klasu – {class}: ondje startaju godišta {from}–{to}.',
  'starters.moveToClassNumber': 'Startni broj se ondje dodjeljuje iznova (sljedeći slobodni broj klase).',
  'starters.movedTo': 'Premješteno: {name} – {class}.',
  'starters.movedToNr': 'Premješteno: {name} – {class}, sa startnim brojem {nr}.',
  'starters.moveLockedResults': 'Premještanje više nije moguće: rezultati su već uneseni.',
  'starters.classFixed': 'Klasa vozača više se ne može promijeniti: zaključano je preplitanje odnosno startni plan.',
  'starters.sex': 'Spol',
  // Die Kürzel M/F/D/n/a bleiben (A-13, domain/geschlecht.ts) – kroatisch wären es M/Ž; der Satz erklärt sie einmal.
  'starters.sexHint': 'Spol za listu ekipe (pravilo 960, toč. 3.7): M muški, F ženski, D ostalo, n/a nije navedeno; prazno = nije zabilježeno. U njemačkom sučelju M, W, D, k. A.',
  'starters.sex.M': 'muški',
  'starters.sex.F': 'ženski',
  'starters.sex.D': 'ostalo',
  'starters.sex.nA': 'nije navedeno',
  'starters.birthdateMissingCount': '{n} bez datuma rođenja | {n} bez datuma rođenja | {n} bez datuma rođenja',
  'starters.geburtstag.badge': '{n} rođendan za provjeru | {n} rođendana za provjeru | {n} rođendana za provjeru',
  'starters.geburtstag.badgeWarnung': '{n} rođendan: upozorenje | {n} rođendana: upozorenje | {n} rođendana: upozorenje',
  'starters.geburtstag.titel': 'Pravo starta prema rođendanu – samo napomena, ništa nije zaključano:',
  'starters.geburtstag.titelWarnung': 'Pozor, pravo starta prema rođendanu – molimo provjerite, ništa nije zaključano:',
  // {grenze} als Ordnungszahl vor „rođendan“ („6. rođendan“): So bleibt der Satz für jede Grenze richtig – „{grenze}
  // godina“ bräuchte je nach Zahl „godinu“, „godine“ oder „godina“.
  'starters.geburtstag.zuJung': '{name}: {grenze}. rođendan tek {geburtstag} – {class}: pravo starta od {grenze}. rođendana.',
  'starters.geburtstag.zuAlt': '{name}: {grenze}. rođendan već {geburtstag} – {class}: pravo starta samo prije {grenze}. rođendana.',
  'starters.geburtstag.knappAb': '{name} ima {grenze}. rođendan {geburtstag} ({abstand}) – {class}: smije startati tek od toga dana.',
  'starters.geburtstag.knappBis': '{name} ima {grenze}. rođendan {geburtstag} ({abstand}) – {class}: smije startati samo do {letzterTag}.',
  'starters.geburtstag.knappAbNochZuJung': '{name} ima {grenze}. rođendan {geburtstag} ({abstand}) – {class}: smije startati tek od toga dana, prvog dana natjecanja dakle još ne.',
  'starters.geburtstag.knappBisSchonZuAlt': '{name} ima {grenze}. rođendan {geburtstag} ({abstand}) – {class}: smije startati samo do {letzterTag}, prvog dana natjecanja dakle više ne.',
  'starters.geburtstag.nahAb': 'Rođendan blizu dana natjecanja: {name} ima {grenze}. rođendan {geburtstag} ({abstand}) – {class}: pravo starta od {grenze}. rođendana, molimo provjerite.',
  'starters.geburtstag.nahBis': 'Rođendan blizu dana natjecanja: {name} ima {grenze}. rođendan {geburtstag} ({abstand}) – {class}: pravo starta samo prije {grenze}. rođendana, molimo provjerite.',
  'starters.geburtstag.pruefenAb': '{name}: {grenze}. rođendan {geburtstag} – prije dana natjecanja? {class}: pravo starta od {grenze}. rođendana.',
  'starters.geburtstag.pruefenBis': '{name}: {grenze}. rođendan {geburtstag} – nakon dana natjecanja? {class}: pravo starta samo prije {grenze}. rođendana.',
  'starters.geburtstag.abstand.vor': '{n} dan prije prvog dana natjecanja | {n} dana prije prvog dana natjecanja | {n} dana prije prvog dana natjecanja',
  'starters.geburtstag.abstand.am': 'na prvi dan natjecanja',
  'starters.geburtstag.abstand.nach': '{n} dan nakon prvog dana natjecanja | {n} dana nakon prvog dana natjecanja | {n} dana nakon prvog dana natjecanja',
  'starters.geburtstag.tage': '{n} dan | {n} dana | {n} dana',
  'starters.geburtstag.tag':
    'Mjereno na dan {tag}, prvi dan natjecanja: jasno upozorenje pojavljuje se kad je netko toga dana premlad ili prestar ili mu je rođendan do {warnung} prije ili poslije toga dana – traje li natjecanje više dana, računa se dan kada vozač starta. Smije li vozač toga dana startati, ali rođendan mu je od toga dana udaljen najviše {hinweis}, pojavljuje se napomena. Vozači ostaju kakvi jesu – o tome tko starta odlučuje organizator natjecanja.',
  'starters.geburtstag.ohneTag': 'Bez datuma natjecanja računa se samo godina: je li rođendan prije ili poslije dana natjecanja? S datumom pod „Natjecanje” provjera računa točno na dan i navodi samo one koji su toga dana premladi ili prestari ili im je rođendan do {hinweis} prije ili poslije toga dana.',
  'starters.classLine': '{count} · dob {min}–{max} · godišta {from}–{to}',
  'starters.manual': 'Dodaj vozača',
  'starters.editNumbers': 'Uredi',
  'starters.editNumbersTitle': 'Uredi startne brojeve i podatke, promijeni redoslijed',
  'starters.order.change': 'Promijeni redoslijed',
  'starters.order.changeTitle':
    'Uključi sortiranje klikom na zaglavlja stupaca: prvi klik sortira uzlazno A→Z (↑), drugi silazno Z→A (↓), treći uklanja oznaku – redoslijed tada ostaje kakav jest. Pri jednakim vrijednostima ostaje dosadašnji redoslijed – najprije ime, zatim prezime daje prezime i ime. Postojeći startni brojevi se samo preraspodjeljuju.',
  'starters.order.by': 'Sortiraj po stupcu {column} – uzlazno (A→Z)',
  'starters.order.byDesc': 'Sortirano silazno (Z→A) po stupcu {column} – klikom se uklanja oznaka, redoslijed ostaje',
  'starters.order.byAsc': 'Sortirano uzlazno (A→Z) po stupcu {column} – klikom se sortira silazno (Z→A)',
  'starters.order.random': 'Nasumično',
  'starters.order.randomTitle': 'Nasumično izmiješaj – svaki klik miješa iznova. Postojeći startni brojevi se samo preraspodjeljuju.',
  'starters.order.locked': 'Sortiranje i premještanje zaključano: preplitanje je zaključano – startni brojevi ostaju kakvi jesu.',
  'starters.order.unsorted': 'Najprije „Sortiraj”: lista nije poredana po startnim brojevima.',
  'starters.order.all': 'Sve klase',
  'starters.order.allHint': 'Svaka se klasa sortira zasebno; redoslijed klasa ostaje.',
  'starters.clear': 'Isprazni',
  // {name} ist hier die Klasse („Klasa 1“) – vorn mit Doppelpunkt, damit sie im Nominativ bleibt.
  'starters.clearConfirm': '{name}: ukloniti sve vozače (ukupno {n})?',
  'starters.withdraw.title': 'Više se ne može ukloniti – umjesto toga unesi kao „nije startao” …',
  'starters.withdraw.heading': '{who} se više ne može ukloniti',
  'starters.withdraw.why':
    'Natjecanje je već počelo: rezultati su uneseni, a ispisani sudački zapisnici sadrže redak ovog vozača. Kad bi nedostajao u unosu podataka, papir i zaslon više ne bi odgovarali jedno drugome.',
  'starters.withdraw.offer':
    'Umjesto toga vozač može biti unesen kao „nije startao”: u pokušaju dobiva X („{dns}”) u stupcu „{column}” zapisnika „{list}”. Njegov je redak tada šrafiran na svim zapisnicima unosa podataka, a u plasmanu je posljednji. Ako se kasnije dodaju pokušaji, i ondje dobiva X. | Umjesto toga vozač može biti unesen kao „nije startao”: u svakom pokušaju (od 1 do {n}, i u onima koji tek dolaze) dobiva X („{dns}”) u stupcu „{column}” zapisnika „{list}”. Njegovi su retci tada šrafirani na svim zapisnicima unosa podataka, a u plasmanu je posljednji. Ako se broj pokušaja kasnije poveća, i ondje dobiva X. | Umjesto toga vozač može biti unesen kao „nije startao”: u svakom pokušaju (od 1 do {n}, i u onima koji tek dolaze) dobiva X („{dns}”) u stupcu „{column}” zapisnika „{list}”. Njegovi su retci tada šrafirani na svim zapisnicima unosa podataka, a u plasmanu je posljednji. Ako se broj pokušaja kasnije poveća, i ondje dobiva X.',
  'starters.withdraw.free': 'Pokušaj {runs} dobiva X. | Pokušaji {runs} dobivaju X. | Pokušaji {runs} dobivaju X.',
  'starters.withdraw.already': 'Pokušaj {runs} već ima X. | Pokušaji {runs} već imaju X. | Pokušaji {runs} već imaju X.',
  'starters.withdraw.kept': 'Pokušaj {runs} već ima unesene vrijednosti i ostaje kakav jest. | Pokušaji {runs} već imaju unesene vrijednosti i ostaju kakvi jesu. | Pokušaji {runs} već imaju unesene vrijednosti i ostaju kakvi jesu.',
  'starters.withdraw.parallel': 'Paralelni slalom: i ondje se X unosi u svaki pokušaj za koji još ništa nije uneseno – {rounds}.',
  'starters.withdraw.keptNote': 'Ništa se ne prepisuje i ništa se ne briše. Ako vozač ni ondje nije startao, X unesite ručno u unosu podataka.',
  'starters.withdraw.undo': 'Poništavanje: ako vozač ipak starta, uklonite X tog pokušaja u unosu podataka. ↺ u retku vozača poništava odjavu u cjelini.',
  // Die Spalte heißt auf kroatischen Bögen „Diskv.“ (config/i18n/hr.yaml, Glossar disqualification) – nicht „Disk.“.
  'starters.withdraw.none': 'Shema za ovu klasu nema zapisnik sa stupcem „Diskv.” – X ovdje ne može biti automatski unesen.',
  'starters.withdraw.confirm': 'Unesi kao „nije startao”',
  'starters.withdraw.mark': 'nije startao',
  'starters.reinstate.heading': 'Poništiti odjavu – {who}?',
  'starters.reinstate.text': 'X („{dns}”) uklanja se u pokušaju {runs}. | X („{dns}”) uklanja se u pokušajima {runs}. | X („{dns}”) uklanja se u pokušajima {runs}.',
  'starters.reinstate.nothing': 'Ni u jednom pokušaju X („{dns}”) nije jedini unos za ovog vozača – unesene vrijednosti ostaju nepromijenjene.',
  'starters.reinstate.parallel': 'Paralelni slalom: i ondje se X uklanja gdje ništa drugo nije uneseno – {rounds}.',
  'starters.reinstate.note': 'Pokušaji u kojima je osim X-a uneseno još nešto ostaju kakvi jesu. Budući pokušaji više ne dobivaju X automatski.',
  'starters.reinstate.confirm': 'Poništi odjavu',
  'starters.empty': 'U ovoj klasi još nema vozača.',
  'starters.duplicate': 'Startni broj dodijeljen dvaput',
  'starters.move.first': 'Na vrh',
  'starters.move.up': 'Jedno mjesto gore',
  'starters.move.down': 'Jedno mjesto dolje',
  'starters.move.last': 'Na dno',
  'starters.birthLabel': 'Datum rođenja (godišta {from}–{to})',

  'starters.sort': 'Sortiraj',
  'starters.sortTitle': 'Ponovno poredaj listu po startnim brojevima',
  'starters.editDone': 'Gotovo',
  'starters.duplicateBlock':
    'Barem jedan startni broj dodijeljen je dvaput. Najprije ga ispravite – do tada uređivanje ostaje otvoreno.',

  'import.toggle': 'Razmjena s Excelom (uvoz / izvoz)',
  'import.hint':
    'Kopirajte ćelije iz Excela i zalijepite ih ispod kako biste preuzeli listu vozača. Gumbi desno kopiraju listu vozača ili isprepleteni startni redoslijed natrag u Excel.',
  'import.label': 'Zalijepite listu vozača (ćelije kopirane iz Excela)',
  // Die Köpfe Klasse, Nachname … bleiben deutsch: Sie sind die Namen, die der Import erkennt (A-13, import/tsv.ts).
  'import.placeholder':
    'Ovdje zalijepite ćelije iz Excela …\n\nS retkom zaglavlja (redoslijed nije bitan): Klasse, Nachname, Vorname, Größe, Verein, Geburtsdatum, Startnummer\nBez retka zaglavlja (fiksni redoslijed): startni broj · klasa · prezime · ime · klub · savezna zemlja · datum rođenja · veličina',
  // Datumsmuster mit „GGGG“ (godina) wie date.pattern im Glossar (stil.datum).
  'import.columns':
    'Prepoznati stupci (s retkom zaglavlja, redoslijed nije bitan): Klasse/Class (klasa), Nachname/Surname (prezime), Vorname/First name (ime), Verein/Club (klub), Bundesland/State (savezna zemlja), Geburtsdatum/Birthdate (datum rođenja: GGGG-MM-DD, DD.MM.GGGG ili DD/MM/GGGG – s kosom crtom uvijek najprije dan), Größe/Size (veličina), Startnummer (i „S-Nr.”). Postojeći startni brojevi ostaju nepromijenjeni; dodaju se samo oni koji nedostaju.',
  'import.preview': 'Pretpregled – broj vozača: {n}',
  'import.header': 'prepoznat redak zaglavlja',
  'import.fixed': 'fiksni redoslijed stupaca',
  'import.skipped': '{n} redak preskočen | {n} retka preskočena | {n} redaka preskočeno',
  'import.replace': 'Zamijeni listu',
  'import.replaceTitle':
    'Zalijepljena lista tada vrijedi kao cjelina. Prepoznati vozači zadržavaju svoje dodjele.',
  'import.merge': 'Dodaj na listu',
  'import.mergeTitle': 'Dodaje samo nove vozače; ista imena u istoj klasi se preskaču.',
  'import.done': '✓ Preuzeto vozača: {n}.',
  'import.classErrors': '{n} vozač je u klasi koja ne odgovara godini rođenja: | {n} vozača su u klasi koja ne odgovara godini rođenja: | {n} vozača je u klasi koja ne odgovara godini rođenja:',
  'import.classError': '{name}: {class}, godište {year} – ondje startaju godišta {from}–{to}. Ovo godište pripada drugoj klasi – {fits}.',
  'import.classErrorNone': '{name}: {class}, godište {year} – ondje startaju godišta {from}–{to}. Ovo godište ne pripada nijednoj klasi pravilnika – startaju godišta {years}.',
  'import.classErrorsFix': 'Molimo ispravite listu (klasu ili datum rođenja) i ponovno je zalijepite – ili, gdje godište pripada drugoj klasi, uvezite vozača ondje, a gdje ne pripada nijednoj, izostavite ga („Ispravi sve” čini oboje). Prije toga ništa se ne preuzima. Mjerodavna je godina natjecanja ({year}).',
  'import.takeInClass': 'Uvezi u: {class}',
  // „{listed} → {class}“ wie import.movedItem: „umjesto {listed}“ verlangte den Genitiv der Klasse.
  'import.takeInClassTitle': 'Pri lijepljenju uvozi vozača {name} u drugu klasu: {listed} → {class}. Sama lista ostaje kakva jest – pri sljedećem lijepljenju redak se ponovno ističe.',
  'import.moved': '{n} vozač se uvozi u drugu klasu od one na listi: | {n} vozača se uvoze u drugu klasu od one na listi: | {n} vozača se uvozi u drugu klasu od one na listi:',
  'import.movedItem': '{name}: {listed} → {class}',
  'import.movedUndo': 'poništi',
  'import.movedUndoTitle': 'Vrati vozača {name} kao na listi – {listed}; redak tada zaustavlja uvoz.',
  'import.fixAll': 'Ispravi sve',
  'import.fixAllTitle': 'Uvozi svakog ovdje navedenog vozača u klasu njegova godišta; vozači koji ne pripadaju nijednoj klasi izostavljaju se. Mjerodavna je godina natjecanja ({year}) – ispod je svaka promjena navedena s „poništi”.',
  'import.leaveOut': 'Izostavi',
  'import.leaveOutTitle': 'Pri lijepljenju izostavi vozača {name} – godište ne pripada nijednoj klasi. Sama lista ostaje kakva jest.',
  'import.left': '{n} vozač se izostavlja – godište ne pripada nijednoj klasi: | {n} vozača se izostavljaju – godište ne pripada nijednoj klasi: | {n} vozača se izostavlja – godište ne pripada nijednoj klasi:',
  'import.leftItem': '{name} (godište {year})',
  'import.leftUndoTitle': 'Ponovno uključi vozača {name} – redak tada zaustavlja uvoz.',
  'import.dateUnreadable': '{n} datum rođenja nije prepoznat ({values}) – polje ostaje prazno; prepoznaju se dd.mm.gggg, gggg-mm-dd, dd/mm/gggg (najprije dan), sama godina i Excelovi serijski brojevi. | {n} datuma rođenja nisu prepoznata ({values}) – polja ostaju prazna; prepoznaju se dd.mm.gggg, gggg-mm-dd, dd/mm/gggg (najprije dan), sama godina i Excelovi serijski brojevi. | {n} datuma rođenja nije prepoznato ({values}) – polja ostaju prazna; prepoznaju se dd.mm.gggg, gggg-mm-dd, dd/mm/gggg (najprije dan), sama godina i Excelovi serijski brojevi.',
  'import.noBirthdate': '{n} vozač bez datuma rođenja – klasa se ondje ne može provjeriti. | {n} vozača bez datuma rođenja – klasa se ondje ne može provjeriti. | {n} vozača bez datuma rođenja – klasa se ondje ne može provjeriti.',
  'import.none': 'Nije prepoznat nijedan vozač – molimo provjerite format.',
  'import.line': 'Redak {line}: {reason}',
  'import.more': '… i još {n}',
  'import.skip.unknownClass': 'nepoznata klasa „{value}”',
  'import.skip.noName': 'nema imena',
  // Die erkannten Schreibweisen bleiben wörtlich: Der Import kennt keine kroatischen (A-13, domain/geschlecht.ts).
  'import.sexUnknown': '{n} podatak o spolu nije prepoznat ({values}) – polje ostaje prazno; prepoznaju se M, male, männlich; F, W, female, weiblich; D, diverse, divers; n/a, not specified, k. A., keine Angabe. | {n} podatka o spolu nisu prepoznata ({values}) – polja ostaju prazna; prepoznaju se M, male, männlich; F, W, female, weiblich; D, diverse, divers; n/a, not specified, k. A., keine Angabe. | {n} podataka o spolu nije prepoznato ({values}) – polja ostaju prazna; prepoznaju se M, male, männlich; F, W, female, weiblich; D, diverse, divers; n/a, not specified, k. A., keine Angabe.',
  'import.duplicates': '{n} vozač je već bio u svojoj klasi pa je preskočen. | {n} vozača su već bila u svojoj klasi pa su preskočena. | {n} vozača je već bilo u svojoj klasi pa je preskočeno.',
  'import.numbers.unchanged': 'startni brojevi preuzeti nepromijenjeni',
  'import.numbers.kept':
    '{n} vozač bez startnog broja prepoznat po klasi i imenu – zadržan dosadašnji broj | {n} vozača bez startnog broja prepoznata po klasi i imenu – zadržani dosadašnji brojevi | {n} vozača bez startnog broja prepoznato po klasi i imenu – zadržani dosadašnji brojevi',
  'import.numbers.allAssigned': 'startni brojevi nisu pronađeni – dodijeljeni u svakoj klasi prema veličini',
  'import.numbers.someAssigned': 'vozači bez startnog broja: {n} – dopunjeno, svi ostali nepromijenjeni',
  'import.numbers.moved': 'osim {n} startnog broja navedene klase ({values}) – preuzet u drugoj klasi i ondje ponovno dodijeljen | osim {n} startna broja navedenih klasa ({values}) – preuzeti u drugoj klasi i ondje ponovno dodijeljeni | osim {n} startnih brojeva navedenih klasa ({values}) – preuzeti u drugoj klasi i ondje ponovno dodijeljeni',
  'import.copyStarters': 'Kopiraj listu vozača',
  'import.copyStartersTitle': 'Kopiraj listu vozača u međuspremnik za Excel',
  'import.copyStartlist': 'Kopiraj startni redoslijed (isprepleten)',
  'import.copyStartlistTitle': 'Kopiraj isprepleteni startni redoslijed u međuspremnik za Excel',

  'lock.text': 'Rezultati su već uneseni – polje vozača je zato fiksno: vozači se više ne mogu uvoziti, dodavati ni uklanjati, a ne može se stvoriti ni ogledno polje vozača. Podaci vozača (ime, startni broj, datum rođenja …) i dalje se mogu mijenjati. Za vozača koji više ne nastupa: × uz vozača nudi da ga se u svakom pokušaju unese kao „nije startao”.',
  'lock.fix': 'Zaključavanje se može ukloniti samo brisanjem unesenih vrijednosti:',
  // Wortlaut der Knöpfe und Reiter wie in hr/veranstaltung.ts (demo.values.clear, demo.title) und hr/verlauf.ts
  // (backup.reset, files.title).
  'lock.clear': '„Izbriši sve unesene vrijednosti” (Natjecanje → Ogledni podaci)',
  'lock.or': 'ili',
  'lock.reset': '„Vrati sve na početak” (Postavke → Datoteke)',
  'lock.short': 'Zaključano: rezultati su već uneseni.',

  'weigh.title': 'Vaganje',
  'weigh.hint': 'Liste vaganja (pod „Liste”) ekipe dobivaju pri akreditaciji. Ovdje unesite težine istim redoslijedom; Enter prelazi na sljedeće polje. Tko je lakši od prosječne težine svoje klase, razliku dobiva kao balast.',
  'weigh.progress': 'Izvagano: {done} od {total}',
  'weigh.all': 'Sve',
  'weigh.printLists': 'Ispiši liste vaganja',
  // Ohne Schlusspunkt: Vereinsnamen enden oft auf „e.V.“ (sonst „e.V..“). Doppelpunkt statt „za {origin}“, damit der
  // Name ungebeugt stehen kann.
  'weigh.printListsTitle': 'Otvara „Liste” → liste vaganja: {origin}',
  'weigh.printListsTitleAll': 'Otvara „Liste” → sve liste vaganja',
  'weigh.noOrigin': 'Bez pripadnosti',
  'weigh.standard': 'Prosječna težina',
  'weigh.weight': 'Težina (kg)',
  'weigh.weightFor': 'Težina vozača {name} u kg',
  'weigh.ballast': 'Balast',
  'weigh.standards': 'Prosječne težine',
  'weigh.standardsHint': 'Statistička prosječna težina za svaku klasu u kg. Vrijednosti dolaze iz pravilnika {rulebook} i za ovo se natjecanje mogu promijeniti. Ispisuju se na listama vaganja i određuju balast.',
  'weigh.preset': 'Zadano prema pravilniku {rulebook}: {kg} kg',
  'weigh.ownNote': 'Istaknute vrijednosti razlikuju se od pravilnika {rulebook}.',
  'weigh.reset': 'Vrati na vrijednosti pravilnika {rulebook}',
  // {name} ist die Klasse („Klasa 1“, „Dolphin“) – in Klammern, damit sie im Nominativ bleiben kann.
  'weigh.standardFor': 'Prosječna težina ({name}) u kg',
} satisfies Record<keyof typeof de, string>
