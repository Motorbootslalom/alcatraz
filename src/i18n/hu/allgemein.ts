import type de from '../de/allgemein'

/** Ungarisch zu de/allgemein.ts – genau dieselben Schlüssel. */
export default {
  'app.toTop': 'Vissza a tetejére',
  // „Formula Future“ bleibt unübersetzt (glossar/begriffe.yaml `unuebersetzt`), darum ungebeugt vor „versenyekhez“.
  'app.subtitle': 'Értékelés a Formula Future versenyekhez',
  // Nach einer Zahl steht das Nomen im Ungarischen in der Einzahl – beide Formen gleich (glossar/hu.yaml stil.zahlformen).
  'app.starters': '{n} versenyző | {n} versenyző',
  'app.footer': 'Kódverzió: {commit} · készült: {time}',
  'app.unknown': 'ismeretlen',
  'app.guide': 'Útmutató a GitHubon',
  'app.guide.title': 'Megnyitja az útmutatót (README) a GitHub-tárolóban egy új lapon – internetkapcsolat szükséges.',
  'app.language': 'Nyelv',
  'app.notSaved':
    'Az adatokat nem sikerült menteni ebben a böngészőben. Kérjük, most töltsön le egy biztonsági mentést a „Beállítások” alatt.',
  'app.recovered':
    'Visszaállítva egy megszakítás után: a böngészőből hiányoztak a legutóbbi módosítások; ezek a második tárolóból származnak (mentve: {time}). Kérjük, ellenőrizze a legutoljára rögzített értékeket.',
  'app.recovered.ok': 'Értem',

  'nav.veranstaltung': 'Rendezvény',
  'nav.starter': 'Versenyzők',
  'nav.verwiegung': 'Mérlegelés',
  'nav.verzahnung': 'Összefésülés',
  'nav.listen': 'Listák',
  // Vorläufig (Plan vom 16.11.2026): Das Rulebook hat kein Wort für den Ablauf am Steg.
  'nav.betrieb': 'Lebonyolítás',
  'nav.einstellungen': 'Beállítások',
  'nav.erfassung': 'Adatrögzítés',

  'common.copied': '✓ Másolva',
  'common.remove': 'Eltávolítás',
  'common.cancel': 'Mégse',
  'common.add': 'Hozzáadás',
  'common.print': 'Nyomtatás',
  // Klassen mit Ziffer sind Namen, keine Ordnungszahlen; mit Platzhalter „{klasse} kategória“ (glossar/hu.yaml
  // stil.ordnungszahlen) – wie „B kategória“ beim Führerschein.
  'common.class': '{id} kategória',
  'common.classShort': 'Kat.',
  'common.lastName': 'Vezetéknév',
  'common.firstName': 'Utónév',
  'common.nameBoth': 'Vezetéknév, utónév',
  'common.club': 'Egyesület',
  // glossar/hu.yaml federal_state: in der Oberfläche kurz „Tartomány“ (State).
  'common.state': 'Tartomány',
  'common.country': 'Ország',
  'common.size': 'Méret',
  'common.birthdate': 'Születési idő',
  'common.startNr': 'Rsz.',
  // Beide stehen allein hinter „·“ (parallel.dummyNote) – prädikativ „kicsi“ statt attributiv „kis“.
  'common.boat.klein': 'kicsi',
  'common.boat.gross': 'nagy',
  'common.and': 'és',

  // Datumsfelder: Muster ÉÉÉÉ-HH-NN (év, hónap, nap) zu SPRACHDATEN.hu.datum = iso (glossar/hu.yaml stil.datum);
  // gelesen wird auch die Landesform mit Punkten „2019. 12. 01.“ (lib/datum.ts, A-4) – sie steht im Beispiel vorn.
  'date.pattern': 'ÉÉÉÉ-HH-NN',
  'date.title': 'Dátum {pattern} formában – ezek is felismerhetők: 2019. 12. 01., 01.12.2019, 1.12.2019 és 01/12/2019 (perjellel mindig a nap áll elöl).',
  'date.invalid': 'Érvénytelen dátum: {text} nem létezik.',
  'date.invalidSlash': 'Érvénytelen dátum: {text} – perjellel mindig a nap áll elöl (nap/hónap/év).',
  'date.unknown': 'Nem ismerhető fel dátum: „{text}”. Kérjük, {pattern} formában adja meg, például {example}.',

  'licences.title': 'Külső összetevők és licencek',
  'licences.programm': 'Maga az Alcatraz: szabad szoftver a GNU Affero General Public License 3.0 vagy újabb változata alatt. Forráskód, útmutató és licenc a tárolóban:',
  'licences.flags.countries': 'Az országok zászlói: „country-flag-icons” csomag, © 2020 @catamphetamine, MIT-licenc alatt:',
  'licences.flags.states': 'A német szövetségi tartományok zászlói: rajzok a Wikimedia Commonsból, közkincs (hivatalos művek) – tartományonként az a zászló, amelyet bárki használhat.',
  'licences.tweetnacl': 'Titkosítás és aláírások a más eszközökkel közös működéshez: „tweetnacl” csomag (TweetNaCl.js), közkincs a „The Unlicense” szerint.',
  'licences.parcours': 'A versenypálya rajzai a versenybírói lapokon és a varázslóban:',

  // --- Darstellung: Farbschema und Hell/Dunkel ---
  'settings.jump': 'Ugrás egy szakaszhoz',

  'theme.title': 'Megjelenés',
  'theme.hint': 'A színséma és a világos/sötét mód csak erre az eszközre érvényes, akárcsak a nyelv. A nyomtatott listák fehér alapon feketék maradnak.',
  'theme.scheme': 'Színséma',
  'theme.mode': 'Fényerő',
  'theme.mode.auto': 'Az eszköz szerint',
  'theme.mode.light': 'Világos',
  'theme.mode.dark': 'Sötét',
  'theme.toDark': 'Váltás sötét megjelenésre',
  'theme.toLight': 'Váltás világos megjelenésre',
  // Namen der Farbschemata wie Akzentfarben ungarischer Systeme; „Beere“ als „Málna“ (Himbeere), „Bogyó“ klänge fremd.
  'theme.scheme.steg': 'Türkiz',
  'theme.scheme.blau': 'Kék',
  'theme.scheme.indigo': 'Indigó',
  'theme.scheme.violett': 'Ibolya',
  'theme.scheme.beere': 'Málna',
  'theme.scheme.rot': 'Piros',
  'theme.scheme.kupfer': 'Réz',
  'theme.scheme.bronze': 'Bronz',
  'theme.scheme.wald': 'Erdőzöld',
  'theme.scheme.graphit': 'Grafit',
} satisfies Record<keyof typeof de, string>
