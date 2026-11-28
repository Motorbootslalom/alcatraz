import type de from '../de/bogen'

/**
 * Tschechisch zu de/bogen.ts – genau dieselben Schlüssel. Die Wörter folgen dem Glossar (src/i18n/glossar/cs.yaml), das
 * die Begriffe der Regel 960 auf Tschechisch festlegt; die Belege zum englischen Wortlaut stehen in en/bogen.ts.
 * Alle Schlüssel hier sind Kurztexte (Kopf und Spalten der Bögen): höchstens max(1,5 × en, en + 6) Zeichen.
 */
export default {
  // Kopf der Spalte mit der Startnummer: „St. č.“ wie auf tschechischen Ergebnislisten (Glossar race_number).
  'bogen.nr': 'St. č.',
  'bogen.klasseKurz': 'Kat.',
  // „race official“ (Regel 960, Pkt. 1) = „rozhodčí“ (Glossar race_official); nie „soudce“ – das ist der Protest Judge
  // (Pkt. 3.6), eine andere Rolle.
  'bogen.wkr': 'Rozhodčí',
  'bogen.wkrPlatzhalter': 'Jméno rozhodčího',
  'bogen.unterschrift': 'Podpis rozhodčího',
  'bogen.rueckseite': 'Popis (penalizace, diskvalifikace, trať) je na zadní straně – ke čtení arch překlopte nahoru.',
  'bogen.klasse': 'Kategorie',
  'bogen.klassen': 'Kategorie',
  'bogen.fortsetzung': 'pokračování',
  // Glossar late_entries: Kurzform, weil „Dodatečné přihlášky“ (19) über der Grenze von „Late entries“ (18) läge.
  'bogen.nachmeldungen': 'Dodat. přihlášky',
  // „attempt“ (Pkt. 4.4: „Each driver shall have two attempts“) = „jízda“, die Ordnungszahl vorn (Glossar attempt).
  'bogen.lauf': '{n}. jízda',
  // „course“ (Pkt. 4.3.2) = „parkur“; ein von Hand vergebener Name ist ein Eigenname und bleibt (config/sprache.ts
  // parcoursName).
  'bogen.parcours': 'Parkur {n}',
  'bogen.seite': 'Stránka',
  'bogen.start': 'Start',
  'bogen.attempt': 'Jízda',
  // Den Dummy kennt die Regel nicht – er ist Organisation (lib/parallelBogen.ts); bleibt in jeder Sprache „Dummy“.
  'bogen.dummy': 'Dummy',
  // Ein Start ohne Starter (beide eines Paares entfernt): Die Zeile bleibt, die Positionen auch.
  'bogen.entfaellt': 'odpadá',
  // „racecourse“ (Pkt. 4.4: „each running on a separate racecourse“) = „trať“ (Glossar racecourse).
  'bogen.racecourse': 'Trať {kennung}',
  'bogen.tisch': 'U stolu',
  'bogen.alleStarter': 'Všichni jezdci',
  'bogen.legende.titel': 'Legenda: penalizace a diskvalifikace',
  'bogen.legende.fehlercodes': 'Kódy penalizace',
  'bogen.legende.ohneCode': 'Bez kódu (penalizaci zapište přímo)',
  'bogen.legende.punkte': 'body',
  'bogen.disq': 'Diskvalifikace',
} satisfies Record<keyof typeof de, string>
