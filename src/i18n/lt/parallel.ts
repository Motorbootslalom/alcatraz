import type de from '../de/parallel'

/** Litauisch zu de/parallel.ts – genau dieselben Schlüssel. */
export default {
  'parallel.title': 'Lygiagretusis slalomas',
  'parallel.hint':
    'Dvi lygiagrečios trasos (A ir B). Kiekviename starte du tos pačios klasės vairuotojai lenktyniauja vienas prieš kitą – lemia laikas (960 taisyklės 4.4 p.). Plaukiama iki 5 klasės. Poros sudaromos kiekvienoje klasėje pagal starto tvarką; jei klasėje nelyginis vairuotojų skaičius, su paskutiniuoju plaukia Dummy (nevertinamas) – arba, be griežto klasių atskyrimo, kitos klasės pirmasis vairuotojas to paties tipo valtyje (šio atvejo taisyklės nereglamentuoja). Kiekviena pora plaukia du kartus: ankstesnis startas yra 1-asis bandymas, per 2-ąjį bandymą trasos ir valtys sukeičiamos. Valčių tipai kaitaliojasi – bloką sudaro keturi vairuotojai.',
  'parallel.strict': 'Griežtas klasių atskyrimas (tik tos pačios klasės poros)',
  'parallel.strictTitle':
    'Įjungta (numatyta, 960 taisyklės 4.4 p.): poros tik vienos klasės viduje, po vieną Dummy kiekvienai klasei su nelyginiu vairuotojų skaičiumi. Išjungta: likęs tokios klasės vairuotojas plaukia prieš kitos klasės pirmąjį vairuotoją to paties tipo valtyje; Dummy būna tik tada, kai kurio nors valties tipo vairuotojų skaičius nelyginis.',
  'parallel.orderByStartNr': 'Klasės pagal mažiausią jų starto numerį',
  'parallel.orderByStartNrTitle':
    'Vieno valties tipo klases surikiuoja pagal jų mažiausią starto numerį, o ne nustatyta tvarka – pvz., kai manevravimas pradedamas nuo 3 klasės. Klasės lieka kartu. Skirta klasikiniams starto numeriams (1, 2, 3 …): kai numeriai priklauso nuo klasės (E01, 101 …), skaitmenys rikiuojami prieš raides, todėl Dolphin plauktų po 1–3 klasių.',
  // Rundennamen stehen auch auf den WKR-Bögen (config/sprache.ts bogenTexte, A-11). Re-run = „persirungimas“ (Stechen
  // nach Gleichstand), Vorlauf kurz „Atranka“ (glossar/lt.yaml); „pakartojimas“ ist die Wiederholung nach Ausfall
  // (repeat), nicht dieser Re-run. Zahl hinter dem Nomen, ohne Ordnungsendung (stil.ordnungszahlen).
  'parallel.round.pre': 'Atranka',
  'parallel.round.semi': 'Pusfinalis',
  'parallel.round.small': 'Mažasis finalas',
  'parallel.round.final': 'Finalas',
  'parallel.round.rerun': 'Persirungimas',
  'parallel.round.rerunOf': '{round} – persirungimas',
  'parallel.round.rerunOfN': '{round} – persirungimas {n}',
  'parallel.startlist.title': 'Starto tvarka',
  // Spaltenkopf bleibt „Start“ wie auf den Bögen (A-22, glossar/lt.yaml start).
  'parallel.startlist.start': 'Start',
  'parallel.startlist.cancelled': 'atšauktas',
  'parallel.rounds.title': 'Pusfinalis, mažasis finalas, finalas ir persirungimas',
  'parallel.rounds.hint':
    'Kiekvienoje klasėje (960 taisyklės 4.4 p.): keturi geriausi atrankos vairuotojai plaukia pusfinalyje, poros sudaromos pagal starto numerį; visiems keturiems kartu nustatomos vietos pagal abiejų bandymų laikų sumą. 1-osios ir 2-osios vietų vairuotojai plaukia finale, 3-iosios ir 4-osios – mažajame finale (3 ir 4 vieta) – du atskiri etapai, kiekvienas su savo starto tvarka, sąrašais, kontroliniais lapais ir rezultatais; mažasis finalas plaukiamas pirmas. Jei ties riba, kur kitam etapui sudaryti reikia sprendimo, lieka rezultatų lygybė, atitinkami vairuotojai persirungia – abu bandymus plaukia iš naujo (5.2.6 p.). Kiekvienas etapas kiekvienai klasei užfiksuojamas ranka, kai tik ankstesnis etapas visiškai įvestas – tada atsiranda jo sąrašai, kontroliniai lapai ir duomenų įvedimas. Po pusfinalio vienu metu laukia mažasis finalas ir finalas, kiekvienas su savo mygtuku.',
  'parallel.rounds.assumptions':
    'Prielaidos, kurių 960 taisyklė nereglamentuoja (organizacija): jei atrankoje vertinami 3 vairuotojai, pusfinalis plaukiamas su Dummy, trečiasis tada užima 3 vietą, o mažasis finalas šiai klasei neįvyksta; jei vertinami 2 vairuotojai, iš karto plaukiamas finalas; jei vertinamas 1 vairuotojas, galioja 1 vieta iš atrankos. Vairuotojas, diskvalifikuotas pusfinalyje, mažajame finale ar finale, etapo rezultatuose užima paskutinę vietą (pusfinalis: 4 vieta, mažasis finalas: 4 vieta, finalas: 2 vieta) ir išlaiko tos vietos taškus; du diskvalifikuoti vairuotojai vietą dalijasi. Taip pat ir persirungime (atrankai – naudotojo sprendimu): jis lemia tik vienodą rezultatą turinčių vairuotojų tvarką, jame diskvalifikuotas vairuotojas užima paskutinę grupės vietą. Mažesnis starto numeris pradeda trasoje A; mažasis finalas plaukiamas prieš finalą.',
  // Nur, solange PARALLEL_ANNAHMEN.finalsZusammen gilt (21.11.2026): sonst stimmte der Satz nicht.
  'parallel.rounds.assumptionFinals': '„Visos klasės toliau“ po pusfinalio kartu užfiksuoja mažąjį finalą ir finalą (abu priklauso nuo to paties pusfinalio).',
  'parallel.rounds.none': 'Etapai po atrankos atsiranda tik tada, kai užfiksuota atrankos starto tvarka („Užfiksuoti kaitaliojimą“).',
  'parallel.rounds.state.leer': 'užfiksuota, dar nieko neįvesta',
  'parallel.rounds.state.laeuft': 'įvedama',
  'parallel.rounds.state.fertig': 'užbaigta',
  'parallel.rounds.staleShort': 'nebeatitinka ankstesnių rezultatų',
  // In den Hinweisen der Listen und der Druckdatei: Solange der Plan nicht passt, gibt es kein Gesamtergebnis.
  'parallel.rounds.staleHint': 'starto tvarka nebeatitinka ankstesnių rezultatų: ištrinti ir užfiksuoti iš naujo',
  'parallel.rounds.stale':
    'Užfiksuota šios klasės starto tvarka nebeatitinka ankstesnio etapo rezultatų (pavyzdžiui, po protesto ar ištaisyto įrašo). Ji lieka tokia, kokia atspausdinta, ir automatiškai nekeičiama. Jei reikia sudaryti iš naujo: ištrinkite etapą ir užfiksuokite jį iš naujo – tada iš naujo atspausdinkite etapo sąrašus. Iki tol klasė neturi lygiagrečiojo slalomo bendrųjų rezultatų ir asmeninės įskaitos.',
  // „Qualified“ in Anführung, wo die Oberfläche auf die (unter UIM englische) Wertungsliste zeigt (SP-01).
  'parallel.rounds.rerun':
    'Rezultatų lygybė tarp {numbers} ties riba, kur kitam etapui sudaryti reikia sprendimo – jų neišskiria ir geresnis atskiras bandymas. Jie turi persirungti – abu bandymus plaukti iš naujo; po to skaičiuojamas tik persirungimo laikas (960 taisyklės 5.2.6 p.). Iki tol etapo rezultatuose niekas nepažymėtas „Qualified“ (kvalifikavosi), pusfinalyje – niekas į finalą; atrankoje vietos už vienodą rezultatą turinčių vairuotojų jau turi savo UIM taškus – persirungime diskvalifikuotas vairuotojas užima paskutinę grupės vietą.',
  'parallel.rounds.next': 'Toliau: {round} – {pairs}',
  // {round} im Nominativ („Pusfinalis“) – darum hinter dem Doppelpunkt, nicht als Objekt von „užfiksuoti“.
  'parallel.rounds.fix': 'Užfiksuoti: {round}',
  // „Alle Klassen weiter“ (Wunsch des Nutzers vom 19.11.2026): die nächste Runde aller Klassen in einem Schritt.
  'parallel.rounds.all': 'Visos klasės toliau – užfiksuoti: {rounds}',
  'parallel.rounds.allHint': 'Vienu žingsniu užfiksuoja kitą etapą šioms klasėms: {classes}. Etapas plaukiamas kaitaliojant kaip atranka: mažos ir didelės valtys pakaitomis.',
  // Zusatz zu allHint, nur wenn „Alle Klassen weiter“ gerade beide Finals einer Klasse festschreibt (21.11.2026).
  'parallel.rounds.allFinals': 'Po pusfinalio – mažasis finalas ir finalas kartu.',
  'parallel.rounds.allStay': 'Kol kas lieka, kur yra: {classes}',
  'parallel.rounds.stay.laeuft': '{class} ({round}: dar neužbaigta)',
  'parallel.rounds.stay.rerun': '{class} (pirma {round}, fiksuojama kiekvienai klasei atskirai)',
  'parallel.rounds.stay.veraltet': '{class} ({round}: nebeatitinka ankstesnių rezultatų)',
  'parallel.rounds.release': 'Ištrinti: {round} …',
  // Dahinter folgt der Verweis „Įvedimas“ (nav.erfassung).
  'parallel.rounds.waiting': '{round}: tęsiama tik tada, kai kiekvienas vairuotojas atlieka abu bandymus arba yra diskvalifikuotas. Duomenys įvedami skiltyje',
  'parallel.rounds.done': 'Visi etapai nuplaukti – lygiagrečiojo slalomo bendrieji rezultatai nustatyti:',
  'parallel.rounds.heat': 'Klasė',
  'parallel.rounds.head': 'Starto tvarka · startų: {n} (poros atskirtos linija)',
  'parallel.rounds.planHint': 'Užfiksuota ir sukaitaliota kaip atranka: mažos ir didelės valtys pakaitomis, klasės – ta tvarka, kuria plaukė atrankoje; taip startai pateikiami teisėjų protokoluose. Kiekviena pora abu savo bandymus plaukia tame pačiame bloke, per 2-ąjį – sukeitusi trasas ir valtis. Kai etapo sąrašai atspausdinti, etape jau kas nors įvesta arba jis varžybų eigoje jau pradėtas, vėliau užfiksuota klasė pridedama tik į pabaigą.',
  'parallel.rounds.printed': '{round}: sąrašai atspausdinti {time} – etapo tvarka lieka; vėliau užfiksuota klasė pridedama tik į pabaigą.',
  'parallel.rounds.printedShort': 'sąrašai atspausdinti',
  'parallel.rounds.unprint': 'Atšaukti spausdinimo fiksavimą …',
  'parallel.rounds.unprint.heading': 'Atšaukti etapo „{round}“ spausdinimo fiksavimą?',
  'parallel.rounds.unprint.text': 'Etapo „{round}“ sąrašai tada nebelaikomi atspausdintais. Jei po to kuri nors klasė užfiksuojama ar ištrinama, etapas pertvarkomas (mažos ir didelės valtys pakaitomis), o jo sąrašus ir kontrolinius lapus reikia atspausdinti iš naujo. Jei etape jau įvesta reikšmių arba jis varžybų eigoje jau pradėtas, jo tvarka vis tiek lieka nustatyta.',
  'parallel.rounds.unprint.confirm': 'Atšaukti spausdinimo fiksavimą',
  'parallel.rounds.reorder.heading': 'Pertvarkyti: {rounds}?',
  'parallel.rounds.reorder.text': 'Šiame etape jau yra kitų klasių startų. Su nauja klase jis sukaitaliojamas iš naujo (mažos ir didelės valtys pakaitomis) – kitų klasių startai pasislenka. Jau atspausdinti šio etapo sąrašai ir kontroliniai lapai tada nebeatitinka, juos reikia atspausdinti iš naujo.',
  'parallel.rounds.reorder.confirm': 'Užfiksuoti ir pertvarkyti',
  'parallel.rounds.release.heading': 'Ištrinti etapą „{round}“ ({class})?',
  'parallel.rounds.release.text': 'Klasės startai pašalinami iš šio etapo starto tvarkos; kitų klasių startai lieka, bet sąrašuose pasislenka (kol etape nieko neįvesta, jis sukaitaliojamas iš naujo). Jau atspausdinti etapo sąrašai ir kontroliniai lapai tada nebeatitiks.',
  // {starter} ist eine Zahl ohne eigene Zahlform – darum hinter einem Doppelpunkt (Genitiv hinge an der Zahl).
  'parallel.rounds.release.values':
    'Bus prarasta {n} įvesta reikšmė (laikai, baudos, diskvalifikacijos ir varnelės „įvesta“; susiję šios klasės vairuotojai šiame etape: {starter}). Ją atkurti galima tik per istoriją. | Bus prarastos {n} įvestos reikšmės (laikai, baudos, diskvalifikacijos ir varnelės „įvesta“; susiję šios klasės vairuotojai šiame etape: {starter}). Jas atkurti galima tik per istoriją. | Bus prarasta {n} įvestų reikšmių (laikai, baudos, diskvalifikacijos ir varnelės „įvesta“; susiję šios klasės vairuotojai šiame etape: {starter}). Jas atkurti galima tik per istoriją.',
  'parallel.rounds.release.confirm': 'Ištrinti etapą',
  'parallel.rounds.release.confirmValues': 'Ištrinti etapą ir {n} reikšmę | Ištrinti etapą ir {n} reikšmes | Ištrinti etapą ir {n} reikšmių',
  'parallel.stage.title': 'Bendrieji rezultatai',
  'parallel.stage.open': 'Lygiagrečiojo slalomo bendrųjų rezultatų dar nėra: {classes}. Jie atsiranda, kai klasė nuplaukia visus savo etapus; etapai fiksuojami skiltyje',
  'parallel.stage.done': 'Lygiagrečiojo slalomo bendrieji rezultatai nustatyti: {classes}. 1 ir 2 vietos – iš finalo, 3 ir 4 – iš mažojo finalo, nuo 5 vietos – iš atrankos.',
  'parallel.results.toFinal': 'Finalas (1–2 vieta)',
  'parallel.results.toFinal34': 'Mažasis finalas',
  'parallel.results.rerunNote': 'Vieta nustatyta persirungimu (5.2.6 p.): rezultatų lygybė išliko ten, kur reikėjo sprendimo – po persirungimo skaičiuojamas tik jo laikas.',
  'parallel.results.deadHeatSemi': '{class}, pusfinalis: rezultatų lygybė tarp {numbers} ties riba tarp finalo ir mažojo finalo (3 ir 4 vieta) – jų neišskiria ir geresnis atskiras bandymas. Dėl 1 ir 2 vietos varžosi tik {n} vairuotojai, todėl šie vairuotojai turi persirungti – abu bandymus plaukti iš naujo, ir skaičiuojamas tik persirungimo laikas (960 taisyklės 5.2.6 p.); jie lieka vietose, dėl kurių buvo lygūs. Kol persirungimas neįvyko, sąraše nė VIENAM klasės vairuotojui nenurodyta, kuriame finale jis (ji) plaukia. Persirungimas fiksuojamas skiltyje',
  'parallel.fixed': 'Užfiksuota – šis planas nebeperskaičiuojamas.',
  'parallel.live': 'Dar atvira – planas seka vairuotojų sąrašą, kol kaitaliojimas neužfiksuotas.',
  'parallel.warn.unplaced': 'Nėra užfiksuotame plane: {names}. Kad juos įtrauktumėte, atšaukite kaitaliojimo fiksavimą ir užfiksuokite iš naujo.',
  'parallel.warn.missing': 'Užfiksuoto plano vairuotojų, kurių nebėra: {n} – jų vietoje yra Dummy; jei nėra abiejų poros vairuotojų, startas atšaukiamas. Kiti vairuotojai plane lieka savo vietose.',
  'parallel.warn.boat': 'Klasė pakeista po fiksavimo: {names}. Pora ir valties tipas nebeatitinka; atšaukite kaitaliojimo fiksavimą ir užfiksuokite iš naujo.',
  'parallel.attempt': 'Bandymas',
  'parallel.smallBoats': 'Mažos valtys:',
  'parallel.largeBoats': 'Didelės valtys:',
  // „Dummy“ bleibt unübersetzt und ungebeugt (glossar/lt.yaml stil.unuebersetzt), in jeder Zahlform gleich.
  'parallel.plusDummy': '{starters} + {n} Dummy | {starters} + {n} Dummy | {starters} + {n} Dummy',
  'parallel.stats': 'Startai: {starts} · poros: {pairs} · blokai: {blocks}',
  'parallel.empty': 'Lygiagrečiajam slalomui vairuotojų nėra – jis plaukiamas tik iki 5 klasės.',
  'parallel.head': 'Starto tvarka · startų: {n} (keturių vairuotojų blokai atskirti linija)',
  'parallel.boat': 'Valtis',
  'parallel.parcoursA': 'Trasa A',
  'parallel.parcoursB': 'Trasa B',
  'parallel.cancelled': 'atšauktas – abiejų šio starto vairuotojų nebėra',
  'parallel.swapTitle': '2-asis bandymas – trasos ir valtys sukeistos',
  'parallel.dummy': 'Dummy',
  // {boat} ist „maža“/„didelė“ (common.boat.*, Adjektiv zu „valtis“) – darum folgt das Nomen.
  'parallel.dummyNote': 'nevertinamas · {boat} valtis',
  // Die drei Listen je Racecourse: Zeit, Steg, Fahrweg – der Fahrweg heißt „distancija“ (course), die Bahn „trasa“.
  'parallel.lists.hint':
    'Kiekvienam etapui – šeši protokolai: kiekvienai iš trasų A ir B – laiko, liepto ir distancijos. Eilutės – tai užfiksuotos starto tvarkos startai jos tvarka, per visas klases; eilutė n visuose šešiuose protokoluose yra tas pats startas. Dummy rodomas kaip užbrūkšniuota eilutė be įrašų, taip pat ir atšauktas startas.',
  'parallel.lists.needPlan': 'Lygiagrečiojo slalomo protokolai atsiranda tik tada, kai užfiksuota jo starto tvarka („Užfiksuoti kaitaliojimą“) – kitaip popieriuje būtų kita tvarka nei ta, kuria vėliau bus plaukiama:',
  'parallel.lists.round': 'Etapas',
  'parallel.lists.racecourse': 'Trasa',
  // Gemeint sind die Listen Steg und Fahrweg (de „als Steg und Fahrweg“; en sagt hier „racecourse“) – darum
  // „distancijos“ wie in lists.hint und config/i18n/lt.yaml („Fahrweg“ = distancija), nicht „trasos“.
  'parallel.lists.pages': 'Kiekvienas protokolas dalijamas atskirai, į kuo mažiau puslapių, startus tolygiai paskirstant (jokio beveik tuščio paskutinio puslapio): laiko protokole puslapyje telpa daugiau startų nei liepto ir distancijos protokoluose. Puslapis baigiasi tik bloko pabaigoje. Kurios eilutės priklauso viena kitai, rodo stulpelis „Start“. Tuščių eilučių nėra – vėlyvoji registracija patenka per naują starto tvarką.',
  'parallel.runsheet.hint': 'Kiekvienam etapui – du kontroliniai lapai, po vieną kiekvienai trasai, su langeliu kiekvienam atspausdintam jos trijų protokolų lapui – jis skirtas teisingiems lapams surinkti ir laikyti kartu. Jo QR kodas duomenų įvedime atveria tik šios trasos protokolus. Vertinimo žingsniai yra tik trasos A kontroliniame lape. Po etapo lapų krūvelės keliauja vertinti.',
  'parallel.attempt.1': '1-as bandymas',
  'parallel.attempt.2': '2-as bandymas',
  'parallel.results.hint':
    'Kiekvienam etapui ir klasei – bandymų sąrašas (dvi lentelės, kuriose matyti, kur atsirado baudos sekundės) ir etapo rezultatai, nuolat skaičiuojami iš įvestų duomenų – ir lygiagrečiojo slalomo bendrieji rezultatai, kai tik klasė nuplaukia visus etapus. Spausdinama tai, ką rodo pasirinkimas.',
  'parallel.results.needPlan': 'Lygiagrečiojo slalomo rezultatai atsiranda tik tada, kai užfiksuota jo starto tvarka („Užfiksuoti kaitaliojimą“) – tik starto tvarka nurodo, kas kuriame bandyme kuria trasa plaukia:',
  'parallel.results.empty':
    'Lygiagrečiajam slalomui dar nieko neįvesta. Duomenys įvedami skiltyje',
  'parallel.results.attempts': 'Bandymai',
  'parallel.results.result': 'Rezultatai',
  'parallel.results.combined': 'Laikų suma',
  'parallel.results.qualified': 'Kvalifikavosi',
  'parallel.results.continued': '{title} (tęsinys)',
  'parallel.results.view': 'Bandymų rodinys',
  'parallel.results.view.attempt': 'pagal bandymą',
  'parallel.results.view.racecourse': 'pagal trasą',
  'parallel.results.viewNote':
    'Rodinys bandymų sąrašą padalija į „1-as bandymas“ ir „2-as bandymas“ (su stulpeliu „Trasa“) arba į „Trasa A“ ir „Trasa B“ (su stulpeliu „Bandymas“). Reikšmės, vietos ir sąrašo laiko žyma abiem atvejais tos pačios.',
  'parallel.results.scope.alles': 'bandymai ir rezultatai',
  'parallel.results.scope.attempts': 'tik bandymai',
  'parallel.results.scope.result': 'tik rezultatai',
  'parallel.results.order': 'Tvarka',
  // „Qualified“ in Anführung, wo die Oberfläche auf die (unter UIM englische) Wertungsliste zeigt (SP-01). Die besten
  // {n} als Platzspanne „1–{n}“: So hängt keine Form an der Zahl.
  'parallel.results.rules':
    'Kiekvieno etapo vertinimas: sumuojami abiejų bandymų laikai kartu su baudos sekundėmis; niekas neišbraukiama. Vairuotojas, dar neatlikęs kurio nors bandymo, rodomas 1 vietoje be rezultato. Atranka: diskvalifikuotas bandymas (taip pat X „nestartavo“) diskvalifikuoja vairuotoją iš viso lygiagrečiojo slalomo – bendra paskutinė vieta be taškų; kai klasė užbaigta, 1–{n} vietas užėmę vairuotojai kvalifikavosi („Qualified“), o visiems už jų nurodomi jų vietos UIM taškai. Pusfinalis, mažasis finalas ir finalas: diskvalifikuotas vairuotojas etapo rezultatuose užima paskutinę vietą ir išlaiko tos vietos taškus. 1 ir 2 vietų taškai nurodomi finalo rezultatuose, 3 ir 4 vietų – mažojo finalo rezultatuose, visi – bendruosiuose rezultatuose.',
  'parallel.results.tie': 'Esant vienodai abiejų bandymų laikų sumai (su baudomis), aukštesnę vietą užima vairuotojas, kurio atskiro bandymo laikas geresnis (su baudomis).',
  'parallel.results.deadHeat': '{class}, atranka: rezultatų lygybė ties patekimo toliau riba tarp {numbers} – jų neišskiria ir geresnis atskiras bandymas. Į pusfinalį ir finalus patenka tik 1–{n} vietas užėmę vairuotojai, todėl šie vairuotojai turi persirungti – abu bandymus plaukti iš naujo, ir skaičiuojamas tik persirungimo laikas (960 taisyklės 5.2.6 p.); jie lieka vietose, dėl kurių buvo lygūs. Persirungime diskvalifikuotas vairuotojas užima paskutinę grupės vietą. Kol persirungimas neįvyko, VISOJE klasėje niekas nepažymėtas „Qualified“ (kvalifikavosi), o vietos prieš grupę dar neturi UIM taškų (vietos už jos nebesikeis ir savo taškus jau turi); patekimas toliau šioje klasėje užblokuotas, persirungimas fiksuojamas skiltyje',
  'parallel.results.open': 'Dar neužbaigta: {classes}. Žyma „Qualified“ (kvalifikavosi) ir taškai atsiranda tik tada, kai kiekvienas klasės vairuotojas atlieka abu bandymus arba yra diskvalifikuotas.',
  'parallel.results.decided': 'Užbaigta, toliau patenkantys vairuotojai nustatyti: {classes}.',
  'parallel.results.team': 'Kai tik lygiagrečiajam slalomui kas nors įvesta, komandinė įskaita pagal UIM taškus skaičiuoja manevravimo ir lygiagrečiojo slalomo taškus. Kiekvienos klasės asmeninė įskaita yra skiltyje „Asmeninė įskaita“ (pasirinkimas viršuje), kai tik klasė baigia savo rungtis.',
  'parallel.plan.kept': 'Šiam planui jau įvesta reikšmių. Todėl jis lieka užfiksuotas, net jei kaitaliojimo fiksavimas atšauktas, o viršuje esančių jungiklių pakeisti negalima – kitaip popierius, duomenų įvedimas ir planas nebesutaptų. Jis panaikinamas tik mygtuku „Ištrinti visas įvestas reikšmes“ (Varžybos → Pavyzdiniai duomenys), o ne tada, kai išvalomas paskutinis atskiras laukas.',
} satisfies Record<keyof typeof de, string>
