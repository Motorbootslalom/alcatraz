// Feste Texte der gedruckten Bögen und der A4-Legende (Plan Sprachen 28.11.2026, Scheibe A5, A-11): Kopf, Klasse,
// Lauf, Seite, Racecourse, Legenden-Überschriften. Vorher standen sie als Paare „deutsch, englisch“ in
// config/sprache.ts bogenTexte() und config/build.ts – jetzt in jedem Katalog, damit jede Sprache sie von selbst hat.
// Zusammengesetzt werden sie in config/sprache.ts (bogenTexte, bogenText), zweisprachig je Teil („Nr. / No.“).
// Die Rundennamen des Parallelslaloms stehen NICHT hier: Bogen und Oberfläche lesen dieselben `parallel.round.*`.
// Die Belege zum englischen Wortlaut (Regel 960) stehen in en/bogen.ts.
export default {
  'bogen.nr': 'Nr.',
  /** Kopf der Klassen-Spalte, wenn mehrere Klassen auf einer Liste stehen (Clubmeisterschaft). */
  'bogen.klasseKurz': 'Kl.',
  /** Im Kopf vor dem Namen; der Doppelpunkt kommt beim Zusammensetzen dazu (zweisprachig nur einmal). */
  'bogen.wkr': 'WKR',
  'bogen.wkrPlatzhalter': 'Name Wettkampfrichter*in',
  'bogen.unterschrift': 'Unterschrift WKR',
  'bogen.rueckseite':
    'Beschreibung (Fehlerpunkte, Disqualifikationen, Parcours) steht auf der Rückseite - zum Lesen das Blatt nach oben klappen.',
  /** Das Wort vor dem Namen der Klasse („Klasse 7“, zweisprachig „Klasse / Class 7“). */
  'bogen.klasse': 'Klasse',
  'bogen.klassen': 'Klassen',
  'bogen.fortsetzung': 'Fortsetzung',
  'bogen.nachmeldungen': 'Nachmeldungen',
  'bogen.lauf': '{n}. Lauf',
  /** Der Vorgabename eines Parcours (state/reducer/veranstaltung.ts, verzahnung.ts); ein eigener Name bleibt. */
  'bogen.parcours': 'Parcours {n}',
  /** Das Wort vor „n / m“ („Seite 1 / 2“, zweisprachig „Seite / Page 1 / 2“). */
  'bogen.seite': 'Seite',
  'bogen.start': 'Start',
  'bogen.attempt': 'Versuch',
  'bogen.dummy': 'Dummy',
  'bogen.entfaellt': 'entfällt',
  'bogen.racecourse': 'Parcours {kennung}',
  'bogen.tisch': 'Am Tisch',
  'bogen.alleStarter': 'Alle Starter',
  'bogen.legende.titel': 'Legende: Fehlerpunkte und Disqualifikationen',
  /** Davor die Einheit des Regelwerks in Klammern: „Fehlercodes (Sekunden)“. */
  'bogen.legende.fehlercodes': 'Fehlercodes',
  'bogen.legende.ohneCode': 'Ohne Code (Strafe direkt eintragen)',
  /** Einheit, wenn das Regelwerk keine nennt (`einheit`). */
  'bogen.legende.punkte': 'Punkte',
  /** Überschrift der Disqualifikationen – auf der Legende und auf jedem Bogen. */
  'bogen.disq': 'Disqualifikation',
} as const satisfies Record<string, string>
