import type de from '../de/bogen'

/**
 * Lettisch zu de/bogen.ts – genau dieselben Schlüssel. Die Wörter folgen dem Glossar (src/i18n/glossar/lv.yaml), das
 * die Begriffe der Regel 960 auf Lettisch festlegt; die Belege zum englischen Wortlaut stehen in en/bogen.ts.
 * Alle Schlüssel hier sind Kurztexte (Kopf und Spalten der Bögen): höchstens max(1,5 × en, en + 6) Zeichen.
 */
export default {
  // Kopf der Spalte mit der Startnummer: „Nr.“ wie in lettischen Protokollen (Glossar race_number, kurz „Nr.“).
  'bogen.nr': 'Nr.',
  // Glossar class: feste Kurzform „Kl.“.
  'bogen.klasseKurz': 'Kl.',
  // „race official“ (Regel 960, Pkt. 1) = „tiesnesis“ (Glossar race_official); „Judge“ ist dort allein der „Protest
  // Judge“ (Pkt. 3.6) – eine andere Rolle.
  'bogen.wkr': 'Tiesnesis',
  'bogen.wkrPlatzhalter': 'Tiesneša vārds',
  'bogen.unterschrift': 'Tiesneša paraksts',
  'bogen.rueckseite': 'Apraksts (sodi, diskvalifikācijas, trase) ir otrā pusē – lai izlasītu, pārlokiet protokolu uz augšu.',
  'bogen.klasse': 'Klase',
  'bogen.klassen': 'Klases',
  'bogen.fortsetzung': 'turpinājums',
  // Glossar late_entries: „Papildpieteikumi“ (16 Zeichen, Grenze zu „Late entries“ 18).
  'bogen.nachmeldungen': 'Papildpieteikumi',
  // „attempt“ (Pkt. 4.4: „Each driver shall have two attempts“) = „mēģinājums“, die Ordnungszahl vorn (Glossar attempt).
  'bogen.lauf': '{n}. mēģinājums',
  // „course“ (Pkt. 4.3.2) = „maršruts“ (Glossar course); ein von Hand vergebener Name ist ein Eigenname und bleibt
  // (config/sprache.ts parcoursName).
  'bogen.parcours': 'Maršruts {n}',
  'bogen.seite': 'Lappuse',
  // Als Spaltenkopf der Bögen bleibt „Start“ (Glossar start, A-22).
  'bogen.start': 'Start',
  'bogen.attempt': 'Mēģinājums',
  // Den Dummy kennt die Regel nicht – er ist Organisation (lib/parallelBogen.ts); bleibt in jeder Sprache „Dummy“.
  'bogen.dummy': 'Dummy',
  // Ein Start ohne Starter (beide eines Paares entfernt): Die Zeile bleibt, die Positionen auch. „nenotiek“ wie
  // parallel.startlist.cancelled (de beide „entfällt“).
  'bogen.entfaellt': 'nenotiek',
  // „racecourse“ (Pkt. 4.4: „each running on a separate racecourse“) = „trase“ (Glossar racecourse).
  'bogen.racecourse': 'Trase {kennung}',
  'bogen.tisch': 'Pie galda',
  'bogen.alleStarter': 'Visi braucēji',
  // „Apzīmējumi“ ist das lettische Wort für die Legende einer Zeichnung oder Karte.
  'bogen.legende.titel': 'Apzīmējumi: sodi un diskvalifikācijas',
  'bogen.legende.fehlercodes': 'Soda kodi',
  'bogen.legende.ohneCode': 'Bez koda (sodu ievadiet tieši)',
  'bogen.legende.punkte': 'punkti',
  'bogen.disq': 'Diskvalifikācija',
} satisfies Record<keyof typeof de, string>
