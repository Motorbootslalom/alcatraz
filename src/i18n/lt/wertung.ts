import type de from '../de/wertung'

/**
 * Litauisch zu de/wertung.ts – genau dieselben Schlüssel.
 *
 * Paket P3 (Plan Sprachen 28.11.2026, §5.2), Begriffe nach glossar/lt.yaml: Wertungsliste = „rezultatai“, Gesamtliste =
 * „bendrieji rezultatai“, Streichlauf = „neįskaitytas bandymas“, Stichentscheid/dead heat = „rezultatų lygybė“
 * („lygybės taisyklė“), Platz/ranking = „vieta“, Mannschaftswertung = „komandinė įskaita“, Einzelwertung = „asmeninė
 * įskaita“, Disziplin = „rungtis“ (Glossar stage), Runde = „etapas“, Zwischenstand = „tarpiniai rezultatai“, die
 * Auswertungen der Mannschaftswertung (en „rankings“) = „įskaitos būdai“, Herkunft = „atstovavimas“. Boote „plaukia“
 * (gefahren = „plaukė“), nie „važiuoja“. Wie de/ zitiert notScored.hint die Beschriftungen der UIM-Listen englisch
 * (unter UIM bleiben die Wertungslisten englisch, SP-01) – mit litauischer Erklärung in Klammern. Zahlen ohne eigene
 * Zahlform ({runs}, {total}, {min}, {best}) stehen hinter Doppelpunkt oder Gedankenstrich („bandymų – {runs}“), damit
 * der Fall nicht an der Zahl hängt; Zahlformen one | few | other (glossar/lt.yaml stil.zahlformen). Ordnungszahlen in
 * Worten („pirmųjų vietų“) oder mit Endung („1-ojoje vietoje“), nie „1.“ (stil.ordnungszahlen).
 */
