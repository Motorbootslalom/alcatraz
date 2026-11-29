import type de from '../de/parallel'

/**
 * Kroatisch zu de/parallel.ts – genau dieselben Schlüssel. Die Wörter folgen dem Glossar (src/i18n/glossar/hr.yaml),
 * das die Begriffe der Regel 960 auf Kroatisch festlegt: staza = racecourse, pokušaj = attempt, runda = heat,
 * kvalifikacijska runda / „Kvalifikacije“ = preliminary heat, polufinale, mali finale, finale, razigravanje = re-run
 * (Pkt. 5.2.6; nie „ponavljanje“ – das ist die Wiederholung nach Ausfall), izjednačeni rezultat = dead heat,
 * kontrolna lista = run sheet, sudački zapisnik = WKR-Bogen, zaključati = festschreiben, preplitanje = interleaving.
 * Ein Platzhalter {round} steht im Nominativ – darum „Zaključaj: {round}“ (Stilregel `platzhalter`).
 */
export default {
  'parallel.title': 'Paralelni slalom',
  'parallel.hint':
    'Dvije paralelne staze (A i B). U svakom startu dva vozača iste klase voze jedan protiv drugoga na vrijeme (pravilo 960, toč. 4.4). Vozi se do klase 5. Parovi se u svakoj klasi slažu prema startnom redoslijedu; ima li klasa neparan broj vozača, s posljednjim vozi dummy (ne boduje se) – ili, bez strogog razdvajanja klasa, prvi vozač sljedeće klase u istom tipu čamca (taj slučaj pravilnik ne uređuje). Svaki par vozi dvaput: raniji start je 1. pokušaj, u 2. pokušaju zamjenjuju se staze i čamci. Tipovi čamaca se izmjenjuju – blok čine četiri vozača.',
  'parallel.strict': 'Strogo razdvajanje klasa (samo parovi iz iste klase)',
  'parallel.strictTitle':
    'Uključeno (zadano, pravilo 960, toč. 4.4): parovi samo unutar jedne klase, jedan dummy za svaku klasu s neparnim brojem vozača. Isključeno: preostali vozač takve klase vozi protiv prvog vozača sljedeće klase u istom tipu čamca; dummy postoji samo ako tip čamca ima neparan broj vozača.',
  'parallel.orderByStartNr': 'Klase poredane po svojem najmanjem startnom broju',
  'parallel.orderByStartNrTitle':
    'Slaže klase jednog tipa čamca prema njihovu najmanjem startnom broju umjesto po fiksnom redoslijedu – npr. kad manevriranje počinje klasom 3. Klase ostaju zajedno. Namijenjeno klasičnim startnim brojevima (1, 2, 3 …): kod brojeva po klasama (E01, 101 …) znamenke se razvrstavaju ispred slova, pa bi Dolphin vozio iza klasa 1 do 3.',
  // Rundennamen stehen auch auf den WKR-Bögen (config/sprache.ts bogenTexte, A-11). Vorlauf als Rundenname kurz
  // „Kvalifikacije“ (Glossar preliminary_heat `kurz`), im Satz „kvalifikacijska runda“; „mali finale“ und „finale“ sind
  // männlich (Glossar final). Nach dem Gedankenstrich klein wie im Satz (Stilregel `ueberschriften`).
  'parallel.round.pre': 'Kvalifikacije',
  'parallel.round.semi': 'Polufinale',
  'parallel.round.small': 'Mali finale',
  'parallel.round.final': 'Finale',
  'parallel.round.rerun': 'Razigravanje',
  'parallel.round.rerunOf': '{round} – razigravanje',
  'parallel.round.rerunOfN': '{round} – {n}. razigravanje',
  // Titel der Startliste: „Startna lista“ (Glossar starting_order `kurz` für Titel und Reiter).
  'parallel.startlist.title': 'Startna lista',
  'parallel.startlist.start': 'Start',
  // Wie bogen.entfaellt („otpada“): Die Zeile bleibt, der Start findet nicht statt.
  'parallel.startlist.cancelled': 'otpada',
  'parallel.rounds.title': 'Polufinale, mali finale, finale i razigravanje',
  'parallel.rounds.hint':
    'Za svaku klasu (pravilo 960, toč. 4.4): četiri najbolja vozača kvalifikacijske runde voze polufinale, parovi prema startnom broju; sva četiri vozača plasiraju se zajedno prema zbroju vremena obaju pokušaja. 1. i 2. plasirani voze finale, 3. i 4. plasirani mali finale (3. i 4. mjesto) – dvije zasebne runde, svaka s vlastitim startnim redoslijedom, listama, kontrolnim listama i rezultatima; mali finale vozi se prvi. Ostane li izjednačeni rezultat ondje gdje je za sastavljanje sljedeće runde potrebna odluka, dotični vozači ponovno voze oba pokušaja u razigravanju (toč. 5.2.6). Svaka se runda za svaku klasu zaključava ručno čim je prethodna runda potpuno unesena – tada postoje njezine liste, kontrolne liste i unos podataka. Nakon polufinala na redu su istodobno mali finale i finale, svaki s vlastitim gumbom.',
  'parallel.rounds.assumptions':
    'Pretpostavke koje pravilo 960 ne uređuje (organizacija): s 3 plasirana vozača u kvalifikacijskoj rundi polufinale se vozi s dummyjem, a treći tada drži 3. mjesto, mali finale za tu klasu otpada; s 2 plasirana vozača vozi se izravno finale; s 1 plasiranim vozačem vrijedi 1. mjesto iz kvalifikacijske runde. Vozač diskvalificiran u polufinalu, malom finalu ili finalu plasiran je posljednji u rundi (polufinale: 4. mjesto, mali finale: 4. mjesto, finale: 2. mjesto) i zadržava bodove tog mjesta; dva diskvalificirana vozača dijele mjesto. Isto vrijedi u razigravanju (za kvalifikacijsku rundu prema odluci korisnika): ono odlučuje samo o redoslijedu vozača s izjednačenim rezultatom, a vozač u njemu diskvalificiran plasira se na stražnje mjesto skupine. Niži startni broj počinje na stazi A; mali finale vozi se prije finala.',
  // Nur, solange PARALLEL_ANNAHMEN.finalsZusammen gilt (21.11.2026): sonst stimmte der Satz nicht.
  'parallel.rounds.assumptionFinals': '„Sve klase dalje” nakon polufinala zajedno zaključava mali finale i finale (oba proizlaze iz istog polufinala).',
  'parallel.rounds.none': 'Runde nakon kvalifikacija postoje tek kad je zaključan startni redoslijed kvalifikacija („Zaključaj preplitanje”).',
  'parallel.rounds.state.leer': 'zaključano, još ništa nije uneseno',
  'parallel.rounds.state.laeuft': 'unosi se',
  'parallel.rounds.state.fertig': 'dovršeno',
  'parallel.rounds.staleShort': 'više ne odgovara prethodnim rezultatima',
  // In den Hinweisen der Listen und der Druckdatei: Solange der Plan nicht passt, gibt es kein Gesamtergebnis.
  'parallel.rounds.staleHint': 'startni redoslijed više ne odgovara prethodnim rezultatima: izbrišite i ponovno zaključajte',
  'parallel.rounds.stale':
    'Zaključani startni redoslijed ove klase više ne odgovara rezultatima prethodne runde (primjerice nakon prosvjeda ili ispravljenog unosa). Ostaje kakav je ispisan i ne mijenja se automatski. Treba li ga ponovno sastaviti: izbrišite rundu i ponovno je zaključajte – zatim ponovno ispišite liste runde. Do tada klasa nema ukupnog rezultata paralelnog slaloma ni pojedinačnog poretka.',
  // „Qualified“ steht in Anführung, wo die Oberfläche auf die (unter UIM englische) Wertungsliste zeigt (SP-01), dahinter
  // die Erklärung – wie hr/wertung.ts notScored.hint.
  'parallel.rounds.rerun':
    'Izjednačeni rezultat između {numbers} ondje gdje je za sastavljanje sljedeće runde potrebna odluka – ni bolji pojedinačni pokušaj ih ne razdvaja. Moraju ponovno voziti oba pokušaja u razigravanju; nakon toga računa se samo vrijeme razigravanja (pravilo 960, toč. 5.2.6). Do tada u rezultatima runde nitko nije označen kao „Qualified” (kvalificirao se), u polufinalu nitko za finale; u kvalifikacijskoj rundi mjesta iza vozača s izjednačenim rezultatom već imaju svoje UIM bodove – vozač diskvalificiran u razigravanju plasira se na stražnje mjesto skupine.',
  'parallel.rounds.next': 'Sljedeće: {round} – {pairs}',
  'parallel.rounds.fix': 'Zaključaj: {round}',
  // „Alle Klassen weiter“ (Wunsch des Nutzers vom 19.11.2026): die nächste Runde aller Klassen in einem Schritt.
  'parallel.rounds.all': 'Sve klase dalje – zaključaj: {rounds}',
  'parallel.rounds.allHint': 'U jednom koraku zaključava sljedeću rundu za ove klase: {classes}. Runda se vozi isprepleteno kao kvalifikacije: mali i veliki čamci se izmjenjuju.',
  // Zusatz zu allHint, nur wenn „Alle Klassen weiter“ gerade beide Finals einer Klasse festschreibt (21.11.2026).
  'parallel.rounds.allFinals': 'Nakon polufinala mali finale i finale zajedno.',
  'parallel.rounds.allStay': 'Zasad ostaju gdje jesu: {classes}',
  'parallel.rounds.stay.laeuft': '{class} ({round}: još nije dovršeno)',
  'parallel.rounds.stay.rerun': '{class} (najprije {round}, zaključava se po klasama)',
  'parallel.rounds.stay.veraltet': '{class} ({round}: više ne odgovara prethodnim rezultatima)',
  'parallel.rounds.release': 'Izbriši: {round} …',
  // Dahinter folgt der Verweis auf den Reiter „Unos podataka“ (nav.erfassung) – darum „na kartici“ am Ende.
  'parallel.rounds.waiting': '{round}: nastavlja se tek kad svaki vozač odveze oba pokušaja ili bude diskvalificiran. Unosi se na kartici',
  'parallel.rounds.done': 'Sve runde odvožene – ukupni rezultat paralelnog slaloma je utvrđen:',
  'parallel.rounds.heat': 'Klasa',
  'parallel.rounds.head': 'Startni redoslijed · startova: {n} (parovi su odvojeni crtom)',
  'parallel.rounds.planHint': 'Zaključano i isprepleteno kao kvalifikacije: mali i veliki čamci se izmjenjuju, klase redoslijedom iz kvalifikacija – tako startovi stoje na sudačkim listama. Svaki par vozi svoja dva pokušaja u istom bloku, u 2. pokušaju sa zamijenjenim stazama i čamcima. Čim su liste runde ispisane, u rundi je nešto uneseno ili je runda započela u provedbi, kasnije zaključana klasa dodaje se samo na kraj.',
  'parallel.rounds.printed': '{round}: liste ispisane {time} – redoslijed runde ostaje; kasnije zaključana klasa dodaje se samo na kraj.',
  'parallel.rounds.printedShort': 'liste ispisane',
  // „Release print lock“ = „Otključaj ispis“ (Glossar lock).
  'parallel.rounds.unprint': 'Otključaj ispis …',
  'parallel.rounds.unprint.heading': 'Otključati ispis – {round}?',
  'parallel.rounds.unprint.text': '{round}: liste se tada više ne smatraju ispisanima. Ako se nakon toga neka klasa zaključa ili izbriše, runda se iznova slaže (mali i veliki čamac naizmjence), a njezine liste i kontrolne liste moraju se ponovno ispisati. Čim su u rundi unesene vrijednosti ili je runda započela u provedbi, njezin redoslijed ionako ostaje fiksan.',
  'parallel.rounds.unprint.confirm': 'Otključaj ispis',
  'parallel.rounds.reorder.heading': 'Ponovno složiti redoslijed – {rounds}?',
  'parallel.rounds.reorder.text': 'Ova runda već sadrži startove drugih klasa. S novom klasom iznova se isprepliće (mali i veliki čamac naizmjence) – startovi ostalih klasa se pomiču. Već ispisane liste i kontrolne liste ove runde tada više ne odgovaraju i moraju se ponovno ispisati.',
  'parallel.rounds.reorder.confirm': 'Zaključaj i ponovno složi',
  'parallel.rounds.release.heading': 'Izbrisati: {round} – {class}?',
  'parallel.rounds.release.text': 'Startovi klase uklanjaju se iz startnog redoslijeda ove runde; startovi drugih klasa ostaju, ali se na listama pomiču naprijed (dok u rundi ništa nije uneseno, iznova se isprepliće). Već ispisane liste i kontrolne liste runde tada više neće odgovarati.',
  'parallel.rounds.release.values':
    'Pritom će se izgubiti {n} unesena vrijednost (vremena, kazne, diskvalifikacije i kvačice „uneseno”; vozači klase u ovoj rundi: {starter}). Može se vratiti samo putem povijesti. | Pritom će se izgubiti {n} unesene vrijednosti (vremena, kazne, diskvalifikacije i kvačice „uneseno”; vozači klase u ovoj rundi: {starter}). Mogu se vratiti samo putem povijesti. | Pritom će se izgubiti {n} unesenih vrijednosti (vremena, kazne, diskvalifikacije i kvačice „uneseno”; vozači klase u ovoj rundi: {starter}). Mogu se vratiti samo putem povijesti.',
  'parallel.rounds.release.confirm': 'Izbriši rundu',
  'parallel.rounds.release.confirmValues': 'Izbriši rundu i {n} vrijednost | Izbriši rundu i {n} vrijednosti | Izbriši rundu i {n} vrijednosti',
  'parallel.stage.title': 'Ukupni rezultati',
  // Dahinter folgt der Verweis auf den Reiter „Preplitanje“ – darum „na kartici“ am Ende.
  'parallel.stage.open': 'Još bez ukupnog rezultata paralelnog slaloma: {classes}. Nastaje čim klasa odveze sve svoje runde; runde se zaključavaju na kartici',
  'parallel.stage.done': 'Ukupni rezultat paralelnog slaloma je utvrđen: {classes}. Mjesta 1 i 2 iz finala, 3 i 4 iz malog finala, od 5. mjesta iz kvalifikacijske runde.',
  'parallel.results.toFinal': 'Finale 1–2',
  'parallel.results.toFinal34': 'Mali finale',
  'parallel.results.rerunNote': 'Plasman odlučen razigravanjem (toč. 5.2.6): i dalje izjednačeni rezultat ondje gdje je bila potrebna odluka – nakon razigravanja računa se samo njegovo vrijeme.',
  'parallel.results.deadHeatSemi': '{class}, polufinale: izjednačeni rezultat između {numbers} na granici između finala i malog finala (3. i 4. mjesto) – ni bolji pojedinačni pokušaj ih ne razdvaja. Za 1. i 2. mjesto voze samo {n} vozača: ti vozači moraju ponovno voziti oba pokušaja u razigravanju, a računa se samo vrijeme razigravanja (pravilo 960, toč. 5.2.6); pritom ostaju na mjestima za koja su bili izjednačeni. Dok razigravanje ne bude odvoženo, lista ni za JEDNOG vozača klase ne navodi koji finale vozi. Razigravanje se zaključava na kartici',
  'parallel.fixed': 'Zaključano – ovaj se plan više ne preračunava.',
  'parallel.live': 'Još otvoreno – plan prati polje vozača dok preplitanje ne bude zaključano.',
  'parallel.warn.unplaced': 'Nije u zaključanom planu: {names}. Da biste ih uključili, otključajte preplitanje i ponovno ga zaključajte.',
  'parallel.warn.missing': 'Vozači iz zaključanog plana kojih više nema: {n} – na njihovo mjesto dolazi dummy; ako nedostaju oba vozača para, start otpada. Ostale pozicije ostaju.',
  'parallel.warn.boat': 'Klasa promijenjena nakon zaključavanja: {names}. Par i tip čamca više ne odgovaraju; otključajte preplitanje i ponovno ga zaključajte.',
  'parallel.attempt': 'Pokušaj',
  'parallel.smallBoats': 'Mali čamci:',
  'parallel.largeBoats': 'Veliki čamci:',
  // „dummy“ bleibt unübersetzt (Glossar, A-22); gebeugt wie ein Lehnwort: 2 dummyja, 5 dummyja (Glossar stil.unuebersetzt).
  'parallel.plusDummy': '{starters} + {n} dummy | {starters} + {n} dummyja | {starters} + {n} dummyja',
  'parallel.stats': 'Startova: {starts} · parova: {pairs} · blokova: {blocks}',
  'parallel.empty': 'Nema vozača za paralelni slalom – vozi se samo do klase 5.',
  'parallel.head': 'Startni redoslijed · startova: {n} (blokovi od četiri vozača odvojeni su crtom)',
  'parallel.boat': 'Čamac',
  'parallel.parcoursA': 'Staza A',
  'parallel.parcoursB': 'Staza B',
  'parallel.cancelled': 'otpada – oba vozača ovog starta više ne postoje',
  'parallel.swapTitle': '2. pokušaj – staze i čamci zamijenjeni',
  'parallel.dummy': 'Dummy',
  'parallel.dummyNote': 'ne boduje se · {boat}',
  // Die drei Listen je Racecourse: Zeit, Steg, Fahrweg – der Fahrweg heißt „prolaz“ (wie hr/listenoptionen.ts
  // wkr.parallel.intro und config/i18n/hr.yaml „samo prolaz“), die Bahn „staza“; „poligon“ ist der Parcours der
  // Verzahnung (course) und passt hier nicht.
  'parallel.lists.hint':
    'Šest zapisnika po rundi: za svaku od staza A i B vrijeme, ponton i prolaz. Retci su startovi zaključanog startnog redoslijeda, preko svih klasa; redak n isti je start na svih šest zapisnika. Dummy se prikazuje kao šrafirani redak bez unosa, kao i start koji otpada.',
  'parallel.lists.needPlan': 'Zapisnici paralelnog slaloma postoje tek kad je njegov startni redoslijed zaključan („Zaključaj preplitanje”) – inače bi na papiru stajao drukčiji redoslijed od onoga koji će se kasnije voziti:',
  'parallel.lists.round': 'Runda',
  'parallel.lists.racecourse': 'Staza',
  'parallel.lists.pages': 'Svaki se zapisnik dijeli zasebno, na što manje stranica, a startovi se na njih raspoređuju ravnomjerno (bez gotovo prazne posljednje stranice): zapisnik vremena prima više startova po stranici nego zapisnici pontona i prolaza iste staze. Stranica završava samo na kraju bloka. Koji retci pripadaju zajedno, kaže stupac „Start”. Praznih redaka nema – naknadna prijava ulazi novim startnim redoslijedom.',
  // „QR kôd“ mit Dach (Glossar penalty_code: kôd = Code, šifra = Fehlercode).
  'parallel.runsheet.hint': 'Dvije kontrolne liste po rundi, jedna za svaku stazu, s kućicom za svaku ispisanu stranicu njezina tri zapisnika – služi tome da se skupe prave stranice i drže zajedno. Njezin QR kôd u unosu podataka otvara samo zapisnike te staze. Koraci obrade rezultata nalaze se samo na kontrolnoj listi staze A. Nakon runde hrpe idu na obradu rezultata.',
  'parallel.attempt.1': '1. pokušaj',
  'parallel.attempt.2': '2. pokušaj',
  'parallel.results.hint':
    'Za svaku rundu i klasu lista pokušaja (dvije tablice, s kaznenim sekundama na svakom mjestu prolaza) i rezultati runde, koji se stalno računaju iz unesenih vrijednosti – te ukupni rezultati paralelnog slaloma čim klasa odveze sve runde. Ispisuje se ono što prikazuje odabir.',
  'parallel.results.needPlan': 'Rezultati paralelnog slaloma postoje tek kad je njegov startni redoslijed zaključan („Zaključaj preplitanje”) – samo iz startnog redoslijeda vidi se tko vozi na kojoj stazi u kojem pokušaju:',
  'parallel.results.empty':
    'Za paralelni slalom još ništa nije uneseno. Unosi se na kartici',
  'parallel.results.attempts': 'Pokušaji',
  'parallel.results.result': 'Rezultati',
  'parallel.results.combined': 'Zbroj vremena',
  // Block über den UIM points der Weiterkommenden (schräge Zelle) – Mehrzahl im generischen Maskulinum (Glossar
  // stil.geschlecht); die Kurzform „Kval.“ bliebe für einen Spaltenkopf.
  'parallel.results.qualified': 'Kvalificirani',
  'parallel.results.continued': '{title} (nastavak)',
  'parallel.results.view': 'Prikaz pokušaja',
  'parallel.results.view.attempt': 'po pokušaju',
  'parallel.results.view.racecourse': 'po stazi',
  'parallel.results.viewNote':
    'Prikaz dijeli listu pokušaja na „1. pokušaj” i „2. pokušaj” (sa stupcem staza) ili na „Staza A” i „Staza B” (sa stupcem pokušaj). Vrijednosti, plasman i vremenska oznaka liste u oba su prikaza isti.',
  'parallel.results.scope.alles': 'pokušaji i rezultati',
  'parallel.results.scope.attempts': 'samo pokušaji',
  'parallel.results.scope.result': 'samo rezultati',
  'parallel.results.order': 'Redoslijed',
  'parallel.results.rules':
    'Bodovanje svake runde: zbrajaju se vremena obaju pokušaja zajedno s kaznenim sekundama; ništa se ne odbacuje. Vozač koji još nije odvozio neki pokušaj stoji bez rezultata na 1. mjestu. Kvalifikacijska runda: diskvalificirani pokušaj (i X „Nije startao”) diskvalificira vozača iz cijelog paralelnog slaloma – zajedničko posljednje mjesto bez bodova; čim je klasa potpuna, vozači na mjestima 1–{n} su „Qualified” (kvalificirali su se), a za sve iza njih navode se UIM bodovi njihova plasmana. Polufinale, mali finale i finale: diskvalificirani vozač plasiran je posljednji u rundi i zadržava bodove tog mjesta. Bodovi za 1. i 2. mjesto navode se u rezultatima finala, oni za 3. i 4. mjesto u rezultatima malog finala, svi u ukupnim rezultatima.',
  'parallel.results.tie': 'Pri jednakom zbroju vremena obaju pokušaja (s kaznama) bolje je plasiran vozač s boljim vremenom pojedinačnog pokušaja (s kaznama).',
  // „vozači na mjestima 1–{n}“ statt „najboljih {n}“: {n} hat hier keine Zahlform, und nach der Zahl änderte sich das
  // Nomen (Glossar stil.zahlformen).
  'parallel.results.deadHeat': '{class}, kvalifikacijska runda: izjednačeni rezultat na granici prolaska dalje između {numbers} – ni bolji pojedinačni pokušaj ih ne razdvaja. U polufinale i finale idu samo vozači na mjestima 1–{n}: ti vozači moraju ponovno voziti oba pokušaja u razigravanju, a računa se samo vrijeme razigravanja (pravilo 960, toč. 5.2.6); pritom ostaju na mjestima za koja su bili izjednačeni. Vozač diskvalificiran u razigravanju plasira se na stražnje mjesto skupine. Dok razigravanje ne bude odvoženo, u CIJELOJ klasi nitko nije „Qualified” (kvalificirao se), a mjesta ispred skupine još nemaju UIM bodove (mjesta iza nje više se ne mijenjaju i već imaju svoje bodove); prolazak dalje za ovu klasu je blokiran, razigravanje se zaključava na kartici',
  'parallel.results.open': 'Još nije potpuno: {classes}. „Qualified” (kvalificirao se) i bodovi pojavljuju se tek kad je u klasi svaki vozač odvozio oba pokušaja ili je diskvalificiran.',
  'parallel.results.decided': 'Potpuno, vozači koji idu dalje su utvrđeni: {classes}.',
  'parallel.results.team': 'Čim je za paralelni slalom nešto uneseno, ekipni poredak po UIM bodovima računa s bodovima iz manevriranja i paralelnog slaloma. Pojedinačni poredak za svaku klasu nalazi se pod „Pojedinačni poredak” (odabir gore) čim su discipline klase gotove.',
  'parallel.plan.kept': 'Za ovaj su plan unesene vrijednosti. Zato ostaje zaključan i kad je preplitanje otključano, a prekidači gore ne mogu se mijenjati – inače papir, unos podataka i plan više ne bi odgovarali. Otpada tek s „Izbriši sve unesene vrijednosti” (Natjecanje → Ogledni podaci), a ne već kad se isprazni posljednje pojedinačno polje.',
} satisfies Record<keyof typeof de, string>
