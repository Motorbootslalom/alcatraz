import type de from '../de/listenoptionen'

/** Finnisch zu de/listenoptionen.ts – genau dieselben Schlüssel. */
export default {
  'wkr.title': 'Tuomarijako',
  'wkr.intro':
    'Kuka istuu minkin listan ääressä – kirjataan kerran kaikille luokille ja suorituksille, ei jokaiselle listalle erikseen. Jokaisella radalla on omat tuomarinsa; listalle tuleva nimi määräytyy listan luokasta. Enter siirtää seuraavaan kenttään. Nimiä ylläpidetään vain täällä; esimerkkinäkymä ylempänä kokoonpanon kohdalla näyttää ne listojen otsikossa.',
  'wkr.list': 'Lista',
  'wkr.name': 'Nimi',
  'wkr.nameFor': 'Nimi: {list}, {parcours}',
  'wkr.moreLists': 'Käyttämättömät listat, joilla on vielä nimi',
  'wkr.noClasses': 'ei luokkaa',
  'wkr.notUsed': 'Millään tämän radan luokalla ei ole tätä listaa.',
  'wkr.noParcours': 'Ratoja ei ole vielä. Radat ja niiden luokat asetetaan kohdassa',
  'wkr.classesNote':
    'Listat ovat valitun kokoonpanon listoja. Toisessa kokoonpanossa nimet säilyvät niillä listoilla, jotka ovat siinäkin. Mitkä luokat ajavat millä radalla, asetetaan kohdassa',
  'wkr.privacyNote': 'Nimet tallentuvat varmuuskopioon mutta eivät pohjaan: pohja ei sisällä henkilöiden nimiä.',
  'wkr.languageFor': 'Lomakkeen kieli: {list}, {parcours}',
  'wkr.languageAll': 'Kaikkien lomakkeiden kieli',
  'wkr.languageAllApply': 'Vaihda',
  'wkr.languageAllSame': 'Kaikkien lomakkeiden kieli: {language}.',
  'wkr.languageAllParallel': '”Kaikkien lomakkeiden kieli” koskee molempia taulukoita, myös kilparatoja A ja B.',
  // Sätze ohne Aufzählung genau zweier Sprachen (Plan Sprachen §1.5, 28.11.2026): Das Regelwerk kann mehr anbieten.
  // Ausnahme Aushang der Codes: eigene Sprache unter Einstellungen → Listen (SP-01, Nutzer 28.11.2026).
  'wkr.languageNote': 'Jokaisen nimen vieressä on sen lomakkeen kieli lyhenteenä, kaksikielisenä ”+EN” (esim. FI+EN): listoittain ja radoittain, koska jokaisella radalla istuu oma ryhmänsä, ja kaikille luokille ja suorituksille. Oletus on sääntökirjan kieli ({language}); muut listat tulostetaan sillä – paitsi tarkistuslistat ja koodijuliste, joiden kieli asetetaan kohdassa Asetukset → Listat.',
  'wkr.parallel.title': 'Rinnakkaispujottelu: kilparadat A ja B',
  'wkr.parallel.intro': 'Kuka istuu rinnakkaispujottelussa minkin lomakkeen ääressä – kilparadoittain aika, laituri ja ajoreitti. Lomakkeen kieli on nimen vieressä, kilparadoittain ja listoittain – erillään ohjailusta.',

  'preview.title': 'Miltä listat näyttävät',
  'preview.mark': 'Esimerkki',
  'preview.tabs': 'Kokoonpanon tuomaripaikat',
  'preview.intro':
    'Valitun kokoonpanon listat yhdelle luokalle, jokaiselle tuomaripaikalle oma välilehti – oikeiden kuljettajien sijaan esimerkkinä pelkkiä kilpailunumeroita. Esimerkkinäkymää ei tulosteta.',
  'preview.names':
    'Otsikossa on nimi, joka on jaettu listalle luokan radalla – tässä vain näytettäväksi. Jos ketään ei ole jaettu, näkyy kuten paperilla tyhjä viiva. Nimen voi kirjata vain kohdassa',
  'preview.class': 'Luokka',
  'preview.rows': 'Esimerkkirivit',
  'preview.sprache': 'Kieli',
  'preview.sprache.eingeteilt': 'jaon mukaan',
  'preview.uebung': 'Tuomarit voivat harjoitella syöttämistä puhelimella tai tabletilla – skannaa QR-koodi omalla laitteella:',
  // „M“ wie „malli“ (Muster): „E“ läge zu nahe an den Startnummern der Klasse Dolphin (E01).
  'preview.numberPrefix': 'M',
  'preview.count': '{n} lista | {n} listaa',
  'preview.countParallel': '{n} rinnakkaispujottelun lista | {n} rinnakkaispujottelun listaa',
  'preview.parallelNote':
    'Rinnakkaispujottelu: yksi alkuerä, jossa on {n} lähtö, esimerkkinä kilpailunumeroita lohkoissa kuten tulosteessa (4 tai 2 lähtöä) ja havainnollistukseksi yksi dummy-rivi. ”Esimerkkirivit” laskee tässä lähdöt pyöristettynä ylöspäin kokonaisiin pareihin (jokainen pari ajaa kaksi suoritusta). | Rinnakkaispujottelu: yksi alkuerä, jossa on {n} lähtöä, esimerkkinä kilpailunumeroita lohkoissa kuten tulosteessa (4 tai 2 lähtöä) ja havainnollistukseksi yksi dummy-rivi. ”Esimerkkirivit” laskee tässä lähdöt pyöristettynä ylöspäin kokonaisiin pareihin (jokainen pari ajaa kaksi suoritusta).',
  'preview.parallelNoteEmpty':
    'Rinnakkaispujottelu: ilman esimerkkirivejä näkyvät alkuerän listat ilman yhtään lähtöä. Yhdestä esimerkkirivistä alkaen näkyvät lohkot (4 tai 2 lähtöä) ja dummy-rivi; ”Esimerkkirivit” laskee tässä lähdöt pyöristettynä ylöspäin kokonaisiin pareihin.',
  // Steht hinter der Zahl der Listen („3 listaa · …“), ohne eigenes Subjekt: darum „rata“ mit Doppelpunkt statt einer
  // Endung am Platzhalter (Stilregel glossar/fi.yaml `platzhalter`).
  'preview.parcours': 'rata lomituksen mukaan: {parcours}',
  'preview.noParcours': '{class} ei aja vielä millään radalla – siksi otsikossa ei ole nimeä, ja lomakkeet ovat sääntökirjan kielellä. Ratojen luokat asetetaan kohdassa',
  // {class} bringt sein Nomen mit („Luokka 3“): Doppelpunkt statt „luokalle {class}“.
  'preview.noLists': '{class}: kokoonpanossa ei ole listaa.',

  'sheet.overflow':
    '⚠ Ei mahdu yhdelle A4-arkille (noin {n} rivi liikaa): kuvaus ja allekirjoitus siirtyvät tulostettaessa seuraavalle sivulle – punainen viiva näyttää sivun lopun. | ⚠ Ei mahdu yhdelle A4-arkille (noin {n} riviä liikaa): kuvaus ja allekirjoitus siirtyvät tulostettaessa seuraavalle sivulle – punainen viiva näyttää sivun lopun.',
  'sheet.backOverflow':
    '⚠ Kuvaus on korkeampi kuin arkin puolikas, joka näkyy ylös käännettäessä, ja se leikkautuu tulosteessa pois.',

  'listopt.title': 'Listat',
  'listopt.birthdate': 'Näytä syntymäaika kuljettajalistoissa',
  'listopt.origin': 'Edustus kuljettajalistoissa',
  'listopt.note': 'Tulosluettelot näyttävät edustuksen lyhenteenä, jos sellainen on annettu. Ilman lyhennettä näkyy koko nimi.',
  // Die Namen der Sprachen stehen nicht im Katalog: Eigennamen aus i18n/sprachen.ts sprachName (A-20, 28.11.2026).
  'listopt.language': 'Listojen kieli',
  'listopt.language.rule': 'Kaikki listat tulostetaan sääntökirjan {rulebook} kielellä: {language} – käyttöliittymän kielestä riippumatta. Tämä koskee kuljettaja-, paino- ja esilaiturilistoja, tulosluetteloita ja – ilman omaa valintaa – koodijulistetta.',
  'listopt.language.sheets': 'Tuomarilomakkeiden kielen voi valita lomakkeittain ja radoittain – mikä tahansa sääntökirjan kieli, myös kaksikielisenä englannin kanssa:',
  'listopt.language.sheetsFixed': 'Myös tuomarilomakkeet tulostetaan tällä kielellä: sääntökirjan tekstit ovat vain tällä kielellä.',
  // Sprache des Aushangs der Codes (SP-01, Nutzer 28.11.2026); „koodijuliste“ wie lists.kind.codes.
  'listopt.codes.sprache': 'Koodijulisteen kieli',
  'listopt.codes.sprache.regelwerk': 'kuten sääntökirja ({language})',
  'listopt.codes.sprache.hint': 'Koodijuliste on laiturilla kuljettajia ja tuomareita varten – haluttaessa kansallisella kielellä, yksin tai englannin kanssa, ja samoin tuloskoosteessa. Tulosluettelot sekä kuljettaja- ja painolistat pysyvät sääntökirjan kielellä.',
  'listopt.runsheet.sprache': 'Tarkistuslistojen kieli',
  'listopt.runsheet.sprache.oberflaeche': 'kuten käyttöliittymä ({language})',
  'listopt.runsheet.sprache.hint': 'Tarkistuslistat jäävät tulosten käsittelijöille eikä niitä julkaista: ilman omaa valintaa ne tulostetaan käyttöliittymän kielellä, jos sääntökirja tarjoaa sen, muuten sääntökirjan kielellä. Valittavissa on mikä tahansa sääntökirjan kieli.',
  'listopt.runsheet': 'Tarkistuslistojen muoto',
  'listopt.runsheet.seite': 'yksi rivi sivua kohti (ruutu edessä)',
  'listopt.runsheet.liste': 'yksi rivi lomaketta kohti (ruudut rinnakkain)',
  'listopt.runsheet.hint': '”Yksi rivi sivua kohti”: jokaisella tulostetulla sivulla on oma rivinsä, ruutu edessä (”Portit 1 / 3 / 5 – sivu 1”); kun sivuja on paljon, rivit asetetaan useaan palstaan. ”Yksi rivi lomaketta kohti” vie vähemmän tilaa: sivujen ruudut ovat rinnakkain ja sivunumero kunkin vieressä.',
  'listopt.wkr.title': 'Tuomarilomakkeet',
  'listopt.wkr.blank': 'Tyhjiä rivejä luokkaa kohti',
  'listopt.wkr.blankHint': 'Tulostuksen jälkeen ilmoittautunut kuljettaja kirjataan käsin yhdelle luokkansa lopussa olevista tyhjistä riveistä. Jos lomake jatkuu usealle sivulle, ne ovat jokaisella sivulla.',
  'listopt.wkr.blankPage': 'Tyhjiä rivejä sivua kohti',
  'listopt.wkr.blankPageHint': 'Paperin säästö: yhteisillä lomakkeilla sivun luokat jakavat tyhjät rivit. Ne ovat kerran jokaisen sivun lopussa otsikon ”Jälki-ilm.” alla eivätkä jokaisen luokan jälkeen. Jos ne yksinään veisivät uuden arkin, niistä jää vain yksi.',
  'listopt.wkr.blankPageHintFolge': 'Yhteiset lomakkeet lähtöjärjestyksessä: tyhjät rivit ovat jokaisen sivun lopussa tyhjällä luokkasolulla – minkä tahansa luokan jälki-ilmoittautumisille. Jos ne yksinään veisivät uuden arkin, niistä jää vain yksi.',
  'listopt.wkr.blankSingle': 'Tyhjiä rivejä luokkaa kohti (lomakkeet, joilla on vain yksi luokka)',
  'listopt.wkr.perClass': 'Poikkeavasti yksittäisille luokille',
  'listopt.wkr.blankFor': 'Tyhjät rivit: {name}',
  'listopt.wkr.reset': 'Kaikille luokille taas {n}',
  'listopt.wkr.back': 'Tulosta kuvaus (virhepisteet, hylkäykset, ratapiirros) kääntöpuolelle',
  'listopt.wkr.backHint': 'Etupuolelle jää silloin enemmän tilaa kuljettajille – hyödyllistä kokoonpanoissa, joissa on laaja kuvaus. Tulostetaan kaksipuolisena.',
  'listopt.wkr.clubJoint': 'Säästä paperia: listan kaikki luokat yhdelle lomakkeelle, ilman ratapiirrosta',
  'listopt.wkr.clubJointHint': 'Koskee seuran mestaruuskilpailua. Sarakkeet, joita luokalla ei ole, vinoviivoitetaan sen riveillä. Ilman tätä valintaa listat, joissa on ratapiirros, pysyvät luokittain, jotta jokainen luokka näkee oman piirroksensa.',
  // Meisterschaft (DM, UIM): gemeinsame Bögen auf Wunsch, Vorgabe aus (R11-03, 26.11.2026).
  'listopt.wkr.joint': 'Yhteiset lomakkeet: luokat, joiden lomakkeet ovat samanlaiset, samalle arkille',
  'listopt.wkr.jointHint': 'Muuten mestaruuskilpailussa jokaisella luokalla on omat lomakkeensa. Kun valinta on päällä, luokat, joiden lomake on rakenteeltaan sama (samat sarakkeet, sama ratapiirros), ovat yhdessä samalla arkilla – kuten seuran mestaruuskilpailussa. Listat, joiden piirros vaihtelee luokittain, pysyvät luokittain. Tarkistuslista koskee silloin kaikkia luokkia, jotka jakavat lomakkeet, yleensä koko rataa ja suoritusta. Pisteytys tehdään edelleen luokittain.',
  'listopt.wkr.jointPaperHint': 'Sarakkeet, joita luokalla ei ole, vinoviivoitetaan sen riveillä. Ilman ratapiirrosta tuomarilla on vain kuvaus – jos luokat ajavat eri ratoja, hän ei näe oman luokkansa piirrosta. Ilman tätä valintaa listat, joiden piirros eroaa, pysyvät luokittain.',
  'listopt.wkr.folge': 'Luokat yhteisillä lomakkeilla',
  'listopt.wkr.folge.getrennt': 'erikseen: jokaiselle luokalle oma lohko, luokka otsikkona sen yläpuolella',
  'listopt.wkr.folge.verzahnung': 'lomituksen mukaan: sekaisin lähtöjärjestyksessä, luokka omassa sarakkeessaan kilpailunumeron vieressä',
  'listopt.wkr.folgeHint': 'Koskee jokaista lomaketta, jolla on useita luokkia – valinnan ”Säästä paperia” kanssa ja ilman. ”Lomituksen mukaan”: tuomari lukee lomaketta ylhäältä alas siinä järjestyksessä, jossa veneet tulevat; jälki-ilmoittautumisten tyhjät rivit ovat jokaisen sivun lopussa. Kirjaus noudattaa samaa rivijärjestystä. Pisteytys tehdään kummassakin tapauksessa luokittain.',
  'listopt.wkr.rows': 'Kuljettajia sivulla (0 = automaattinen)',
  'listopt.wkr.splitFrom': 'Jako alkaen … kuljettajasta (0 = aina)',
  'listopt.wkr.rowsHint': 'Automaattinen: ohjelma mittaa, mitä arkille mahtuu, ja jakaa tasaisesti viiden kuljettajan askelin (24 kuljettajaa → 15 + 9). Kiinteällä luvulla (vähintään 5) jokaisella sivulla on niin monta kuljettajaa. ”Jako alkaen” koskee vain kiinteää lukua: vain luokat, joissa on vähintään niin monta kuljettajaa, jaetaan – arvoilla 15 ja 25 siis 25 kuljettajasta alkaen 15 sivulle, pienemmät luokat pysyvät yhdellä arkilla. Jos sivu ei näin mahdu arkille, se jaetaan automaattisesti. Tarkistuslistat laskevat sivut sellaisina kuin ne tulostetaan.',
  'listopt.wkr.rowsClub': 'Seuran mestaruuskilpailu: kiinteä luku ei koske useiden luokkien yhteisiä lomakkeita. Ne jaetaan aina automaattisesti, jottei mikään luokka jakaudu turhaan kahdelle arkille.',
  'listopt.wkr.rowsJoint': 'Useiden luokkien yhteiset lomakkeet: kiinteä luku ei koske niitä. Ne jaetaan aina automaattisesti, jottei mikään luokka jakaudu turhaan kahdelle arkille.',
  'listopt.wkr.rowsParallel': 'Rinnakkaispujottelu: jokainen lomake jaetaan erikseen mahdollisimman harvalle sivulle, tasaisesti ja vain lohkon lopussa (4 tai 2 lähtöä). ”Kuljettajia sivulla” ja ”Jako alkaen” ovat siellä lähtöjen enimmäismäärä sivulla, pyöristettynä alaspäin kokonaisiin lohkoihin.',
  'listopt.wkr.parallelZebra': 'Rinnakkaispujottelu: joka toinen rivi harmaa',
  'listopt.wkr.parallelZebraHint': 'Tuomarien lomakkeissa ja rinnakkaispujottelun lähtölistoissa. Dummy-rivi pysyy vinoviivoitettuna, ja vahva viiva jokaisen lohkon lopussa säilyy.',
  'listopt.wkr.combo': 'Portti 5 valvoo myös kilparataa',
  'listopt.wkr.comboHint': 'Yksi tuomari tarkkailee porttiin 5 ajamista ja kilparataa yhdellä lomakkeella (”{list}”); erillinen kilparadan lomake jää pois. Mitä portille 5 on jo kirjattu (hylkäys, huomautus, ”kirjattu”-merkintä, tuomarin nimi), siirtyy yhteiselle lomakkeelle ja takaisin, kun valinta kytketään pois. Poijut, virhepisteet ja ajat säilyvät joka tapauksessa.',
  'listopt.wkr.extra': 'Lisälomakkeet',
  'listopt.wkr.extraPreset': '(oletus: {rulebook})',
  'listopt.wkr.extraHint': 'Lomakkeet, joita kokoonpano ”{setup}” ei itse sisällä. Tässä valittu tulostetaan, pidetään tuomarijaossa, kirjataan, pisteytetään ja lasketaan tarkistuslistalla kuten kokoonpanon lomakkeet. Sääntökirjan edellyttämät on valittu valmiiksi, ja valinnan voi poistaa.',
  'listopt.wkr.sides': 'Poijujen puolten nimitys',
  'listopt.wkr.sidesHint': 'Näin portin kahta poijua kutsutaan tuomarilomakkeilla ja kirjauksessa. Tulosluettelot käyttävät niistä aina merkintöjä R ja L.',
  'listopt.results.title': 'Tulosluettelot',
  'listopt.results.hint': 'Versioita on kaksi: ”Ilmoitustaululle” julkista listaa varten ja ”Sisäinen” omaan käyttöön. Vaihto tehdään suoraan tulosluettelon kohdalla.',
  'listopt.results.names': 'Nimet',
  'listopt.results.names.voll': 'kokonaan',
  'listopt.results.names.kurz': 'sukunimi lyhennettynä (M.)',
  'listopt.results.names.ohne': 'ilman nimiä',
  'listopt.results.internNames': 'Nimet näkyvät täällä aina kokonaan.',

  'listopt.logo.title': 'Logot listoissa',
  'listopt.logo.hint': 'Yksi logo vasemmalle ja yksi oikealle jokaisen tulostetun listan otsikkoon, myös tuomarilomakkeisiin ja tarkistuslistoihin. Ilman logoa otsikko pysyy ennallaan. Kuva pienennetään luettaessa, ja se tallentuu varmuuskopioon ja pohjaan.',
  'listopt.logo.links': 'Vasen logo',
  'listopt.logo.rechts': 'Oikea logo',
  'listopt.logo.choose': 'Valitse kuva …',
  'listopt.logo.replace': 'Korvaa …',
  'listopt.logo.remove': 'Poista',
  'listopt.logo.preview': 'Esikatselu: {seite}',
  'listopt.logo.empty': 'Ei logoa',
  'listopt.logo.info': '{breite} × {hoehe} px · {format} · {kb} kB',
  'listopt.logo.lowRes': 'Korkeudella {mm} mm vain noin {dpi} dpi – voi näkyä tulosteessa epätarkkana.',
  'listopt.logo.busy': 'Kuvaa pienennetään …',
  'listopt.logo.height': 'Logojen korkeus (mm)',
  'listopt.logo.heightHint': 'Koskee molempia logoja kaikissa listoissa: {min}–{max} mm, oletus {vorgabe} mm; tuomarilomakkeissa enintään {bogen} mm. Leveys seuraa kuvasuhdetta (enintään {breite} mm). Korkeammat logot jättävät vähemmän tilaa riveille – listat jakavat sivunsa sen mukaan uudelleen.',
  'listopt.logo.error.typ': 'Tätä tiedostomuotoa ei tueta – käytä muotoa PNG, JPEG, WebP, GIF tai SVG.',
  'listopt.logo.error.gross': 'Kuva on liian suuri (enintään {mb} MB ja {mp} megapikseliä). Aiempi logo säilyy.',
  'listopt.logo.error.lesbar': 'Kuvaa ei voitu lukea. Aiempi logo säilyy.',
  'listopt.logo.error.speicher': 'Tällä logolla selaimen tallennustila täyttyisi. Aiempi logo säilyy – valitse pienempi kuva.',

  // Anzeigetafel (Plan vom 16.11.2026): „näyttötaulu“ vorläufig wie „display board“ (Glossar display_board), gegen
  // das Rulebook zu prüfen – es hat kein Wort dafür.
  'listopt.anzeige.title': 'Näyttötaulu',
  'listopt.anzeige.hint':
    'Näyttötaulu näyttää omassa ikkunassaan, kuka on lähdössä – lähtö vapautetaan välilehdellä ”Kilpailupäivä”. Tässä asetetaan, mitä se näyttää. Syntymäaikoja, painoja tai kirjattuja arvoja se ei näytä koskaan.',
  'listopt.anzeige.kopfzeile': 'Otsikkorivi',
  'listopt.anzeige.kopfzeile.zeigen': 'Näytä otsikkorivi',
  'listopt.anzeige.kopfzeile.hint': 'Jätä tyhjäksi: kilpailun nimi ja vuosi.',
  'listopt.anzeige.bereiche': 'Radat yhteisellä näyttötaululla',
  'listopt.anzeige.bereiche.hint': 'Rinnakkain tai allekkain näytön mukaan. Kohdassa ”Kilpailupäivä” voi myös avata jokaiselle radalle oman näyttötaulun.',
  'listopt.anzeige.bereiche.parallel':
    'Yhteinen näyttötaulu näyttää rinnakkaispujottelun itsestään vasta, kun siellä on aloitettu erä; tässä sen voi myös valita pysyvästi tai jättää pysyvästi pois.',
  'listopt.anzeige.davor': 'Näytä edellinen lähtö',
  'listopt.anzeige.parcoursName': 'Näytä radan nimi',
  // Nur unter UIM (Parallel-Slalom); Entscheidung des Nutzers vom 16.11.2026: Lage von A und B je nach Standort.
  'listopt.anzeige.parallelAnordnung': 'Rinnakkaispujottelu: kilparadat A ja B näyttötaululla',
  'listopt.anzeige.parallelAnordnung.a-links': 'Kilparata A vasemmalla, B oikealla',
  'listopt.anzeige.parallelAnordnung.b-links': 'Kilparata B vasemmalla, A oikealla',
  'listopt.anzeige.parallelAnordnung.a-oben': 'Kilparata A ylhäällä, B alhaalla',
  'listopt.anzeige.parallelAnordnung.b-oben': 'Kilparata B ylhäällä, A alhaalla',
  'listopt.anzeige.parallelAnordnung.hint':
    'Näyttötaulun paikan mukaan – niin kuin kilparadat sijaitsevat katsojista nähden: rinnakkain pystysuoralla erotusviivalla, allekkain vaakasuoralla. Lähtölupa, lähtölista ja katsojalista pitävät A:n ennen B:tä.',
  'listopt.anzeige.namen': 'Nimet',
  'listopt.anzeige.namen.aushang': 'kuten julkaistuissa tuloksissa ({art})',
  'listopt.anzeige.skala': 'Fonttikoko (%)',
  'listopt.anzeige.skala.hint': '{min}–{max} %, oletus 100 %. Liian pitkät rivit pienenevät joka tapauksessa sen sijaan, että ne katkaistaisiin.',
  'listopt.anzeige.sprache': 'Näyttötaulun kieli',
  'listopt.anzeige.sprache.regelwerk': 'kuten listat ({language})',
  'listopt.anzeige.logos': 'Logot otsikkorivin vieressä',
  'listopt.anzeige.logos.hint': 'Logot kohdasta ”{logos}”, vasemmalla ja oikealla – vain tämän tietokoneen näyttötaululla.',

  // Startfolge im Betrieb (Plan vom 16.11.2026, E2): wie die Start-Freigabe umstellt; E3: Am/Vor Steg, Startabstände.
  'listopt.betrieb.title': 'Lähtöjärjestys kilpailupäivänä',
  'listopt.betrieb.hint':
    'Miten lähtölupa muuttaa lähtöjärjestystä, kun lähtöä siirretään. Lomitusta tai tuomarilomakkeita se ei koskaan muuta.',
  'listopt.betrieb.verzahnungHalten': 'Säilytä lomitus siirrettäessä',
  'listopt.betrieb.verzahnungHalten.hint':
    'Kun lähtöä siirretään oman suorituksensa sisällä, sen kaista siirtyy mukana: siellä ei koskaan tule kahta saman kaistan lähtöä peräkkäin, ja laiturilla jää aikaa veneen vaihtoon. Toiseen suoritukseen lähtö menee täsmälleen kohteeseen. Kytke pois, jos järjestys halutaan tarkoituksella juuri sellaisena.',
  'listopt.betrieb.steg': 'Laiturilla ja esilaiturilla',
  'listopt.betrieb.amSteg': 'Lähtöjä laiturilla',
  'listopt.betrieb.vorSteg': 'Lähtöjä esilaiturilla',
  'listopt.betrieb.steg.hint':
    'Veneessä olevan lähdön jälkeen näin monta lähtöä on ”laiturilla”, seuraavat ”esilaiturilla” (kumpikin 0–{max}) – katsojalistalla ja lähtölistassa. ”Aikaa esilaiturille”: siihen kuuluvien on oltava esilaiturilla.',
  'listopt.betrieb.wkr': 'Tuomarien kirjausten viive',
  'listopt.betrieb.wkrRueckstand': 'Varoita, kun avoimia lähtöjä on vähintään …',
  'listopt.betrieb.wkrWarnung': 'Kun kirjaukset ovat jäljessä',
  'listopt.betrieb.wkrWarnung.warnen': 'vain varoita',
  'listopt.betrieb.wkrWarnung.nachfragen': 'kysy ennen näyttämistä',
  'listopt.betrieb.wkrAuto': 'Automaattitila: näytä seuraava lähtö heti, kun kaikki kilparadan tuomarit ovat lähettäneet',
  'listopt.betrieb.wkrAuto.hint': 'Vain jos jokainen kilparadan lista kirjataan digitaalisesti laitteella. Lähtölupa laskee {n} sekuntia alaspäin, ja laskennan voi pysäyttää; uusi suoritus, myöhemmin ajettavat ja taaksepäin siirretyt lähdöt eivät koskaan tule itsestään.',
  'listopt.betrieb.wkr.hint':
    'Vain listoille, jotka tuomarit kirjaavat laitteella: jos listalla on avoinna vähintään näin monta näytettyä lähtöä ({min}–{max}; 1 = tuomari ei ole vielä lähettänyt viimeistä lähtöä), painikkeen ”Seuraava lähtö” yläpuolelle tulee varoitus; valinnalla ”kysy” lähtölupa kysyy ennen jokaista näyttämistä – ohjaustietokoneella ja lähtöluvan puhelimella. Jos portti 5 tai kiinnittyminen kirjataan digitaalisesti usean veneen ollessa vesillä, aseta luku suuremmaksi. Tauolla olevat, uloskirjautuneet ja paperilistat eivät koskaan laske. Mitään ei koskaan estetä – vikaantunut puhelin pysäyttäisi muuten kilpailun.',
  'listopt.betrieb.abstaende': 'Lähtövälit',
  'listopt.betrieb.abstaende.hint':
    'Kahden lähdön väli sekunteina ({min}–{max}), ajoaika ja veneen vaihto yhteensä – siitä lähtölista ja katsojalista arvioivat odotusajat. Kun luokalla on vähintään {ab} mitattua väliä, käytetään mittausten keskiarvoa, sitä ennen omaa arvoa, muuten oletusta: sääntökirjan oletusta tai DM 2025:n keskiarvoja. Kentän tyhjentäminen tarkoittaa: taas oletus.',
  'listopt.betrieb.abstaende.klasse': 'Luokka',
  'listopt.betrieb.abstaende.vorgabe': 'Oletus',
  'listopt.betrieb.abstaende.eigen': 'Oma arvo (s)',
  'listopt.betrieb.abstaende.gemessen': 'Mitattu',
  'listopt.betrieb.abstaende.gilt': 'Käytössä',
  'listopt.betrieb.abstaende.anzahl': '{n} väli | {n} väliä',
  'listopt.betrieb.abstaende.zuletzt': 'viimeksi {zeit}',
  'listopt.betrieb.abstaende.quelle.messung': 'mitattu',
  'listopt.betrieb.abstaende.quelle.eigen': 'oma arvo',
  'listopt.betrieb.abstaende.quelle.vorgabe': 'oletus',
  'listopt.betrieb.abstaende.messungen': 'Tähän mennessä {n} mitattu väli. | Tähän mennessä {n} mitattua väliä.',
  'listopt.betrieb.abstaende.uebernehmen': 'Ota mitatut arvot oletuksiksi',
  'listopt.betrieb.abstaende.uebernehmen.hint':
    'Luokat, joilla on vähintään {ab} mitattua väliä, saavat keskiarvonsa omaksi arvokseen – se kulkee pohjan mukana seuraavaan kilpailuun.',
  'listopt.betrieb.abstaende.alleVorgabe': 'Kaikki takaisin oletukseen',
  // Gerätebetrieb (E6, SettingsView `#geraete`): der ntfy-Server; bedient wird unter Betrieb → Geräte.
  'listopt.startnr.title': 'Kilpailunumerot liivin koon mukaan',
  'listopt.startnr.hint':
    'Vain luokkakohtaisille kilpailunumeroille: kussakin luokassa numeroalue kuuluu yhteen liivien kokoryhmään (XS lasketaan ryhmään S–M, XXXL ryhmään XXL). ”Jaa automaattisesti” antaa jokaiselle kuljettajalle seuraavan vapaan numeron hänen kokonsa alueelta; jos luokalla on vain yhden koon alueita, se koskee kaikkia. Jos alue on täynnä tai puuttuu, numero jää tyhjäksi ja välilehti ”Kuljettajat” mainitsee kuljettajan – numero annetaan silloin käsin. Nykyiset numerot säilyvät, kunnes numerot jaetaan uudelleen.',
  'listopt.startnr.klasse': 'Luokka',
  'listopt.startnr.von': 'alku',
  'listopt.startnr.bis': 'loppu',
  'listopt.startnr.gruppe': 'Koko',
  'listopt.startnr.keine': 'ei alueita – juokseva numerointi',
  'listopt.startnr.neu': '+ Alue',
  'listopt.startnr.entfernen': 'Poista alue',
  'listopt.startnr.vorgabe': 'Oletus ({rulebook})',
  'listopt.startnr.eigen': 'oma',
  'listopt.startnr.unlesbar': 'Ei tämän luokan kilpailunumeroiden nouseva sarja – ei käytetä.',
  'listopt.startnr.fehlend': 'Puuttuvat numerot',
  'listopt.startnr.fehlend.hint': 'Puuttuvat liivit (kadonneet, rikkinäiset): näitä numeroita ei koskaan jaeta, esim. ”512, 517, 623”. Koskee seuraavaa jakoa.',
  'listopt.startnr.fehlend.unbekannt': 'Ei minkään luokan kilpailunumero: {werte}',

  'listopt.geraete.title': 'Laitteet',
  'listopt.geraete.hint':
    'Näyttötaulu ja katsojalista muilla laitteilla internetin kautta. Salatut viestit välittää ntfy-palvelin; laitekäyttö kytketään päälle kohdassa',
  'listopt.geraete.server': 'Palvelin (ntfy)',
  'listopt.geraete.server.vorgabe': 'Tyhjä tarkoittaa: oletus {server}. Asetus kulkee pohjan ja varmuuskopion mukana.',
  'listopt.geraete.server.zurueck': 'Oletus',
  'listopt.geraete.server.ungueltig': '”{eingabe}” ei ole palvelimen osoite (http tai https, ilman kyselyä, ankkuria ja tunnuksia). Aiempi osoite säilyy.',
  'listopt.geraete.raumServer':
    'Avoin huone luotiin palvelimella {server}; eri palvelin koskee vasta uutta huonetta (Kilpailupäivä → Laitteet: lopeta huone ja kytke sitten uudelleen päälle – uusin linkein).',
  'listopt.geraete.daten':
    'Tämän palvelimen kautta kulkevat vasta, kun laitekäyttö on kytketty päälle kohdassa ”Kilpailupäivä → Laitteet”: kuljettajien kilpailunumero, nimi (näyttötaulun asetuksen ”Nimet” mukaan), edustus ja luokka, lähtöjärjestys ajankohtineen, viestit ja kilpailun nimi – salattuina ja allekirjoitettuina. Palvelimen ylläpitäjä ei näe sisältöä, mutta näkee ajankohdat, koot ja IP-osoitteet. Syntymäaika, paino, sukupuoli, kirjatut arvot ja logot eivät koskaan lähde. Poikkeus: tuomarien kirjausten laiturilista saa jokaisen kuljettajan lisäpainon (pyöristettynä kohdan ”Keskipainot” askeleeseen) – kevyemmän kuljettajan kehonpainon voi siitä laskea likimäärin takaisin –, sekä apukuljettajien nimet kohdasta ”Miehitys” – kokonaan, sellaisina kuin ne on sinne kirjattu, asetuksesta ”Nimet” riippumatta – ja heidän lisäpainonsa.',

  // Abstufung des Ausgleichsgewichts (Nutzer 24.11.2026); „lisäpaino“ nach Glossar extra_weight wie UIM 960 Pkt. 3.7
  // „extra weight“ und die Liste „Extra weights“; die Stufe heißt „askel“.
  'listopt.ausgleich.stufe': 'Lisäpainon askel',
  'listopt.ausgleich.kg': '{kg} kg',
  'listopt.ausgleich.eigen': 'Muu arvo …',
  'listopt.ausgleich.eigenWert': 'Oma arvo (kg)',
  'listopt.ausgleich.hint':
    'Askel on pienin painokappale, joka laitetaan laiturilla veneeseen. Lisäpaino on aina sen monikerta – pyöristettynä lähimpään askeleeseen, puolikkaasta ylöspäin (askeleella 2 kg: 2,9 kg → 2 kg, 3 kg → 4 kg). Kuljettaja, joka on alle puoli askelta kevyempi, ei saa lisäpainoa. Tämä koskee punnitusta, listoja ja laiturin laitetta.',
  'listopt.ausgleich.fehler': 'Anna luku väliltä {min}–{max} kg, esim. {beispiel}. Arvoksi jää {kg} kg.',
  // Ausgleich der Co-Piloten (R11-07, 26.11.2026).
  'listopt.coPilotAusgleich': 'Apukuljettajien lisäpaino',
  'listopt.coPilotAusgleich.klasse': 'luokittain – luokan painavinta apukuljettajaa vastaan',
  'listopt.coPilotAusgleich.alle': 'kaikki apukuljettajat yhdessä – niiden luokkien painavinta apukuljettajaa vastaan, joissa on kuljettajia',
  'listopt.coPilotAusgleich.hint':
    'Jos luokassa ajaa vaihtuvia apukuljettajia, kokonaispainon on pysyttävä samana jokaisessa suorituksessa. Kevyempi apukuljettaja saa erotuksen lisäpainona – pyöristettynä yllä asetetulla askeleella (lähimpään askeleeseen, puolikkaasta ylöspäin), erillään kuljettajan lisäpainosta. Listoilla se näkyy suluissa nimen perässä. Apukuljettaja, jolla ei ole painoa tai nimeä, ei ole mukana laskussa. Apukuljettajien nimet ja painot:',
  'listopt.coPilotAusgleich.link': 'Kilpailu → Miehitys',

  'origin.style.aus': 'ei näytetä',
  'origin.style.lang': 'koko nimi',
  'origin.style.kurz': 'lyhenne',
  'origin.style.flagge-lang': 'lippu + koko nimi',
  'origin.style.flagge-kurz': 'lippu + lyhenne',
  'origin.style.flagge': 'vain lippu',
  'origin.style.flagNote': 'Liput: Saksan osavaltiot ja maat tunnistetaan lyhenteestä tai nimestä (BY, Bayern; GER, DE, Deutschland, Germany). Mitä ei tunnisteta, näkyy tekstinä – välilehti ”Kuljettajat” luettelee nämä tiedot. ”Vain lippu” koskee näyttöä: tulosteessa lyhenne lisätään viereen, jotta lista on yksiselitteinen myös mustavalkoisena. Saksan osavaltioista näytetään siviililippu, jota kuka tahansa saa käyttää – ei viranomaisten virkalippua.',
  'origin.style.noFlags': 'Lippuja on edustuksille ”Osavaltio” ja ”Maa” (kohdassa ”Kilpailu”), ei seuroille.',

  'short.title': 'Lyhenteet',
  'short.hint': 'Oletus (harmaana kentässä): Saksan osavaltioille ISO-lyhenteet (BY, NW), maille IOC-lyhenteet (GER, SUI, NED) – sekä DM:n että UIM:n säännöillä. Oma merkintä menee edelle; seurat ja ryhmät saavat lyhenteensä täällä.',
  'short.name': 'Nimi',
  'short.short': 'Lyhenne',
  'short.shortFor': 'Lyhenne: {name}',
  'short.newName': 'Toinen nimi …',
} satisfies Record<keyof typeof de, string>
