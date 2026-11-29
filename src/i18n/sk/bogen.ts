import type de from '../de/bogen'

/**
 * Slowakisch zu de/bogen.ts – genau dieselben Schlüssel. Die Wörter folgen dem Glossar (src/i18n/glossar/sk.yaml), das
 * die Begriffe der Regel 960 auf Slowakisch festlegt; die Belege zum englischen Wortlaut stehen in en/bogen.ts.
 * Alle Schlüssel hier sind Kurztexte (Kopf und Spalten der Bögen): höchstens max(1,5 × en, en + 6) Zeichen.
 */
export default {
  // Kopf der Spalte mit der Startnummer: „Št. č.“ (štartové číslo) wie auf slowakischen Ergebnislisten (Glossar
  // race_number).
  'bogen.nr': 'Št. č.',
  // Glossar class: Kurzform „tr.“ (trieda).
  'bogen.klasseKurz': 'Tr.',
  // „race official“ (Regel 960, Pkt. 1: „all race officials must be familiar with the UIM Formula Future rules“) =
  // „rozhodca“ (Glossar race_official); nie „sudca“ – das ist der Protest Judge (Pkt. 3.6), eine andere Rolle.
  'bogen.wkr': 'Rozhodca',
  'bogen.wkrPlatzhalter': 'Meno rozhodcu',
  'bogen.unterschrift': 'Podpis rozhodcu',
  // „racecourse“ = „dráha“ (Glossar racecourse), wie en „racecourse“.
  'bogen.rueckseite': 'Popis (tresty, diskvalifikácie, dráha) je na zadnej strane – na prečítanie preklopte hárok nahor.',
  'bogen.klasse': 'Trieda',
  'bogen.klassen': 'Triedy',
  'bogen.fortsetzung': 'pokračovanie',
  // Glossar late_entries: Kurzform, weil „Dodatočné prihlášky“ (19) über der Grenze von „Late entries“ (18) läge.
  'bogen.nachmeldungen': 'Dodat. prihlášky',
  // „attempt“ (Pkt. 4.4: „Each driver shall have two attempts“) = „pokus“, die Ordnungszahl vorn (Glossar attempt) –
  // auch für die Läufe des Manövrierens.
  'bogen.lauf': '{n}. pokus',
  // „course“ (Pkt. 4.3.2) = „trať“ (Glossar course); ein von Hand vergebener Name ist ein Eigenname und bleibt
  // (config/sprache.ts parcoursName).
  'bogen.parcours': 'Trať {n}',
  // Druckseite = „stránka“, nicht „strana“ (das ist die Seite der Boje, Glossar page/side).
  'bogen.seite': 'Stránka',
  // Spaltenkopf „Start“ bleibt in jeder Sprache (A-22, Glossar start); im Satz hieße es „štart“.
  'bogen.start': 'Start',
  'bogen.attempt': 'Pokus',
  // Den Dummy kennt die Regel nicht – er ist Organisation (lib/parallelBogen.ts); bleibt in jeder Sprache „Dummy“.
  'bogen.dummy': 'Dummy',
  // Ein Start ohne Starter (beide eines Paares entfernt): Die Zeile bleibt, die Positionen auch.
  'bogen.entfaellt': 'odpadá',
  // „racecourse“ (Pkt. 4.4: „each running on a separate racecourse“) = „dráha“ (Glossar racecourse).
  'bogen.racecourse': 'Dráha {kennung}',
  'bogen.tisch': 'Pri stole',
  'bogen.alleStarter': 'Všetci jazdci',
  'bogen.legende.titel': 'Legenda: tresty a diskvalifikácie',
  // Glossar penalty_code: „Penalty codes“ = „trestné kódy“; dahinter die Einheit in Klammern.
  'bogen.legende.fehlercodes': 'Trestné kódy',
  // Auf PAPIER „zapísať“ (Glossar enter: „zadať“ nur für die Eingabe in die App).
  'bogen.legende.ohneCode': 'Bez kódu (trest zapíšte priamo)',
  'bogen.legende.punkte': 'body',
  'bogen.disq': 'Diskvalifikácia',
} satisfies Record<keyof typeof de, string>
