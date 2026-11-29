import type de from '../de/veranstaltung'

/** Kroatisch zu de/veranstaltung.ts – genau dieselben Schlüssel. */
export default {
  'event.title': 'Natjecanje',
  'event.intro':
    'Svi podaci ostaju u ovom pregledniku. Nema poslužitelja ni prijave korisnika – tko želi sačuvati podatke ili ih prenijeti na drugo računalo, preuzima sigurnosnu kopiju na kartici „Postavke”. Samo ako je pod „Provedba → Uređaji” uključen rad s uređajima, startni broj, ime, pripadnost i klasa vozača idu šifrirano preko vanjskog poslužitelja na semafor i gledateljima.',
  'event.name': 'Naziv',
  'event.namePlaceholder': 'npr. 30. Möwepokal',
  'event.year': 'Godina',
  'event.date': 'Datum',
  'event.dateHint': 'Datum: prvi dan natjecanja, neobavezno.',
  'event.dateHintGeburtstag': 'Pomoću njega kartica „Vozači” provjerava pravo na start prema rođendanu, točno na dan ({grenzen}) – samo kao napomena, ništa se ne zaključava. Za godišta i dalje vrijedi godina.',
  // {class} = „Klasa 3“ (bringt sein Nomen mit, glossar/hr.yaml stil.probebilder (4)); „rođendan“ mit Ordnungszahl.
  'event.dateGrenzeAb': '{class} od {jahre}. rođendana',
  'event.dateGrenzeBis': '{class} samo do {jahre}. rođendana',
  // „godina {year}“ mit der Zahl im Nominativ, damit kein Fall an der gesprochenen Zahl hängt.
  'event.dateOtherYear': 'Datum pada u godinu {year}, a natjecanje je u godini {eventYear}: godišta se računaju prema godini {eventYear}, rođendani prema datumu. Je li jedno od toga pogrešno?',
  'event.kind': 'Vrsta',
  'event.kind.meisterschaft': 'Prvenstvo',
  'event.kind.club': 'Klupsko prvenstvo',
  'event.runs': 'Pokušaji',
  'event.origin': 'Pripadnost',
  'event.origin.verein': 'Klub',
  'event.origin.bundesland': 'Savezna zemlja',
  'event.origin.land': 'Država',
  'event.origin.none': 'bez',
  'event.rulebook': 'Pravilnik',
  'event.rulebookLocked': 'Rezultati su već uneseni – pravilnik se više ne može promijeniti: o njemu ovise liste, polja i bodovanje. Ponovno se može promijeniti kad se izbrišu sve unesene vrijednosti („Izbriši sve unesene vrijednosti” pod „Ogledni podaci”).',
  'event.setup': 'Shema',
  'event.setupManoever': 'Shema za manevriranje',
  // Die drei Listen (Zeit, Steg, Fahrweg) je Racecourse – „prolaz“ für den Fahrweg (en „course“ als Listenname), wie
  // listenoptionen.ts wkr.parallel.intro, parallel.ts parallel.lists.hint und config/i18n/hr.yaml „samo prolaz“.
  'event.parallelSetup': 'Paralelni slalom zasebno je natjecanje na drugom poligonu i zato ima vlastitu shemu: „{setup}” (vrijeme, ponton i prolaz, za stazu A i za stazu B). Njegovi zapisnici nalaze se pod „Liste” čim je startni redoslijed zaključan.',
  'event.rulebookNote.manoever': 'Prema ovom pravilniku vozi se samo manevriranje.',
  'event.rulebookNote.parallel': 'Prema ovom pravilniku postoje dva zasebna natjecanja: manevriranje i paralelni slalom. Startni redoslijed paralelnog slaloma nalazi se pod „Preplitanje”.',
  'event.setupNote': 'Shema određuje sudačka mjesta i liste koje se ondje vode. Tko sjedi na kojoj listi, određuje se dolje u bloku „Raspodjela”. Vlastite sheme izrađuju se na kartici „Postavke”.',
  'event.foreignClasses': 'Pravilnik {rulebook} ne poznaje ove klase, ali u njima još ima vozača: {classes}.',
  'event.preview': 'Ogledni prikaz: ovako izgledaju liste ove sheme',
  'event.note':
    'Godina određuje koja godišta pripadaju kojoj klasi. Na klupskom prvenstvu pripadnost se ne prikazuje.',

  // „shema“ ist weiblich.
  'event.setupOwn': '{name} (vlastita)',

  'demo.title': 'Ogledni podaci',
  'demo.intro':
    'Za isprobavanje može se izraditi polje vozača s izmišljenim imenima. Stvarni vozači uvoze se na kartici „Vozači”.',
  'demo.perClass': 'Vozači po klasi',
  'demo.perClass.sum': 'ukupno {n} (prijedlog {gesamt})',
  // Hand-Zahlen je Klasse bleiben beim Verteilen (Nutzer 22.11.2026, R7-51, BS3 umgebaut/BS4). „Vrati na početak“ wie
  // „Reset operation“ = „Vrati provedbu na početak“ (glossar/hr.yaml operation) – nicht „Poništi“, das ist undo.
  'demo.perClass.reset': 'Vrati na početak',
  'demo.perClass.resetTitle': 'Zaboravi ručno postavljene brojeve i ponovno raspodijeli ukupan broj na sve klase',
  'demo.perClass.handTitle': 'Postavljeno ručno – ostaje kad se promijeni ukupan broj',
  'demo.total': 'Ukupno vozača',
  'demo.total.redraw': 'Novi prijedlog',
  'demo.total.redrawTitle': 'Napravi novi prijedlog: ukupan broj u rasponu za ovu vrstu natjecanja, raspodijeljen na klase – zamjenjuje i brojeve po klasi',
  // {art} steht nach „za“ im Akkusativ (demo.total.art.*: Akkusativ = Nominativ bei „prvenstvo“).
  'demo.total.hint': 'Prijedlog za {art}: {von}–{bis} vozača. Raspoređuju se po klasama kao u stvarnim poljima – malo u najmlađoj, najviše u 4 i 5. Broj po klasi može se poslije promijeniti; novi ukupan broj ponovno ih raspoređuje.',
  'demo.total.art.club': 'klupsko prvenstvo',
  'demo.total.art.verein': 'prvenstvo s klubovima',
  'demo.total.art.land': 'prvenstvo po saveznim zemljama ili državama',
  'demo.generate': 'Izradi ogledno polje vozača',
  'demo.confirm': 'Želite li postojeće vozače ({n}) zamijeniti izmišljenima?',
  'demo.origins': 'Pripadnosti (prazno = neograničeno)',
  'demo.origins.unlimited': 'neograničeno',
  'demo.origins.hint': 'S brojem se vozači redom raspoređuju na samo toliko klubova, saveznih zemalja ili država (prema pripadnosti na natjecanju) – za isprobavanje ekipnog poretka.',
  'demo.origins.none': 'Ogledni vozači ne dobivaju pripadnost – nema se što raspoređivati.',
  'demo.originNote': 'Vozači dobivaju pripadnost odabranu gore za natjecanje: {origin}.',
  'demo.originNote.club': 'Klupsko prvenstvo – prvenstvo bez klubova: ogledni vozači ne dobivaju pripadnost.',
  'demo.originNote.none': 'Gore za natjecanje nije odabrana pripadnost („bez”): vozači je ne dobivaju.',
  'demo.crew.title': 'Raspored sudaca i vaganje',
  'demo.crew.intro': 'Da bi se mogli pregledati zapisnici s imenima i balast: izmišljeni suci za svaku listu iz rasporeda sudaca (dvije do tri osobe po listi) i izmišljene težine oko prosječne težine svake klase – dio lakši, kako bi nastao balast. Kao i stvarna imena, spremaju se u sigurnosnu kopiju, nikad u predložak.',
  'demo.crew.fill': 'Unesi ogledni raspored sudaca',
  // Zahl als Wert hinter dem Doppelpunkt: „od {total} lista“ hinge sonst an der Zahlform von {total}.
  'demo.crew.count': 'Popunjene liste: {done} od {total}',
  'demo.crew.noLists': 'Nema liste za popunjavanje: još nema poligona.',
  'demo.crew.confirm': '{n} lista već ima ime. Želite li ga zamijeniti izmišljenim imenima? Ostala raspodjela ostaje. | {n} liste već imaju imena. Želite li ih zamijeniti izmišljenim imenima? Ostala raspodjela ostaje. | {n} lista već ima imena. Želite li ih zamijeniti izmišljenim imenima? Ostala raspodjela ostaje.',
  'demo.weights.fill': 'Unesi ogledne težine',
  'demo.weights.confirm': '{n} vozač je već izvagan. Želite li njegovu težinu zamijeniti izmišljenom? | {n} vozača su već izvagana. Želite li njihove težine zamijeniti izmišljenima? | {n} vozača je već izvagano. Želite li njihove težine zamijeniti izmišljenima?',
  'demo.values.heatNote': 'Popunjava se samo odabrano; ono što je ondje već uneseno zamjenjuje se. Runda paralelnog slaloma može se odabrati čim je njezin startni redoslijed zaključan.',

  'demo.values.roundNote': 'U ovoj rundi popunjavaju se samo pokušaji za koje još ništa nije uneseno – sve ostale vrijednosti ostaju (runde nakon kvalifikacija zaključavaju se po klasama).',
  'demo.values.what': 'Što se popunjava',
  'demo.values.clearSelected': 'Izbriši vrijednosti odabranog',
  'demo.values.clearSelectedConfirm': 'Želite li izbrisati unesene vrijednosti odabranog? Sve ostale vrijednosti ostaju.',
  'demo.values.title': 'Ogledne vrijednosti',
  'demo.values.intro': 'Popunjava sve sudačke zapisnike odabrane sheme uvjerljivim nasumičnim vrijednostima (vremena, plutače, kazne, diskvalifikacije prema učestalosti s ranijih natjecanja) – za isprobavanje unosa podataka i rezultata.',
  'demo.values.timing': 'Mjerenje vremena',
  'demo.values.timing.stoppuhr': 'Štoperice (2–3 vremena)',
  'demo.values.timing.lichtschranke': 'Fotoćelija (jedno vrijeme)',
  'demo.values.runs': 'Pokušaji',
  'demo.values.runsUpTo': 'do {n}. pokušaja',
  'demo.values.fill': 'Umetni ogledne vrijednosti',
  'demo.values.confirm': 'Želite li unesene vrijednosti ovih pokušaja zamijeniti oglednim vrijednostima?',
  'demo.values.clear': 'Izbriši sve unesene vrijednosti',
  'demo.values.clearConfirm': 'Želite li zaista izbrisati sva unesena vremena, kazne i diskvalifikacije?',
  // „vrijednost“ (weiblich): 1 vrijednost je unesena, 2 vrijednosti su unesene, 5 vrijednosti je uneseno.
  'demo.values.count': '{n} vrijednost je unesena. | {n} vrijednosti su unesene. | {n} vrijednosti je uneseno.',

  // „Raspodjela“ (Zuteilung; en „Assignments“): Der Block teilt Boote, Co-Piloten und Wettkampfrichter zu – „posada“
  // hieße die Bootsbesatzung (Review B3, 29.11.2026, vorher „Posada“). „raspored sudaca“ bleibt der WKR-Einteilung
  // (glossar/hr.yaml race_official).
  'crew.title': 'Raspodjela',
  'crew.intro': 'Što organizator određuje za ovo natjecanje: koji čamac vozi svaka klasa, tko vozi kao suvozač i koji sudac sjedi na kojoj listi.',
  'crew.status.empty': 'još ništa nije uneseno',
  'crew.status': 'Čamci {boats} od {classes} · Suvozači {copilots} od {copilotClasses} · Suci {judges}',
  'crew.classes.title': 'Čamci i suvozači',
  'crew.classes.hint': 'Po klasi čamac (npr. broj, tip ili motor), suvozač i – ako netko može uskočiti – zamjenski suvozač, svaki po želji s težinom. Čamac i suvozači ispisuju se u zaglavlju liste „Lista balasta” (Liste → Liste vaganja → za ponton), oba suvozača jedan ispod drugoga, balast u zagradi iza imena – a isto tako i na uređaju za ponton u digitalnom unosu sudaca. Pritiskom na Enter prelazi se na sljedeće polje.',
  'crew.classes.coPilotRule': 'Pravilnik {rulebook} predviđa suvozača u: {classes}.',
  'crew.boat': 'Čamac',
  'crew.coPilot': 'Suvozač',
  'crew.boatFor': 'Čamac za {name}',
  'crew.coPilotFor': 'Suvozač za {name}',
  // Ersatz-Co-Pilot und Gewichte (R11-07, 26.11.2026); „extra weight“ wie UIM 960 Pkt. 3.7 und die Liste „Extra weights“
  // – kroatisch „balast“ (glossar/hr.yaml extra_weight).
  'crew.coPilotSubstitute': 'Zamjenski suvozač',
  'crew.coPilotSubstituteFor': 'Zamjenski suvozač za {name}',
  'crew.weight': 'Težina',
  'crew.coPilotWeightFor': 'Težina suvozača za {name}',
  'crew.coPilotSubstituteWeightFor': 'Težina zamjenskog suvozača za {name}',
  'crew.coPilot.ballast': '+{kg} kg balasta',
  'crew.coPilot.weightMissing': 'nedostaje težina',
  // Prüfbefund 27.11.2026: Ein Gewicht ohne Namen zählt nicht für den Ausgleich (gelöschter Name = Person fällt weg).
  'crew.coPilot.nameMissing': 'računa se tek s imenom',
  'crew.coPilot.compensationClass':
    'Balast suvozača po klasi: suvozač lakši od najtežeg suvozača svoje klase dobiva razliku – zaokruženu kao kod vozača. Liste ga prikazuju u zagradi iza imena.',
  'crew.coPilot.compensationAll':
    'Balast suvozača za sve klase: suvozač lakši od najtežeg suvozača u klasama s vozačima dobiva razliku – zaokruženu kao kod vozača. Liste ga prikazuju u zagradi iza imena.',
  'crew.coPilot.compensationChange': 'Promjena: Postavke → Prosječne težine',
  'crew.boatPlaceholder': 'npr. čamac 1',
  'crew.coPilotNone': 'nije predviđen',
  'crew.sample.boats': 'Ogledni čamci',
  'crew.sample.boatsTitle': 'Unesi izmišljene nazive čamaca za sve klase – za isprobavanje',
  // „za“ mit Akkusativ: za 1 klasu, za 2 klase, za 5 klasa.
  'crew.sample.boatsConfirm': 'Za {n} klasu već je unesen čamac. Želite li ga zamijeniti izmišljenim nazivom? | Za {n} klase već su uneseni čamci. Želite li ih zamijeniti izmišljenim nazivima? | Za {n} klasa već su uneseni čamci. Želite li ih zamijeniti izmišljenim nazivima?',
  'crew.sample.coPilots': 'Ogledni suvozači',
  'crew.sample.coPilotsTitle': 'Unesi izmišljene suvozače i zamjenske suvozače s težinama za klase u kojima ih pravilnik predviđa – za isprobavanje',
  'crew.sample.coPilotsConfirm': 'Za {n} klasu već su uneseni suvozači. Želite li ih zamijeniti izmišljenim imenima i težinama? | Za {n} klase već su uneseni suvozači. Želite li ih zamijeniti izmišljenim imenima i težinama? | Za {n} klasa već su uneseni suvozači. Želite li ih zamijeniti izmišljenim imenima i težinama?',
  'crew.sample.noCoPilots': 'Pravilnik ne predviđa suvozača ni u jednoj klasi.',
  'crew.privacyNote': 'Čamci su dio i predloška. Imena i težine suvozača – kao i imena sudaca – spremaju se samo u sigurnosnu kopiju: predložak ne sadrži osobne podatke. Liste nikad ne prikazuju težinu suvozača, samo njegov balast; semafor, lista za gledatelje i uređaji ne dobivaju ništa od toga.',
  // Dahinter folgt der Verweis „Natjecanje → Raspodjela“ (SettingsView.vue), darum „u odjeljku“.
  'crew.moved': 'Tko sjedi na kojoj listi (raspored sudaca), suvozači i čamci određuju se u odjeljku',
} satisfies Record<keyof typeof de, string>