export default {
  // Einzelwertung über beide Stages (Regel 960, Pkt. 5.2.3; lib/einzelwertung.ts).
  'individual.title': 'Asmeninė įskaita',
  // Gruppenköpfe über Zeit, Platz und UIM-Punkten der Disziplin (Pkt. 5.2.3 „manoeuvring overall UIM points, parallel
  // slalom overall UIM points“); „overall“ = „bendrai“ (Glossar overall_results).
  'individual.col.manoeuvring': 'Manevravimas (bendrai)',
  'individual.col.parallel': 'Lygiagretusis slalomas (bendrai)',
  'individual.col.disciplineTime': 'Laikas',
  'individual.col.combined': 'UIM taškų suma',
  'individual.col.time': 'Laikų suma',
  'individual.hint': 'Asmeninė įskaita kiekvienai klasei: priekyje vieta, kiekvienai rungčiai – jos bendrųjų rezultatų laikas, vieta ir UIM taškai, už jų – taškų suma (960 taisyklė, 5.1 ir 5.2.3 p.). Manevravimo laikas – tas, kuris įskaitytas jo bendruosiuose rezultatuose (geresnis bandymas su baudomis ir mazgų baudomis), lygiagrečiojo slalomo laikas – abiejų bandymų suma tame etape, kuris nulėmė vietą, – nuo 5-osios vietos tai atrankos etapas. Rungtis įskaitoma, kai tik į ją įvedama pirmoji reikšmė, – bet kokia tvarka; jei įvyko tik viena rungtis, galioja jos taškai. Kiekvienai klasei atskiras dokumentas; spausdinama tai, kas matoma čia.',
  'individual.rules': 'Manevravimo taškai – tai jo bendrųjų rezultatų taškai (tik kai įvesti ir mazgai), lygiagrečiojo slalomo taškai – jo bendrųjų rezultatų taškai. Rungtyje diskvalifikuotas vairuotojas joje turi 0 taškų. Sąrašas sudaromas, kai baigta kiekviena rungtis, kuri įskaitoma klasei.',
  // Stichentscheid nach Pkt. 5.2.6 mit den Festlegungen in lib/einzelwertung.ts EINZEL_FESTLEGUNGEN (Parallelslalom:
  // letzte gefahrene Runde, dann die vorletzte – Entscheidung des Nutzers vom 24.11.2026). „he/she“ = „jis (ji)“
  // (glossar/lt.yaml stil.geschlecht).
  'individual.tie': 'Esant vienodai taškų sumai, aukštesnę vietą užima vairuotojas, kurio bendras laikas geresnis: geresnis manevravimo bandymas (su baudomis ir mazgų baudomis) ir abu paskutinio jo (jos) plaukto lygiagrečiojo slalomo etapo bandymai (su baudomis). Jei ir šie laikai vienodi, sprendžia jo (jos) priešpaskutinis etapas (laikas skliaustuose).',
  'individual.tie.manoever': 'Esant vienodam taškų skaičiui, aukštesnę vietą užima vairuotojas, kurio laikas geresnis: geresnis manevravimo bandymas (su baudomis ir mazgų baudomis).',
  'individual.tie.parallel': 'Esant vienodam taškų skaičiui, aukštesnę vietą užima vairuotojas, kurio laikas geresnis: abu paskutinio jo (jos) plaukto lygiagrečiojo slalomo etapo bandymai (su baudomis); jei jie vienodi – jo (jos) priešpaskutinio etapo bandymai (laikas skliaustuose).',
  // „re-run“ = „persirungimas“ (Glossar re_run), nie „pakartojimas“ (Wiederholung nach Ausfall).
  'individual.tieDecided': 'Nustatyta ten, kur 960 taisyklė nieko konkretaus nesako: manevravimas su mazgų baudomis (mazgai priklauso manevravimui, 4.3 ir 5.2.1 p.); lygiagrečiajame slalome – paskutinis vairuotojo plauktas etapas (finalas, mažasis finalas, pusfinalis arba atrankos etapas), esant vienodam laikui, papildomai jo (jos) priešpaskutinis etapas – persirungimas pakeičia savo etapo laikus; vairuotojas, plaukęs tik atrankos etape, priešpaskutinio etapo neturi, tada jie dalijasi vieta; etapas, kuriame jis (ji) nepradėjo nė vieno bandymo (tik X), nelaikomas plauktu; vairuotojas, neturintis laiko dėl diskvalifikacijos, užima vietą už tiek pat taškų surinkusių vairuotojų, kurie laiką turi.',
  'individual.needValues': 'Asmeninė įskaita atsiranda, kai tik į kurią nors rungtį (manevravimą arba lygiagretųjį slalomą) įvedama pirmoji reikšmė.',
  'individual.noDiscipline': 'Nevertinta nė viena rungtis',
  // Auf der Liste, wenn Punktgleiche denselben Platz haben (Pkt. 5.2.6 „dead-heat result“).
  'individual.tieShared': 'Be laiko (–): diskvalifikuotas (manevravime arba įskaitomame lygiagrečiojo slalomo etape) – užima vietą už tų, kurie turi laiką. Vienodi laikai – bendra vieta.',
  'individual.open': 'Asmeninės įskaitos dar nėra (trūksta): {classes}.',
  'individual.done': 'Asmeninė įskaita baigta: {classes}.',
  'individual.empty': 'Dar nė viena klasė nebaigė jai įskaitomų rungčių.',

  'notScored.title': 'Nevertinti rungties',
  'notScored.hint': 'Sprendimą vietoje priima O.O.D. – 960 taisyklė nereglamentuoja nutrauktos rungties (tik 5.1 p.: „Drivers must complete the relevant stage and cross the finishing line in order to be classified for the stage.“ – vairuotojai turi baigti rungtį ir kirsti finišo liniją, kad būtų klasifikuoti toje rungtyje). Jei rungtis nutraukiama vienoje klasėje, tai klasei ji neįskaitoma; ar ji tada išbraukiama ir klasėms, kurios ją baigė, čia pasirenkama kiekvienai klasei. Nevertinamos rungties nėra klasės asmeninėje ir komandinėje įskaitoje, ir sąrašuose tai nurodoma. Jos pačios klasės sąrašuose (manevravimo bendrieji rezultatai; lygiagrečiojo slalomo Overall results ir etapų Results) nelieka UIM taškų – laikai ir vietos lieka. Kas plaukia toliau, vis tiek matyti: atrankos etapo ir pusfinalio rezultatuose lieka stulpelis „UIM points“ (UIM taškai), kuriame nurodoma tik „Qualified“ (kvalifikavosi) arba „Re-run“ (persirungimas; atrankos etapas) ir finalas („Final 1–2“ – finalas dėl 1–2 vietos, „Small final“ – mažasis finalas; pusfinalis) – kiti langeliai lieka tušti, o pastaba po sąrašu paaiškina kodėl. Visuose kituose sąrašuose šio stulpelio visai nėra.',
  'notScored.all': 'Visos klasės',
  'notScored.none': 'Nė viena',
  'notScored.allClasses': 'visos klasės',
  'notScored.notDriven': 'dar nieko neįvesta',
  'notScored.sheet': '{discipline}: nevertinama – O.O.D. sprendimas',
  'notScored.team': 'Nevertinama (O.O.D. sprendimas): {list}.',
  'notScored.screen': 'Nevertinama (O.O.D. sprendimas): {list}. Jungiklis yra skiltyje „Sąrašai → Rezultatai → Asmeninė įskaita“.',

  'results.hint': 'Kiekvienai klasei – kiekvienas bandymas ir bendrieji rezultatai, nuolat skaičiuojami iš įvestų reikšmių. Kiekvienoje eilutėje matyti, prie kurių vartų ir kurio plūduro atsirado baudos. Spausdinama tai, ką rodo pasirinkimas.',
  'results.version': 'Versija',
  // Fassungen „wofür“ wie glossar/lt.yaml notice_board („Skelbimų lentai“ ↔ „Vidaus reikmėms“).
  'results.version.aushang': 'Skelbimų lentai',
  'results.version.intern': 'Vidaus reikmėms',
  'results.versionNote.aushang': 'Skelbimų lentai: viešam sąrašui. Ar jame nurodomi vardai ir atstovavimas, nustatoma skiltyje',
  'results.versionNote.intern': 'Vidaus reikmėms: visada su visu vardu. Ar jame nurodomas atstovavimas, nustatoma skiltyje',
  'results.scope': 'Apimtis',
  'results.scope.alles': 'bandymai ir bendrieji rezultatai',
  'results.scope.laeufe': 'tik bandymai',
  'results.scope.gesamt': 'tik bendrieji rezultatai',
  'results.order': 'Bandymų tvarka',
  'results.orderOverall': 'Bendrųjų rezultatų tvarka',
  'results.order.platz': 'pagal vietą',
  'results.order.nummer': 'pagal starto numerį',
  'results.order.beide': 'abu (pirma pagal starto numerį, tada pagal vietą)',
  'results.tie.mark': 'Vieta nustatyta pagal lygybės taisyklę.',
  'results.gap': 'Atsilikimas',
  'results.gap.none': 'nerodomas',
  'results.gap.davor': 'nuo priekyje esančio vairuotojo',
  'results.gap.erster': 'nuo 1-osios vietos',
  'results.count': '{n} sąrašas | {n} sąrašai | {n} sąrašų',
  // Die Zahlform hängt an {n}; {runs} steht hinter dem Gedankenstrich („bandymų – 3“), ohne eigenes Nomen.
  'results.rules': 'Vertinimas: bandymų – {runs}, iš jų {n} neįskaitytas. | Vertinimas: bandymų – {runs}, iš jų {n} neįskaityti. | Vertinimas: bandymų – {runs}, iš jų {n} neįskaitytų.',
  'results.rulesOpen': 'Kas dar neplaukė, rodomas 1-ojoje vietoje be laiko ir po savo bandymo įrikiuojamas į vietą; diskvalifikuoti bandymai neįskaitomi pirmiausia. X liepto arba laukimo zonos protokole reiškia „Nestartavo“ ir skaičiuojamas kaip diskvalifikacija: vairuotojas užima paskutinę vietą, taip pat ir tarpiniuose rezultatuose, kol tas bandymas tampa neįskaitytu bandymu. Kas nebestartuos, gauna X kiekviename bandyme – tuščia eilutė reiškia „dar plauks“. Neįskaityti bandymai nustatomi skiltyje',
  'results.parallel': 'Čia – manevravimas. Lygiagrečiojo slalomo rezultatai yra skiltyje „Lygiagretusis slalomas“, asmeninė įskaita iš įvykusių rungčių – skiltyje „Asmeninė įskaita“ (pasirinkimas viršuje).',
  'results.empty': 'Rezultatams dar nėra įvestų duomenų. Duomenys įvedami skiltyje',
  'results.nothing': 'Šiam pasirinkimui sąrašo nėra.',
  'results.allClasses': 'visos klasės',
  'results.runs': 'Bandymai {runs}',
  'results.overall': 'Bendrieji rezultatai',
  'results.place': 'Vieta',
  'results.time': 'Laikas',
  'results.points': 'Taškai',
  // Die gefahrene Zeit als Wert auf der Lauf-Liste. DM: 1 Sekunde = 1 Punkt, also „Punkte“.
  // Englisch (UIM) sind „points“ allein die UIM-Punkte der Plätze (Regel 960 Pkt. 5.1) – dort
  // heißt die Spalte deshalb nach ihrer Einheit; Litauisch ebenso („Sek.“ = sekundės).
  'results.timeValue': 'Sek.',
  // Glossar disqualification: Kurzform „Diskv.“ (nicht „Disk.“), als Zelleninhalt klein wie de „disq.“.
  'results.dsq': 'diskv.',
  'results.dns': 'Nestartavo',
  'results.tie.schnellsterLauf': 'Jei du ar daugiau vairuotojų surinko tiek pat taškų, aukštesnę vietą užima vairuotojas, kurio įskaitytas bandymas greitesnis (nuplauktas laikas be baudų).',
  'results.tie.besterLauf': 'Jei du ar daugiau vairuotojų surinko tiek pat taškų, aukštesnę vietą užima vairuotojas, kurio įskaitytas bandymas geresnis (laikas su baudomis).',
  'results.tie.summeAllerLaeufe': 'Vienodas geriausio bandymo laikas (su baudomis už mazgus ir plaukimą): aukštesnę vietą užima vairuotojas, kurio bandymų laikų suma geresnė (su abiejų bandymų baudomis); vairuotojas, turintis tik vieną galiojantį bandymą, užima žemesnę vietą.',
  'results.tie.shared': 'Jei ir tai nenulemia nugalėtojo, fiksuojama rezultatų lygybė: vairuotojai dalijasi vieta.',
  'results.tie.none': 'Tiek pat taškų surinkę vairuotojai dalijasi vieta (rezultatų lygybė).',
  // Glossar including_penalties: „Time incl. pen.“ → „Laikas su baud.“.
  'results.total': 'Laikas su baud.',
  'results.key': 'Baudų kodai',
  'results.result': 'Rezultatas',
  // Regel 960, Pkt. 5.2.1: „knots test penalties“ und „best times including knots test penalties“ –
  // die Spalten der Gesamtliste des Manövrierens heißen danach (Glossar penalty: „Knots pen.“ → „Mazgų baudos“,
  // including_penalties: „Best time incl. knots pen.“ → „Geriausias laikas su mazgų baud.“). Die Seite selbst bleibt
  // „Bendrieji rezultatai“.
  'results.knots': 'Mazgų baudos',
  'results.bestInclKnots': 'Geriausias laikas su mazgų baud.',
  'results.runTime': 'Laikas',
  // Glossar penalty: Spaltenkopf „Baudos“ ganz (passt in die Grenze), nicht „Baud.“ – sähe neben „Band.“ fast gleich aus.
  'results.penalty': 'Baudos',
  // Je Attempt die Zeit mit Strafen – Regel 960, Pkt. 5.2.1/5.2.2: „1st att. times including penalties“ (wie „Time incl. pen.“ der Lauf-Liste).
  'results.sum': 'Laikas su baud.',
  // Ablegen und Anlegen am Steg, gekürzt nach Regel 960 – die Sprache des Rulebooks hat Vorrang
  // (Entscheidung des Nutzers vom 15.11.2026): Pkt. 4.1 „leaving the starting pontoon“, Pkt. 4.1.1
  // „Mooring“. So heißen die Spalten auch auf den Listen der race officials („Leaving“, „Mooring“). Litauisch nach
  // glossar/lt.yaml: atsišvartavimas („Atsišv.“), prisišvartavimas („Prisišv.“), Ziel „Finišas“ (nicht „Fin.“ – läse
  // sich auch als finalas), Boje „Plūduras“ (passt ganz), Mann über Bord „ŽUB“.
  'results.col.stegAb': 'Atsišv.',
  'results.col.stegAn': 'Prisišv.',
  'results.col.ziel': 'Finišas',
  'results.col.boje': 'Plūduras',
  'results.col.mueb': 'ŽUB',
  'results.changed': 'Paskutinis pakeitimas',
  'results.uimPoints': 'UIM taškai',
  'results.signOod': 'O.O.D.',
  'results.postingTime': 'Paskelbimo laikas',
  'results.consecutive': 'Bandymai plaukiami iš karto vienas po kito: tarp jų nieko nepaskelbiama, paskelbiami bendrieji rezultatai.',

  'scoring.title': 'Vertinimas',
  'scoring.hint': 'Bandymų skaičius nustatomas skiltyje „Varžybos“ ({runs}). Čia O.O.D. sprendžia, kiek iš jų neįskaitoma.',
  'scoring.rulebook': '{rulebook} numato: bandymų – {runs}, iš jų neįskaitomų – {drop}. Dabar nustatyta: bandymų – {nowRuns}, neįskaitomų – {nowDrop}; rezultatai vertinami taip, kaip nustatyta. Bandymų skaičius nustatomas skiltyje „Varžybos“, neįskaityti bandymai – skiltyje „Nustatymai → Vertinimas“.',
  'scoring.drop': 'Neįskaityti bandymai',
  'scoring.drop.auto': 'pagal taisyklę (nuo 3 bandymų – vienas)',
  'scoring.drop.n': '{n} neįskaitytas bandymas | {n} neįskaityti bandymai | {n} neįskaitytų bandymų',
  'scoring.drop.none': 'nė vieno – įskaitomi visi bandymai',
  'scoring.now': 'Įskaitomas {n} bandymas iš {runs}. | Įskaitomi {n} bandymai iš {runs}. | Įskaitoma {n} bandymų iš {runs}.',
  'scoring.note': 'Bandymai neįskaitomi tol, kol neįvyksta daugiau bandymų, nei jų įskaitoma, – pirmiausia diskvalifikuoti, paskui blogiausi. Kas turi daugiau diskvalifikacijų, nei dabar yra neįskaitytų bandymų, užima paskutinę vietą – tai apima ir X „Nestartavo“; kai tas bandymas tampa neįskaitytu bandymu, vairuotojas vertinamas. Kas dar turi atlikti bandymą (tuščia eilutė), iki tol rodomas 1-ojoje vietoje be rezultato – kiti dėl to vėliau gali tik pakilti.',
  // Regel 960, Pkt. 4.3.2 „2 attempts, run consecutively“ = „iš eilės“; dieselbe Fassung zitieren capture.hint.* und
  // capture.overwriteX.text (erfassung.ts).
  'scoring.consecutive': 'Bandymai iš eilės',
  'scoring.consecutive.hint': 'Galimybė ({rulebook}; 960 taisyklė, 4.3.2 p.: „2 attempts, run consecutively“ – 2 bandymai iš eilės), iš anksto nepasirinkta: kiekvienas vairuotojas savo bandymus plaukia iš karto vieną po kito – valtis tik priplaukia prie liepto, vairuotojas lieka valtyje ir startuoja iš naujo. Tada kiekvienas vairuotojas teisėjų manevravimo protokoluose įrašomas du kartus iš eilės (1-asis ir 2-asis bandymas viename klasės protokole; duomenų įvedimas, QR kodas ir kontroliniai lapai tam pritaikomi) – tik sąraše „Laukimo zona“ vieną kartą, nes pro ją jis praplaukia tik kartą; kas ten įrašyta, galioja kiekvienam bandymui. Tarp bandymų nieko nepaskelbiama – kontroliniuose lapuose tarp jų nelieka žingsnių „Paskelbta“ ir „Išsiųsta komandų vadovams“. Išjungta: bandymai plaukiami kaip atskiri etapai, kiekvienam bandymui – atskiri sąrašai.',
  'scoring.drop.autoRule': 'pagal taisyklę ({rulebook}: {rule}; kitaip nuo 3 bandymų – vienas)',
  'scoring.drop.autoRule.item': 'kai bandymų – {runs}: {drop}',

  'cup.title': 'Komandinė įskaita',
  // {origin} ist das Wort der Herkunft im Nominativ („Klubas“, „Šalis“ …) bzw. cup.settings.origin – darum als
  // Subjekt („komandą sudaro {origin}“), nicht gebeugt.
  'cup.settings.hint': 'Komandinė įskaita, kai komandą sudaro {origin}: vietos kiekvienos klasės bendruosiuose rezultatuose atstovavimui pelno taškų. Galima įjungti kelis įskaitos būdus vienu metu; jie spausdinami skiltyje „Sąrašai → Komandinė įskaita“.',
  'cup.settings.origin': 'atstovavimas',
  'cup.settings.noOrigin': 'Šioms varžyboms atstovavimas nepasirinktas. Be klubo, federalinės žemės ar šalies komandinės įskaitos nėra; nustatymai išsaugomi vėlesniam laikui. Atstovavimas pasirenkamas skiltyje',
  'cup.variant': 'Įskaitos būdas',
  'cup.variant.plaetze3': 'Vietos 1–3',
  'cup.variant.plaetze6': 'Vietos 1–6',
  'cup.variant.uim': 'UIM taškai',
  'cup.about.plaetze3': 'Taškus gauna pirmosios trys kiekvienos klasės vietos; kiekvienam atstovavimui jie visi sudedami.',
  'cup.about.plaetze6': 'Taškus gauna pirmosios šešios kiekvienos klasės vietos; kiekvienam atstovavimui jie visi sudedami.',
  'cup.about.uim': 'Kiekviena vieta nuo 1 iki {places} gauna taškus pagal UIM lentelę (960 taisyklė, 5.1 p.); kiekvienam atstovavimui įskaitomi tik geriausieji.',
  'cup.preset': '(numatyta: {rulebook})',
  'cup.points': 'Taškai už vietą',
  // Nomen vorn, Zahl dahinter (stil.ordnungszahlen): „vietą 3“ braucht keine Endung.
  'cup.pointsFor': '{variant}: taškai už vietą {n}',
  'cup.pointsReset': 'Grąžinti numatytąsias ({points})',
  'cup.uim.best': 'Kiek vairuotojų įskaitoma kiekvienam atstovavimui',
  'cup.uim.min': 'Mažiausias vairuotojų skaičius kiekvienam atstovavimui',
  'cup.uim.minHint': 'Atstovavimas, turintis mažiau vairuotojų, nurodomas sąrašo pabaigoje be vietos (UIM: „a minimum of five drivers“ – ne mažiau kaip penki vairuotojai). Esant 1, vietą gauna kiekvienas atstovavimas. Jei įskaitomi tik pasirinkti vairuotojai, ir čia skaičiuojami tik jie.',
  'cup.uim.reset': 'Grąžinti numatytąsias (geriausių: {best}, mažiausiai vairuotojų: {min})',
  'cup.uim.table': 'Taškai už vietas nuo 1 iki {places}: {points}. Toliau taškų neskiriama. Lentelė yra taisyklių dalis, čia jos pakeisti negalima.',
  'cup.onlySelected': 'Įskaitomi tik pasirinkti vairuotojai',
  'cup.onlySelectedHint': 'Įjungus skiltyje „Vairuotojai“ atsiranda stulpelis su žymimuoju langeliu kiekvienam vairuotojui. Nepasirinktas vairuotojas išlaiko savo vietą klasėje, bet negauna taškų komandinei įskaitai; kiti nepakyla. Išjungus įskaitomi visi – pasirinkimas išsaugomas vėlesniam laikui. Pereiti prie pasirinkimo:',
  'cup.tieNote': '{tie} Diskvalifikuoti ir rezultato dar neturintys vairuotojai taškų negauna; jei du vairuotojai klasėje dalijasi vieta, abu gauna tos vietos taškus.',
  'cup.hint': 'Komandinė įskaita pagal atstovavimą, skaičiuojama iš klasių bendrųjų rezultatų – bet kuriuo metu kaip tarpiniai rezultatai, net bandymo metu: taškai skiriami pagal vietas tarp jau plaukusių vairuotojų ir gali keistis po kiekvieno vairuotojo. Kiekvienas įskaitos būdas – atskiras dokumentas; spausdinama tai, kas matoma čia.',
  'cup.rulesNote': 'Kokie yra įskaitos būdai, taškai už vietą ir ar įskaitomi tik pasirinkti vairuotojai, nustatoma skiltyje',
  'cup.noOrigin': 'Šioms varžyboms atstovavimas nepasirinktas – be klubo, federalinės žemės ar šalies komandinės įskaitos nėra. Atstovavimas pasirenkamas skiltyje',
  'cup.off': 'Neįjungta jokia komandinė įskaita. Įjungti galima skiltyje',
  'cup.empty': 'Komandinei įskaitai dar nėra rezultatų: dar niekas neplaukė. Duomenys įvedami skiltyje',
  'cup.nobody': 'Į komandinę įskaitą neįskaitomas nė vienas vairuotojas.',
  'cup.interim': 'tarpiniai rezultatai',
  'cup.interimNote': 'Tarpiniai rezultatai – dar be galutinio rezultato (klasė: bandymai · plaukę vairuotojai): {classes}',
  'cup.interimNoteBoth': 'Tarpiniai rezultatai – dar be galutinio rezultato (klasė: bandymai · plaukę vairuotojai manevravime, kitaip – neužbaigtas lygiagrečiojo slalomo etapas): {classes}',
  'cup.interimScreen': 'Tarpiniai rezultatai: dar be galutinio rezultato – {classes}. Taškai skiriami pagal bendrųjų rezultatų vietas tarp jau plaukusių vairuotojų – net vykstant bandymui; dar neplaukę vairuotojai taškų negauna. Todėl padėtis gali keistis po kiekvieno vairuotojo. Lapai pažymėti kaip tarpiniai rezultatai.',
  'cup.selectionNote': 'Įskaitomi tik pasirinkti vairuotojai; {n} vairuotojas nepasirinktas. Pereiti prie pasirinkimo: | Įskaitomi tik pasirinkti vairuotojai; {n} vairuotojai nepasirinkti. Pereiti prie pasirinkimo: | Įskaitomi tik pasirinkti vairuotojai; {n} vairuotojų nepasirinkta. Pereiti prie pasirinkimo:',
  'cup.withoutOrigin': '{n} vairuotojas neturi atstovavimo ({origin}) ir neįskaitomas jokiai komandai. | {n} vairuotojai neturi atstovavimo ({origin}) ir neįskaitomi jokiai komandai. | {n} vairuotojų neturi atstovavimo ({origin}) ir neįskaitoma jokiai komandai.',
  // „mažiau vairuotojų nei {min}“: die Zahl am Ende, ohne eigenes Nomen.
  'cup.notRankedNote': 'UIM taškai: {n} atstovavimas turi mažiau vairuotojų nei {min} ir nevertinamas; jis nurodomas pabaigoje be vietos. | UIM taškai: {n} atstovavimai turi mažiau vairuotojų nei {min} ir nevertinami; jie nurodomi pabaigoje be vietos. | UIM taškai: {n} atstovavimų turi mažiau vairuotojų nei {min} ir nevertinama; jie nurodomi pabaigoje be vietos.',
  'cup.sheet.title': 'Komandinė įskaita',
  'cup.sheet.titleUim': 'Komandinė įskaita',
  'cup.places.rule': 'Vietos 1–{n} kiekvienoje klasėje, taškai: {points}',
  'cup.uim.rule': 'UIM taškai · geriausių kiekvienam atstovavimui ({origin}): {n}',
  'cup.uim.ruleOf': 'UIM taškai ({disciplines}) · geriausių kiekvienam atstovavimui ({origin}): {n}',
  'cup.fromIndividual': 'Įskaita pagal UIM taškus kiekvienam vairuotojui skaičiuoja asmeninės įskaitos taškus – jo klasei įskaitomų rungčių sumą (960 taisyklė, 5.1 ir 5.2.4 p.); vieta lape – tai vieta asmeninėje įskaitoje. Tai tarpiniai rezultatai, kol kiekviena klasė nebaigė savo rungčių. Jei komandų taškų suma vienoda, sudedami asmeninės įskaitos pirmųjų vietų taškai, tada antrųjų vietų ir t. t. (5.2.6 p.).',
  'cup.knotsNote': 'Pagal 960 taisyklę UIM taškai už manevravimą skiriami tik tada, kai įvesti ir vairuotojo mazgai (reikšmė arba varnelė „įvesta“ mazgų sąraše), – iki tol jis rodomas kaip neužbaigtas.',
  // {discipline}/{other} sind Namen der Disziplin im Nominativ: {other} darum in Klammern hinter „kitoje rungtyje“.
  'cup.uim.only': 'Tik {discipline} – kitoje rungtyje ({other}) dar nieko neįvesta.',
  'cup.uim.top': 'Geriausi {n}',
  'cup.uim.teamRank': 'Komandos vieta',
  'cup.uim.sum': 'Suma',
  'cup.uim.notRanked': 'be vietos: mažiau vairuotojų nei {n}',
  'cup.continued': 'tęsinys: {origin}',
  'cup.select.column': 'Komandinė įskaita',
  'cup.select.columnTitle': 'Įskaitomas į komandinę įskaitą',
  'cup.select.counts': '{name} įskaitomas į komandinę įskaitą',
  // {name} ist die Klasse mit ihrem Wort („1 klasė“, „Dolphin klasė“) – davor keine Fügung (stil.probebilder (4)).
  'cup.select.allClass': '{name}: visi vairuotojai įskaitomi į komandinę įskaitą (visi/nė vieno)',
  'cup.select.bar': 'Komandinė įskaita: įskaitoma vairuotojų – {n} iš {total}.',
  'cup.select.barHint': 'Įskaitomi tik pasirinkti vairuotojai (nustatymai). Pasirinkimą galima keisti bet kada, net po pirmųjų rezultatų. Kiekvienai klasei: langelis stulpelio antraštėje ir „apversti“.',
  'cup.select.all': 'visi',
  'cup.select.none': 'nė vieno',
  'cup.select.invert': 'apversti',
  'cup.select.invertTitle': 'Apversti komandinės įskaitos pasirinkimą: kas įskaitomas, nebebus įskaitomas – ir atvirkščiai.',
  'cup.select.invertClass': '⇄ apversti komandinės įskaitos pasirinkimą',
  'cup.tie.none': 'Komandos, surinkusios vienodą taškų sumą, dalijasi vieta, kita vieta praleidžiama.',
  'cup.tie.shared': 'Jei ir tai nenulemia nugalėtojo, fiksuojama rezultatų lygybė: komandos dalijasi vieta, kita vieta praleidžiama.',
  // {what} und {then} hängen am Genitiv „pirmųjų vietų“: „sprendžia pirmųjų vietų skaičius, tada antrųjų vietų …“.
  'cup.tie.rule': 'Komandoms surinkus vienodą taškų sumą, sprendžia pirmųjų vietų {what}{then}.',
  'cup.tie.what.anzahl': 'skaičius',
  'cup.tie.what.punkte': 'taškų suma',
  'cup.tie.then.all': ', tada antrųjų vietų ir t. t.',
  'cup.tie.then.second': ', tada antrųjų vietų',
  // DM C6: „wird mit den Plätzen 2 und 3 ebenso verfahren“ – „2 bis 3“ läse sich holprig.
  'cup.tie.then.third': ', tada antrųjų ir trečiųjų vietų',
  'cup.tie.then.upTo': ', tada vietų nuo 2 iki {n}',
} satisfies Record<keyof typeof de, string>
