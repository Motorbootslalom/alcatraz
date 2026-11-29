import type de from '../de/verzahnung'

/** Finnisch zu de/verzahnung.ts – genau dieselben Schlüssel. */
export default {
  'numbers.dolphinPrefix': 'Dolphin-numeroiden kirjain',
  'numbers.ePrefix': 'Luokan E kirjain',
  'numbers.dolphinPrefix.hint': 'E01 tai D01. Koskee uusina jaettavia numeroita; olemassa olevat säilyvät, kunnes ”Jaa kilpailunumerot uudelleen” korvaa ne. Liivin koon mukaiset alueet seuraavat kirjainta (E01–E30 → D01–D30); E ja D luetaan samoin. Kummassakin tapauksessa ne lajitellaan kuin edessä olisi 0 – siis ennen muita luokkia.',

  'numbers.title': 'Kilpailunumerot',
  'numbers.abweichung': 'Tarkista käsin ({n} kuljettaja): | Tarkista käsin ({n} kuljettajaa):',
  'numbers.abweichung.fehlend': 'liivi puuttuu',
  'numbers.abweichung.fremd': 'toisen koon alue',
  'numbers.abweichung.ausserhalb': 'alueiden ulkopuolella',
  'numbers.abweichung.ohneGroesse': 'ei kokoa',
  'numbers.abweichung.voll': 'ei numeroa – tämän koon alue on täynnä, anna numero käsin',
  'numbers.abweichung.keinBereich': 'ei numeroa – tälle koolle ei ole aluetta, anna numero käsin',
  'numbers.abweichung.keineGroesse': 'ei numeroa – ei kokoa, kirjaa koko tai anna numero käsin',
  'numbers.mode.klasse': 'Luokittain',
  'numbers.mode.klassisch': 'Juokseva',
  'numbers.hint.klasse':
    'Kullakin luokalla on omat numeronsa. Jos luokalla on liivin koon mukaiset alueet (Asetukset, ”Kilpailunumerot liivin koon mukaan”), kukin kuljettaja saa nykyisessä järjestyksessä koonsa alueelta seuraavan vapaan numeron (esim. 501, 511, 529); puuttuvat liivit ohitetaan. Ilman alueita ”Jaa automaattisesti” numeroi jokaisen luokan juoksevasti alkaen 01. Yksittäiset numerot voi asettaa käsin kohdassa ”Muokkaa”.',
  'numbers.hint.klassisch':
    'Kaikki kuljettajat jakavat yhden juoksevan numerosarjan (1, 2, 3 …). ”Jaa automaattisesti” numeroi heidät lomitusjärjestyksessä. Yksittäiset numerot voi asettaa käsin kohdassa ”Muokkaa”.',
  'numbers.assign': 'Jaa automaattisesti',
  'numbers.confirm.klasse':
    'Jaetaanko kaikki kilpailunumerot uudelleen?\n\nLuokittain nykyisessä järjestyksessä: liivin koon mukaisten alueiden kanssa koon alueelta, puuttuvat liivit ohittaen; ilman alueita juoksevasti alkaen 01. Nykyiset numerot korvataan.',
  'numbers.confirm.klassisch':
    'Jaetaanko kaikki kilpailunumerot uudelleen?\n\nJuoksevasti lomitusjärjestyksessä. Nykyiset numerot korvataan.',

  'running.source': 'Järjestyksen peruste',
  'running.source.manoever': 'Ohjailu',
  'running.source.parallel': 'Rinnakkaispujottelu',
  'running.start': 'Ensimmäinen numero',
  'running.skip': 'Ohita puuttuvat numerot',
  'running.skipPlaceholder': 'esim. 7, 13, 20',

  // „radat/ratojen“ (Stufenwechsel) meldet der Bericht als Lücke zu „course“ – kein Fehler (glossar/fi.yaml course).
  'vz.title': 'Ratojen lomitus',
  'vz.hint':
    'Luokat jaetaan kaistoille kuljettajamäärän mukaan mahdollisimman tasaisesti, jotta vene vaihtuu jokaisen lähdön jälkeen. Luokkalohkoja voi vetää kaistalta toiselle ja järjestää uudelleen. Tauko saa kaistan jättämään väliin annetun määrän lähtöjä – seuraava luokka liittyy silloin myöhemmin.',
  'vz.open': 'Lomitus on vielä avoinna.',
  'vz.openNote': 'Se määrää kilpailunumerot ja siten kaikki listat. Kun se on valmis – yleensä ilmoittautumisen päätyttyä –, lukitse se.',
  'vz.lock': 'Lukitse lomitus',
  'vz.locked': 'Lomitus lukittu.',
  'vz.numbers.stale': 'Kilpailunumerot eivät vastaa lomitusta.',
  'vz.numbers.ok': 'Kilpailunumerot seuraavat lomitusta.',
  'vz.numbers.note': 'Juoksevat kilpailunumerot kulkevat lomitusjärjestyksessä. Ne jaetaan uudelleen vain painiketta painamalla, ei koskaan itsestään.',
  'vz.numbers.assign': 'Jaa kilpailunumerot uudelleen',
  'vz.lockedNote': 'Radat, kaistat ja veneet on lukittu, jotta kilpailunumerot ja listat pysyvät voimassa.',
  'vz.lockedNote.parallel': 'Radat, kaistat, veneet ja rinnakkaispujottelun lähtöjärjestys on lukittu, jotta kilpailunumerot ja listat pysyvät voimassa.',
  'vz.unlock': 'Avaa lukitus uudelleen …',
  'vz.unlockConfirm': 'Avataanko lomituksen lukitus uudelleen?\n\nJokainen muutos voi mitätöidä kilpailunumerot ja siten kaikki jo tulostetut listat.',
  'vz.presets': 'Pikavalinta:',
  'vz.preset.all': '1 rata (kaikki)',
  'vz.preset.split': '2 rataa ({e}–3 · 4–7)',
  'vz.presetActive': 'Tämä jako on jo käytössä',
  'vz.presetApply': 'Aseta radat tähän jakoon (korvaa nykyisen)',
  'vz.unassigned': 'Ei määritetty (eivät aja millään radalla): {classes}',
  'vz.addParcours': '+ Lisää rata',

  'boats.title': 'Veneet',
  'boats.small': 'Pienet veneet ({e}–3)',
  'boats.large': 'Suuret veneet (4–7)',
  'boats.class4Small': 'Luokka 4 ajaa pienellä veneellä',
  'boats.demand': '{klein}× pieni · {gross}× suuri',
  'boats.available': 'käytettävissä {klein}/{gross}',
  // {missing} = boats.extra.* (mit common.and verbunden) als Subjekt des Existenzsatzes nach „vielä“: Nominativ nach
  // 1, Partitiv Singular ab 2 („vielä 1 pieni vene ja 2 suurta venettä“) – genau die beiden Formen unten.
  'boats.short':
    'Lomitusta rajoittaa käytettävissä olevien veneiden määrä. Näytetään: {demand} ({available}). Jos käytössä olisi vielä {missing}, parempi lomitus olisi mahdollinen (paras {optimal}).',
  'boats.ok': '✓ Veneet riittävät parhaaseen lomitukseen. Tarvitaan: {demand} ({available}).',
  'boats.extra.klein': '{n} pieni vene | {n} pientä venettä',
  'boats.extra.gross': '{n} suuri vene | {n} suurta venettä',

  'parcours.factor': '×{n}',
  'parcours.factorHint.1': 'Ei lomitusta – luokat ajavat lohkoina peräkkäin.',
  'parcours.factorHint.2': 'Kaksi kaistaa vuorotellen: A, B, A, B …',
  'parcours.factorHint.3': 'Kolme kaistaa vuorotellen: A, B, C, A, B, C …',
  'parcours.factorHint.4': 'Neljä kaistaa vuorotellen: A, B, C, D, A, B, C, D …',
  'parcours.auto': '↺ Automaattinen',
  'parcours.autoTitle': 'Palauta automaattinen jako (poistaa myös tauot)',
  'parcours.removeConfirm': 'Poistetaanko rata ”{name}”?',
  'parcours.classesHead': 'Luokat tällä radalla · vuorottelu ×{n}',
  'parcours.demand': 'Veneitä tarvitaan: {demand}',
  // Mit einer Zahl steht der Illativ im Singular („2 kaistaan“) – beide Formen gleich.
  'parcours.reduced': 'vähennetty {n} kaistaan veneiden vuoksi | vähennetty {n} kaistaan veneiden vuoksi',
  'parcours.tracksHead': 'Kaistat (vedä luokkia ja taukoja)',
  'parcours.noStarters': 'Ei kuljettajia – valitse yllä luokat tai lisää kuljettajia.',
  'parcours.seqHead': 'Lomitettu lähtöjärjestys · {count}',
  'parcours.seqEmpty': 'Tällä radalla ei ole vielä kuljettajia.',
  'parcours.track': 'Kaista {letter}',
  'parcours.addPause': '+ Tauko',
  'parcours.addPauseTitle': 'Lisää tauko tälle kaistalle',
  'parcours.dropHere': 'Vedä luokka tähän …',
  'parcours.pause': '⏸ Tauko',
  'parcours.pauseMove': 'Siirrä taukoa',
  'parcours.pauseShorter': 'Lyhyempi',
  'parcours.pauseLonger': 'Pidempi',
  'parcours.pauseBeats': 'Lähdöt, jotka kaista jättää väliin',
  'parcours.pauseRemove': 'Poista tauko',
  'parcours.flow': 'Vuorottelun esikatselu',
  'parcours.flowTruncated': 'Vuorottelun esikatselu (50 ensimmäistä ja 50 viimeistä)',
  'parcours.flowMore': '… {n} lisää …',
  // „Alcatraz“ ungebeugt (unübersetzt), das finnische Grundwort trägt die Endung.
  'parcours.credit': 'Ratapiirros: {author}, muokattu Alcatraz-sovellusta varten.',
  'parcours.creditSource': 'Lähde:',
  'parcours.creditRevision': 'versio {commit}',
  'parcours.creditLicense': 'Lisenssi:',
} satisfies Record<keyof typeof de, string>
