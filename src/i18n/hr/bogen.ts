import type de from '../de/bogen'

/**
 * Kroatisch zu de/bogen.ts – genau dieselben Schlüssel. Die Wörter folgen dem Glossar (src/i18n/glossar/hr.yaml), das
 * die Begriffe der Regel 960 auf Kroatisch festlegt; die Belege zum englischen Wortlaut stehen in en/bogen.ts.
 * Alle Schlüssel hier sind Kurztexte (Kopf und Spalten der Bögen): höchstens max(1,5 × en, en + 6) Zeichen.
 */
export default {
  // Kopf der Spalte mit der Startnummer: „Br.“ (broj) wie auf kroatischen Ergebnislisten (Glossar race_number).
  'bogen.nr': 'Br.',
  'bogen.klasseKurz': 'Kl.',
  // „race official“ (Regel 960, Pkt. 1) = „sudac“ (Glossar race_official, keine Abkürzung: „sud.“ hieße Gericht).
  // „Judge“ ist dort allein der „Protest Judge“ (Pkt. 3.6) – eine andere Rolle.
  'bogen.wkr': 'Sudac',
  'bogen.wkrPlatzhalter': 'Ime suca',
  'bogen.unterschrift': 'Potpis suca',
  // „Blatt“ = der WKR-Bogen, „zapisnik“ (Glossar sheet).
  'bogen.rueckseite': 'Opis (kazne, diskvalifikacije, staza) nalazi se na poleđini – za čitanje preklopite zapisnik prema gore.',
  'bogen.klasse': 'Klasa',
  'bogen.klassen': 'Klase',
  'bogen.fortsetzung': 'nastavak',
  // Glossar late_entries: „Naknadne prijave“ (16) passt in die Grenze von „Late entries“ (18).
  'bogen.nachmeldungen': 'Naknadne prijave',
  // „attempt“ (Pkt. 4.4: „Each driver shall have two attempts“) = „pokušaj“, auch für die Läufe des Manövrierens;
  // Nummer dahinter wie im Englischen (Glossar attempt, Stilregel `ueberschriften`).
  'bogen.lauf': 'Pokušaj {n}',
  // „course“ (Pkt. 4.3.2) = „poligon“ (Glossar course); ein von Hand vergebener Name ist ein Eigenname und bleibt
  // (config/sprache.ts parcoursName).
  'bogen.parcours': 'Poligon {n}',
  'bogen.seite': 'Stranica',
  'bogen.start': 'Start',
  'bogen.attempt': 'Pokušaj',
  // Den Dummy kennt die Regel nicht – er ist Organisation (lib/parallelBogen.ts); bleibt in jeder Sprache „Dummy“.
  'bogen.dummy': 'Dummy',
  // Ein Start ohne Starter (beide eines Paares entfernt): Die Zeile bleibt, die Positionen auch.
  'bogen.entfaellt': 'otpada',
  // „racecourse“ (Pkt. 4.4: „each running on a separate racecourse“) = „staza“ (Glossar racecourse).
  'bogen.racecourse': 'Staza {kennung}',
  'bogen.tisch': 'Za stolom',
  'bogen.alleStarter': 'Svi vozači',
  'bogen.legende.titel': 'Legenda: kazne i diskvalifikacije',
  // „šifra“ = Nummer eines Fehlers (Glossar penalty_code), „kazna“ = penalty.
  'bogen.legende.fehlercodes': 'Šifre kazni',
  'bogen.legende.ohneCode': 'Bez šifre (kaznu unesite izravno)',
  'bogen.legende.punkte': 'bodovi',
  'bogen.disq': 'Diskvalifikacija',
} satisfies Record<keyof typeof de, string>
