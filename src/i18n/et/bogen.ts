import type de from '../de/bogen'

/**
 * Estnisch zu de/bogen.ts – genau dieselben Schlüssel. Die Wörter folgen dem Glossar (src/i18n/glossar/et.yaml), das
 * die Begriffe der Regel 960 auf Estnisch festlegt; die Belege zum englischen Wortlaut stehen in en/bogen.ts.
 * Alle Schlüssel hier sind Kurztexte (Kopf und Spalten der Bögen): höchstens max(1,5 × en, en + 6) Zeichen.
 */
export default {
  // Kopf der Spalte mit der Startnummer: „Nr“ ohne Punkt, wie Estnisch abkürzt (Glossar race_number).
  'bogen.nr': 'Nr',
  // „Cl.“ ausgeschrieben: „kl“ ist im Estnischen die Uhrzeit („kl 14:30“), Glossar class.
  'bogen.klasseKurz': 'Klass',
  // „race official“ (Regel 960, Pkt. 1) = „kohtunik“ (Glossar race_official) – kürzer als das Englische, darum ohne
  // Abkürzung. „Judge“ ist dort allein der „Protest Judge“ (Pkt. 3.6) – eine andere Rolle.
  'bogen.wkr': 'Kohtunik',
  'bogen.wkrPlatzhalter': 'Kohtuniku nimi',
  'bogen.unterschrift': 'Kohtuniku allkiri',
  'bogen.rueckseite': 'Kirjeldus (trahvid, diskvalifikatsioonid, trass) on tagaküljel – lugemiseks pöörake protokoll üles.',
  'bogen.klasse': 'Klass',
  'bogen.klassen': 'Klassid',
  'bogen.fortsetzung': 'jätk',
  // Glossar late_entries: Kurzform, weil „Järelregistreerimine“ (20) über der Grenze von „Late entries“ (18) läge.
  'bogen.nachmeldungen': 'Järelreg.',
  // „attempt“ (Pkt. 4.4: „Each driver shall have two attempts“) = „katse“, die Ordnungszahl vorn (Glossar attempt) –
  // auch für die Läufe des Manövrierens.
  'bogen.lauf': '{n}. katse',
  // „course“ (Pkt. 4.3.2) = „parkuur“; ein von Hand vergebener Name ist ein Eigenname und bleibt (config/sprache.ts
  // parcoursName).
  'bogen.parcours': 'Parkuur {n}',
  'bogen.seite': 'Lehekülg',
  'bogen.start': 'Start',
  'bogen.attempt': 'Katse',
  // Den Dummy kennt die Regel nicht – er ist Organisation (lib/parallelBogen.ts); bleibt in jeder Sprache „Dummy“.
  'bogen.dummy': 'Dummy',
  // Ein Start ohne Starter (beide eines Paares entfernt): Die Zeile bleibt, die Positionen auch.
  'bogen.entfaellt': 'jääb ära',
  // „racecourse“ (Pkt. 4.4: „each running on a separate racecourse“) = „trass“ (Glossar racecourse).
  'bogen.racecourse': 'Trass {kennung}',
  'bogen.tisch': 'Laua juures',
  'bogen.alleStarter': 'Kõik sõitjad',
  'bogen.legende.titel': 'Legend: trahvid ja diskvalifikatsioonid',
  // Fehlercode = „trahvikood“ (Glossar penalty_code).
  'bogen.legende.fehlercodes': 'Trahvikoodid',
  'bogen.legende.ohneCode': 'Ilma koodita (sisestage trahv otse)',
  'bogen.legende.punkte': 'punktid',
  'bogen.disq': 'Diskvalifikatsioon',
} satisfies Record<keyof typeof de, string>
