import type de from '../de/allgemein'

/** Litauisch zu de/allgemein.ts – genau dieselben Schlüssel. */
export default {
  'app.toTop': 'Į viršų',
  // „Formula Future“ bleibt unübersetzt (glossar/begriffe.yaml `unuebersetzt`), darum ungebeugt vor „varžybų“.
  'app.subtitle': 'Formula Future varžybų rezultatų skaičiavimas',
  'app.starters': '{n} vairuotojas | {n} vairuotojai | {n} vairuotojų',
  'app.footer': 'Kodo versija {commit} · sukurta {time}',
  'app.unknown': 'nežinoma',
  // „GitHub“ ungebeugt: mit „svetainėje“ (auf der Website) braucht der Name keine Endung (glossar/lt.yaml stil.platzhalter).
  'app.guide': 'Vadovas GitHub svetainėje',
  'app.guide.title': 'Atveria vadovą (README) GitHub saugykloje naujame skirtuke – reikia interneto ryšio.',
  'app.language': 'Kalba',
  'app.notSaved':
    'Duomenų nepavyko išsaugoti šioje naršyklėje. Dabar atsisiųskite atsarginę kopiją skiltyje „Nustatymai“.',
  'app.recovered':
    'Atkurta po nutrūkimo: naršyklė buvo praradusi paskutinius pakeitimus; jie paimti iš antrosios saugyklos (išsaugota {time}). Patikrinkite paskutines įvestas reikšmes.',
  'app.recovered.ok': 'Supratau',

  'nav.veranstaltung': 'Varžybos',
  'nav.starter': 'Vairuotojai',
  'nav.verwiegung': 'Svėrimas',
  'nav.verzahnung': 'Kaitaliojimas',
  'nav.listen': 'Sąrašai',
  // Vorläufig (Plan vom 16.11.2026): Das Rulebook hat kein Wort für den Ablauf am Steg – „Eiga“ (glossar/lt.yaml operation).
  'nav.betrieb': 'Eiga',
  'nav.einstellungen': 'Nustatymai',
  'nav.erfassung': 'Įvedimas',

  'common.copied': '✓ Nukopijuota',
  'common.remove': 'Pašalinti',
  'common.cancel': 'Atšaukti',
  'common.add': 'Pridėti',
  'common.print': 'Spausdinti',
  // Zahl bzw. Name vorn, wie litauische Klassennamen („1 klasė“, „Dolphin klasė“; glossar/lt.yaml class).
  'common.class': '{id} klasė',
  'common.classShort': 'Kl.',
  'common.lastName': 'Pavardė',
  'common.firstName': 'Vardas',
  'common.nameBoth': 'Pavardė, vardas',
  'common.club': 'Klubas',
  'common.state': 'Federalinė žemė',
  'common.country': 'Šalis',
  'common.size': 'Dydis',
  'common.birthdate': 'Gimimo data',
  'common.startNr': 'Nr.',
  // Beide sprechen vom Boot (valtis, weiblich): „maža“/„didelė“, auch in parallel.dummyNote.
  'common.boat.klein': 'maža',
  'common.boat.gross': 'didelė',
  'common.and': 'ir',

  // Datumsfelder: Muster MMMM-MM-DD (metai, mėnuo, diena) zu SPRACHDATEN.lt.datum = iso (glossar/lt.yaml stil.datum);
  // gelesen wird auch mit Punkten und mit Schrägstrich (A-4).
  'date.pattern': 'MMMM-MM-DD',
  'date.title': 'Data formatu {pattern} – taip pat atpažįstama 01.12.2019, 1.12.2019 ir 01/12/2019 (su pasviruoju brūkšniu visada pirma diena).',
  'date.invalid': 'Neteisinga data: {text} neegzistuoja.',
  'date.invalidSlash': 'Neteisinga data: {text} – su pasviruoju brūkšniu visada pirma diena (diena/mėnuo/metai).',
  'date.unknown': 'Data neatpažinta: „{text}“. Įveskite ją formatu {pattern}, pavyzdžiui, {example}.',

  'licences.title': 'Trečiųjų šalių komponentai ir licencijos',
  'licences.programm': 'Pats Alcatraz: laisvoji programinė įranga pagal GNU Affero General Public License 3.0 arba vėlesnę versiją. Pirminis kodas, vadovas ir licencija saugykloje:',
  'licences.flags.countries': 'Šalių vėliavos: paketas „country-flag-icons“, © 2020 @catamphetamine, pagal MIT licenciją:',
  'licences.flags.states': 'Vokietijos federalinių žemių vėliavos: piešiniai iš Wikimedia Commons, viešoji nuosavybė (oficialūs kūriniai) – kiekvienai žemei vėliava, kurią gali kelti bet kas.',
  'licences.tweetnacl': 'Šifravimas ir parašai dirbant su kitais įrenginiais: paketas „tweetnacl“ (TweetNaCl.js), perduotas į viešąją nuosavybę pagal „The Unlicense“.',
  'licences.parcours': 'Trasų schemos teisėjų protokoluose ir vedlyje:',

  // --- Darstellung: Farbschema und Hell/Dunkel ---
  'settings.jump': 'Pereiti į skyrių',

  'theme.title': 'Išvaizda',
  'theme.hint': 'Spalvų schema ir šviesi/tamsi išvaizda galioja tik šiam įrenginiui, kaip ir kalba. Spausdinti sąrašai lieka juodi ant balto.',
  'theme.scheme': 'Spalvų schema',
  'theme.mode': 'Ryškumas',
  'theme.mode.auto': 'Kaip įrenginyje',
  // Zu „ryškumas“ (männlich, theme.mode), wie „Šviesus“/„Tamsus“ am WKR-Gerät (wkr.geraet.ansicht.*).
  'theme.mode.light': 'Šviesus',
  'theme.mode.dark': 'Tamsus',
  'theme.toDark': 'Perjungti į tamsią išvaizdą',
  'theme.toLight': 'Perjungti į šviesią išvaizdą',
  // Namen der Farbschemata als Adjektiv zu „spalva“ (weiblich), „Turkio“ als Genitiv wie „turkio spalva“.
  'theme.scheme.steg': 'Turkio',
  'theme.scheme.blau': 'Mėlyna',
  'theme.scheme.indigo': 'Indigo mėlyna',
  'theme.scheme.violett': 'Violetinė',
  'theme.scheme.beere': 'Avietinė',
  'theme.scheme.rot': 'Raudona',
  'theme.scheme.kupfer': 'Varinė',
  'theme.scheme.bronze': 'Bronzinė',
  'theme.scheme.wald': 'Miško žalia',
  'theme.scheme.graphit': 'Grafitinė',
} satisfies Record<keyof typeof de, string>
