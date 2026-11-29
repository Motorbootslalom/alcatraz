import type de from '../de/bogen'

/**
 * Ungarisch zu de/bogen.ts – genau dieselben Schlüssel. Die Wörter folgen dem Glossar (src/i18n/glossar/hu.yaml), das
 * die Begriffe der Regel 960 auf Ungarisch festlegt; die Belege zum englischen Wortlaut stehen in en/bogen.ts.
 * Alle Schlüssel hier sind Kurztexte (Kopf und Spalten der Bögen): höchstens max(1,5 × en, en + 6) Zeichen.
 * Ordnungszahlen mit Punkt vor dem Nomen („{n}. kísérlet“, „{n}. pálya“ – glossar/hu.yaml stil.ordnungszahlen).
 */
export default {
  // Kopf der Spalte mit der Startnummer: „Rsz.“ wie auf ungarischen Ergebnislisten (Glossar race_number).
  'bogen.nr': 'Rsz.',
  // Glossar class: feste Kurzform „kat.“.
  'bogen.klasseKurz': 'Kat.',
  // „race official“ (Regel 960, Pkt. 1) = „versenybíró“ (Glossar race_official); nie „óvási bíró“ – das ist der
  // Protest Judge (Pkt. 3.6), eine andere Rolle.
  'bogen.wkr': 'Versenybíró',
  'bogen.wkrPlatzhalter': 'A versenybíró neve',
  'bogen.unterschrift': 'A versenybíró aláírása',
  'bogen.rueckseite': 'A leírás (büntetések, kizárások, versenypálya) a hátoldalon található – olvasáshoz hajtsa fel a lapot.',
  // Nur das Wort, der Name der Klasse kommt dahinter („Kategória Dolphin“, config/sprache.ts bogenTexte).
  'bogen.klasse': 'Kategória',
  'bogen.klassen': 'Kategóriák',
  'bogen.fortsetzung': 'folytatás',
  // Glossar late_entries.
  'bogen.nachmeldungen': 'Pótnevezések',
  // „attempt“ (Pkt. 4.4: „Each driver shall have two attempts“) = „kísérlet“, die Ordnungszahl vorn (Glossar attempt).
  'bogen.lauf': '{n}. kísérlet',
  // „course“ (Pkt. 4.3.2) = „pálya“; ein von Hand vergebener Name ist ein Eigenname und bleibt (config/sprache.ts
  // parcoursName).
  'bogen.parcours': '{n}. pálya',
  'bogen.seite': 'Oldal',
  // Der Spaltenkopf bleibt „Start“ (Glossar start, A-22).
  'bogen.start': 'Start',
  'bogen.attempt': 'Kísérlet',
  // Den Dummy kennt die Regel nicht – er ist Organisation (lib/parallelBogen.ts); bleibt in jeder Sprache „Dummy“.
  'bogen.dummy': 'Dummy',
  // Ein Start ohne Starter (beide eines Paares entfernt): Die Zeile bleibt, die Positionen auch.
  'bogen.entfaellt': 'elmarad',
  // „racecourse“ (Pkt. 4.4: „each running on a separate racecourse“) = „versenypálya“; die Kennung mit Bindestrich
  // davor („A-versenypálya“, glossar/hu.yaml stil.ordnungszahlen) – der Bindestrich ist keine Endung am Platzhalter.
  'bogen.racecourse': '{kennung}-versenypálya',
  'bogen.tisch': 'Az asztalnál',
  'bogen.alleStarter': 'Minden versenyző',
  'bogen.legende.titel': 'Jelmagyarázat: büntetések és kizárások',
  // Glossar penalty_code: „Penalty codes“ = „Büntetőkódok“.
  'bogen.legende.fehlercodes': 'Büntetőkódok',
  'bogen.legende.ohneCode': 'Kód nélkül (a büntetést közvetlenül írja be)',
  'bogen.legende.punkte': 'pont',
  'bogen.disq': 'Kizárás',
} satisfies Record<keyof typeof de, string>
