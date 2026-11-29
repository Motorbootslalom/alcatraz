import type de from '../de/allgemein'

/** Slowakisch zu de/allgemein.ts – genau dieselben Schlüssel. */
export default {
  'app.toTop': 'Nahor',
  // „Formula Future“ bleibt unübersetzt (glossar/begriffe.yaml `unuebersetzt`), darum ungebeugt nach „pretekov“.
  'app.subtitle': 'Vyhodnotenie pretekov Formula Future',
  'app.starters': '{n} jazdec | {n} jazdci | {n} jazdcov',
  'app.footer': 'Verzia kódu {commit} · zostavené {time}',
  'app.unknown': 'neznáme',
  // Verweis auf Anleitung und Repository (Fußzeile, Wunsch 24.11.2026); Ziel nach Sprache der Oberfläche, lib/build.ts.
  'app.guide': 'Návod na GitHube',
  'app.guide.title': 'Otvorí návod (README) v repozitári na GitHube na novej karte – vyžaduje pripojenie na internet.',
  'app.language': 'Jazyk',
  'app.notSaved':
    'Údaje sa v tomto prehliadači nepodarilo uložiť. Stiahnite si, prosím, hneď v časti „Nastavenia“ zálohu.',
  'app.recovered':
    'Obnovené po prerušení: prehliadaču chýbali posledné zmeny; boli prevzaté z druhého úložiska (uložené {time}). Skontrolujte, prosím, naposledy zadané hodnoty.',
  'app.recovered.ok': 'Rozumiem',

  'nav.veranstaltung': 'Podujatie',
  'nav.starter': 'Jazdci',
  'nav.verwiegung': 'Váženie',
  'nav.verzahnung': 'Prepletenie',
  'nav.listen': 'Zoznamy',
  // Vorläufig (Plan vom 16.11.2026): Das Rulebook hat kein Wort für den Ablauf am Steg (glossar/sk.yaml operation).
  'nav.betrieb': 'Riadenie',
  'nav.einstellungen': 'Nastavenia',
  // Glossar data_entry: Reiter „Zadávanie údajov“ (16 Zeichen, genau an der Grenze von „Data entry“).
  'nav.erfassung': 'Zadávanie údajov',

  'common.copied': '✓ Skopírované',
  'common.remove': 'Odstrániť',
  'common.cancel': 'Zrušiť',
  'common.add': 'Pridať',
  'common.print': 'Tlačiť',
  'common.class': 'Trieda {id}',
  'common.classShort': 'Tr.',
  'common.lastName': 'Priezvisko',
  'common.firstName': 'Meno',
  'common.nameBoth': 'Priezvisko, meno',
  'common.club': 'Klub',
  'common.state': 'Spolková krajina',
  'common.country': 'Krajina',
  'common.size': 'Veľkosť',
  'common.birthdate': 'Dátum narodenia',
  'common.startNr': 'Št. č.',
  // Beide sprechen vom Boot (čln, männlich): „malý“/„veľký“, auch in parallel.dummyNote.
  'common.boat.klein': 'malý',
  'common.boat.gross': 'veľký',
  'common.and': 'a',

  // Datumsfelder (components/DatumFeld.vue): festes Muster DD.MM.RRRR (deň, mesiac, rok) zu SPRACHDATEN.sk.datum = punkt
  // (glossar/sk.yaml stil.datum); gelesen wird auch mit Leerzeichen nach dem Punkt, ISO und mit Schrägstrich (A-4).
  'date.pattern': 'DD.MM.RRRR',
  'date.title': 'Dátum v tvare {pattern} – rozpozná sa aj 1. 12. 2019, 1.12.2019, 2019-12-01 a 01/12/2019 (s lomkou vždy najprv deň).',
  'date.invalid': 'Neplatný dátum: {text} neexistuje.',
  'date.invalidSlash': 'Neplatný dátum: {text} – s lomkou je vždy najprv deň (deň/mesiac/rok).',
  'date.unknown': 'Dátum sa nerozpoznal: „{text}“. Zadajte ho, prosím, v tvare {pattern}, napríklad {example}.',

  'licences.title': 'Súčasti tretích strán a licencie',
  'licences.programm': 'Samotný Alcatraz: slobodný softvér pod licenciou GNU Affero General Public License 3.0 alebo novšou. Zdrojový kód, návod a licencia v repozitári:',
  'licences.flags.countries': 'Vlajky krajín: balík „country-flag-icons“, © 2020 @catamphetamine, pod licenciou MIT:',
  'licences.flags.states': 'Vlajky nemeckých spolkových krajín: kresby z Wikimedia Commons, voľné dielo (úradné diela) – pre každú krajinu vlajka, ktorú smie používať ktokoľvek.',
  'licences.tweetnacl': 'Šifrovanie a podpisy pri práci s ďalšími zariadeniami: balík „tweetnacl“ (TweetNaCl.js), uvoľnený ako voľné dielo podľa „The Unlicense“.',
  // Gemeint sind die Parcours-Zeichnungen (de „Parcours-Zeichnungen“): course_drawing = „nákres trate“, nicht dráha.
  'licences.parcours': 'Nákresy tratí na hárkoch rozhodcov a v sprievodcovi:',

  // --- Darstellung: Farbschema und Hell/Dunkel ---
  'settings.jump': 'Prejsť na časť',

  'theme.title': 'Vzhľad',
  'theme.hint': 'Farebná schéma a svetlý/tmavý vzhľad platia len pre toto zariadenie, rovnako ako jazyk. Vytlačené zoznamy zostávajú čierne na bielom.',
  'theme.scheme': 'Farebná schéma',
  'theme.mode': 'Jas',
  'theme.mode.auto': 'Podľa zariadenia',
  'theme.mode.light': 'Svetlý',
  'theme.mode.dark': 'Tmavý',
  'theme.toDark': 'Prepnúť na tmavý vzhľad',
  'theme.toLight': 'Prepnúť na svetlý vzhľad',
  // Namen der Farbschemata als Adjektiv zu „farba“ (weiblich), wie Akzentfarben in slowakischen Systemen.
  'theme.scheme.steg': 'Tyrkysová',
  'theme.scheme.blau': 'Modrá',
  'theme.scheme.indigo': 'Indigová',
  'theme.scheme.violett': 'Fialová',
  'theme.scheme.beere': 'Malinová',
  'theme.scheme.rot': 'Červená',
  'theme.scheme.kupfer': 'Medená',
  'theme.scheme.bronze': 'Bronzová',
  'theme.scheme.wald': 'Lesná zelená',
  'theme.scheme.graphit': 'Grafitová',
} satisfies Record<keyof typeof de, string>
