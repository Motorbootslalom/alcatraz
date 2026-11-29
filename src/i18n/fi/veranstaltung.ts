import type de from '../de/veranstaltung'

/** Finnisch zu de/veranstaltung.ts – genau dieselben Schlüssel. */
export default {
  'event.title': 'Kilpailu',
  'event.intro':
    'Kaikki tiedot pysyvät tässä selaimessa. Palvelinta ja kirjautumista ei ole – tallenna tiedot tai siirrä ne toiselle tietokoneelle lataamalla varmuuskopio kohdasta ”Asetukset”. Vain kun laitekäyttö on kytketty päälle kohdassa ”Kilpailupäivä → Laitteet”, kuljettajien kilpailunumero, nimi, edustus ja luokka lähtevät salattuina ulkopuolisen palvelimen kautta näyttötaululle ja katsojille.',
  'event.name': 'Nimi',
  // Erfundener Name wie „Möwepokal“ (lokki = Möwe); Datenschutz: keine echte Veranstaltung.
  'event.namePlaceholder': 'esim. 30. Lokkipokaali',
  'event.year': 'Vuosi',
  'event.date': 'Päivämäärä',
  // „kilpailupäivä“ hier im Satz erlaubt (glossar/fi.yaml operation: das Feld selbst heißt „Päivämäärä“).
  'event.dateHint': 'Päivämäärä: ensimmäinen kilpailupäivä, vapaaehtoinen.',
  'event.dateHintGeburtstag': 'Sen avulla välilehti ”Kuljettajat” tarkistaa lähtöoikeuden syntymäpäivän mukaan päivän tarkkuudella ({grenzen}) – vain huomautuksena, mitään ei lukita. Syntymävuosien osalta ratkaisee edelleen vuosi.',
  // {class} = „Luokka 3“ bringt sein Nomen mit – darum Gedankenstrich statt einer Fügung, die eine Endung verlangte.
  'event.dateGrenzeAb': '{class} – {jahre} vuoden iästä alkaen',
  'event.dateGrenzeBis': '{class} – vain ennen {jahre} vuoden ikää',
  'event.dateOtherYear': 'Päivämäärä on vuonna {year}, kilpailu vuonna {eventYear}: syntymävuodet lasketaan vuoden {eventYear} mukaan, syntymäpäivät päivämäärän mukaan. Onko jompikumpi väärin?',
  'event.kind': 'Tyyppi',
  'event.kind.meisterschaft': 'Mestaruuskilpailu',
  'event.kind.club': 'Seuramestaruus',
  'event.runs': 'Suoritukset',
  'event.origin': 'Edustus',
  'event.origin.verein': 'Seura',
  'event.origin.bundesland': 'Osavaltio',
  'event.origin.land': 'Maa',
  'event.origin.none': 'ei mitään',
  'event.rulebook': 'Sääntökirja',
  'event.rulebookLocked': 'Tuloksia on jo kirjattu – sääntökirjaa ei voi enää vaihtaa: listat, kentät ja pisteytys riippuvat siitä. Sen voi vaihtaa taas, kun kaikki kirjatut arvot on poistettu (”Poista kaikki kirjatut arvot” kohdassa ”Esimerkkitiedot”).',
  'event.setup': 'Kokoonpano',
  'event.setupManoever': 'Ohjailun kokoonpano',
  'event.parallelSetup': 'Rinnakkaispujottelu on erillinen kilpailu toisella radalla, ja siksi sillä on oma kokoonpano: ”{setup}” (aika, laituri ja ajoreitti erikseen kilparadoille A ja B). Sen lomakkeet löytyvät kohdasta ”Listat”, kun lähtöjärjestys on lukittu.',
  'event.rulebookNote.manoever': 'Tämän sääntökirjan mukaan ajetaan vain ohjailu.',
  'event.rulebookNote.parallel': 'Tämän sääntökirjan mukaan on kaksi erillistä kilpailua: ohjailu ja rinnakkaispujottelu. Rinnakkaispujottelun lähtöjärjestys löytyy kohdasta ”Lomitus”.',
  'event.setupNote': 'Kokoonpano määrää, missä tuomarit istuvat ja mitä listoja he hoitavat. Kuka istuu missäkin listassa, määrätään alempana lohkossa ”Miehitys”. Omat kokoonpanot luodaan kohdassa ”Asetukset”.',
  'event.foreignClasses': 'Sääntökirjassa {rulebook} ei ole näitä luokkia, mutta niissä on vielä kuljettajia: {classes}.',
  'event.preview': 'Esimerkkinäkymä: tältä tämän kokoonpanon listat näyttävät',
  'event.note':
    'Vuosi ratkaisee, mitkä syntymävuodet kuuluvat mihinkin luokkaan. Seuramestaruudessa edustusta ei näytetä.',

  'event.setupOwn': '{name} (oma)',

  'demo.title': 'Esimerkkitiedot',
  'demo.intro':
    'Kokeilua varten voi luoda joukon kuljettajia keksityillä nimillä. Oikeat kuljettajat tuodaan välilehdellä ”Kuljettajat”.',
  'demo.perClass': 'Kuljettajia luokittain',
  'demo.perClass.sum': 'yhteensä {n} (ehdotus {gesamt})',
  // Hand-Zahlen je Klasse bleiben beim Verteilen (Nutzer 22.11.2026, R7-51, BS3 umgebaut/BS4).
  'demo.perClass.reset': 'Palauta',
  'demo.perClass.resetTitle': 'Unohda käsin asetetut luvut ja jaa kokonaismäärä uudelleen kaikille luokille',
  'demo.perClass.handTitle': 'Asetettu käsin – säilyy, kun kokonaismäärä muuttuu',
  'demo.total': 'Kuljettajia yhteensä',
  'demo.total.redraw': 'Uusi ehdotus',
  'demo.total.redrawTitle': 'Tee uusi ehdotus: tämäntyyppisen kilpailun vaihteluväliin osuva kokonaismäärä luokkiin jaettuna – korvaa myös luokkakohtaiset luvut',
  // {art} = demo.total.art.* im Nominativ, in Klammern – so braucht es keine Endung.
  'demo.total.hint': 'Ehdotus ({art}): {von}–{bis} kuljettajaa. Heidät jaetaan luokkiin kuten oikeissa kilpailuissa – nuorimmassa luokassa vähän, eniten luokissa 4 ja 5. Luokkakohtaista määrää voi muuttaa jälkeenpäin; uusi kokonaismäärä jakaa heidät uudelleen.',
  'demo.total.art.club': 'seuran mestaruuskilpailu',
  'demo.total.art.verein': 'seurojen välinen mestaruuskilpailu',
  'demo.total.art.land': 'mestaruuskilpailu, jossa edustetaan osavaltiota tai maata',
  'demo.generate': 'Luo esimerkkikuljettajat',
  // Ohne Zahlform im Deutschen: die Zahl in Klammern, damit „1“ wie „12“ passt.
  'demo.confirm': 'Korvataanko nykyiset kuljettajat ({n}) keksityillä?',
  'demo.origins': 'Edustukset (tyhjä = rajoittamaton)',
  'demo.origins.unlimited': 'rajoittamaton',
  'demo.origins.hint': 'Kun annetaan luku, kuljettajat jaetaan vuorotellen vain niin moneen seuraan, osavaltioon tai maahan (kilpailun edustuksen mukaan) – näin voi kokeilla joukkuekilpailua.',
  'demo.origins.none': 'Esimerkkikuljettajat eivät saa edustusta – jaettavaa ei ole.',
  'demo.originNote': 'Kuljettajat saavat yllä kilpailulle valitun edustuksen: {origin}.',
  'demo.originNote.club': 'Seuramestaruus – mestaruuskilpailu ilman seuroja: esimerkkikuljettajat eivät saa edustusta.',
  'demo.originNote.none': 'Yllä ei ole valittu kilpailulle edustusta (”ei mitään”): kuljettajat eivät saa sitä.',
  'demo.crew.title': 'Tuomarit ja punnitus',
  'demo.crew.intro': 'Jotta lomakkeita voi katsella nimineen ja lisäpainoineen: keksityt tuomarit jokaiseen tuomarijaon listaan (kaksi tai kolme henkilöä listaa kohden) ja keksityt painot kunkin luokan keskipainon ympäriltä – osa kevyempiä, jotta lisäpainoja syntyy. Ne tallennetaan oikeiden nimien tavoin varmuuskopioon, ei koskaan pohjaan.',
  'demo.crew.fill': 'Täytä esimerkkituomarit',
  'demo.crew.count': '{done}/{total} listaa miehitetty',
  'demo.crew.noLists': 'Ei miehitettävää listaa: yhtään rataa ei ole vielä.',
  // Mit einer Zahl ab 2 steht das Nomen im Singular, auch im Inessiv („2 listassa“); das Verb bleibt im Singular.
  'demo.crew.confirm': '{n} listassa on jo nimi. Korvataanko se keksityillä nimillä? Muu miehitys säilyy. | {n} listassa on jo nimiä. Korvataanko ne keksityillä nimillä? Muu miehitys säilyy.',
  'demo.weights.fill': 'Täytä esimerkkipainot',
  'demo.weights.confirm': '{n} kuljettaja on jo punnittu. Korvataanko paino keksityllä? | {n} kuljettajaa on jo punnittu. Korvataanko painot keksityillä?',
  'demo.values.heatNote': 'Vain valinta täytetään; mitä siihen on jo kirjattu, korvataan. Rinnakkaispujottelun erän voi valita, kun sen lähtöjärjestys on lukittu.',

  'demo.values.roundNote': 'Täyttää tässä erässä vain ne suoritukset, joihin ei ole vielä kirjattu mitään – kaikki muut arvot säilyvät (alkuerän jälkeiset erät lukitaan luokittain).',
  'demo.values.what': 'Mitä täytetään',
  'demo.values.clearSelected': 'Poista valinnan arvot',
  'demo.values.clearSelectedConfirm': 'Poistetaanko valinnan kirjatut arvot? Kaikki muut arvot säilyvät.',
  'demo.values.title': 'Esimerkkiarvot',
  'demo.values.intro': 'Täyttää valitun kokoonpanon kaikki tuomarilomakkeet uskottavilla satunnaisarvoilla (ajat, poijut, virhepisteet, hylkäykset aiempien kilpailujen yleisyyksien mukaan) – kirjauksen ja tulosten kokeilua varten.',
  'demo.values.timing': 'Ajanotto',
  'demo.values.timing.stoppuhr': 'Sekuntikellot (2–3 aikaa)',
  'demo.values.timing.lichtschranke': 'Valokenno (yksi aika)',
  'demo.values.runs': 'Suoritukset',
  'demo.values.runsUpTo': '{n}. suoritukseen asti',
  'demo.values.fill': 'Lisää esimerkkiarvot',
  'demo.values.confirm': 'Korvataanko näiden suoritusten kirjatut arvot esimerkkiarvoilla?',
  'demo.values.clear': 'Poista kaikki kirjatut arvot',
  'demo.values.clearConfirm': 'Poistetaanko todella kaikki kirjatut ajat, virhepisteet ja hylkäykset?',
  'demo.values.count': '{n} arvo kirjattu. | {n} arvoa kirjattu.',

  'crew.title': 'Miehitys',
  'crew.intro': 'Mitä järjestäjä tarjoaa tähän kilpailuun: millä veneellä kukin luokka ajaa, kuka ajaa mukana apukuljettajana ja kuka tuomari istuu missäkin listassa.',
  'crew.status.empty': 'vielä ei mitään kirjattu',
  // „{boats}/{classes}“ statt „… von …“: kein Fall an den Zahlen nötig.
  'crew.status': 'Veneet {boats}/{classes} · Apukuljettajat {copilots}/{copilotClasses} · Tuomarit {judges}',
  'crew.classes.title': 'Veneet ja apukuljettajat',
  'crew.classes.hint': 'Kullekin luokalle vene (esim. numero, tyyppi tai moottori), apukuljettaja ja – jos joku voi tulla tilalle – vara-apukuljettaja, kullekin henkilölle halutessa paino. Vene ja apukuljettajat tulostetaan listan ”Lisäpainot” yläosaan (Listat → Painolistat → laiturille), molemmat apukuljettajat allekkain, lisäpaino suluissa nimen perässä – samoin digitaalisen tuomarikirjauksen laiturilaitteelle. Enter-näppäimellä siirrytään seuraavaan kenttään.',
  'crew.classes.coPilotRule': 'Sääntökirja {rulebook} edellyttää apukuljettajaa luokissa: {classes}.',
  'crew.boat': 'Vene',
  'crew.coPilot': 'Apukuljettaja',
  // {name} = Name der Klasse („Luokka 3“) – Gedankenstrich statt „für“ mit Endung (glossar/fi.yaml stil.probebilder (4)).
  'crew.boatFor': 'Vene – {name}',
  'crew.coPilotFor': 'Apukuljettaja – {name}',
  // Ersatz-Co-Pilot und Gewichte (R11-07, 26.11.2026); „extra weight“ wie UIM 960 Pkt. 3.7 und die Liste „Extra weights“
  // – finnisch „lisäpaino“ (glossar/fi.yaml extra_weight).
  'crew.coPilotSubstitute': 'Vara-apukuljettaja',
  'crew.coPilotSubstituteFor': 'Vara-apukuljettaja – {name}',
  'crew.weight': 'Paino',
  'crew.coPilotWeightFor': 'Apukuljettajan paino – {name}',
  'crew.coPilotSubstituteWeightFor': 'Vara-apukuljettajan paino – {name}',
  'crew.coPilot.ballast': '+{kg} kg lisäpainoa',
  'crew.coPilot.weightMissing': 'paino puuttuu',
  // Prüfbefund 27.11.2026: Ein Gewicht ohne Namen zählt nicht für den Ausgleich (gelöschter Name = Person fällt weg).
  'crew.coPilot.nameMissing': 'lasketaan vasta nimen kanssa',
  'crew.coPilot.compensationClass':
    'Apukuljettajien lisäpaino luokittain: apukuljettaja, joka on kevyempi kuin luokkansa painavin apukuljettaja, saa erotuksen – pyöristettynä kuten kuljettajilla. Listoilla se näkyy suluissa nimen perässä.',
  'crew.coPilot.compensationAll':
    'Apukuljettajien lisäpaino kaikkien luokkien kesken: apukuljettaja, joka on kevyempi kuin painavin apukuljettaja niistä luokista, joissa on kuljettajia, saa erotuksen – pyöristettynä kuten kuljettajilla. Listoilla se näkyy suluissa nimen perässä.',
  'crew.coPilot.compensationChange': 'Muuta: Asetukset → Keskipainot',
  'crew.boatPlaceholder': 'esim. vene 1',
  'crew.coPilotNone': 'ei edellytetä',
  'crew.sample.boats': 'Esimerkkiveneet',
  'crew.sample.boatsTitle': 'Täytä keksityt veneiden nimet kaikille luokille – kokeilua varten',
  'crew.sample.boatsConfirm': '{n} luokalle on jo kirjattu vene. Korvataanko se keksityllä nimellä? | {n} luokalle on jo kirjattu veneet. Korvataanko ne keksityillä nimillä?',
  'crew.sample.coPilots': 'Esimerkkiapukuljettajat',
  'crew.sample.coPilotsTitle': 'Täytä keksityt apukuljettajat ja vara-apukuljettajat painoineen niille luokille, joissa sääntökirja edellyttää apukuljettajaa – kokeilua varten',
  // Beide Formen gleich (Allativ Singular nach der Zahl), trotzdem beide geschrieben (glossar/fi.yaml stil.zahlformen).
  'crew.sample.coPilotsConfirm': '{n} luokalle on jo kirjattu apukuljettajat. Korvataanko ne keksityillä nimillä ja painoilla? | {n} luokalle on jo kirjattu apukuljettajat. Korvataanko ne keksityillä nimillä ja painoilla?',
  'crew.sample.noCoPilots': 'Sääntökirja ei edellytä apukuljettajaa missään luokassa.',
  'crew.privacyNote': 'Veneet tallentuvat myös pohjaan. Apukuljettajien nimet ja painot – kuten tuomarien nimet – tallennetaan vain varmuuskopioon: pohja ei sisällä henkilötietoja. Listoilla ei koskaan näy apukuljettajan painoa, vain lisäpaino; näyttötaulu, katsojalista ja laitteet eivät saa niistä mitään.',
  // Dahinter folgt der Verweis „Kilpailu → Miehitys“ (SettingsView.vue), darum „kohdassa“.
  'crew.moved': 'Kuka istuu missäkin listassa (tuomarit), apukuljettajat ja veneet asetetaan kohdassa',
} satisfies Record<keyof typeof de, string>
