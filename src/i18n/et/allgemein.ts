import type de from '../de/allgemein'

/** Estnisch zu de/allgemein.ts – genau dieselben Schlüssel. */
export default {
  'app.toTop': 'Üles',
  // „Formula Future“ bleibt unübersetzt (glossar/begriffe.yaml `unuebersetzt`), darum im Nominativ vor „võistluste“.
  'app.subtitle': 'Formula Future võistluste arvestus',
  'app.starters': '{n} sõitja | {n} sõitjat',
  'app.footer': 'Koodi versioon {commit} · koostatud {time}',
  'app.unknown': 'teadmata',
  'app.guide': 'Juhend GitHubis',
  'app.guide.title': 'Avab juhendi (README) GitHubi hoidlas uuel vahekaardil – vajab internetiühendust.',
  'app.language': 'Keel',
  'app.notSaved':
    'Andmeid ei õnnestunud selles brauseris salvestada. Laadige palun kohe jaotises „Sätted“ alla varukoopia.',
  'app.recovered':
    'Taastatud pärast katkestust: brauserist puudusid viimased muudatused; need võeti teisest salvestist (salvestatud {time}). Kontrollige palun viimati sisestatud väärtusi.',
  'app.recovered.ok': 'Selge',

  'nav.veranstaltung': 'Võistlus',
  'nav.starter': 'Sõitjad',
  'nav.verwiegung': 'Kaalumine',
  'nav.verzahnung': 'Põimimine',
  'nav.listen': 'Nimekirjad',
  // Vorläufig (Plan vom 16.11.2026): Das Rulebook hat kein Wort für den Ablauf am Steg.
  'nav.betrieb': 'Võistluspäev',
  'nav.einstellungen': 'Sätted',
  'nav.erfassung': 'Sisestus',

  'common.copied': '✓ Kopeeritud',
  'common.remove': 'Eemalda',
  'common.cancel': 'Tühista',
  'common.add': 'Lisa',
  'common.print': 'Prindi',
  'common.class': 'Klass {id}',
  // „Cl.“ ausgeschrieben: „kl“ ist im Estnischen die Uhrzeit (glossar/et.yaml class).
  'common.classShort': 'Klass',
  'common.lastName': 'Perekonnanimi',
  'common.firstName': 'Eesnimi',
  'common.nameBoth': 'Perekonnanimi, eesnimi',
  'common.club': 'Klubi',
  'common.state': 'Liidumaa',
  'common.country': 'Riik',
  'common.size': 'Suurus',
  'common.birthdate': 'Sünniaeg',
  'common.startNr': 'Nr',
  // Beide sprechen vom Boot (paat): „väike“/„suur“.
  'common.boat.klein': 'väike',
  'common.boat.gross': 'suur',
  'common.and': 'ja',

  // Datumsfelder: Muster pp.kk.aaaa (päev, kuu, aasta) zu SPRACHDATEN.et.datum = punkt (glossar/et.yaml stil.datum);
  // gelesen wird auch ohne führende Null, ISO und mit Schrägstrich (A-4).
  'date.pattern': 'pp.kk.aaaa',
  'date.title': 'Kuupäev kujul {pattern} – tuvastatakse ka 1.12.2019, 2019-12-01 ja 01/12/2019 (kaldkriipsuga on alati päev ees).',
  'date.invalid': 'Vigane kuupäev: {text} pole olemas.',
  'date.invalidSlash': 'Vigane kuupäev: {text} – kaldkriipsuga on alati päev ees (päev/kuu/aasta).',
  'date.unknown': 'Kuupäeva ei tuvastatud: „{text}“. Sisestage see palun kujul {pattern}, näiteks {example}.',

  'licences.title': 'Kolmandate osapoolte komponendid ja litsentsid',
  'licences.programm': 'Alcatraz ise: vaba tarkvara litsentsi GNU Affero General Public License 3.0 või hilisema versiooni alusel. Lähtekood, juhend ja litsents hoidlas:',
  'licences.flags.countries': 'Riikide lipud: pakett „country-flag-icons“, © 2020 @catamphetamine, MIT-litsentsi alusel:',
  'licences.flags.states': 'Saksamaa liidumaade lipud: joonised Wikimedia Commonsist, avalik omand (ametlikud teosed) – iga liidumaa kohta lipp, mida võib heisata igaüks.',
  'licences.tweetnacl': 'Krüpteerimine ja allkirjad teiste seadmetega töötamisel: pakett „tweetnacl“ (TweetNaCl.js), avalikus omandis litsentsi „The Unlicense“ alusel.',
  // Englisch „Racecourse drawings“, darum „trass“ (glossar/et.yaml racecourse) – wie Tschechisch „tratí“.
  'licences.parcours': 'Trasside joonised kohtunikuprotokollidel ja assistendis:',

  // --- Darstellung: Farbschema und Hell/Dunkel ---
  'settings.jump': 'Liigu jaotisse',

  'theme.title': 'Välimus',
  'theme.hint': 'Värviskeem ja hele/tume välimus kehtivad ainult selles seadmes, nagu ka keel. Prinditud nimekirjad jäävad mustaks valgel taustal.',
  'theme.scheme': 'Värviskeem',
  'theme.mode': 'Heledus',
  'theme.mode.auto': 'Nagu seadmes',
  'theme.mode.light': 'Hele',
  'theme.mode.dark': 'Tume',
  'theme.toDark': 'Lülitu tumedale välimusele',
  'theme.toLight': 'Lülitu heledale välimusele',
  // Namen der Farbschemata als Farbwörter; „Indigosinine“ statt „Indigo“ (sonst wörtlich wie de/en).
  'theme.scheme.steg': 'Türkiis',
  'theme.scheme.blau': 'Sinine',
  'theme.scheme.indigo': 'Indigosinine',
  'theme.scheme.violett': 'Violetne',
  'theme.scheme.beere': 'Marjapunane',
  'theme.scheme.rot': 'Punane',
  'theme.scheme.kupfer': 'Vask',
  'theme.scheme.bronze': 'Pronks',
  'theme.scheme.wald': 'Metsaroheline',
  'theme.scheme.graphit': 'Grafiit',
} satisfies Record<keyof typeof de, string>
