import type de from '../de/verzahnung'

/** Litauisch zu de/verzahnung.ts – genau dieselben Schlüssel. */
export default {
  'numbers.dolphinPrefix': 'Dolphin numerių raidė',
  'numbers.ePrefix': 'E klasės raidė',
  'numbers.dolphinPrefix.hint': 'E01 arba D01. Galioja naujai priskiriamiems numeriams; esami lieka, kol juos pakeičia „Iš naujo priskirti starto numerius“. Intervalai pagal liemenės dydį seka raidę (iš E01–E30 tampa D01–D30); E ir D skaitomos vienodai. Abiem atvejais rikiuojama tarsi su 0 priekyje – t. y. prieš kitas klases.',

  'numbers.title': 'Starto numeriai',
  // Zahlformen one | few | other (glossar/lt.yaml stil.zahlformen).
  'numbers.abweichung': 'Patikrinti rankiniu būdu ({n} vairuotojas): | Patikrinti rankiniu būdu ({n} vairuotojai): | Patikrinti rankiniu būdu ({n} vairuotojų):',
  'numbers.abweichung.fehlend': 'nėra liemenės',
  'numbers.abweichung.fremd': 'kito dydžio intervalas',
  'numbers.abweichung.ausserhalb': 'už intervalų ribų',
  'numbers.abweichung.ohneGroesse': 'be dydžio',
  'numbers.abweichung.voll': 'nėra numerio – šio dydžio intervalas pilnas, priskirkite rankiniu būdu',
  'numbers.abweichung.keinBereich': 'nėra numerio – šiam dydžiui nėra intervalo, priskirkite rankiniu būdu',
  'numbers.abweichung.keineGroesse': 'nėra numerio – nėra dydžio, įveskite dydį arba priskirkite rankiniu būdu',
  'numbers.mode.klasse': 'Pagal klases',
  'numbers.mode.klassisch': 'Iš eilės',
  'numbers.hint.klasse':
    'Kiekviena klasė turi savo numerius. Jei klasė turi intervalus pagal liemenės dydį (Nustatymai, „Starto numeriai pagal liemenės dydį“), kiekvienas vairuotojas dabartine tvarka gauna kitą laisvą savo dydžio intervalo numerį (pvz., 501, 511, 529); trūkstamos liemenės praleidžiamos. Be intervalų „Priskirti automatiškai“ kiekvieną klasę numeruoja iš eilės nuo 01. Atskirus numerius galima nustatyti rankiniu būdu skiltyje „Redaguoti“.',
  'numbers.hint.klassisch':
    'Visi vairuotojai dalijasi vienu ištisiniu numerių intervalu (1, 2, 3 …). „Priskirti automatiškai“ numeruoja juos kaitaliojimo tvarka. Atskirus numerius galima nustatyti rankiniu būdu skiltyje „Redaguoti“.',
  'numbers.assign': 'Priskirti automatiškai',
  'numbers.confirm.klasse':
    'Iš naujo priskirti visus starto numerius?\n\nKiekvienoje klasėje dabartine tvarka: su intervalais pagal liemenės dydį – iš to dydžio intervalo, trūkstamos liemenės praleidžiamos; be intervalų – iš eilės nuo 01. Esami numeriai bus perrašyti.',
  'numbers.confirm.klassisch':
    'Iš naujo priskirti visus starto numerius?\n\nIš eilės kaitaliojimo tvarka. Esami numeriai bus perrašyti.',

  'running.source': 'Tvarka pagal',
  'running.source.manoever': 'Manevravimas',
  'running.source.parallel': 'Lygiagretusis slalomas',
  'running.start': 'Pirmasis numeris',
  'running.skip': 'Praleisti trūkstamus numerius',
  'running.skipPlaceholder': 'pvz., 7, 13, 20',

  'vz.title': 'Distancijų kaitaliojimas',
  'vz.hint':
    'Klasės pagal vairuotojų skaičių kuo tolygiau paskirstomos srautams, kad po kiekvieno starto keistųsi valtis. Klasių blokus galima tempti tarp srautų ir pertvarkyti. Pertrauka priverčia srautą praleisti nurodytą startų skaičių – kita klasė tada įsijungia vėliau.',
  'vz.open': 'Kaitaliojimas dar neužfiksuotas.',
  'vz.openNote': 'Jis lemia starto numerius, o kartu ir visus sąrašus. Kai jis galutinis – paprastai pasibaigus registracijai, – užfiksuokite jį.',
  'vz.lock': 'Užfiksuoti kaitaliojimą',
  'vz.locked': 'Kaitaliojimas užfiksuotas.',
  'vz.numbers.stale': 'Starto numeriai neatitinka kaitaliojimo.',
  'vz.numbers.ok': 'Starto numeriai atitinka kaitaliojimą.',
  'vz.numbers.note': 'Numeruojant iš eilės, starto numeriai eina kaitaliojimo tvarka. Iš naujo jie priskiriami tik paspaudus mygtuką, niekada savaime.',
  'vz.numbers.assign': 'Iš naujo priskirti starto numerius',
  'vz.lockedNote': 'Distancijos, srautai ir valtys užfiksuoti, kad starto numeriai ir sąrašai liktų galiojantys.',
  'vz.lockedNote.parallel': 'Distancijos, srautai, valtys ir lygiagrečiojo slalomo starto tvarka užfiksuoti, kad starto numeriai ir sąrašai liktų galiojantys.',
  'vz.unlock': 'Atšaukti fiksavimą …',
  'vz.unlockConfirm': 'Atšaukti kaitaliojimo fiksavimą?\n\nBet koks pakeitimas gali padaryti negaliojančius starto numerius, o kartu ir visus jau atspausdintus sąrašus.',
  'vz.presets': 'Greitas pasirinkimas:',
  'vz.preset.all': '1 distancija (visos klasės)',
  'vz.preset.split': '2 distancijos ({e}–3 · 4–7)',
  'vz.presetActive': 'Šis padalijimas jau aktyvus',
  'vz.presetApply': 'Nustatyti distancijas pagal šį padalijimą (pakeičia dabartinį)',
  'vz.unassigned': 'Nepriskirtos (neplaukia jokioje distancijoje): {classes}',
  'vz.addParcours': '+ Pridėti distanciją',

  'boats.title': 'Valtys',
  'boats.small': 'Mažos valtys ({e}–3)',
  'boats.large': 'Didelės valtys (4–7)',
  'boats.class4Small': '4 klasė plaukia maža valtimi',
  'boats.demand': '{klein}× maža · {gross}× didelė',
  'boats.available': 'yra {klein}/{gross}',
  // {missing} = boats.extra.* (mit common.and verbunden) nach „turint dar“ im Akkusativ: dar 1 mažą valtį, dar 2 mažas
  // valtis, dar 10 mažų valčių (Zahlformen one | few | other, glossar/lt.yaml stil.zahlformen).
  'boats.short':
    'Kaitaliojimą riboja turimos valtys. Rodoma: {demand} ({available}). Turint dar {missing}, būtų galimas geresnis kaitaliojimas (geriausia {optimal}).',
  'boats.ok': '✓ Valčių pakanka geriausiam kaitaliojimui. Reikia: {demand} ({available}).',
  'boats.extra.klein': '{n} mažą valtį | {n} mažas valtis | {n} mažų valčių',
  'boats.extra.gross': '{n} didelę valtį | {n} dideles valtis | {n} didelių valčių',

  'parcours.factor': '×{n}',
  'parcours.factorHint.1': 'Be kaitaliojimo – klasės plaukia blokais viena po kitos.',
  'parcours.factorHint.2': 'Du srautai pakaitomis: A, B, A, B …',
  'parcours.factorHint.3': 'Trys srautai pakaitomis: A, B, C, A, B, C …',
  'parcours.factorHint.4': 'Keturi srautai pakaitomis: A, B, C, D, A, B, C, D …',
  'parcours.auto': '↺ Automatiškai',
  'parcours.autoTitle': 'Atkurti automatinį paskirstymą (pašalina ir pertraukas)',
  'parcours.removeConfirm': 'Pašalinti distanciją „{name}“?',
  'parcours.classesHead': 'Klasės šioje distancijoje · kaitaliojimas ×{n}',
  'parcours.demand': 'Reikia valčių: {demand}',
  // Nach „iki“ der Genitiv: 1 srauto, 2 srautų, 10 srautų – few und other gleich.
  'parcours.reduced': 'dėl valčių sumažinta iki {n} srauto | dėl valčių sumažinta iki {n} srautų | dėl valčių sumažinta iki {n} srautų',
  'parcours.tracksHead': 'Srautai (tempkite klases ir pertraukas)',
  'parcours.noStarters': 'Nėra vairuotojų – aukščiau pasirinkite klases arba pridėkite vairuotojų.',
  // {count} = app.starters („12 vairuotojų“).
  'parcours.seqHead': 'Sukaitaliota starto tvarka · {count}',
  'parcours.seqEmpty': 'Šioje distancijoje dar nėra vairuotojų.',
  'parcours.track': 'Srautas {letter}',
  'parcours.addPause': '+ Pertrauka',
  'parcours.addPauseTitle': 'Pridėti pertrauką šiam srautui',
  'parcours.dropHere': 'Tempkite klasę čia …',
  'parcours.pause': '⏸ Pertrauka',
  'parcours.pauseMove': 'Perkelti pertrauką',
  'parcours.pauseShorter': 'Trumpiau',
  'parcours.pauseLonger': 'Ilgiau',
  'parcours.pauseBeats': 'Startai, kuriuos srautas praleidžia',
  'parcours.pauseRemove': 'Pašalinti pertrauką',
  'parcours.flow': 'Kaitaliojimo peržiūra',
  'parcours.flowTruncated': 'Kaitaliojimo peržiūra (pirmi 50 ir paskutiniai 50)',
  'parcours.flowMore': '… dar {n} …',
  'parcours.credit': 'Trasos schema: {author}, pritaikyta programai Alcatraz.',
  'parcours.creditSource': 'Šaltinis:',
  'parcours.creditRevision': 'versija {commit}',
  'parcours.creditLicense': 'Licencija:',
} satisfies Record<keyof typeof de, string>
