import type de from '../de/allgemein'

/** Finnisch zu de/allgemein.ts – genau dieselben Schlüssel. */
export default {
  'app.toTop': 'Takaisin ylös',
  // „Formula Future“ bleibt unübersetzt (glossar/begriffe.yaml `unuebersetzt`); als erstes Glied mit Leerzeichen und
  // Bindestrich, gebeugt wird nur das finnische Grundwort (glossar/fi.yaml stil.platzhalter).
  'app.subtitle': 'Formula Future -kilpailujen tuloslaskenta',
  'app.starters': '{n} kuljettaja | {n} kuljettajaa',
  'app.footer': 'Koodiversio {commit} · koottu {time}',
  'app.unknown': 'tuntematon',
  'app.guide': 'Ohje GitHubissa',
  'app.guide.title': 'Avaa ohjeen (README) GitHubin repositoriossa uudessa välilehdessä – vaatii internetyhteyden.',
  'app.language': 'Kieli',
  'app.notSaved':
    'Tietoja ei voitu tallentaa tähän selaimeen. Lataa nyt varmuuskopio kohdasta ”Asetukset”.',
  'app.recovered':
    'Palautettu keskeytyksen jälkeen: selaimesta puuttuivat viimeisimmät muutokset; ne otettiin toisesta tallennuspaikasta (tallennettu {time}). Tarkista viimeksi kirjatut arvot.',
  'app.recovered.ok': 'Selvä',

  'nav.veranstaltung': 'Kilpailu',
  'nav.starter': 'Kuljettajat',
  'nav.verwiegung': 'Punnitus',
  'nav.verzahnung': 'Lomitus',
  'nav.listen': 'Listat',
  // Vorläufig (Plan vom 16.11.2026): Das Rulebook hat kein Wort für den Ablauf am Steg (glossar/fi.yaml operation).
  'nav.betrieb': 'Kilpailupäivä',
  'nav.einstellungen': 'Asetukset',
  'nav.erfassung': 'Kirjaus',

  'common.copied': '✓ Kopioitu',
  'common.remove': 'Poista',
  'common.cancel': 'Peruuta',
  'common.add': 'Lisää',
  'common.print': 'Tulosta',
  'common.class': 'Luokka {id}',
  'common.classShort': 'Lk.',
  'common.lastName': 'Sukunimi',
  'common.firstName': 'Etunimi',
  'common.nameBoth': 'Sukunimi, etunimi',
  'common.club': 'Seura',
  'common.state': 'Osavaltio',
  'common.country': 'Maa',
  'common.size': 'Koko',
  'common.birthdate': 'Syntymäaika',
  'common.startNr': 'Nro',
  // Beide sprechen vom Boot (vene): „pieni“/„suuri“, wie boats.small/boats.large.
  'common.boat.klein': 'pieni',
  'common.boat.gross': 'suuri',
  'common.and': 'ja',

  // Datumsfelder: Muster pp.kk.vvvv (päivä, kuukausi, vuosi) zu SPRACHDATEN.fi.datum = punkt (glossar/fi.yaml
  // stil.datum); gelesen wird auch ohne führende Nullen, ISO und mit Schrägstrich (A-4).
  'date.pattern': 'pp.kk.vvvv',
  'date.title': 'Päivämäärä muodossa {pattern} – tunnistetaan myös 1.12.2019, 2019-12-01 ja 01/12/2019 (kauttaviivan kanssa aina päivä ensin).',
  'date.invalid': 'Päivämäärä ei kelpaa: päivää {text} ei ole olemassa.',
  'date.invalidSlash': 'Päivämäärä ei kelpaa: {text} – kauttaviivan kanssa päivä on aina ensin (päivä/kuukausi/vuosi).',
  'date.unknown': 'Päivämäärää ei tunnistettu: ”{text}”. Anna se muodossa {pattern}, esimerkiksi {example}.',

  'licences.title': 'Kolmannen osapuolen osat ja lisenssit',
  'licences.programm': 'Itse Alcatraz: vapaa ohjelmisto, lisenssinä GNU Affero General Public License 3.0 tai uudempi. Lähdekoodi, ohje ja lisenssi repositoriossa:',
  'licences.flags.countries': 'Valtioiden liput: paketti ”country-flag-icons”, © 2020 @catamphetamine, MIT-lisenssillä:',
  'licences.flags.states': 'Saksan osavaltioiden liput: piirrokset Wikimedia Commonsista, tekijänoikeudettomia (virallisia teoksia) – kunkin osavaltion lippu, jota kuka tahansa saa käyttää.',
  'licences.tweetnacl': 'Salaus ja allekirjoitukset muiden laitteiden kanssa toimittaessa: paketti ”tweetnacl” (TweetNaCl.js), luovutettu vapaaseen käyttöön ”The Unlicense” -lisenssillä.',
  'licences.parcours': 'Kilparatojen piirrokset tuomarilomakkeissa ja ohjatussa toiminnossa:',

  // --- Darstellung: Farbschema und Hell/Dunkel ---
  // „kohta“ statt „osio“: osio ist im Glossar der Wertungsabschnitt (stage).
  'settings.jump': 'Siirry kohtaan',

  'theme.title': 'Ulkoasu',
  'theme.hint': 'Väriteema ja vaalea/tumma tila koskevat vain tätä laitetta, kuten kieli. Tulostetut listat pysyvät mustavalkoisina.',
  'theme.scheme': 'Väriteema',
  'theme.mode': 'Kirkkaus',
  'theme.mode.auto': 'Laitteen mukaan',
  'theme.mode.light': 'Vaalea',
  'theme.mode.dark': 'Tumma',
  'theme.toDark': 'Vaihda tummaan ulkoasuun',
  'theme.toLight': 'Vaihda vaaleaan ulkoasuun',
  // Namen der Farbschemata als Farbwörter (Nominativ), wie Akzentfarben in finnischen Systemen; „Indigonsininen“
  // statt „Indigo“, das dem englischen Text gliche.
  'theme.scheme.steg': 'Turkoosi',
  'theme.scheme.blau': 'Sininen',
  'theme.scheme.indigo': 'Indigonsininen',
  'theme.scheme.violett': 'Violetti',
  'theme.scheme.beere': 'Marjanpunainen',
  'theme.scheme.rot': 'Punainen',
  'theme.scheme.kupfer': 'Kupari',
  'theme.scheme.bronze': 'Pronssi',
  'theme.scheme.wald': 'Metsänvihreä',
  'theme.scheme.graphit': 'Grafiitti',
} satisfies Record<keyof typeof de, string>
