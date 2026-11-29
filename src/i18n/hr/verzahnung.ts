import type de from '../de/verzahnung'

/** Kroatisch zu de/verzahnung.ts – genau dieselben Schlüssel. */
export default {
  'numbers.dolphinPrefix': 'Slovo brojeva klase Dolphin',
  'numbers.ePrefix': 'Slovo klase E',
  'numbers.dolphinPrefix.hint': 'E01 ili D01. Vrijedi za brojeve koji se tek dodjeljuju; postojeći ostaju dok ih ne zamijeni „Ponovno dodijeli startne brojeve”. Rasponi po veličini prsluka slijede slovo (E01–E30 postaje D01–D30); E i D čitaju se jednako. U oba slučaja razvrstavaju se kao s 0 ispred – dakle prije ostalih klasa.',

  'numbers.title': 'Startni brojevi',
  'numbers.abweichung': 'Za ručnu provjeru ({n} vozač): | Za ručnu provjeru ({n} vozača): | Za ručnu provjeru ({n} vozača):',
  'numbers.abweichung.fehlend': 'nedostaje prsluk',
  'numbers.abweichung.fremd': 'raspon druge veličine',
  'numbers.abweichung.ausserhalb': 'izvan raspona',
  'numbers.abweichung.ohneGroesse': 'bez veličine',
  'numbers.abweichung.voll': 'bez broja – raspon za ovu veličinu je pun, dodijelite broj ručno',
  'numbers.abweichung.keinBereich': 'bez broja – nema raspona za ovu veličinu, dodijelite broj ručno',
  'numbers.abweichung.keineGroesse': 'bez broja – bez veličine, unesite veličinu ili dodijelite broj ručno',
  'numbers.mode.klasse': 'Po klasama',
  'numbers.mode.klassisch': 'Uzastopno',
  'numbers.hint.klasse':
    'Svaka klasa ima vlastite brojeve. Ako klasa ima raspone po veličini prsluka (Postavke, „Startni brojevi prema veličini prsluka”), svaki vozač u trenutačnom redoslijedu dobiva sljedeći slobodni broj iz raspona svoje veličine (npr. 501, 511, 529); prsluci koji nedostaju preskaču se. Bez raspona „Dodijeli automatski” numerira svaku klasu redom od 01. Pojedinačni brojevi mogu se postaviti ručno pod „Uredi”.',
  'numbers.hint.klassisch':
    'Svi vozači dijele jedan uzastopni niz brojeva (1, 2, 3 …). „Dodijeli automatski” numerira ih redoslijedom preplitanja. Pojedinačni brojevi mogu se postaviti ručno pod „Uredi”.',
  'numbers.assign': 'Dodijeli automatski',
  'numbers.confirm.klasse':
    'Želite li ponovno dodijeliti sve startne brojeve?\n\nUnutar svake klase u trenutačnom redoslijedu: s rasponima po veličini prsluka iz raspona veličine, prsluci koji nedostaju preskaču se; bez raspona redom od 01. Postojeći brojevi bit će prebrisani.',
  'numbers.confirm.klassisch':
    'Želite li ponovno dodijeliti sve startne brojeve?\n\nRedom prema redoslijedu preplitanja. Postojeći brojevi bit će prebrisani.',

  'running.source': 'Redoslijed prema',
  'running.source.manoever': 'Manevriranje',
  'running.source.parallel': 'Paralelni slalom',
  'running.start': 'Prvi broj',
  'running.skip': 'Preskoči brojeve koji nedostaju',
  'running.skipPlaceholder': 'npr. 7, 13, 20',

  // Parcours der Verzahnung = „poligon“, Spur = „linija“ (glossar/hr.yaml course, lane).
  'vz.title': 'Preplitanje poligona',
  'vz.hint':
    'Klase se prema broju vozača što ravnomjernije raspoređuju po linijama, tako da se nakon svakog starta mijenja čamac. Blokovi klasa mogu se povlačiti između linija i preslagivati. Pauza znači da linija preskače zadani broj startova – sljedeća klasa tada se uključuje kasnije.',
  'vz.open': 'Preplitanje je još otvoreno.',
  'vz.openNote': 'Ono određuje startne brojeve, a time i sve liste. Kad je konačno – obično nakon zatvaranja prijava – zaključajte ga.',
  'vz.lock': 'Zaključaj preplitanje',
  'vz.locked': 'Preplitanje je zaključano.',
  'vz.numbers.stale': 'Startni brojevi ne odgovaraju preplitanju.',
  'vz.numbers.ok': 'Startni brojevi slijede preplitanje.',
  // Wie numbers.mode.klassisch („Uzastopno“) – en sagt hier „Classic“, gemeint ist dieselbe Art.
  'vz.numbers.note': 'Uzastopni startni brojevi idu redom prema preplitanju. Ponovno se dodjeljuju samo pritiskom na gumb, nikad sami od sebe.',
  'vz.numbers.assign': 'Ponovno dodijeli startne brojeve',
  'vz.lockedNote': 'Poligoni, linije i čamci su zaključani kako bi startni brojevi i liste ostali valjani.',
  'vz.lockedNote.parallel': 'Poligoni, linije, čamci i startni redoslijed paralelnog slaloma su zaključani kako bi startni brojevi i liste ostali valjani.',
  'vz.unlock': 'Ponovno otključaj …',
  // „učiniti nevaljanima“ statt „poništiti“ – das ist im Glossar undo.
  'vz.unlockConfirm': 'Želite li ponovno otključati preplitanje?\n\nSvaka promjena može učiniti nevaljanima startne brojeve, a time i sve već ispisane liste.',
  'vz.presets': 'Brzi odabir:',
  'vz.preset.all': '1 poligon (svi)',
  'vz.preset.split': '2 poligona ({e}–3 · 4–7)',
  'vz.presetActive': 'Ova je podjela već aktivna',
  'vz.presetApply': 'Postavi poligone na ovu podjelu (zamjenjuje trenutačnu)',
  'vz.unassigned': 'Nije dodijeljeno (ne voze ni na jednom poligonu): {classes}',
  'vz.addParcours': '+ Dodaj poligon',

  'boats.title': 'Čamci',
  'boats.small': 'Mali čamci ({e}–3)',
  'boats.large': 'Veliki čamci (4–7)',
  'boats.class4Small': 'Klasa 4 vozi mali čamac',
  'boats.demand': '{klein}× mali · {gross}× veliki',
  'boats.available': 'dostupno {klein}/{gross}',
  // {missing} = boats.extra.* (mit common.and verbunden) nach „uz još“ im Akkusativ, bei „čamac“ gleich dem Nominativ:
  // uz još 1 mali čamac, 2 mala čamca, 5 malih čamaca.
  'boats.short':
    'Preplitanje je ograničeno dostupnim čamcima. Prikazano: {demand} ({available}). Uz još {missing} bilo bi moguće bolje preplitanje (optimalno {optimal}).',
  'boats.ok': '✓ Čamci su dovoljni za najbolje preplitanje. Potrebno: {demand} ({available}).',
  'boats.extra.klein': '{n} mali čamac | {n} mala čamca | {n} malih čamaca',
  'boats.extra.gross': '{n} veliki čamac | {n} velika čamca | {n} velikih čamaca',

  'parcours.factor': '×{n}',
  'parcours.factorHint.1': 'Bez preplitanja – klase voze u blokovima jedna za drugom.',
  'parcours.factorHint.2': 'Dvije linije naizmjence: A, B, A, B …',
  'parcours.factorHint.3': 'Tri linije naizmjence: A, B, C, A, B, C …',
  'parcours.factorHint.4': 'Četiri linije naizmjence: A, B, C, D, A, B, C, D …',
  'parcours.auto': '↺ Automatski',
  'parcours.autoTitle': 'Vrati automatsku raspodjelu (uklanja i pauze)',
  'parcours.removeConfirm': 'Želite li ukloniti poligon „{name}”?',
  'parcours.classesHead': 'Klase na ovom poligonu · izmjena ×{n}',
  'parcours.demand': 'Potrebni čamci: {demand}',
  // „na“ mit Akkusativ: na 1 liniju, na 2 linije, na 5 linija.
  'parcours.reduced': 'zbog čamaca smanjeno na {n} liniju | zbog čamaca smanjeno na {n} linije | zbog čamaca smanjeno na {n} linija',
  'parcours.tracksHead': 'Linije (povlačite klase i pauze)',
  'parcours.noStarters': 'Nema vozača – odaberite klase gore ili dodajte vozače.',
  'parcours.seqHead': 'Isprepleteni startni redoslijed · {count}',
  'parcours.seqEmpty': 'Na ovom poligonu još nema vozača.',
  'parcours.track': 'Linija {letter}',
  'parcours.addPause': '+ Pauza',
  'parcours.addPauseTitle': 'Dodaj pauzu ovoj liniji',
  'parcours.dropHere': 'Povucite klasu ovamo …',
  'parcours.pause': '⏸ Pauza',
  'parcours.pauseMove': 'Premjesti pauzu',
  'parcours.pauseShorter': 'Kraće',
  'parcours.pauseLonger': 'Dulje',
  'parcours.pauseBeats': 'Startovi koje linija preskače',
  'parcours.pauseRemove': 'Ukloni pauzu',
  'parcours.flow': 'Pregled izmjene',
  'parcours.flowTruncated': 'Pregled izmjene (prvih 50 i zadnjih 50)',
  'parcours.flowMore': '… još {n} …',
  // Die Zeichnung zeigt den Racecourse mit Toren und Bojen: „skica staze“ (glossar/hr.yaml course_drawing).
  'parcours.credit': 'Skica staze: {author}, prilagođeno za Alcatraz.',
  'parcours.creditSource': 'Izvor:',
  'parcours.creditRevision': 'verzija {commit}',
  'parcours.creditLicense': 'Licencija:',
} satisfies Record<keyof typeof de, string>
