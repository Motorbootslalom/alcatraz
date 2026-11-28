import type de from '../de/bogen'

/**
 * Englisch zu de/bogen.ts – genau dieselben Schlüssel. Wörtlich nach dem UIM Circuit Rulebook, Regel 960, wo es ein
 * Wort dafür hat (Belege bis 28.11.2026 in config/sprache.ts, mit Scheibe A5 hierher gewandert).
 */
export default {
  'bogen.nr': 'No.',
  'bogen.klasseKurz': 'Cl.',
  // „race official“ (Regel 960, Pkt. 1: „all race officials must be familiar with the UIM Formula Future rules“).
  // „Judge“ ist dort allein der „Protest Judge“ (Pkt. 3.6) – eine andere Rolle.
  'bogen.wkr': 'Race official',
  'bogen.wkrPlatzhalter': 'Name of race official',
  'bogen.unterschrift': 'Signature of race official',
  'bogen.rueckseite': 'Description (penalties, disqualifications, racecourse) is on the back - fold the sheet upwards to read it.',
  'bogen.klasse': 'Class',
  'bogen.klassen': 'Classes',
  'bogen.fortsetzung': 'continued',
  'bogen.nachmeldungen': 'Late entries',
  // „attempt“ (Pkt. 4.4: „Each driver shall have two attempts“) – auch für die Läufe des Manövrierens.
  'bogen.lauf': 'Attempt {n}',
  // „course“ (Pkt. 4.3.2); ein von Hand vergebener Name ist ein Eigenname und bleibt (config/sprache.ts parcoursName).
  'bogen.parcours': 'Course {n}',
  'bogen.seite': 'Page',
  'bogen.start': 'Start',
  'bogen.attempt': 'Attempt',
  // Den Dummy kennt die Regel nicht – er ist Organisation (lib/parallelBogen.ts).
  'bogen.dummy': 'Dummy',
  // Ein Start ohne Starter (beide eines Paares entfernt): Die Zeile bleibt, die Positionen auch.
  'bogen.entfaellt': 'cancelled',
  // „racecourse“ (Pkt. 4.4: „each running on a separate racecourse“).
  'bogen.racecourse': 'Racecourse {kennung}',
  'bogen.tisch': 'At the table',
  'bogen.alleStarter': 'All drivers',
  'bogen.legende.titel': 'Legend: penalties and disqualifications',
  'bogen.legende.fehlercodes': 'Penalty codes',
  'bogen.legende.ohneCode': 'Without code (enter the penalty directly)',
  'bogen.legende.punkte': 'points',
  'bogen.disq': 'Disqualification',
} satisfies Record<keyof typeof de, string>
