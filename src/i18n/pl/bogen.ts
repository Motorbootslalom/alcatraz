import type de from '../de/bogen'

/**
 * Polnisch zu de/bogen.ts – genau dieselben Schlüssel. Die Wörter folgen dem Glossar (src/i18n/glossar/pl.yaml), das
 * die Begriffe der Regel 960 auf Polnisch festlegt; die Belege zum englischen Wortlaut stehen in en/bogen.ts.
 * Alle Schlüssel hier sind Kurztexte (Kopf und Spalten der Bögen): höchstens max(1,5 × en, en + 6) Zeichen.
 */
export default {
  // Kopf der Spalte mit der Startnummer: „Nr“ ohne Punkt (Glossar race_number, polnische Abkürzung auf den letzten
  // Buchstaben des Wortes – „numer“).
  'bogen.nr': 'Nr',
  'bogen.klasseKurz': 'Kl.',
  // „race official“ (Regel 960, Pkt. 1) = „sędzia“ (Glossar race_official, auch auf Bögen ungekürzt). Der Protest Judge
  // (Pkt. 3.6) wäre „sędzia protestowy“ – eine andere Rolle, kommt hier nicht vor.
  'bogen.wkr': 'Sędzia',
  'bogen.wkrPlatzhalter': 'Imię i nazwisko sędziego',
  'bogen.unterschrift': 'Podpis sędziego',
  'bogen.rueckseite': 'Opis (kary, dyskwalifikacje, trasa) znajduje się na odwrocie – aby go przeczytać, należy odchylić arkusz do góry.',
  'bogen.klasse': 'Klasa',
  'bogen.klassen': 'Klasy',
  'bogen.fortsetzung': 'ciąg dalszy',
  // Glossar late_entries: „Późne zgłoszenia“ (16) passt unter die Grenze von „Late entries“ (18); „Zgłoszenia po
  // terminie“ (22) wäre zu lang.
  'bogen.nachmeldungen': 'Późne zgłoszenia',
  // „attempt“ (Pkt. 4.4: „Each driver shall have two attempts“) = „próba“, die Ordnungszahl vorn (Glossar attempt,
  // Stilregel „1. próba“).
  'bogen.lauf': '{n}. próba',
  // „course“ (Pkt. 4.3.2) = „tor“ (Glossar course); ein von Hand vergebener Name ist ein Eigenname und bleibt
  // (config/sprache.ts parcoursName).
  'bogen.parcours': 'Tor {n}',
  'bogen.seite': 'Strona',
  'bogen.start': 'Start',
  'bogen.attempt': 'Próba',
  // Den Dummy kennt die Regel nicht – er ist Organisation (lib/parallelBogen.ts); bleibt in jeder Sprache „Dummy“.
  'bogen.dummy': 'Dummy',
  // Ein Start ohne Starter (beide eines Paares entfernt): Die Zeile bleibt, die Positionen auch. Maskulinum wie „start“.
  'bogen.entfaellt': 'odwołany',
  // „racecourse“ (Pkt. 4.4: „each running on a separate racecourse“) = „trasa“ (Glossar racecourse).
  'bogen.racecourse': 'Trasa {kennung}',
  'bogen.tisch': 'Przy stole',
  'bogen.alleStarter': 'Wszyscy zawodnicy',
  'bogen.legende.titel': 'Legenda: kary i dyskwalifikacje',
  // „Penalty codes“ = „Kody kar“ (Glossar penalty_code, nicht „kod błędu“).
  'bogen.legende.fehlercodes': 'Kody kar',
  'bogen.legende.ohneCode': 'Bez kodu (karę wpisuje się bezpośrednio)',
  'bogen.legende.punkte': 'punkty',
  'bogen.disq': 'Dyskwalifikacja',
} satisfies Record<keyof typeof de, string>
