import type de from '../de/veranstaltung'

/** Litauisch zu de/veranstaltung.ts – genau dieselben Schlüssel. */
export default {
  'event.title': 'Varžybos',
  'event.intro':
    'Visi duomenys lieka šioje naršyklėje. Nėra nei serverio, nei prisijungimo – norėdami išsaugoti duomenis arba perkelti juos į kitą kompiuterį, atsisiųskite atsarginę kopiją skiltyje „Nustatymai“. Tik įjungus darbą su įrenginiais skiltyje „Eiga → Įrenginiai“, vairuotojų starto numeris, vardas ir pavardė, atstovavimas ir klasė šifruoti siunčiami per trečiosios šalies serverį į švieslentę ir žiūrovams.',
  'event.name': 'Pavadinimas',
  // Erfundener Name wie im Deutschen („Möwepokal“ = Žuvėdros taurė); Ordnungszahl mit Bindestrich (glossar/lt.yaml
  // stil.ordnungszahlen), weiblich zu „taurė“.
  'event.namePlaceholder': 'pvz., 30-oji Žuvėdros taurė',
  'event.year': 'Metai',
  'event.date': 'Data',
  'event.dateHint': 'Data: pirmoji varžybų diena, neprivaloma.',
  'event.dateHintGeburtstag': 'Pagal ją skirtukas „Vairuotojai“ tikrina leidimą startuoti pagal gimtadienį tiksliai iki dienos ({grenzen}) – tai tik pastaba, nieko nedraudžiama. Gimimo metai ir toliau vertinami pagal varžybų metus.',
  // {class} bringt sein Nomen mit („1 klasė“) – darum der Gedankenstrich (glossar/lt.yaml stil.probebilder (4)); nach
  // „nuo“/„iki“ steht „metų“ (Genitiv Mehrzahl) bei jeder Zahl, so braucht {jahre} keine Zahlform.
  'event.dateGrenzeAb': '{class} – nuo {jahre} metų',
  'event.dateGrenzeBis': '{class} – tik iki {jahre} metų',
  'event.dateOtherYear': 'Data yra {year} m., o varžybos – {eventYear} m.: gimimo metai skaičiuojami pagal {eventYear} m., gimtadieniai – pagal datą. Ar viena iš šių reikšmių neteisinga?',
  'event.kind': 'Rūšis',
  'event.kind.meisterschaft': 'Čempionatas',
  'event.kind.club': 'Klubo čempionatas',
  'event.runs': 'Bandymai',
  'event.origin': 'Atstovavimas',
  'event.origin.verein': 'Klubas',
  'event.origin.bundesland': 'Federalinė žemė',
  'event.origin.land': 'Šalis',
  'event.origin.none': 'nėra',
  'event.rulebook': 'Taisyklės',
  'event.rulebookLocked': 'Rezultatai jau įvesti – taisyklių nebegalima pakeisti: nuo jų priklauso sąrašai, laukai ir vertinimas. Pakeisti vėl bus galima, kai bus ištrintos visos įvestos reikšmės („Ištrinti visas įvestas reikšmes“ skiltyje „Pavyzdiniai duomenys“).',
  'event.setup': 'Išdėstymas',
  'event.setupManoever': 'Manevravimo išdėstymas',
  // „course“ = „distancija“ (glossar/lt.yaml course), auch der Fahrweg in der Klammer – wie die Position „Lygiagretusis
  // slalomas (tik distancija)“ in config/i18n/lt.yaml `menue`; Racecourse A/B = „trasa“.
  'event.parallelSetup': 'Lygiagretusis slalomas – atskira rungtis kitoje distancijoje, todėl turi savo išdėstymą: „{setup}“ (laikas, lieptas ir distancija kiekvienoje trasoje A ir B). Jo protokolai atsiranda skiltyje „Sąrašai“, kai tik užfiksuojama starto tvarka.',
  'event.rulebookNote.manoever': 'Pagal šias taisykles vyksta tik manevravimas.',
  'event.rulebookNote.parallel': 'Pagal šias taisykles yra dvi atskiros rungtys: manevravimas ir lygiagretusis slalomas. Lygiagrečiojo slalomo starto tvarka nurodyta skiltyje „Kaitaliojimas“.',
  'event.setupNote': 'Išdėstymas nustato, kur sėdi teisėjai ir kokius protokolus jie pildo. Kas prie kurio protokolo sėdi, nurodoma žemiau bloke „Paskirstymas“. Savi išdėstymai kuriami skiltyje „Nustatymai“.',
  'event.foreignClasses': 'Taisyklėse {rulebook} šių klasių nėra, bet jose dar yra vairuotojų: {classes}.',
  'event.preview': 'Pavyzdinis vaizdas: taip atrodo šio išdėstymo protokolai',
  'event.note':
    'Metai lemia, kurie gimimo metai priklauso kuriai klasei. Klubo čempionate atstovavimas nerodomas.',

  'event.setupOwn': '{name} (savas)',

  'demo.title': 'Pavyzdiniai duomenys',
  'demo.intro':
    'Norėdami išbandyti, galite sukurti vairuotojų sąrašą su išgalvotais vardais. Tikri vairuotojai importuojami skiltyje „Vairuotojai“.',
  'demo.perClass': 'Vairuotojai pagal klases',
  'demo.perClass.sum': 'iš viso {n} (siūloma {gesamt})',
  'demo.perClass.reset': 'Nustatyti iš naujo',
  'demo.perClass.resetTitle': 'Pamiršti rankiniu būdu nustatytus skaičius ir iš naujo paskirstyti bendrą skaičių visoms klasėms',
  'demo.perClass.handTitle': 'Nustatyta rankiniu būdu – lieka pakeitus bendrą skaičių',
  'demo.total': 'Iš viso vairuotojų',
  'demo.total.redraw': 'Naujas pasiūlymas',
  'demo.total.redrawTitle': 'Pateikti naują pasiūlymą: bendras skaičius šios rūšies varžyboms būdingose ribose, paskirstytas klasėms – pakeičia ir skaičius pagal klases',
  // {art} steht nach „Pasiūlymas“ im Dativ (demo.total.art.*: wofür der Vorschlag ist).
  'demo.total.hint': 'Pasiūlymas {art}: {von}–{bis} vairuotojų. Jie paskirstomi klasėms kaip tikrose varžybose – nedaug jauniausioje, daugiausia 4 ir 5 klasėse. Skaičių kiekvienoje klasėje vėliau galima pakeisti; naujas bendras skaičius paskirsto iš naujo.',
  'demo.total.art.club': 'klubo čempionatui',
  'demo.total.art.verein': 'čempionatui su klubais',
  'demo.total.art.land': 'čempionatui pagal federalines žemes arba šalis',
  'demo.generate': 'Sukurti pavyzdinį vairuotojų sąrašą',
  // {n} ohne Zahlform (auch de/en haben keine): in Klammern, damit das Nomen nicht der Zahl folgen muss.
  'demo.confirm': 'Pakeisti esamus vairuotojus ({n}) išgalvotais?',
  'demo.origins': 'Atstovavimų skaičius (tuščia = neribota)',
  'demo.origins.unlimited': 'neribota',
  'demo.origins.hint': 'Įrašius skaičių, vairuotojai paeiliui paskirstomi tik tiek klubų, federalinių žemių ar šalių (pagal varžybų atstovavimą) – taip galima išbandyti komandinę įskaitą.',
  'demo.origins.none': 'Pavyzdiniams vairuotojams atstovavimas nepriskiriamas – nėra ką paskirstyti.',
  'demo.originNote': 'Vairuotojams priskiriamas atstovavimas, aukščiau pasirinktas varžyboms: {origin}.',
  'demo.originNote.club': 'Klubo čempionatas – čempionatas be klubų: pavyzdiniams vairuotojams atstovavimas nepriskiriamas.',
  'demo.originNote.none': 'Aukščiau varžyboms nepasirinktas joks atstovavimas („nėra“): vairuotojams jis nepriskiriamas.',
  'demo.crew.title': 'Teisėjai ir svėrimas',
  'demo.crew.intro': 'Kad būtų galima peržiūrėti protokolus su vardais ir balastą: išgalvoti teisėjai kiekvienam paskirstymo protokolui (po du ar tris žmones) ir išgalvoti svoriai apie kiekvienos klasės vidutinį svorį – dalis lengvesni, kad atsirastų balastas. Kaip ir tikri vardai, jie saugomi atsarginėje kopijoje, niekada šablone.',
  'demo.crew.fill': 'Įrašyti pavyzdinius teisėjus',
  // Zahl vor dem Nomen nur in der Zahlform; hier ohne: „{done} iš {total}“ hinter dem Doppelpunkt.
  'demo.crew.count': 'Protokolai su teisėjais: {done} iš {total}',
  'demo.crew.noLists': 'Nėra protokolų, kuriems reikėtų teisėjų: dar nėra distancijos.',
  // Zahlformen one | few | other: {n} als Subjekt im Nominativ bzw. Genitiv Mehrzahl (glossar/lt.yaml stil.zahlformen).
  'demo.crew.confirm': '{n} protokolas jau turi vardą. Pakeisti išgalvotais vardais? Likęs paskirstymas nesikeičia. | {n} protokolai jau turi vardus. Pakeisti išgalvotais vardais? Likęs paskirstymas nesikeičia. | {n} protokolų jau turi vardus. Pakeisti išgalvotais vardais? Likęs paskirstymas nesikeičia.',
  'demo.weights.fill': 'Įrašyti pavyzdinius svorius',
  'demo.weights.confirm': '{n} vairuotojas jau pasvertas. Pakeisti jo svorį išgalvotu? | {n} vairuotojai jau pasverti. Pakeisti jų svorius išgalvotais? | {n} vairuotojų jau pasverta. Pakeisti jų svorius išgalvotais?',
  'demo.values.heatNote': 'Užpildoma tik tai, kas pasirinkta; kas ten jau įvesta, pakeičiama. Lygiagrečiojo slalomo etapą galima pasirinkti, kai tik užfiksuojama jo starto tvarka.',

  'demo.values.roundNote': 'Užpildo tik tuos šio etapo bandymus, kuriems dar niekas neįvesta – visos kitos reikšmės lieka (etapai po atrankos etapo užfiksuojami kiekvienai klasei atskirai).',
  'demo.values.what': 'Ką užpildyti',
  'demo.values.clearSelected': 'Ištrinti pasirinkto reikšmes',
  'demo.values.clearSelectedConfirm': 'Ištrinti įvestas pasirinkto reikšmes? Visos kitos reikšmės lieka.',
  'demo.values.title': 'Pavyzdinės reikšmės',
  'demo.values.intro': 'Užpildo visus pasirinkto išdėstymo teisėjų protokolus tikėtinomis atsitiktinėmis reikšmėmis (laikai, plūdurai, baudos, diskvalifikacijos pagal ankstesnių varžybų dažnius) – duomenų įvedimui ir rezultatams išbandyti.',
  'demo.values.timing': 'Laiko matavimas',
  'demo.values.timing.stoppuhr': 'Chronometrai (2–3 laikai)',
  'demo.values.timing.lichtschranke': 'Šviesos barjeras (vienas laikas)',
  'demo.values.runs': 'Bandymai',
  // Nomen vorn, Zahl dahinter – ohne Endung der Ordnungszahl (glossar/lt.yaml stil.ordnungszahlen).
  'demo.values.runsUpTo': 'iki bandymo {n}',
  'demo.values.fill': 'Įterpti pavyzdines reikšmes',
  'demo.values.confirm': 'Pakeisti įvestas šių bandymų reikšmes pavyzdinėmis?',
  'demo.values.clear': 'Ištrinti visas įvestas reikšmes',
  'demo.values.clearConfirm': 'Tikrai ištrinti visus įvestus laikus, baudas ir diskvalifikacijas?',
  'demo.values.count': '{n} reikšmė įvesta. | {n} reikšmės įvestos. | {n} reikšmių įvesta.',

  'crew.title': 'Paskirstymas',
  'crew.intro': 'Ką organizatorius paskiria šioms varžyboms: kokia valtimi plaukia kiekviena klasė, kas plaukia kopilotu ir kuris teisėjas sėdi prie kurio protokolo.',
  'crew.status.empty': 'dar nieko neįvesta',
  'crew.status': 'Valtys {boats} iš {classes} · Kopilotai {copilots} iš {copilotClasses} · Teisėjai {judges}',
  'crew.classes.title': 'Valtys ir kopilotai',
  'crew.classes.hint': 'Kiekvienai klasei valtis (pvz., numeris, tipas ar variklis), kopilotas ir – jei kas nors gali pakeisti – pakaitinis kopilotas, kiekvienas, jei norima, su svoriu. Valtis ir kopilotai spausdinami sąrašo „Balastai“ antraštėje (Sąrašai → Svorių sąrašai → lieptui), abu kopilotai vienas po kito, balastas skliaustuose po vardo – taip pat ir skaitmeninio teisėjų duomenų įvedimo liepto įrenginyje. Paspaudus Enter, pereinama į kitą lauką.',
  'crew.classes.coPilotRule': 'Taisyklės {rulebook} reikalauja kopiloto šiose klasėse: {classes}.',
  'crew.boat': 'Valtis',
  'crew.coPilot': 'Kopilotas',
  // {name} = Name der Klasse mit eigenem Nomen („1 klasė“) – darum der Gedankenstrich (stil.probebilder (4)).
  'crew.boatFor': 'Valtis – {name}',
  'crew.coPilotFor': 'Kopilotas – {name}',
  // Ersatz-Co-Pilot und Gewichte (R11-07, 26.11.2026); „extra weight“ wie UIM 960 Pkt. 3.7 und die Liste „Extra weights“
  // – litauisch „balastas“ (glossar/lt.yaml extra_weight).
  'crew.coPilotSubstitute': 'Pakaitinis kopilotas',
  'crew.coPilotSubstituteFor': 'Pakaitinis kopilotas – {name}',
  'crew.weight': 'Svoris',
  'crew.coPilotWeightFor': 'Kopiloto svoris – {name}',
  'crew.coPilotSubstituteWeightFor': 'Pakaitinio kopiloto svoris – {name}',
  'crew.coPilot.ballast': '+{kg} kg balasto',
  'crew.coPilot.weightMissing': 'nėra svorio',
  // Prüfbefund 27.11.2026: Ein Gewicht ohne Namen zählt nicht für den Ausgleich (gelöschter Name = Person fällt weg).
  'crew.coPilot.nameMissing': 'skaičiuojama tik su vardu',
  'crew.coPilot.compensationClass':
    'Kopilotų balastas pagal klases: kopilotas, lengvesnis už sunkiausią savo klasės kopilotą, gauna skirtumą – suapvalintą kaip vairuotojams. Sąrašuose jis rodomas skliaustuose po vardo.',
  'crew.coPilot.compensationAll':
    'Kopilotų balastas visoms klasėms: kopilotas, lengvesnis už sunkiausią kopilotą tų klasių, kuriose yra vairuotojų, gauna skirtumą – suapvalintą kaip vairuotojams. Sąrašuose jis rodomas skliaustuose po vardo.',
  'crew.coPilot.compensationChange': 'Pakeisti: Nustatymai → Vidutiniai svoriai',
  'crew.boatPlaceholder': 'pvz., valtis 1',
  'crew.coPilotNone': 'nereikalaujama',
  'crew.sample.boats': 'Pavyzdinės valtys',
  'crew.sample.boatsTitle': 'Įrašyti išgalvotus valčių pavadinimus visoms klasėms – išbandymui',
  'crew.sample.boatsConfirm': '{n} klasė jau turi valtį. Pakeisti ją išgalvotu pavadinimu? | {n} klasės jau turi valtis. Pakeisti jas išgalvotais pavadinimais? | {n} klasių jau turi valtis. Pakeisti jas išgalvotais pavadinimais?',
  'crew.sample.coPilots': 'Pavyzdiniai kopilotai',
  'crew.sample.coPilotsTitle': 'Įrašyti išgalvotus kopilotus ir pakaitinius kopilotus su svoriais tose klasėse, kuriose taisyklės jų reikalauja – išbandymui',
  'crew.sample.coPilotsConfirm': '{n} klasė jau turi kopilotus. Pakeisti juos išgalvotais vardais ir svoriais? | {n} klasės jau turi kopilotus. Pakeisti juos išgalvotais vardais ir svoriais? | {n} klasių jau turi kopilotus. Pakeisti juos išgalvotais vardais ir svoriais?',
  'crew.sample.noCoPilots': 'Taisyklės nė vienoje klasėje nereikalauja kopiloto.',
  'crew.privacyNote': 'Valtys įrašomos ir į šabloną. Kopilotų vardai ir svoriai – kaip ir teisėjų vardai – saugomi tik atsarginėje kopijoje: šablone nėra asmens duomenų. Sąrašuose niekada nerodomas kopiloto svoris, tik jo balastas; švieslentė, žiūrovų sąrašas ir įrenginiai iš to negauna nieko.',
  // Dahinter folgt der Verweis „Varžybos → Paskirstymas“ (SettingsView.vue), darum „skiltyje“.
  'crew.moved': 'Kas prie kurio protokolo sėdi (teisėjai), kopilotai ir valtys nurodomi skiltyje',
} satisfies Record<keyof typeof de, string>
