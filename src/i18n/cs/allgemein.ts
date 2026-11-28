import type de from '../de/allgemein'

/** Tschechisch zu de/allgemein.ts – genau dieselben Schlüssel. */
export default {
  'app.toTop': 'Nahoru',
  // „Formula Future“ bleibt unübersetzt (glossar/begriffe.yaml `unuebersetzt`), darum ungebeugt nach „závodů“.
  'app.subtitle': 'Vyhodnocení závodů Formula Future',
  'app.starters': '{n} jezdec | {n} jezdci | {n} jezdců',
  'app.footer': 'Verze kódu {commit} · sestaveno {time}',
  'app.unknown': 'neznámé',
  'app.guide': 'Návod na GitHubu',
  'app.guide.title': 'Otevře návod (README) v repozitáři na GitHubu v nové kartě – vyžaduje připojení k internetu.',
  'app.language': 'Jazyk',
  'app.notSaved':
    'Data se v tomto prohlížeči nepodařilo uložit. Stáhněte si prosím hned v „Nastavení“ zálohu.',
  'app.recovered':
    'Obnoveno po přerušení: prohlížeči chyběly poslední změny; byly převzaty z druhého úložiště (uloženo {time}). Zkontrolujte prosím naposledy zapsané hodnoty.',
  'app.recovered.ok': 'Rozumím',

  'nav.veranstaltung': 'Závod',
  'nav.starter': 'Jezdci',
  'nav.verwiegung': 'Vážení',
  'nav.verzahnung': 'Prokládání',
  'nav.listen': 'Seznamy',
  // Vorläufig (Plan vom 16.11.2026): Das Rulebook hat kein Wort für den Ablauf am Steg.
  'nav.betrieb': 'Provoz',
  'nav.einstellungen': 'Nastavení',
  'nav.erfassung': 'Zápis',

  'common.copied': '✓ Zkopírováno',
  'common.remove': 'Odebrat',
  'common.cancel': 'Zrušit',
  'common.add': 'Přidat',
  'common.print': 'Tisknout',
  'common.class': 'Kategorie {id}',
  'common.classShort': 'Kat.',
  'common.lastName': 'Příjmení',
  'common.firstName': 'Jméno',
  'common.nameBoth': 'Příjmení, jméno',
  'common.club': 'Klub',
  'common.state': 'Spolková země',
  'common.country': 'Stát',
  'common.size': 'Velikost',
  'common.birthdate': 'Datum narození',
  'common.startNr': 'St. č.',
  // Beide sprechen vom Boot (člun, männlich): „malý“/„velký“, auch in parallel.dummyNote.
  'common.boat.klein': 'malý',
  'common.boat.gross': 'velký',
  'common.and': 'a',

  // Datumsfelder: Muster DD.MM.RRRR (den, měsíc, rok) zu SPRACHDATEN.cs.datum = punkt (glossar/cs.yaml stil.datum);
  // gelesen wird auch mit Leerzeichen nach dem Punkt, ISO und mit Schrägstrich (A-4).
  'date.pattern': 'DD.MM.RRRR',
  'date.title': 'Datum ve tvaru {pattern} – rozpozná se také 1. 12. 2019, 1.12.2019, 2019-12-01 a 01/12/2019 (s lomítkem vždy nejdřív den).',
  'date.invalid': 'Neplatné datum: {text} neexistuje.',
  'date.invalidSlash': 'Neplatné datum: {text} – s lomítkem je vždy nejdřív den (den/měsíc/rok).',
  'date.unknown': 'Datum nebylo rozpoznáno: „{text}“. Zadejte ho prosím ve tvaru {pattern}, například {example}.',

  'licences.title': 'Součásti třetích stran a licence',
  'licences.programm': 'Samotný Alcatraz: svobodný software pod licencí GNU Affero General Public License 3.0 nebo novější. Zdrojový kód, návod a licence v repozitáři:',
  'licences.flags.countries': 'Vlajky států: balíček „country-flag-icons“, © 2020 @catamphetamine, pod licencí MIT:',
  'licences.flags.states': 'Vlajky německých spolkových zemí: kresby z Wikimedia Commons, volné dílo (úřední díla) – pro každou zemi vlajka, kterou smí užívat kdokoli.',
  'licences.tweetnacl': 'Šifrování a podpisy při provozu s dalšími zařízeními: balíček „tweetnacl“ (TweetNaCl.js), uvolněný jako volné dílo podle „The Unlicense“.',
  'licences.parcours': 'Nákresy tratí pro archy rozhodčích a v průvodci:',

  // --- Darstellung: Farbschema und Hell/Dunkel ---
  'settings.jump': 'Přejít na část',

  'theme.title': 'Vzhled',
  'theme.hint': 'Barevné schéma a světlý/tmavý vzhled platí jen pro toto zařízení, stejně jako jazyk. Vytisknuté seznamy zůstávají černé na bílém.',
  'theme.scheme': 'Barevné schéma',
  'theme.mode': 'Jas',
  'theme.mode.auto': 'Podle zařízení',
  'theme.mode.light': 'Světlý',
  'theme.mode.dark': 'Tmavý',
  'theme.toDark': 'Přepnout na tmavý vzhled',
  'theme.toLight': 'Přepnout na světlý vzhled',
  // Namen der Farbschemata als Adjektiv zu „barva“ (weiblich), wie Akzentfarben in tschechischen Systemen.
  'theme.scheme.steg': 'Tyrkysová',
  'theme.scheme.blau': 'Modrá',
  'theme.scheme.indigo': 'Indigová',
  'theme.scheme.violett': 'Fialová',
  'theme.scheme.beere': 'Malinová',
  'theme.scheme.rot': 'Červená',
  'theme.scheme.kupfer': 'Měděná',
  'theme.scheme.bronze': 'Bronzová',
  'theme.scheme.wald': 'Lesní zelená',
  'theme.scheme.graphit': 'Grafitová',
} satisfies Record<keyof typeof de, string>
