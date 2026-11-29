import type de from '../de/allgemein'

/** Kroatisch zu de/allgemein.ts – genau dieselben Schlüssel. */
export default {
  'app.toTop': 'Na vrh',
  // „Formula Future“ bleibt unübersetzt (glossar/begriffe.yaml `unuebersetzt`), darum ungebeugt nach „za“.
  'app.subtitle': 'Obrada rezultata za Formula Future',
  'app.starters': '{n} vozač | {n} vozača | {n} vozača',
  'app.footer': 'Verzija koda {commit} · izrađeno {time}',
  'app.unknown': 'nepoznato',
  // Verweis auf Anleitung und Repository (Fußzeile, Wunsch 24.11.2026); Ziel nach Sprache der Oberfläche, lib/build.ts.
  'app.guide': 'Upute na GitHubu',
  'app.guide.title': 'Otvara upute (README) u repozitoriju na GitHubu u novoj kartici – potreban je pristup internetu.',
  'app.language': 'Jezik',
  // Reiter heißen „kartica“ (wie Registerkarten in Office hr); der Name in Anführungszeichen bleibt im Nominativ.
  'app.notSaved':
    'Podaci se nisu mogli spremiti u ovom pregledniku. Odmah preuzmite sigurnosnu kopiju na kartici „Postavke”.',
  'app.recovered':
    'Vraćeno nakon prekida: pregledniku su nedostajale posljednje promjene; preuzete su iz druge pohrane (spremljeno {time}). Provjerite zadnje unesene vrijednosti.',
  'app.recovered.ok': 'Razumijem',

  'nav.veranstaltung': 'Natjecanje',
  'nav.starter': 'Vozači',
  'nav.verwiegung': 'Vaganje',
  'nav.verzahnung': 'Preplitanje',
  'nav.listen': 'Liste',
  // Vorläufig (Plan vom 16.11.2026): Das Rulebook hat kein Wort für den Ablauf am Steg (glossar/hr.yaml operation).
  'nav.betrieb': 'Provedba',
  'nav.einstellungen': 'Postavke',
  'nav.erfassung': 'Unos podataka',

  'common.copied': '✓ Kopirano',
  'common.remove': 'Ukloni',
  'common.cancel': 'Odustani',
  'common.add': 'Dodaj',
  'common.print': 'Ispiši',
  'common.class': 'Klasa {id}',
  // Feste Kurzform des Glossars (glossar/hr.yaml class: „Kl.“) – zufällig gleich der deutschen.
  'common.classShort': 'Kl.',
  'common.lastName': 'Prezime',
  'common.firstName': 'Ime',
  'common.nameBoth': 'Prezime, ime',
  'common.club': 'Klub',
  'common.state': 'Savezna zemlja',
  'common.country': 'Država',
  'common.size': 'Veličina',
  'common.birthdate': 'Datum rođenja',
  'common.startNr': 'Br.',
  // Beide sprechen vom Boot (čamac, männlich): „mali“/„veliki“, auch in parallel.dummyNote.
  'common.boat.klein': 'mali',
  'common.boat.gross': 'veliki',
  'common.and': 'i',

  // Datumsfelder (components/DatumFeld.vue): Muster DD.MM.GGGG (dan, mjesec, godina) zu SPRACHDATEN.hr.datum = punkt
  // (glossar/hr.yaml stil.datum); gelesen wird auch die Landesform mit Leerzeichen und Schlusspunkt, ISO und mit
  // Schrägstrich (A-4).
  'date.pattern': 'DD.MM.GGGG',
  'date.title': 'Datum u obliku {pattern} – prepoznaje se i 1. 12. 2019., 1.12.2019, 2019-12-01 i 01/12/2019 (s kosom crtom uvijek najprije dan).',
  'date.invalid': 'Datum nije valjan: {text} ne postoji.',
  'date.invalidSlash': 'Datum nije valjan: {text} – s kosom crtom uvijek je prvi dan (dan/mjesec/godina).',
  'date.unknown': 'Datum nije prepoznat: „{text}”. Unesite ga u obliku {pattern}, na primjer {example}.',

  'licences.title': 'Komponente trećih strana i licencije',
  'licences.programm': 'Sam Alcatraz: slobodni softver pod licencijom GNU Affero General Public License 3.0 ili novijom. Izvorni kôd, upute i licencija u repozitoriju:',
  'licences.flags.countries': 'Zastave država: paket „country-flag-icons”, © 2020 @catamphetamine, pod licencijom MIT:',
  'licences.flags.states': 'Zastave njemačkih saveznih zemalja: crteži s Wikimedia Commonsa, javno dobro (službena djela) – za svaku zemlju zastava koju smije isticati svatko.',
  'licences.tweetnacl': 'Šifriranje i potpisi pri radu s drugim uređajima: paket „tweetnacl” (TweetNaCl.js), predan u javno dobro prema „The Unlicense”.',
  'licences.parcours': 'Skice staza na sudačkim zapisnicima i u čarobnjaku:',

  // --- Darstellung: Farbschema und Hell/Dunkel ---
  'settings.jump': 'Skoči na odjeljak',

  'theme.title': 'Izgled',
  // „Paleta boja“ statt „shema boja“: „shema“ ist im Glossar der Aufbau (setup), das Wort bleibt eindeutig.
  'theme.hint': 'Paleta boja i svijetli/tamni izgled vrijede samo za ovaj uređaj, kao i jezik. Ispisane liste ostaju crne na bijelom.',
  'theme.scheme': 'Paleta boja',
  'theme.mode': 'Svjetlina',
  'theme.mode.auto': 'Kao uređaj',
  'theme.mode.light': 'Svijetlo',
  'theme.mode.dark': 'Tamno',
  'theme.toDark': 'Prijeđi na tamni izgled',
  'theme.toLight': 'Prijeđi na svijetli izgled',
  // Namen der Farbschemata als Adjektiv zu „boja“ (weiblich), wie die Akzentfarben („naglasne boje“) kroatischer Systeme.
  'theme.scheme.steg': 'Tirkizna',
  'theme.scheme.blau': 'Plava',
  'theme.scheme.indigo': 'Indigoplava',
  'theme.scheme.violett': 'Ljubičasta',
  'theme.scheme.beere': 'Višnjeva',
  'theme.scheme.rot': 'Crvena',
  'theme.scheme.kupfer': 'Bakrena',
  'theme.scheme.bronze': 'Brončana',
  'theme.scheme.wald': 'Šumskozelena',
  'theme.scheme.graphit': 'Grafitna',
} satisfies Record<keyof typeof de, string>
