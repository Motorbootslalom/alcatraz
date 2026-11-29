import type de from '../de/allgemein'

/** Lettisch zu de/allgemein.ts – genau dieselben Schlüssel. */
export default {
  'app.toTop': 'Uz augšu',
  // „Formula Future“ bleibt unübersetzt und ungebeugt (glossar/begriffe.yaml `unuebersetzt`, glossar/lv.yaml stil).
  'app.subtitle': 'Formula Future vērtēšana',
  // Zahlformen zero | one | other (glossar/lv.yaml stil.zahlformen): 0, 10–20 … Genitiv Plural, 1, 21 … Nominativ
  // Einzahl, sonst Nominativ Plural.
  'app.starters': '{n} braucēju | {n} braucējs | {n} braucēji',
  'app.footer': 'Koda versija {commit} · būvēts {time}',
  'app.unknown': 'nezināms',
  'app.guide': 'Pamācība GitHub vietnē',
  'app.guide.title': 'Atver pamācību (README) GitHub repozitorijā jaunā cilnē – nepieciešams internets.',
  'app.language': 'Valoda',
  'app.notSaved':
    'Datus neizdevās saglabāt šajā pārlūkprogrammā. Lūdzu, tūlīt lejupielādējiet rezerves kopiju sadaļā “Iestatījumi”.',
  'app.recovered':
    'Atjaunots pēc pārtraukuma: pārlūkprogrammā trūka pēdējo izmaiņu; tās ņemtas no otrās krātuves (stāvoklis uz {time}). Lūdzu, pārbaudiet pēdējās ievadītās vērtības.',
  'app.recovered.ok': 'Sapratu',

  'nav.veranstaltung': 'Sacensības',
  'nav.starter': 'Braucēji',
  'nav.verwiegung': 'Svēršana',
  'nav.verzahnung': 'Mijkārtojums',
  'nav.listen': 'Saraksti',
  // Vorläufig (Plan vom 16.11.2026): Das Rulebook hat kein Wort für den Ablauf am Steg – lettisch „norise“ wie
  // „sacensību norise“ (glossar/lv.yaml operation).
  'nav.betrieb': 'Norise',
  'nav.einstellungen': 'Iestatījumi',
  'nav.erfassung': 'Datu ievade',

  'common.copied': '✓ Nokopēts',
  'common.remove': 'Noņemt',
  'common.cancel': 'Atcelt',
  'common.add': 'Pievienot',
  'common.print': 'Drukāt',
  // {id} ist die Kennung der Klasse („1“, „E“, „Dolphin“) – Nominativ vorn, wie ein Spaltenkopf („Vārti 5“).
  'common.class': 'Klase {id}',
  // Feste Kurzform aus glossar/lv.yaml class (wie Deutsch).
  'common.classShort': 'Kl.',
  'common.lastName': 'Uzvārds',
  'common.firstName': 'Vārds',
  'common.nameBoth': 'Uzvārds, vārds',
  'common.club': 'Klubs',
  'common.state': 'Federālā zeme',
  'common.country': 'Valsts',
  'common.size': 'Izmērs',
  'common.birthdate': 'Dzimšanas datums',
  'common.startNr': 'Nr.',
  // Beide sprechen von der Laiva (weiblich): „maza“/„liela“, auch in parallel.dummyNote.
  'common.boat.klein': 'maza',
  'common.boat.gross': 'liela',
  'common.and': 'un',

  // Datumsfelder: Muster DD.MM.GGGG (diena, mēnesis, gads) zu SPRACHDATEN.lv.datum = punkt (glossar/lv.yaml
  // stil.datum); gelesen wird auch mit Schlusspunkt („01.12.2019.“), ISO und mit Schrägstrich (A-4).
  'date.pattern': 'DD.MM.GGGG',
  'date.title': 'Datums formātā {pattern} – atpazīst arī 01.12.2019., 1.12.2019, 2019-12-01 un 01/12/2019 (ar slīpsvītru vienmēr vispirms diena).',
  'date.invalid': 'Nederīgs datums: {text} nepastāv.',
  'date.invalidSlash': 'Nederīgs datums: {text} – ar slīpsvītru vienmēr vispirms ir diena (diena/mēnesis/gads).',
  'date.unknown': 'Datums nav atpazīts: “{text}”. Lūdzu, ievadiet to formātā {pattern}, piemēram, {example}.',

  'licences.title': 'Trešo pušu komponentes un licences',
  'licences.programm': 'Pats Alcatraz: brīva programmatūra saskaņā ar licenci GNU Affero General Public License 3.0 vai jaunāku versiju. Pirmkods, pamācība un licence repozitorijā:',
  'licences.flags.countries': 'Valstu karogi: pakotne “country-flag-icons”, © 2020 @catamphetamine, saskaņā ar MIT licenci:',
  'licences.flags.states': 'Vācijas federālo zemju karogi: zīmējumi no Wikimedia Commons, publiskais domēns (oficiāli darbi) – katrai zemei tas karogs, ko drīkst lietot ikviens.',
  'licences.tweetnacl': 'Šifrēšana un paraksti, strādājot ar citām ierīcēm: pakotne “tweetnacl” (TweetNaCl.js), nodota publiskajā domēnā saskaņā ar “The Unlicense”.',
  'licences.parcours': 'Trases shēmas tiesnešu protokolos un vednī:',

  // --- Darstellung: Farbschema und Hell/Dunkel ---
  'settings.jump': 'Pāriet uz sadaļu',

  'theme.title': 'Izskats',
  'theme.hint': 'Krāsu shēma un gaišais/tumšais režīms attiecas tikai uz šo ierīci, tāpat kā valoda. Izdrukātie saraksti paliek melni uz balta.',
  'theme.scheme': 'Krāsu shēma',
  'theme.mode': 'Spilgtums',
  'theme.mode.auto': 'Kā ierīcē',
  'theme.mode.light': 'Gaišs',
  'theme.mode.dark': 'Tumšs',
  'theme.toDark': 'Pārslēgt uz tumšo izskatu',
  'theme.toLight': 'Pārslēgt uz gaišo izskatu',
  // Namen der Farbschemata als Beiwort zu „krāsa“ (weiblich): Adjektiv („Zilā“) oder Genitiv des Stoffes („Vara“
  // = Kupfer, „Grafīta“), wie lettisch „vara krāsa“; „Avenu“ (Himbeere) für Beere wie cs „Malinová“.
  'theme.scheme.steg': 'Tirkīza',
  'theme.scheme.blau': 'Zilā',
  'theme.scheme.indigo': 'Indigo zilā',
  'theme.scheme.violett': 'Violetā',
  'theme.scheme.beere': 'Avenu',
  'theme.scheme.rot': 'Sarkanā',
  'theme.scheme.kupfer': 'Vara',
  'theme.scheme.bronze': 'Bronzas',
  'theme.scheme.wald': 'Meža zaļā',
  'theme.scheme.graphit': 'Grafīta',
} satisfies Record<keyof typeof de, string>
