import type de from '../de/bogen'

/**
 * Finnisch zu de/bogen.ts – genau dieselben Schlüssel. Die Wörter folgen dem Glossar (src/i18n/glossar/fi.yaml), das
 * die Begriffe der Regel 960 auf Finnisch festlegt; die Belege zum englischen Wortlaut stehen in en/bogen.ts.
 * Alle Schlüssel hier sind Kurztexte (Kopf und Spalten der Bögen): höchstens max(1,5 × en, en + 6) Zeichen.
 */
export default {
  // Kopf der Spalte mit der Startnummer: „Nro“ wie auf finnischen Ergebnislisten (Glossar race_number).
  'bogen.nr': 'Nro',
  // Glossar class: Kurzform „lk.“ (luokka).
  'bogen.klasseKurz': 'Lk.',
  // „race official“ (Regel 960, Pkt. 1) = „tuomari“ (Glossar race_official). Der „Protest Judge“ (Pkt. 3.6) wäre
  // „protestituomari“ – eine andere Rolle, kommt hier nicht vor.
  'bogen.wkr': 'Tuomari',
  'bogen.wkrPlatzhalter': 'Tuomarin nimi',
  'bogen.unterschrift': 'Tuomarin allekirjoitus',
  'bogen.rueckseite': 'Kuvaus (virhepisteet, hylkäykset, kilparata) on kääntöpuolella – käännä lomake ylös, niin sen voi lukea.',
  // Nur das Wort; der Name der Klasse kommt beim Zusammensetzen im Nominativ dahinter („Luokka 3“, „Luokka Dolphin“).
  'bogen.klasse': 'Luokka',
  'bogen.klassen': 'Luokat',
  'bogen.fortsetzung': 'jatkuu',
  // Glossar late_entries: Kurzform, weil „Jälki-ilmoittautumiset“ (22) über der Grenze von „Late entries“ (18) läge.
  'bogen.nachmeldungen': 'Jälki-ilm.',
  // „attempt“ (Pkt. 4.4: „Each driver shall have two attempts“) = „suoritus“, die Ordnungszahl vorn (Glossar attempt).
  'bogen.lauf': '{n}. suoritus',
  // „course“ (Pkt. 4.3.2) = „rata“; ein von Hand vergebener Name ist ein Eigenname und bleibt (config/sprache.ts
  // parcoursName).
  'bogen.parcours': 'Rata {n}',
  'bogen.seite': 'Sivu',
  // Spaltenkopf der Bögen bleibt „Start“ (Glossar start, A-22).
  'bogen.start': 'Start',
  'bogen.attempt': 'Suoritus',
  // Den Dummy kennt die Regel nicht – er ist Organisation (lib/parallelBogen.ts); bleibt in jeder Sprache „Dummy“.
  'bogen.dummy': 'Dummy',
  // Ein Start ohne Starter (beide eines Paares entfernt): Die Zeile bleibt, die Positionen auch.
  'bogen.entfaellt': 'peruttu',
  // „racecourse“ (Pkt. 4.4: „each running on a separate racecourse“) = „kilparata“ (Glossar racecourse).
  'bogen.racecourse': 'Kilparata {kennung}',
  'bogen.tisch': 'Pöydän ääressä',
  'bogen.alleStarter': 'Kaikki kuljettajat',
  'bogen.legende.titel': 'Selite: virhepisteet ja hylkäykset',
  'bogen.legende.fehlercodes': 'Virhekoodit',
  'bogen.legende.ohneCode': 'Ilman koodia (kirjaa virhepisteet suoraan)',
  // Steht nur in der Klammer hinter „Virhekoodit“ (config/build.ts: „Virhekoodit (sekunteina)“) – darum im Essiv
  // wie die Einheit des Regelwerks (config/i18n/fi.yaml `einheit`).
  'bogen.legende.punkte': 'pisteinä',
  'bogen.disq': 'Hylkäys',
} satisfies Record<keyof typeof de, string>
