import type de from '../de/listenoptionen'

/**
 * Estnisch zu de/listenoptionen.ts – genau dieselben Schlüssel. Die Wörter folgen dem Glossar (src/i18n/glossar/et.yaml):
 * WKR-Bogen/-Liste = „kohtunikuprotokoll“ bzw. „protokoll“, WKR-Einteilung = „kohtunike jaotus“, Parcours = „parkuur“,
 * Racecourse = „trass“, Aufbau = „paigutus“, Laufzettel = „saateleht“, Anzeigetafel = „tabloo“, Start-Freigabe =
 * „stardiluba“, Betrieb = „võistluspäev“, Gerätebetrieb = „seadmerežiim“. Die übrigen gedruckten Listen (Starter-,
 * Gewichtslisten) heißen „nimekiri“. Entwurf ohne Muttersprachler (SP-12), noch zu bestätigen.
 */
export default {
  'wkr.title': 'Kohtunike jaotus',
  'wkr.intro':
    'Kes millise protokolli juures istub – sisestatakse üks kord kõigi klasside ja katsete jaoks, mitte igas protokollis uuesti. Igal parkuuril on oma kohtunikud; milline nimi protokollile tuleb, sõltub selle klassist. Klahv Enter viib järgmisele väljale. Nimesid hallatakse ainult siin; näidisvaade ülalpool paigutuse juures näitab neid protokollide päises.',
  'wkr.list': 'Protokoll',
  'wkr.name': 'Nimi',
  'wkr.nameFor': 'Nimi: {list}, {parcours}',
  'wkr.moreLists': 'Kasutamata protokollid, mille juures on veel nimi',
  'wkr.noClasses': 'klassi pole',
  'wkr.notUsed': 'Ükski selle parkuuri klass seda protokolli ei kasuta.',
  'wkr.noParcours': 'Parkuuri veel pole. Parkuurid ja nende klassid määratakse vahekaardil',
  'wkr.classesNote':
    'Protokollid on valitud paigutuse omad. Teise paigutuse korral jäävad nimed alles nende protokollide juures, mis on ka seal olemas. Millised klassid millisel parkuuril sõidavad, määratakse vahekaardil',
  'wkr.privacyNote': 'Nimed on varukoopias, kuid mitte mallis: mall ei sisalda isikute nimesid.',
  'wkr.languageFor': 'Protokolli keel: {list}, {parcours}',
  'wkr.languageAll': 'Määra kõigile',
  'wkr.languageAllApply': 'Rakenda',
  'wkr.languageAllSame': 'Kõigi protokollide keel: {language}.',
  'wkr.languageAllParallel': '„Määra kõigile …“ kehtib mõlema tabeli kohta, ka trasside A ja B kohta.',
  // Sätze ohne Aufzählung genau zweier Sprachen (Plan Sprachen §1.5, 28.11.2026): Das Regelwerk kann mehr anbieten.
  // Ausnahme Aushang der Codes: eigene Sprache unter Einstellungen → Listen (SP-01, Nutzer 28.11.2026).
  'wkr.languageNote': 'Iga nime kõrval on tema protokolli keel lühendina, kakskeelsena lisaga „+EN“ (nt ET+EN): iga protokolli ja parkuuri kohta, sest igal parkuuril istub oma rühm, ning kõigi klasside ja katsete kohta. Vaikimisi on reeglistiku keel ({language}); teised nimekirjad prinditakse selles keeles – välja arvatud saatelehed ja koodide infoleht, mille keel määratakse jaotises Sätted → Nimekirjad.',
  'wkr.parallel.title': 'Paralleelslaalom: trass A ja B',
  'wkr.parallel.intro': 'Kes paralleelslaalomis millise protokolli juures istub – iga trassi kohta aja, pontooni ja parkuuri protokoll. Protokolli keel on nime kõrval, iga trassi ja protokolli kohta – manööverdamisest eraldi.',

  'preview.title': 'Kuidas protokollid välja näevad',
  'preview.mark': 'Näidisvaade',
  'preview.tabs': 'Paigutuse positsioonid',
  'preview.intro':
    'Valitud paigutuse protokollid ühe klassi jaoks, iga positsiooni jaoks oma vahekaart – päris sõitjate asemel näidisstardinumbritega. Näidisvaadet ei prindita.',
  'preview.names':
    'Päises on nimi, mis on klassi parkuuril sellele protokollile määratud – siin ainult kuvamiseks. Kui kedagi pole määratud, on seal nagu paberil tühi joon. Nime saab sisestada ainult osas',
  'preview.class': 'Klass',
  'preview.rows': 'Näidisread',
  'preview.sprache': 'Keel',
  'preview.sprache.eingeteilt': 'jaotuse järgi',
  'preview.uebung': 'Kohtunikud saavad sisestamist harjutada telefonis või tahvelarvutis – skannige QR-kood oma seadmega:',
  // „N“ wie „näidis“ (Muster): ein Buchstabe vor den Muster-Startnummern, kein Code.
  'preview.numberPrefix': 'N',
  'preview.count': '{n} protokoll | {n} protokolli',
  'preview.countParallel': '{n} paralleelslaalomi protokoll | {n} paralleelslaalomi protokolli',
  // Zahl im Nominativ bzw. Partitiv Singular (Stilregel glossar/et.yaml: nicht „{n} startiga“, dort beugte die Zahl mit).
  'preview.parallelNote':
    'Paralleelslaalom: üks eelvoor, milles on {n} start, näidisstardinumbrid plokkides nagu printimisel (4 või 2 starti) ja üks Dummy-rida näitlikustamiseks. „Näidisread“ loeb siin starte, ülespoole ümardatuna tervete paarideni (iga paar sõidab kaks katset). | Paralleelslaalom: üks eelvoor, milles on {n} starti, näidisstardinumbrid plokkides nagu printimisel (4 või 2 starti) ja üks Dummy-rida näitlikustamiseks. „Näidisread“ loeb siin starte, ülespoole ümardatuna tervete paarideni (iga paar sõidab kaks katset).',
  'preview.parallelNoteEmpty':
    'Paralleelslaalom: ilma näidisridadeta eelvooru protokollid ilma ühegi stardita. Alates ühest näidisreast ilmuvad plokid (4 või 2 starti) ja Dummy-rida; „Näidisread“ loeb siin starte, ülespoole ümardatuna tervete paarideni.',
  // {parcours} ist ein Name („Parkuur 1“) und bringt sein Nomen mit – darum der Doppelpunkt statt „parkuuril …“.
  'preview.parcours': 'sõidab põimimise järgi: {parcours}',
  'preview.noParcours': '{class} ei sõida veel ühelgi parkuuril – seetõttu pole päises nime ja protokollid on reeglistiku keeles. Parkuuride klassid määratakse vahekaardil',
  'preview.noLists': 'Paigutuses pole protokolle – {class}.',

  // „rida“ hat im Partitiv Singular dieselbe Form („1 rida“, „5 rida“) – beide Formen gleich, aber beide da.
  'sheet.overflow':
    '⚠ Protokoll ei mahu ühele A4-lehele (umbes {n} rida liiga palju): kirjeldus ja allkiri nihkuvad printimisel järgmisele leheküljele – punane joon näitab lehekülje lõppu. | ⚠ Protokoll ei mahu ühele A4-lehele (umbes {n} rida liiga palju): kirjeldus ja allkiri nihkuvad printimisel järgmisele leheküljele – punane joon näitab lehekülje lõppu.',
  'sheet.backOverflow':
    '⚠ Kirjeldus on kõrgem kui protokolli see pool, mis paistab lehe ülespoole pööramisel, ja lõigatakse printimisel ära.',

  'listopt.title': 'Nimekirjad',
  'listopt.birthdate': 'Näita sõitjate nimekirjades sünniaega',
  'listopt.origin': 'Kuuluvus sõitjate nimekirjades',
  'listopt.note': 'Tulemused näitavad kuuluvust lühendina, kui see on määratud. Ilma lühendita on näha täisnimi.',
  // Die Namen der Sprachen stehen nicht im Katalog: Eigennamen aus i18n/sprachen.ts sprachName (A-20, 28.11.2026).
  'listopt.language': 'Nimekirjade keel',
  'listopt.language.rule': 'Kõik nimekirjad prinditakse reeglistiku {rulebook} keeles: {language} – sõltumata kasutajaliidese keelest. See kehtib sõitjate nimekirjade, kaalunimekirjade, eelpontooni nimekirja, tulemuste ning – kui pole valitud teisiti – koodide infolehe kohta.',
  'listopt.language.sheets': 'Kohtunikuprotokollide keele saab valida iga protokolli ja parkuuri kohta – mis tahes reeglistiku keel, ka kakskeelsena koos inglise keelega:',
  'listopt.language.sheetsFixed': 'Ka kohtunikuprotokollid prinditakse selles keeles: reeglistikul on tekstid ainult selles keeles.',
  // Sprache des Aushangs der Codes (SP-01, Nutzer 28.11.2026); „code notice“ wie lists.kind.codes – estnisch
  // „koodide infoleht“ (das Blatt, das am Steg aushängt; „teade“ ist im Glossar die Meldung der Anzeigetafel).
  'listopt.codes.sprache': 'Koodide infolehe keel',
  'listopt.codes.sprache.regelwerk': 'nagu reeglistik ({language})',
  'listopt.codes.sprache.hint': 'Koodide infoleht ripub pontooni juures sõitjatele ja kohtunikele – soovi korral riigikeeles, eraldi või koos inglise keelega, ja samamoodi ka tulemuste kogumikus. Tulemused, sõitjate nimekirjad ja kaalunimekirjad jäävad reeglistiku keelde.',
  'listopt.runsheet.sprache': 'Saatelehtede keel',
  'listopt.runsheet.sprache.oberflaeche': 'nagu kasutajaliides ({language})',
  'listopt.runsheet.sprache.hint': 'Saatelehed jäävad tulemuste töötlejate juurde ja neid ei avaldata: kui pole valitud teisiti, prinditakse need kasutajaliidese keeles, kui reeglistik seda pakub, muidu reeglistiku keeles. Valida saab iga reeglistiku keele.',
  'listopt.runsheet': 'Saatelehtede küljendus',
  'listopt.runsheet.seite': 'üks rida lehekülje kohta (kastike ees)',
  'listopt.runsheet.liste': 'üks rida protokolli kohta (kastikesed kõrvuti)',
  'listopt.runsheet.hint': '„Üks rida lehekülje kohta“: igal prinditud leheküljel on oma rida, kastike ees („Väravad 1 / 3 / 5 – lk 1“); paljude lehekülgede korral on nimekiri mitmes veerus. „Üks rida protokolli kohta“ vajab vähem ruumi: lehekülgede kastikesed on kõrvuti, igaühe kõrval leheküljenumber.',
  'listopt.wkr.title': 'Kohtunikuprotokollid',
  'listopt.wkr.blank': 'Tühjad read klassi kohta',
  'listopt.wkr.blankHint': 'Kes järelregistreeritakse pärast printimist, saab käsitsi ühe tühja rea oma klassi lõpus. Kui protokoll on mitmel leheküljel, on tühjad read igal leheküljel.',
  'listopt.wkr.blankPage': 'Tühjad read lehekülje kohta',
  // „Järelreg.“ wie der Kopf auf dem Bogen (bogen.nachmeldungen, Glossar late_entries).
  'listopt.wkr.blankPageHint': 'Paberi säästmiseks: ühistel protokollidel jagavad ühe lehekülje klassid tühje ridu omavahel. Need on üks kord iga lehekülje lõpus pealkirja „Järelreg.“ all, mitte iga klassi järel. Kui ainuüksi need nõuaksid veel ühe lehe, jääb neist alles vaid üks.',
  'listopt.wkr.blankPageHintFolge': 'Ühised protokollid stardijärjekorras: tühjad read on iga lehekülje lõpus, tühja klassilahtriga – mis tahes klassi järelregistreerunutele. Kui ainuüksi need nõuaksid veel ühe lehe, jääb neist alles vaid üks.',
  'listopt.wkr.blankSingle': 'Tühjad read klassi kohta (protokollid ainult ühe klassiga)',
  'listopt.wkr.perClass': 'Üksikutele klassidele erinevalt',
  'listopt.wkr.blankFor': 'Tühjad read: {name}',
  'listopt.wkr.reset': 'Kõigile klassidele jälle {n}',
  'listopt.wkr.back': 'Prindi kirjeldus (trahvid, diskvalifikatsioonid, parkuuri joonis) tagaküljele',
  'listopt.wkr.backHint': 'Esiküljele jääb siis sõitjatele rohkem ruumi – kasulik suure kirjeldusega paigutuste puhul. Prinditakse kahepoolselt.',
  'listopt.wkr.clubJoint': 'Säästa paberit: protokolli kõik klassid ühel lehel, ilma parkuuri jooniseta',
  'listopt.wkr.clubJointHint': 'Kehtib klubi meistrivõistluste kohta. Veerud, mida klassil pole, on selle ridades viirutatud. Ilma selle valikuta jäävad parkuuri joonisega protokollid klassipõhiseks, et iga klass näeks oma joonist.',
  // Meisterschaft (DM, UIM): gemeinsame Bögen auf Wunsch, Vorgabe aus (R11-03, 26.11.2026).
  'listopt.wkr.joint': 'Ühised protokollid: ühesuguse ülesehitusega protokollidega klassid koos ühel lehel',
  'listopt.wkr.jointHint': 'Muidu on meistrivõistlustel igal klassil oma protokollid. Sisselülitatuna on klassid, mille protokoll on ühesuguse ülesehitusega (samad veerud, sama parkuuri joonis), koos ühel lehel – nagu klubi meistrivõistlustel. Protokollid, mille joonis klassiti erineb, jäävad klassipõhiseks. Üks saateleht kehtib siis kõigi klasside kohta, mis protokolle jagavad, enamasti kogu parkuuri ja katse kohta. Arvestus toimub endiselt klassiti.',
  'listopt.wkr.jointPaperHint': 'Veerud, mida klassil pole, on selle ridades viirutatud. Ilma parkuuri jooniseta on kohtunikul ainult kirjeldus – kui klassid sõidavad eri parkuure, ei näe ta oma klassi joonist. Ilma selle valikuta jäävad erineva joonisega protokollid klassipõhiseks.',
  'listopt.wkr.folge': 'Klassid ühistel protokollidel',
  'listopt.wkr.folge.getrennt': 'eraldi: iga klass oma plokina, klass pealkirjana selle kohal',
  'listopt.wkr.folge.verzahnung': 'põimimise järgi: segamini stardijärjekorras, klass veerus stardinumbri järel',
  'listopt.wkr.folgeHint': 'Kehtib iga protokolli kohta, millel on mitu klassi – nii valikuga „Säästa paberit“ kui ka ilma. „Põimimise järgi“: kohtunik loeb protokolli ülalt alla selles järjekorras, milles paadid tulevad; järelregistreerunute tühjad read on iga lehekülje lõpus. Sisestus järgib sama ridade järjekorda. Arvestus toimub mõlemal juhul klassiti.',
  'listopt.wkr.rows': 'Sõitjaid lehekülje kohta (0 = automaatne)',
  'listopt.wkr.splitFrom': 'Jaga alates … sõitjast (0 = alati)',
  'listopt.wkr.rowsHint': 'Automaatne: mõõdetakse, mis lehele mahub, ja jagatakse ühtlaselt viie kaupa (24 sõitjat → 15 + 9). Kindla arvuga (vähemalt 5) on igal leheküljel nii palju sõitjaid. „Jaga alates“ kehtib ainult kindla arvuga: jagatakse ainult klassid, kus on vähemalt nii palju sõitjaid – arvudega 15 ja 25 seega alates 25 sõitjast 15 sõitjat lehekülje kohta, väiksemad klassid jäävad ühele lehele. Kui lehekülg nii lehele ei mahu, jagatakse automaatselt. Saatelehed loevad lehekülgi nii, nagu need prinditakse.',
  'listopt.wkr.rowsClub': 'Klubi meistrivõistlused: mitme klassi ühistele protokollidele kindel arv ei kehti. Need jagatakse alati automaatselt, et ükski klass ei läheks asjatult kahele lehele.',
  'listopt.wkr.rowsJoint': 'Mitme klassi ühised protokollid: neile kindel arv ei kehti. Need jagatakse alati automaatselt, et ükski klass ei läheks asjatult kahele lehele.',
  'listopt.wkr.rowsParallel': 'Paralleelslaalom: iga protokoll jagatakse eraldi, võimalikult vähestele lehekülgedele, ühtlaselt ja ainult ploki lõpus (4 või 2 starti). „Sõitjaid lehekülje kohta“ ja „Jaga alates“ on seal startide ülempiir lehekülje kohta, allapoole ümardatuna tervete plokkideni.',
  'listopt.wkr.parallelZebra': 'Paralleelslaalom: iga teine rida hall',
  'listopt.wkr.parallelZebraHint': 'Kohtunikuprotokollidel ja paralleelslaalomi stardijärjekordadel. Dummy-sõitja rida jääb viirutatuks, iga ploki lõpus olev paks joon jääb alles.',
  'listopt.wkr.combo': 'Värav 5 jälgib ka trassi',
  'listopt.wkr.comboHint': 'Üks kohtunik jälgib väravasse 5 sisenemist ja trassi ühel protokollil („{list}“); eraldi trassi protokoll jääb ära. Mis on värava 5 kohta juba sisestatud (diskvalifikatsioon, märkus, linnuke „sisestatud“, kohtuniku nimi), kolib ühisele protokollile ja väljalülitamisel tagasi. Poid, trahvid ja ajad jäävad niikuinii alles.',
  'listopt.wkr.extra': 'Lisaprotokollid',
  'listopt.wkr.extraPreset': '(vaikimisi: {rulebook})',
  'listopt.wkr.extraHint': 'Protokollid, mida paigutus „{setup}“ ise ei sisalda. Siin valitu prinditakse, seda peetakse kohtunike jaotuses, sisestatakse, arvestatakse ja loetakse saatelehel nagu paigutuse protokolle. Mida reeglistik ette näeb, on eelvalitud ja selle saab valikust eemaldada.',
  'listopt.wkr.sides': 'Poi poolte nimetused',
  'listopt.wkr.sidesHint': 'Nii nimetatakse värava kahte poid kohtunikuprotokollides ja sisestuses. Tulemused nimetavad neid alati R ja L.',
  'listopt.results.title': 'Tulemused',
  'listopt.results.hint': 'Versioone on kaks: „Teadetetahvel“ avaliku nimekirja jaoks ja „Sisemine“ omaks tarbeks. Ümber lülitatakse otse tulemuste juures.',
  'listopt.results.names': 'Nimed',
  'listopt.results.names.voll': 'täisnimed',
  'listopt.results.names.kurz': 'perekonnanimi lühendatud (M.)',
  'listopt.results.names.ohne': 'ilma nimedeta',
  'listopt.results.internNames': 'Nimed on siin alati täielikud.',

  'listopt.logo.title': 'Logod nimekirjadel',
  'listopt.logo.hint': 'Üks logo vasakul ja üks paremal iga prinditud nimekirja päises, ka kohtunikuprotokollidel ja saatelehtedel. Ilma logota jääb päis selliseks, nagu see on. Pilti vähendatakse sisselugemisel ning see on varukoopias ja mallis.',
  'listopt.logo.links': 'Vasak logo',
  'listopt.logo.rechts': 'Parem logo',
  'listopt.logo.choose': 'Vali pilt …',
  'listopt.logo.replace': 'Asenda …',
  'listopt.logo.remove': 'Eemalda',
  'listopt.logo.preview': 'Eelvaade: {seite}',
  'listopt.logo.empty': 'Logo puudub',
  'listopt.logo.info': '{breite} × {hoehe} px · {format} · {kb} kB',
  'listopt.logo.lowRes': '{mm} mm kõrguse juures ainult umbes {dpi} dpi – printimisel võib jääda uduseks.',
  'listopt.logo.busy': 'Pilti vähendatakse …',
  'listopt.logo.height': 'Logode kõrgus (mm)',
  'listopt.logo.heightHint': 'Kehtib mõlema logo kohta kõigil nimekirjadel: {min} kuni {max} mm, vaikimisi {vorgabe} mm; kohtunikuprotokollidel kuni {bogen} mm. Laius järgib külgede suhet (kuni {breite} mm). Kõrgemad logod jätavad ridadele vähem ruumi – nimekirjad jagavad oma leheküljed vastavalt ümber.',
  'listopt.logo.error.typ': 'See failivorming ei sobi – palun kasutage PNG-, JPEG-, WebP-, GIF- või SVG-faili.',
  'listopt.logo.error.gross': 'Pilt on liiga suur (kuni {mb} MB ja {mp} megapikslit). Senine logo jääb alles.',
  'listopt.logo.error.lesbar': 'Pilti ei õnnestunud lugeda. Senine logo jääb alles.',
  'listopt.logo.error.speicher': 'Selle logoga saaks brauseri mälu täis. Senine logo jääb alles – palun valige väiksem pilt.',

  // Anzeigetafel (Plan vom 16.11.2026): „tabloo“ vorläufig (Glossar display_board, wie im Stadion) – das Rulebook hat
  // kein Wort dafür. Was sie zeigt; die Bedienung steht im Reiter „Betrieb“ (betrieb.ts).
  'listopt.anzeige.title': 'Tabloo',
  'listopt.anzeige.hint':
    'Tabloo näitab eraldi aknas, kes parajasti stardib – stardiluba antakse vahekaardil „Võistluspäev“. Siin määratakse, mida see näitab. Sünniaegu, kaale ega sisestatud väärtusi see kunagi ei näita.',
  'listopt.anzeige.kopfzeile': 'Päis',
  'listopt.anzeige.kopfzeile.zeigen': 'Näita päist',
  'listopt.anzeige.kopfzeile.hint': 'Tühjaks jäetuna: võistluse nimi ja aasta.',
  'listopt.anzeige.bereiche': 'Parkuurid ühisel tablool',
  'listopt.anzeige.bereiche.hint': 'Kõrvuti või üksteise all, olenevalt ekraanist. Vahekaardil „Võistluspäev“ saab iga parkuuri jaoks avada ka eraldi tabloo.',
  'listopt.anzeige.bereiche.parallel':
    'Paralleelslaalomit näitab ühine tabloo ise alles siis, kui seal on mõni voor alanud; siin saab selle ka püsivalt valida või valikust eemaldada.',
  'listopt.anzeige.davor': 'Näita eelmist starti',
  'listopt.anzeige.parcoursName': 'Näita parkuuri nime',
  // Nur unter UIM (Parallel-Slalom); Entscheidung des Nutzers vom 16.11.2026: Lage von A und B je nach Standort.
  'listopt.anzeige.parallelAnordnung': 'Paralleelslaalom: trassid A ja B tablool',
  'listopt.anzeige.parallelAnordnung.a-links': 'Trass A vasakul, B paremal',
  'listopt.anzeige.parallelAnordnung.b-links': 'Trass B vasakul, A paremal',
  'listopt.anzeige.parallelAnordnung.a-oben': 'Trass A üleval, B all',
  'listopt.anzeige.parallelAnordnung.b-oben': 'Trass B üleval, A all',
  'listopt.anzeige.parallelAnordnung.hint':
    'Olenevalt tabloo asukohast – nii, nagu trassid pealtvaatajate vaatevinklist paiknevad: kõrvuti püstise, üksteise all rõhtsa eraldusjoonega. Stardiluba, stardijärjekord ja pealtvaatajate nimekiri näitavad alati A enne B-d.',
  'listopt.anzeige.namen': 'Nimed',
  'listopt.anzeige.namen.aushang': 'nagu avaldatud tulemustes ({art})',
  'listopt.anzeige.skala': 'Kirjasuurus (%)',
  'listopt.anzeige.skala.hint': '{min} kuni {max} %, vaikimisi 100 %. Liiga pikad read muutuvad niikuinii väiksemaks, neid ei lõigata ära.',
  'listopt.anzeige.sprache': 'Tabloo keel',
  'listopt.anzeige.sprache.regelwerk': 'nagu nimekirjad ({language})',
  'listopt.anzeige.logos': 'Logod päise kõrval',
  'listopt.anzeige.logos.hint': 'Logod jaotisest „{logos}“, vasakul ja paremal – ainult selle arvuti tablool.',

  // Startfolge im Betrieb (Plan vom 16.11.2026, E2): wie die Start-Freigabe umstellt; E3: Am/Vor Steg, Startabstände.
  // Spur der Verzahnung = „rivi“ (Glossar lane), Startabstand = „stardiintervall“ (wie im Skisport).
  'listopt.betrieb.title': 'Startide järjekord võistluspäeval',
  'listopt.betrieb.hint':
    'Kuidas stardiluba startide järjekorda ümber seab, kui starti nihutatakse. Põimimist ja kohtunikuprotokolle see kunagi ei muuda.',
  'listopt.betrieb.verzahnungHalten': 'Säilita nihutamisel põimimine',
  'listopt.betrieb.verzahnungHalten.hint':
    'Kui starti nihutatakse oma katse piires, liigub tema rivi kaasa: nii ei järgne seal kunagi kaks sama rivi starti teineteisele ja pontoonil jääb aega paadivahetuseks. Teise katsesse läheb start täpselt sihtkohta. Lülitage välja, kui mingi järjekord on teadlikult just nii soovitud.',
  'listopt.betrieb.steg': 'Pontoonil ja eelpontoonil',
  'listopt.betrieb.amSteg': 'Starte pontoonil',
  'listopt.betrieb.vorSteg': 'Starte eelpontoonil',
  'listopt.betrieb.steg.hint':
    'Pärast paadis olevat starti on nii mitu starti „pontoonil“, järgmised „eelpontoonil“ (kumbagi 0 kuni {max}) – pealtvaatajate nimekirjas ja stardijärjekorras. „Aeg eelpontoonini“: kes nende hulka kuulub, peab olema eelpontoonil.',
  'listopt.betrieb.wkr': 'Kohtunike sisestuse mahajäämus',
  'listopt.betrieb.wkrRueckstand': 'Hoiata alates … avatud stardist',
  'listopt.betrieb.wkrWarnung': 'Mahajäämuse korral',
  'listopt.betrieb.wkrWarnung.warnen': 'ainult hoiata',
  'listopt.betrieb.wkrWarnung.nachfragen': 'küsi enne näitamist',
  'listopt.betrieb.wkrAuto': 'Automaatrežiim: näita järgmist starti kohe, kui kõik trassi kohtunikud on saatnud',
  'listopt.betrieb.wkrAuto.hint': 'Ainult siis, kui iga trassi protokoll sisestatakse digitaalselt seadmega. Stardiluba loeb {n} sekundit tagasi ja seda saab peatada; uus katse, järeletehtavad ja edasilükatud stardid ei tule kunagi iseenesest.',
  'listopt.betrieb.wkr.hint':
    'Ainult protokollidele, mida kohtunikud seadmes sisestavad: kui protokollis on avatud vähemalt nii palju näidatud starte, kui siin on määratud ({min} kuni {max}; 1 = kohtunik pole viimast starti veel saatnud), ilmub nupu „Järgmine start“ kohale hoiatus; valikuga „küsi“ küsib stardiluba enne iga näitamist – juhtarvutis ja stardiloa telefonis. Kes sisestab väravat 5 või sildumist digitaalselt mitme paadiga vees, seab arvu suuremaks. Peatatud, välja logitud ja paberprotokollid ei lähe kunagi arvesse. Midagi ei lukustata kunagi – rikki läinud telefon peataks muidu võistluse.',
  'listopt.betrieb.abstaende': 'Stardiintervallid',
  'listopt.betrieb.abstaende.hint':
    'Kahe stardi vahe sekundites ({min} kuni {max}), sõiduaeg ja paadivahetus kokku – selle põhjal hindavad stardijärjekord ja pealtvaatajate nimekiri ooteaegu. Kui klassil on mõõdetud vähemalt {ab} intervalli, kehtib mõõtmiste keskmine, enne seda oma väärtus, muidu vaikeväärtus: reeglistiku oma või DM 2025 keskmised. Välja tühjendamine tähendab: jälle vaikeväärtus.',
  'listopt.betrieb.abstaende.klasse': 'Klass',
  'listopt.betrieb.abstaende.vorgabe': 'Vaikeväärtus',
  'listopt.betrieb.abstaende.eigen': 'Oma väärtus (s)',
  'listopt.betrieb.abstaende.gemessen': 'Mõõdetud',
  'listopt.betrieb.abstaende.gilt': 'Kehtib',
  'listopt.betrieb.abstaende.anzahl': '{n} intervall | {n} intervalli',
  'listopt.betrieb.abstaende.zuletzt': 'viimati {zeit}',
  'listopt.betrieb.abstaende.quelle.messung': 'mõõdetud',
  'listopt.betrieb.abstaende.quelle.eigen': 'oma väärtus',
  'listopt.betrieb.abstaende.quelle.vorgabe': 'vaikeväärtus',
  'listopt.betrieb.abstaende.messungen': 'Seni on mõõdetud {n} intervall. | Seni on mõõdetud {n} intervalli.',
  'listopt.betrieb.abstaende.uebernehmen': 'Võta mõõdetud väärtused vaikeväärtusteks',
  'listopt.betrieb.abstaende.uebernehmen.hint':
    'Klassid, millel on vähemalt {ab} mõõdetud intervalli, saavad oma keskmise oma väärtuseks – see liigub koos malliga järgmisele võistlusele.',
  'listopt.betrieb.abstaende.alleVorgabe': 'Kõik vaikeväärtusele',
  // Gerätebetrieb (E6, SettingsView `#geraete`): der ntfy-Server; bedient wird unter Betrieb → Geräte.
  'listopt.startnr.title': 'Stardinumbrid vesti suuruse järgi',
  'listopt.startnr.hint':
    'Ainult klassipõhiste stardinumbrite puhul: igas klassis kuulub numbrivahemik ühte vestide suurusrühma (XS loetakse S–M hulka, XXXL XXL hulka). „Määra automaatselt“ annab igale sõitjale järgmise vaba numbri tema suuruse vahemikust; kui klassil on ainult ühe suuruse vahemikud, kehtib see kõigile. Kui vahemik on täis või puudub, jääb number tühjaks ja vahekaart „Sõitjad“ nimetab sõitja – numbri tuleb siis määrata käsitsi. Olemasolevad numbrid jäävad, kuni need uuesti määratakse.',
  'listopt.startnr.klasse': 'Klass',
  'listopt.startnr.von': 'alates',
  'listopt.startnr.bis': 'kuni',
  'listopt.startnr.gruppe': 'Suurus',
  'listopt.startnr.keine': 'vahemikke pole – järjestikku',
  'listopt.startnr.neu': '+ Vahemik',
  'listopt.startnr.entfernen': 'Eemalda vahemik',
  'listopt.startnr.vorgabe': 'Vaikeväärtus ({rulebook})',
  'listopt.startnr.eigen': 'oma',
  'listopt.startnr.unlesbar': 'Pole selle klassi stardinumbrite kasvav jada – ei kasutata.',
  'listopt.startnr.fehlend': 'Puuduvad numbrid',
  'listopt.startnr.fehlend.hint': 'Puuduvad vestid (kadunud, katki): neid numbreid ei määrata kunagi, nt „512, 517, 623“. Kehtib järgmisel määramisel.',
  'listopt.startnr.fehlend.unbekannt': 'Pole ühegi klassi stardinumber: {werte}',

  'listopt.geraete.title': 'Seadmed',
  'listopt.geraete.hint':
    'Tabloo ja pealtvaatajate nimekiri teistes seadmetes interneti kaudu. Krüpteeritud teated edastab ntfy server; seadmerežiim lülitatakse sisse jaotises',
  'listopt.geraete.server': 'ntfy server',
  'listopt.geraete.server.vorgabe': 'Tühi tähendab: vaikeväärtus {server}. Säte liigub koos malli ja varukoopiaga.',
  'listopt.geraete.server.zurueck': 'Vaikeväärtus',
  'listopt.geraete.server.ungueltig': '„{eingabe}“ ei ole serveri aadress (http või https, ilma päringu, ankru ja juurdepääsuandmeteta). Jääb senine.',
  'listopt.geraete.raumServer':
    'Avatud ruum loodi serveriga {server}; teine server kehtib alles uue ruumi kohta (Võistluspäev → Seadmed: lõpeta ruum, seejärel lülita uuesti sisse – uute linkidega).',
  'listopt.geraete.daten':
    'Selle serveri kaudu liiguvad andmed alles siis, kui jaotises „Võistluspäev → Seadmed“ on seadmerežiim sisse lülitatud: sõitjate stardinumber, nimi (tabloo sätte „Nimed“ järgi), kuuluvus ja klass, startide järjekord koos ajahetkedega, teated ja võistluse nimi – krüpteeritult ja allkirjastatult. Serveri haldaja ei näe sisu, küll aga ajahetki, suurusi ja IP-aadresse. Kunagi ei lähe välja sünniaeg, kaal, sugu, sisestatud väärtused ega logod. Erand: kohtunike sisestuse pontooni protokoll saab iga sõitja lisakaalu (ümardatud jaotises „Keskmised kaalud“ määratud sammuni) – kergema sõitja puhul saab sellest kehakaalu ligikaudu tagasi arvutada –, lisaks kaassõitjate nimed jaotisest „Koosseis“ – täielikult, nagu need seal on sisestatud, sõltumata sättest „Nimed“ – koos nende lisakaaluga.',

  // Abstufung des Ausgleichsgewichts (Nutzer 24.11.2026); „extra weight“ wie UIM 960 Pkt. 3.7 und die Liste „Extra
  // weights“ = „lisakaal“ (Glossar extra_weight, auch „ballast“), die Stufe heißt „samm“.
  'listopt.ausgleich.stufe': 'Lisakaalu samm',
  'listopt.ausgleich.kg': '{kg} kg',
  'listopt.ausgleich.eigen': 'Oma väärtus …',
  'listopt.ausgleich.eigenWert': 'Oma väärtus (kg)',
  'listopt.ausgleich.hint':
    'Samm on väikseim raskus, mis pontoonil paati pannakse. Lisakaal on alati selle kordne – ümardatud lähima sammuni, poolest alates ülespoole (2 kg puhul: 2,9 kg → 2 kg, 3 kg → 4 kg). Sõitja, kes on vähem kui poole sammu võrra kergem, ei saa lisakaalu. See kehtib kaalumisel, nimekirjades ja pontooni seadmes.',
  'listopt.ausgleich.fehler': 'Palun sisestage arv vahemikus {min} kuni {max} kg, nt {beispiel}. Jääb {kg} kg.',
  // Ausgleich der Co-Piloten (R11-07, 26.11.2026).
  'listopt.coPilotAusgleich': 'Kaassõitjate lisakaal',
  'listopt.coPilotAusgleich.klasse': 'klassi kaupa – klassi raskeima kaassõitja järgi',
  'listopt.coPilotAusgleich.alle': 'üle kõigi kaassõitjate – nende klasside raskeima kaassõitja järgi, kus on sõitjaid',
  'listopt.coPilotAusgleich.hint':
    'Kui klassis vahetuvad kaassõitjad, peab kogukaal igas katses jääma samaks. Kergem kaassõitja saab vahe lisakaaluna – ümardatud ülal määratud sammuga (lähima sammuni, poolest alates ülespoole), sõitja lisakaalust eraldi. Nimekirjades on see sulgudes tema nime järel. Kaassõitja, kellel pole kaalu või nime, ei lähe arvesse. Kaassõitjate nimed ja kaalud:',
  'listopt.coPilotAusgleich.link': 'Võistlus → Koosseis',

  'origin.style.aus': 'ei näidata',
  'origin.style.lang': 'täisnimi',
  'origin.style.kurz': 'lühend',
  'origin.style.flagge-lang': 'lipp + täisnimi',
  'origin.style.flagge-kurz': 'lipp + lühend',
  'origin.style.flagge': 'ainult lipp',
  'origin.style.flagNote': 'Lipud: liidumaad ja riigid tuntakse ära lühendi või nime järgi (BY, Bayern; GER, DE, Deutschland, Germany). Mida ära ei tunta, on näha tekstina – millised need kirjed on, näitab vahekaart „Sõitjad“. „Ainult lipp“ kehtib ekraanil: prinditult on selle kõrval lühend, et nimekiri oleks ka mustvalgena üheselt mõistetav. Liidumaade puhul näidatakse liidumaa lippu, mida tohib kasutada igaüks – mitte ametiasutuste teenistuslippu.',
  'origin.style.noFlags': 'Lipud on olemas kuuluvuse „Liidumaa“ ja „Riik“ jaoks (vahekaardil „Võistlus“), mitte klubide jaoks.',

  'short.title': 'Lühendid',
  'short.hint': 'Vaikimisi (väljal hallilt): Saksa liidumaadele ISO-koodid (BY, NW), riikidele IOC-i lühendid (GER, SUI, NED) – nii DM-i kui ka UIM-i puhul. Oma kirje on eelistatud; klubid ja rühmad saavad oma lühendi siin.',
  'short.name': 'Nimi',
  'short.short': 'Lühend',
  'short.shortFor': 'Lühend: {name}',
  'short.newName': 'Veel üks nimi …',
} satisfies Record<keyof typeof de, string>
