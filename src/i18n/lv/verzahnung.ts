import type de from '../de/verzahnung'

/** Lettisch zu de/verzahnung.ts – genau dieselben Schlüssel. */
export default {
  'numbers.dolphinPrefix': 'Dolphin numuru burts',
  'numbers.ePrefix': 'Klases E burts',
  'numbers.dolphinPrefix.hint': 'E01 vai D01. Attiecas uz numuriem, kas tiek piešķirti no jauna; esošie paliek, līdz tos aizstāj “Piešķirt starta numurus no jauna”. Diapazoni pēc vestes izmēra seko burtam (no E01–E30 kļūst D01–D30); E un D tiek nolasīti vienādi. Abos gadījumos kārto tā, it kā priekšā būtu 0 – tātad pirms pārējām klasēm.',

  'numbers.title': 'Starta numuri',
  // Zählangabe in Klammern wie app.starters: zero Genitiv Plural, one Einzahl, other Nominativ Plural.
  'numbers.abweichung': 'Pārbaudīt ar roku ({n} braucēju): | Pārbaudīt ar roku ({n} braucējs): | Pārbaudīt ar roku ({n} braucēji):',
  'numbers.abweichung.fehlend': 'trūkst vestes',
  'numbers.abweichung.fremd': 'cita izmēra diapazons',
  'numbers.abweichung.ausserhalb': 'ārpus diapazoniem',
  'numbers.abweichung.ohneGroesse': 'bez izmēra',
  'numbers.abweichung.voll': 'nav numura – šī izmēra diapazons ir pilns, lūdzu, piešķiriet ar roku',
  'numbers.abweichung.keinBereich': 'nav numura – šim izmēram nav diapazona, lūdzu, piešķiriet ar roku',
  'numbers.abweichung.keineGroesse': 'nav numura – nav izmēra, lūdzu, ievadiet izmēru vai piešķiriet ar roku',
  'numbers.mode.klasse': 'Pa klasēm',
  'numbers.mode.klassisch': 'Secīgi',
  'numbers.hint.klasse':
    'Katrai klasei ir savi numuri. Ja klasei ir diapazoni pēc vestes izmēra (Iestatījumi, “Starta numuri pēc vestes izmēra”), katrs braucējs pašreizējā secībā saņem nākamo brīvo numuru no sava izmēra diapazona (piem., 501, 511, 529); trūkstošās vestes tiek izlaistas. Bez diapazoniem “Piešķirt automātiski” numurē katru klasi pēc kārtas no 01. Atsevišķus numurus var iestatīt ar roku sadaļā “Rediģēt”.',
  'numbers.hint.klassisch':
    'Visiem braucējiem ir viena kopīga secīga numerācija (1, 2, 3 …). “Piešķirt automātiski” numurē mijkārtojuma secībā. Atsevišķus numurus var iestatīt ar roku sadaļā “Rediģēt”.',
  'numbers.assign': 'Piešķirt automātiski',
  'numbers.confirm.klasse':
    'Vai piešķirt visus starta numurus no jauna?\n\nKatrā klasē pašreizējā secībā: ar diapazoniem pēc vestes izmēra – no izmēra diapazona, trūkstošās vestes izlaižot; bez diapazoniem – pēc kārtas no 01. Līdzšinējie numuri tiks pārrakstīti.',
  'numbers.confirm.klassisch':
    'Vai piešķirt visus starta numurus no jauna?\n\nPēc kārtas mijkārtojuma secībā. Līdzšinējie numuri tiks pārrakstīti.',

  'running.source': 'Secība pēc',
  'running.source.manoever': 'Manevrēšana',
  'running.source.parallel': 'Paralēlais slaloms',
  'running.start': 'Pirmais numurs',
  'running.skip': 'Izlaist trūkstošos numurus',
  'running.skipPlaceholder': 'piem., 7, 13, 20',

  // „course“ = maršruts, „interleaving“ = mijkārtojums, „lane“ = josla (glossar/lv.yaml).
  'vz.title': 'Maršrutu mijkārtojums',
  'vz.hint':
    'Klases pēc braucēju skaita pēc iespējas vienmērīgi tiek sadalītas pa joslām, lai pēc katra starta mainītos laiva. Klašu blokus var vilkt starp joslām un pārkārtot. Pauze liek joslai izlaist norādīto startu skaitu – nākamā klase tad pievienojas vēlāk.',
  'vz.open': 'Mijkārtojums vēl nav fiksēts.',
  'vz.openNote': 'Tas nosaka starta numurus un līdz ar to visus sarakstus. Kad tas ir galīgs – parasti pēc reģistrācijas beigām –, lūdzu, fiksējiet to.',
  'vz.lock': 'Fiksēt mijkārtojumu',
  'vz.locked': 'Mijkārtojums fiksēts.',
  'vz.numbers.stale': 'Starta numuri neatbilst mijkārtojumam.',
  'vz.numbers.ok': 'Starta numuri seko mijkārtojumam.',
  'vz.numbers.note': 'Secīgie starta numuri iet pēc kārtas mijkārtojuma secībā. No jauna tos piešķir tikai ar pogu, nekad automātiski.',
  'vz.numbers.assign': 'Piešķirt starta numurus no jauna',
  'vz.lockedNote': 'Maršruti, joslas un laivas ir fiksēti, lai starta numuri un saraksti paliktu derīgi.',
  'vz.lockedNote.parallel': 'Maršruti, joslas, laivas un paralēlā slaloma starta secība ir fiksēti, lai starta numuri un saraksti paliktu derīgi.',
  'vz.unlock': 'Atkal atbrīvot …',
  'vz.unlockConfirm': 'Vai atkal atbrīvot mijkārtojumu?\n\nJebkura izmaiņa var padarīt nederīgus starta numurus un līdz ar to visus jau izdrukātos sarakstus.',
  'vz.presets': 'Ātrā izvēle:',
  'vz.preset.all': '1 maršruts (visas klases)',
  'vz.preset.split': '2 maršruti ({e}–3 · 4–7)',
  'vz.presetActive': 'Šis sadalījums jau ir aktīvs',
  'vz.presetApply': 'Iestatīt maršrutus pēc šī sadalījuma (aizstāj pašreizējo)',
  'vz.unassigned': 'Nepiešķirtas klases (nebrauc nevienā maršrutā): {classes}',
  'vz.addParcours': '+ Pievienot maršrutu',

  'boats.title': 'Laivas',
  'boats.small': 'Mazās laivas ({e}–3)',
  'boats.large': 'Lielās laivas (4–7)',
  'boats.class4Small': '4. klase brauc ar mazo laivu',
  'boats.demand': '{klein}× mazās · {gross}× lielās',
  'boats.available': 'pieejamas {klein}/{gross}',
  'boats.short':
    'Mijkārtojumu ierobežo pieejamās laivas. Parādīts: {demand} ({available}). Ar vēl {missing} būtu iespējams labāks mijkārtojums (labākais {optimal}).',
  'boats.ok': '✓ Laivu pietiek labākajam mijkārtojumam. Vajadzīgas: {demand} ({available}).',
  // {missing} = boats.extra.* (mit common.and verbunden) nach „ar vēl“ (mit noch …): Einzahl im Akkusativ (1, 21 …:
  // „ar vēl 1 mazu laivu“), Plural im Dativ („ar vēl 2 mazām laivām“, auch 10–20) – zero gleich other.
  'boats.extra.klein': '{n} mazām laivām | {n} mazu laivu | {n} mazām laivām',
  'boats.extra.gross': '{n} lielām laivām | {n} lielu laivu | {n} lielām laivām',

  'parcours.factor': '×{n}',
  'parcours.factorHint.1': 'Bez mijkārtojuma – klases brauc blokos cita pēc citas.',
  'parcours.factorHint.2': 'Divas joslas pamīšus: A, B, A, B …',
  'parcours.factorHint.3': 'Trīs joslas pamīšus: A, B, C, A, B, C …',
  'parcours.factorHint.4': 'Četras joslas pamīšus: A, B, C, D, A, B, C, D …',
  'parcours.auto': '↺ Automātiski',
  'parcours.autoTitle': 'Atjaunot automātisko sadalījumu (noņem arī pauzes)',
  'parcours.removeConfirm': 'Vai noņemt maršrutu “{name}”?',
  'parcours.classesHead': 'Klases šajā maršrutā · maiņa ×{n}',
  'parcours.demand': 'Vajadzīgās laivas: {demand}',
  // „līdz“ mit Dativ: „līdz 1 joslai“, „līdz 2 joslām“ (auch 10–20) – zero gleich other.
  'parcours.reduced': 'laivu dēļ samazināts līdz {n} joslām | laivu dēļ samazināts līdz {n} joslai | laivu dēļ samazināts līdz {n} joslām',
  'parcours.tracksHead': 'Joslas (velciet klases un pauzes)',
  'parcours.noStarters': 'Nav braucēju – augstāk izvēlieties klases vai pievienojiet braucējus.',
  'parcours.seqHead': 'Mijkārtota starta secība · {count}',
  'parcours.seqEmpty': 'Šajā maršrutā vēl nav braucēju.',
  'parcours.track': 'Josla {letter}',
  'parcours.addPause': '+ Pauze',
  'parcours.addPauseTitle': 'Pievienot šai joslai pauzi',
  'parcours.dropHere': 'Velciet klasi šeit …',
  'parcours.pause': '⏸ Pauze',
  'parcours.pauseMove': 'Pārvietot pauzi',
  'parcours.pauseShorter': 'Īsāka',
  'parcours.pauseLonger': 'Garāka',
  'parcours.pauseBeats': 'Starti, kurus josla izlaiž',
  'parcours.pauseRemove': 'Noņemt pauzi',
  'parcours.flow': 'Maiņu priekšskatījums',
  'parcours.flowTruncated': 'Maiņu priekšskatījums (pirmie 50 un pēdējie 50)',
  'parcours.flowMore': '… vēl {n} …',
  // „course drawing“ = „trases shēma“ (glossar/lv.yaml course_drawing); „Alcatraz“ ungebeugt hinter „lietotnei“.
  'parcours.credit': 'Trases shēma: {author}, pielāgota lietotnei Alcatraz.',
  'parcours.creditSource': 'Avots:',
  'parcours.creditRevision': 'versija {commit}',
  // „Licences nosacījumi“ (Lizenzbedingungen): „Licence:“ allein wäre wörtlich der englische Text.
  'parcours.creditLicense': 'Licences nosacījumi:',
} satisfies Record<keyof typeof de, string>
