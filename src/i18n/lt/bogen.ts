import type de from '../de/bogen'

/**
 * Litauisch zu de/bogen.ts – genau dieselben Schlüssel. Die Wörter folgen dem Glossar (src/i18n/glossar/lt.yaml), das
 * die Begriffe der Regel 960 auf Litauisch festlegt; die Belege zum englischen Wortlaut stehen in en/bogen.ts.
 * Alle Schlüssel hier sind Kurztexte (Kopf und Spalten der Bögen): höchstens max(1,5 × en, en + 6) Zeichen.
 */
export default {
  // Kopf der Spalte mit der Startnummer: „Nr.“ ist die feste Kurzform des Glossars (race_number), wie auf litauischen
  // Ergebnislisten – gleich geschrieben wie Deutsch, vom Glossar verlangt.
  'bogen.nr': 'Nr.',
  // Glossar class: Kurzform „Kl.“.
  'bogen.klasseKurz': 'Kl.',
  // „race official“ (Regel 960, Pkt. 1: „all race officials must be familiar with the UIM Formula Future rules“) =
  // „teisėjas“ (Glossar race_official). „Judge“ ist dort allein der „Protest Judge“ (Pkt. 3.6) – eine andere Rolle
  // („protestų teisėjas“, kommt hier nicht vor).
  'bogen.wkr': 'Teisėjas',
  'bogen.wkrPlatzhalter': 'Teisėjo vardas ir pavardė',
  'bogen.unterschrift': 'Teisėjo parašas',
  'bogen.rueckseite': 'Aprašymas (baudos, diskvalifikacijos, trasa) yra kitoje lapo pusėje – norėdami perskaityti, atlenkite lapą į viršų.',
  'bogen.klasse': 'Klasė',
  'bogen.klassen': 'Klasės',
  'bogen.fortsetzung': 'tęsinys',
  // Glossar late_entries: Kurzform, weil „Vėlyvoji registracija“ (21) über der Grenze von „Late entries“ (18) läge.
  'bogen.nachmeldungen': 'Vėlyvoji registr.',
  // „attempt“ (Pkt. 4.4: „Each driver shall have two attempts“) = „bandymas“ – auch für die Läufe des Manövrierens;
  // Nomen vorn, Zahl dahinter (Glossar stil.ordnungszahlen: „Bandymas {n}“, keine Endung nötig).
  'bogen.lauf': 'Bandymas {n}',
  // „course“ (Pkt. 4.3.2) = „distancija“ (Glossar course); ein von Hand vergebener Name ist ein Eigenname und bleibt
  // (config/sprache.ts parcoursName).
  'bogen.parcours': 'Distancija {n}',
  'bogen.seite': 'Puslapis',
  // Spaltenkopf der Bögen bleibt „Start“ (Glossar start, A-22).
  'bogen.start': 'Start',
  'bogen.attempt': 'Bandymas',
  // Den Dummy kennt die Regel nicht – er ist Organisation (lib/parallelBogen.ts); bleibt in jeder Sprache „Dummy“.
  'bogen.dummy': 'Dummy',
  // Ein Start ohne Starter (beide eines Paares entfernt): Die Zeile bleibt, die Positionen auch. Männlich zu „startas“.
  'bogen.entfaellt': 'atšauktas',
  // „racecourse“ (Pkt. 4.4: „each running on a separate racecourse“) = „trasa“ (Glossar racecourse: „Trasa A“).
  'bogen.racecourse': 'Trasa {kennung}',
  'bogen.tisch': 'Prie stalo',
  'bogen.alleStarter': 'Visi vairuotojai',
  'bogen.legende.titel': 'Legenda: baudos ir diskvalifikacijos',
  'bogen.legende.fehlercodes': 'Baudų kodai',
  'bogen.legende.ohneCode': 'Be kodo (baudą įrašykite tiesiogiai)',
  'bogen.legende.punkte': 'taškai',
  'bogen.disq': 'Diskvalifikacija',
} satisfies Record<keyof typeof de, string>
