import type de from '../de/bogen'

/**
 * Irisch zu de/bogen.ts – genau dieselben Schlüssel. Die Wörter folgen dem Glossar (src/i18n/glossar/ga.yaml), das
 * die Begriffe der Regel 960 auf Irisch festlegt; die Belege zum englischen Wortlaut stehen in en/bogen.ts.
 * Alle Schlüssel hier sind Kurztexte (Kopf und Spalten der Bögen): höchstens max(1,5 × en, en + 6) Zeichen.
 */
export default {
  // Kopf der Spalte mit der Startnummer: „Uimh.“, die übliche Abkürzung für uimhir (Glossar race_number).
  'bogen.nr': 'Uimh.',
  'bogen.klasseKurz': 'Aic.',
  // „race official“ (Regel 960, Pkt. 1) = „oifigeach rása“ (Glossar race_official); nie „moltóir“/„réiteoir“ –
  // „Judge“ ist dort allein der Protest Judge (Pkt. 3.6), eine andere Rolle.
  'bogen.wkr': 'Oifigeach rása',
  'bogen.wkrPlatzhalter': 'Ainm an oifigigh rása',
  'bogen.unterschrift': 'Síniú an oifigigh rása',
  'bogen.rueckseite': 'Tá an cur síos (pionóis, dícháilithe, ráschúrsa) ar an gcúl - fill an bhileog suas chun é a léamh.',
  'bogen.klasse': 'Aicme',
  'bogen.klassen': 'Aicmí',
  'bogen.fortsetzung': 'ar lean',
  // Glossar late_entries: Kurzform, weil „Iontrálacha déanacha“ (20) über der Grenze von „Late entries“ (18) läge.
  'bogen.nachmeldungen': 'Iontr. déanacha',
  // „attempt“ (Pkt. 4.4: „Each driver shall have two attempts“) = „iarracht“ (Glossar attempt: „Iarracht 2“).
  'bogen.lauf': 'Iarracht {n}',
  // „course“ (Pkt. 4.3.2) = „cúrsa“; ein von Hand vergebener Name ist ein Eigenname und bleibt (config/sprache.ts
  // parcoursName).
  'bogen.parcours': 'Cúrsa {n}',
  'bogen.seite': 'Leathanach',
  // Spaltenkopf „Start“ bleibt (Glossar start, A-22).
  'bogen.start': 'Start',
  'bogen.attempt': 'Iarracht',
  // Den Dummy kennt die Regel nicht – er ist Organisation (lib/parallelBogen.ts); bleibt in jeder Sprache „Dummy“.
  'bogen.dummy': 'Dummy',
  // Ein Start ohne Starter (beide eines Paares entfernt): Die Zeile bleibt, die Positionen auch.
  'bogen.entfaellt': 'ar ceal',
  // „racecourse“ (Pkt. 4.4: „each running on a separate racecourse“) = „ráschúrsa“ (Glossar racecourse).
  'bogen.racecourse': 'Ráschúrsa {kennung}',
  'bogen.tisch': 'Ag an mbord',
  'bogen.alleStarter': 'Gach tiománaí',
  // „Eochair“ = Legende einer Karte oder Zeichnung.
  'bogen.legende.titel': 'Eochair: pionóis agus dícháilithe',
  'bogen.legende.fehlercodes': 'Cóid phionóis',
  'bogen.legende.ohneCode': 'Gan chód (iontráil an pionós go díreach)',
  'bogen.legende.punkte': 'pointí',
  'bogen.disq': 'Dícháiliú',
} satisfies Record<keyof typeof de, string>
