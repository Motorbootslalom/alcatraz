import type de from '../de/listenoptionen'

/**
 * Lettisch zu de/listenoptionen.ts – genau dieselben Schlüssel. Wörter nach dem Glossar (src/i18n/glossar/lv.yaml):
 * tiesnesis = race official, maršruts = course, trase = racecourse, protokols = Bogen (sheet), izvietojums = setup,
 * postenis = position, mijkārtojums = interleaving, pavadlapa = checklist, tablo = display board, norise = operation.
 * Der Aushang der Codes („code notice“) heißt wie lists.kind.codes „kodu paziņojums“ – kein Glossarbegriff, noch zu
 * bestätigen. Zahlformen in der Folge zero | one | other (SPRACHDATEN.lv.plural).
 */
export default {
  'wkr.title': 'Tiesneši',
  'wkr.intro':
    'Kurš tiesnesis sēž pie kura saraksta – tiek ievadīts vienreiz visām klasēm un mēģinājumiem, nevis katrā sarakstā no jauna. Katram maršrutam ir savi tiesneši; kurš vārds nonāk sarakstā, izriet no tā klases. Ar Enter pāriet uz nākamo lauku. Vārdus uztur tikai šeit; parauga skats augstāk pie izvietojuma tos rāda sarakstu galvenē.',
  'wkr.list': 'Saraksts',
  'wkr.name': 'Vārds',
  'wkr.nameFor': 'Vārds sarakstam {list}, {parcours}',
  'wkr.moreLists': 'Neizmantoti saraksti, pie kuriem vēl ir vārds',
  'wkr.noClasses': 'nav klases',
  'wkr.notUsed': 'Nevienai šī maršruta klasei nav šī saraksta.',
  'wkr.noParcours': 'Vēl nav neviena maršruta. Maršrutus un to klases iestata sadaļā',
  'wkr.classesNote':
    'Saraksti ir izvēlētā izvietojuma saraksti. Ar citu izvietojumu vārdi saglabājas tiem sarakstiem, kas ir arī tur. Kuras klases brauc pa kuru maršrutu, iestata sadaļā',
  'wkr.privacyNote': 'Vārdi ir rezerves kopijā, bet ne veidnē: veidne nesatur personu vārdus.',
  'wkr.languageFor': 'Protokola valoda: {list}, {parcours}',
  'wkr.languageAll': 'Visiem protokoliem',
  'wkr.languageAllApply': 'Lietot',
  'wkr.languageAllSame': 'Visi protokoli ir valodā: {language}.',
  'wkr.languageAllParallel': '“Visiem protokoliem …” attiecas uz abām tabulām, arī uz trasi A un B.',
  // Sätze ohne Aufzählung genau zweier Sprachen (Plan Sprachen §1.5, 28.11.2026): Das Regelwerk kann mehr anbieten.
  'wkr.languageNote': 'Blakus katram vārdam ir tā protokola valoda kā saīsinājums, divvalodu ar “+EN” (piem., LV+EN): katram sarakstam un maršrutam, jo pie katra maršruta sēž sava grupa, un visām klasēm un mēģinājumiem. Noklusējums ir noteikumu valoda ({language}); pārējie saraksti tiek drukāti tajā – izņemot pavadlapas un kodu paziņojumu, kuru valodu iestata sadaļā Iestatījumi → Saraksti.',
  'wkr.parallel.title': 'Paralēlais slaloms: trase A un B',
  'wkr.parallel.intro': 'Kurš paralēlajā slalomā sēž pie kura protokola – katrai trasei laika, pontona un maršruta saraksts. Protokola valoda ir blakus vārdam, katrai trasei un sarakstam – atsevišķi no manevrēšanas.',

  'preview.title': 'Kā izskatās saraksti',
  'preview.mark': 'Paraugs',
  'preview.tabs': 'Izvietojuma posteņi',
  'preview.intro':
    'Izvēlētā izvietojuma saraksti vienai klasei, katram postenim sava cilne – ar parauga starta numuriem īstu braucēju vietā. Parauga skats netiek drukāts.',
  'preview.names':
    'Galvenē ir vārds, kas norīkots sarakstam klases maršrutā – šeit tikai attēlošanai. Ja neviens nav norīkots, kā uz papīra ir tukša līnija. Vārdu var ievadīt tikai sadaļā',
  'preview.class': 'Klase',
  'preview.rows': 'Parauga rindas',
  'preview.sprache': 'Valoda',
  'preview.sprache.eingeteilt': 'pēc sadalījuma',
  'preview.uebung': 'Tiesneši var izmēģināt ievadi tālrunī vai planšetē – noskenējiet QR kodu ar savu ierīci:',
  // „P“ wie „paraugs“ (de „M“ wie Muster, en „S“ wie sample).
  'preview.numberPrefix': 'P',
  'preview.count': '{n} sarakstu | {n} saraksts | {n} saraksti',
  'preview.countParallel': '{n} paralēlā slaloma sarakstu | {n} paralēlā slaloma saraksts | {n} paralēlā slaloma saraksti',
  // „kurās ir {n} …“: neben „ir“ steht die zero-Form (Genitiv Plural) natürlich – „ir 10 startu“ (Stilregel satzbau).
  'preview.parallelNote':
    'Paralēlais slaloms: vienas priekšsacīkstes, kurās ir {n} startu, parauga starta numuri blokos kā drukā (4 vai 2 starti) un viena Dummy rinda uzskatāmībai. “Parauga rindas” šeit skaita startus, noapaļojot uz augšu līdz veseliem pāriem (katrs pāris brauc divus mēģinājumus). | Paralēlais slaloms: vienas priekšsacīkstes, kurās ir {n} starts, parauga starta numuri blokos kā drukā (4 vai 2 starti) un viena Dummy rinda uzskatāmībai. “Parauga rindas” šeit skaita startus, noapaļojot uz augšu līdz veseliem pāriem (katrs pāris brauc divus mēģinājumus). | Paralēlais slaloms: vienas priekšsacīkstes, kurās ir {n} starti, parauga starta numuri blokos kā drukā (4 vai 2 starti) un viena Dummy rinda uzskatāmībai. “Parauga rindas” šeit skaita startus, noapaļojot uz augšu līdz veseliem pāriem (katrs pāris brauc divus mēģinājumus).',
  'preview.parallelNoteEmpty':
    'Paralēlais slaloms: bez parauga rindām – priekšsacīkšu saraksti bez neviena starta. No vienas parauga rindas parādās bloki (4 vai 2 starti) un Dummy rinda; “Parauga rindas” šeit skaita startus, noapaļojot uz augšu līdz veseliem pāriem.',
  // Steht hinter „{n} saraksti · “; der Name des Parcours hinter dem Doppelpunkt bleibt ungebeugt (Stilregel namen).
  'preview.parcours': 'brauc pēc mijkārtojuma: {parcours}',
  'preview.noParcours': '{class} vēl nebrauc nevienā maršrutā – tāpēc galvenē nav vārda, un protokoli ir noteikumu valodā. Maršrutu klases iestata sadaļā',
  'preview.noLists': '{class}: izvietojumam nav neviena saraksta.',

  'sheet.overflow':
    '⚠ Protokols neietilpst vienā A4 lapā (aptuveni {n} rindu par daudz): apraksts un paraksts drukājot pārvietojas uz nākamo lappusi – sarkanā līnija rāda lappuses beigas. | ⚠ Protokols neietilpst vienā A4 lapā (aptuveni {n} rinda par daudz): apraksts un paraksts drukājot pārvietojas uz nākamo lappusi – sarkanā līnija rāda lappuses beigas. | ⚠ Protokols neietilpst vienā A4 lapā (aptuveni {n} rindas par daudz): apraksts un paraksts drukājot pārvietojas uz nākamo lappusi – sarkanā līnija rāda lappuses beigas.',
  'sheet.backOverflow':
    '⚠ Apraksts ir augstāks par to protokola pusi, kas redzama, to pārlokot uz augšu, un drukā tiks nogriezts.',

  'listopt.title': 'Saraksti',
  'listopt.birthdate': 'Rādīt dzimšanas datumu braucēju sarakstos',
  'listopt.origin': 'Piederība braucēju sarakstos',
  'listopt.note': 'Rezultātu saraksti rāda piederību kā saīsinājumu, ja tāds ir iestatīts. Bez saīsinājuma ir rādīts pilnais nosaukums.',
  // Die Namen der Sprachen stehen nicht im Katalog: Eigennamen aus i18n/sprachen.ts sprachName (A-20, 28.11.2026).
  'listopt.language': 'Sarakstu valoda',
  'listopt.language.rule': 'Visi saraksti tiek drukāti noteikumu {rulebook} valodā: {language} – neatkarīgi no saskarnes valodas. Tas attiecas uz braucēju sarakstiem, svēršanas sarakstiem, pontona ieejas sarakstu, rezultātu sarakstiem un – ja nav izvēlēts citādi – kodu paziņojumu.',
  'listopt.language.sheets': 'Tiesnešu protokoliem valodu var izvēlēties katram protokolam un maršrutam – jebkuru noteikumu valodu, arī divvalodu ar angļu valodu:',
  'listopt.language.sheetsFixed': 'Arī tiesnešu protokoli tiek drukāti šajā valodā: noteikumiem ir teksti tikai tajā.',
  // Sprache des Aushangs der Codes (SP-01, Nutzer 28.11.2026); „kodu paziņojums“ für „code notice“ wie lists.kind.codes.
  'listopt.codes.sprache': 'Kodu paziņojuma valoda',
  'listopt.codes.sprache.regelwerk': 'kā noteikumos ({language})',
  'listopt.codes.sprache.hint': 'Kodu paziņojums karājas pie pontona braucējiem un tiesnešiem – pēc izvēles valsts valodā, atsevišķi vai kopā ar angļu valodu, un tāpat arī rezultātu krājumā. Rezultātu, braucēju un svēršanas saraksti paliek noteikumu valodā.',
  'listopt.runsheet.sprache': 'Pavadlapu valoda',
  'listopt.runsheet.sprache.oberflaeche': 'kā saskarnē ({language})',
  'listopt.runsheet.sprache.hint': 'Pavadlapas paliek pie rezultātu apstrādes un netiek izliktas: ja nav izvēlēts citādi, tās drukā saskarnes valodā, ja noteikumi to piedāvā, citādi noteikumu valodā. Var izvēlēties jebkuru noteikumu valodu.',
  'listopt.runsheet': 'Pavadlapu forma',
  'listopt.runsheet.seite': 'viena rinda katrai lappusei (rūtiņa priekšā)',
  'listopt.runsheet.liste': 'viena rinda katram protokolam (rūtiņas blakus)',
  'listopt.runsheet.hint': '“Viena rinda katrai lappusei”: katrai drukātajai lappusei ir sava rinda ar rūtiņu priekšā (“Vārti 1 / 3 / 5 – 1. lpp.”); ja lappušu ir daudz, saraksts ir vairākās kolonnās. “Viena rinda katram protokolam” aizņem mazāk vietas: lappušu rūtiņas ir blakus, katrai blakus lappuses numurs.',
  'listopt.wkr.title': 'Tiesnešu protokoli',
  'listopt.wkr.blank': 'Tukšās rindas katrai klasei',
  'listopt.wkr.blankHint': 'Braucēju, kas pieteikts pēc drukāšanas, ar roku ievada vienā no tukšajām rindām viņa klases beigās. Ja protokols aizņem vairākas lappuses, tās ir katrā lappusē.',
  'listopt.wkr.blankPage': 'Tukšās rindas katrā lappusē',
  'listopt.wkr.blankPageHint': 'Papīra taupīšana: kopīgos protokolos vienas lappuses klases dala tukšās rindas. Tās ir vienreiz katras lappuses beigās zem “Papildpieteikumi”, nevis pēc katras klases. Ja tikai to dēļ būtu vajadzīga vēl viena protokola lapa, paliek tikai viena.',
  'listopt.wkr.blankPageHintFolge': 'Kopīgi protokoli starta secībā: tukšās rindas ir katras lappuses beigās, ar tukšu klases šūnu – jebkuras klases papildpieteikumiem. Ja tikai to dēļ būtu vajadzīga vēl viena protokola lapa, paliek tikai viena.',
  'listopt.wkr.blankSingle': 'Tukšās rindas katrai klasei (protokoli tikai ar vienu klasi)',
  'listopt.wkr.perClass': 'Atsevišķām klasēm citādi',
  // {name} ist die Klasse mit ihrem Wort („Klase 1“) – davor ein Gedankenstrich (Stilregel probebilder (4)).
  'listopt.wkr.blankFor': 'Tukšās rindas – {name}',
  'listopt.wkr.reset': 'Visām klasēm atkal {n}',
  'listopt.wkr.back': 'Drukāt aprakstu (sodi, diskvalifikācijas, trases shēma) otrā pusē',
  'listopt.wkr.backHint': 'Tad priekšpusē paliek vairāk vietas braucējiem – noderīgi izvietojumiem ar lielu aprakstu. Drukā abpusēji.',
  'listopt.wkr.clubJoint': 'Taupīt papīru: visas saraksta klases vienā protokolā, bez trases shēmas',
  'listopt.wkr.clubJointHint': 'Attiecas uz kluba čempionātu. Kolonnas, kuru klasei nav, tās rindās ir šrafētas. Bez šīs iespējas saraksti ar trases shēmu paliek atsevišķi katrai klasei, lai katra klase redzētu savu shēmu.',
  // Meisterschaft (DM, UIM): gemeinsame Bögen auf Wunsch, Vorgabe aus (R11-03, 26.11.2026).
  'listopt.wkr.joint': 'Kopīgi protokoli: klases ar vienādi veidotu protokolu kopā vienā lappusē',
  'listopt.wkr.jointHint': 'Citādi čempionātā katrai klasei ir savi protokoli. Ja tas ir ieslēgts, klases, kuru protokols ir veidots vienādi (tās pašas kolonnas, tā pati trases shēma), ir kopā vienā lappusē – kā kluba čempionātā. Saraksti, kuru shēma katrai klasei atšķiras, paliek atsevišķi katrai klasei. Pavadlapa tad attiecas uz visām klasēm, kas dala protokolus, parasti uz visu maršrutu un mēģinājumu. Vērtēšana joprojām notiek katrai klasei atsevišķi.',
  'listopt.wkr.jointPaperHint': 'Kolonnas, kuru klasei nav, tās rindās ir šrafētas. Bez trases shēmas tiesnesim ir tikai apraksts – ja klases brauc dažādus maršrutus, viņš neredz savas klases shēmu. Bez šīs iespējas saraksti ar atšķirīgu shēmu paliek atsevišķi katrai klasei.',
  'listopt.wkr.folge': 'Klases kopīgos protokolos',
  'listopt.wkr.folge.getrennt': 'atsevišķi: katrai klasei savs bloks, virs tā klase kā virsraksts',
  'listopt.wkr.folge.verzahnung': 'pēc mijkārtojuma: jaukti starta secībā, klase kolonnā aiz starta numura',
  'listopt.wkr.folgeHint': 'Attiecas uz katru protokolu, kurā ir vairākas klases – ar “Taupīt papīru” un bez tā. “Pēc mijkārtojuma”: tiesnesis lasa protokolu no augšas uz leju tādā secībā, kādā pienāk laivas; tukšās rindas papildpieteikumiem ir katras lappuses beigās. Datu ievade seko tai pašai rindu secībai. Abos gadījumos vērtēšana notiek katrai klasei atsevišķi.',
  'listopt.wkr.rows': 'Braucēji vienā lappusē (0 = automātiski)',
  'listopt.wkr.splitFrom': 'Dalīt no … braucējiem (0 = vienmēr)',
  'listopt.wkr.rowsHint': 'Automātiski: tiek izmērīts, kas ietilpst protokola lapā, un dalīts vienmērīgi pa pieciem (24 braucēji → 15 + 9). Ar noteiktu skaitu (vismaz 5) katrā lappusē ir tik daudz braucēju. “Dalīt no” attiecas tikai uz noteiktu skaitu: dala tikai klases, kurās ir vismaz tik daudz braucēju – ar 15 un 25 tātad klases no 25 braucējiem pa 15 vienā lappusē, mazākas klases paliek vienā lapā. Ja lappuse tā neietilpst lapā, tā tiek sadalīta automātiski. Pavadlapas skaita lappuses tā, kā tās tiek drukātas.',
  'listopt.wkr.rowsClub': 'Kluba čempionāts: kopīgiem vairāku klašu protokoliem noteiktais skaits neattiecas. Tos vienmēr sadala automātiski, lai neviena klase bez vajadzības neaizņemtu divas lapas.',
  'listopt.wkr.rowsJoint': 'Kopīgi vairāku klašu protokoli: noteiktais skaits uz tiem neattiecas. Tos vienmēr sadala automātiski, lai neviena klase bez vajadzības neaizņemtu divas lapas.',
  'listopt.wkr.rowsParallel': 'Paralēlais slaloms: katrs protokols tiek dalīts atsevišķi, uz iespējami mazāk lappusēm, vienmērīgi un tikai bloka beigās (4 vai 2 starti). “Braucēji vienā lappusē” un “Dalīt no” tur ir startu augšējā robeža vienā lappusē, noapaļota uz leju līdz veseliem blokiem.',
  'listopt.wkr.parallelZebra': 'Paralēlais slaloms: katra otrā rinda pelēka',
  'listopt.wkr.parallelZebraHint': 'Tiesnešu protokolos un starta secībās paralēlajā slalomā. Dummy rinda paliek šrafēta, treknā līnija katra bloka beigās paliek.',
  'listopt.wkr.combo': 'Vārti 5 uzrauga arī trasi',
  'listopt.wkr.comboHint': 'Viens tiesnesis vienā protokolā (“{list}”) vēro iebraukšanu 5. vārtos un trasi; atsevišķais trases protokols atkrīt. Tas, kas 5. vārtiem jau ievadīts (diskvalifikācija, piezīme, atzīme “ievadīts”, tiesneša vārds), pāriet uz kopīgo protokolu un, izslēdzot, atpakaļ. Bojas, sodi un laiki tik un tā saglabājas.',
  'listopt.wkr.extra': 'Papildu protokoli',
  'listopt.wkr.extraPreset': '(noklusējums: {rulebook})',
  'listopt.wkr.extraHint': 'Protokoli, kurus izvietojums “{setup}” pats nesatur. Kas šeit atzīmēts, tiek drukāts, iekļauts tiesnešu norīkojumā, ievadīts, vērtēts un pavadlapā skaitīts tāpat kā izvietojuma protokoli. Noteikumu paredzētie protokoli ir atzīmēti jau iepriekš, un atzīmi var noņemt.',
  'listopt.wkr.sides': 'Apzīmējumi boju pusēm',
  'listopt.wkr.sidesHint': 'Tā tiesnešu protokolos un datu ievadē sauc abas vārtu bojas. Rezultātu saraksti tās vienmēr sauc par R un L.',
  // Wie lists.kind.ergebnis (de beide „Wertungslisten“, Glossar results: Listenart „Rezultāti“).
  'listopt.results.title': 'Rezultāti',
  // Die Fassungen heißen wie results.version.* (Glossar notice_board: „Stendam“, Gegenstück „Iekšējā“).
  'listopt.results.hint': 'Ir divas versijas: “Stendam” publiskajam sarakstam un “Iekšējā” savām vajadzībām. Pārslēdz tieši pie rezultātu saraksta.',
  'listopt.results.names': 'Vārdi',
  'listopt.results.names.voll': 'pilni',
  'listopt.results.names.kurz': 'uzvārds saīsināts (M.)',
  'listopt.results.names.ohne': 'bez vārdiem',
  'listopt.results.internNames': 'Vārdi šeit vienmēr ir pilni.',

  'listopt.logo.title': 'Logotipi sarakstos',
  'listopt.logo.hint': 'Viens logotips kreisajā un viens labajā pusē katra drukātā saraksta galvenē, arī tiesnešu protokolos un pavadlapās. Bez logotipa galvene paliek, kā ir. Attēls nolasīšanas laikā tiek samazināts un saglabājas rezerves kopijā un veidnē.',
  'listopt.logo.links': 'Kreisais logotips',
  'listopt.logo.rechts': 'Labais logotips',
  'listopt.logo.choose': 'Izvēlēties attēlu …',
  'listopt.logo.replace': 'Aizstāt …',
  'listopt.logo.remove': 'Noņemt',
  'listopt.logo.preview': 'Priekšskatījums: {seite}',
  'listopt.logo.empty': 'Nav logotipa',
  'listopt.logo.info': '{breite} × {hoehe} px · {format} · {kb} kB',
  'listopt.logo.lowRes': '{mm} mm augstumā tikai aptuveni {dpi} dpi – drukā var būt neass.',
  'listopt.logo.busy': 'Attēls tiek samazināts …',
  'listopt.logo.height': 'Logotipu augstums (mm)',
  'listopt.logo.heightHint': 'Attiecas uz abiem logotipiem visos sarakstos: no {min} līdz {max} mm, noklusējums {vorgabe} mm; tiesnešu protokolos ne vairāk kā {bogen} mm. Platums seko malu attiecībai (ne vairāk kā {breite} mm). Augstāki logotipi atstāj mazāk vietas rindām – saraksti attiecīgi no jauna sadala lappuses.',
  'listopt.logo.error.typ': 'Šis faila formāts netiek atbalstīts – lūdzu, izmantojiet PNG, JPEG, WebP, GIF vai SVG.',
  'listopt.logo.error.gross': 'Attēls ir pārāk liels (ne vairāk kā {mb} MB un {mp} megapikseļi). Iepriekšējais logotips paliek.',
  'listopt.logo.error.lesbar': 'Attēlu neizdevās nolasīt. Iepriekšējais logotips paliek.',
  'listopt.logo.error.speicher': 'Ar šo logotipu pārlūka krātuve būtu pilna. Iepriekšējais logotips paliek – lūdzu, izvēlieties mazāku attēlu.',

  // Anzeigetafel (Plan vom 16.11.2026): „tablo“ vorläufig (Glossar display_board, im lettischen Sport üblich,
  // undeklinierbar) – das Rulebook hat kein Wort dafür.
  'listopt.anzeige.title': 'Tablo',
  'listopt.anzeige.hint':
    'Tablo atsevišķā logā rāda, kurš pašlaik startē – startu atļauj cilnē “Norise”. Šeit iestata, ko tas rāda. Dzimšanas datumus, svarus un ievadītās vērtības tas nekad nerāda.',
  'listopt.anzeige.kopfzeile': 'Galvene',
  'listopt.anzeige.kopfzeile.zeigen': 'Rādīt galveni',
  'listopt.anzeige.kopfzeile.hint': 'Atstājiet tukšu: sacensību nosaukums un gads.',
  'listopt.anzeige.bereiche': 'Maršruti kopīgajā tablo',
  'listopt.anzeige.bereiche.hint': 'Blakus vai viens zem otra – atkarībā no ekrāna. Cilnē “Norise” katram maršrutam var atvērt arī savu tablo.',
  'listopt.anzeige.bereiche.parallel':
    'Paralēlo slalomu kopīgais tablo pats parāda tikai tad, kad tur ir sākusies kārta; šeit to var arī pastāvīgi izvēlēties vai noņemt.',
  'listopt.anzeige.davor': 'Rādīt iepriekšējo startu',
  'listopt.anzeige.parcoursName': 'Rādīt maršruta nosaukumu',
  // Nur unter UIM (Parallelslalom); Entscheidung des Nutzers vom 16.11.2026: Lage von A und B je nach Standort.
  'listopt.anzeige.parallelAnordnung': 'Paralēlais slaloms: trase A un B tablo',
  'listopt.anzeige.parallelAnordnung.a-links': 'Trase A pa kreisi, B pa labi',
  'listopt.anzeige.parallelAnordnung.b-links': 'Trase B pa kreisi, A pa labi',
  'listopt.anzeige.parallelAnordnung.a-oben': 'Trase A augšā, B apakšā',
  'listopt.anzeige.parallelAnordnung.b-oben': 'Trase B augšā, A apakšā',
  'listopt.anzeige.parallelAnordnung.hint':
    'Atkarībā no tā, kur stāv tablo – tā, kā trases atrodas no skatītāju skatpunkta: blakus ar vertikālu atdalītājlīniju, viena zem otras ar horizontālu. Starta atļauja, starta secība un skatītāju saraksts saglabā A pirms B.',
  'listopt.anzeige.namen': 'Vārdi',
  'listopt.anzeige.namen.aushang': 'kā izliktajos rezultātos ({art})',
  'listopt.anzeige.skala': 'Burtu lielums (%)',
  'listopt.anzeige.skala.hint': 'No {min} līdz {max} %, noklusējums 100 %. Pārāk garas rindas tik un tā kļūst mazākas, nevis tiek nogrieztas.',
  'listopt.anzeige.sprache': 'Tablo valoda',
  'listopt.anzeige.sprache.regelwerk': 'kā sarakstos ({language})',
  'listopt.anzeige.logos': 'Logotipi blakus galvenei',
  'listopt.anzeige.logos.hint': 'Logotipi no “{logos}”, kreisajā un labajā pusē – tikai šī datora tablo.',

  // Startfolge im Betrieb (Plan vom 16.11.2026, E2): wie die Start-Freigabe umstellt; E3: Am/Vor Steg, Startabstände.
  'listopt.betrieb.title': 'Starta secība norisē',
  'listopt.betrieb.hint':
    'Kā starta atļauja pārkārto starta secību, kad kāds starts tiek pārvietots. Mijkārtojumu un tiesnešu protokolus tā nekad nemaina.',
  'listopt.betrieb.verzahnungHalten': 'Pārvietojot saglabāt mijkārtojumu',
  'listopt.betrieb.verzahnungHalten.hint':
    'Ja starts tiek pārvietots sava mēģinājuma ietvaros, tā josla pārvietojas līdzi: tā divi vienas joslas starti tur nekad neseko viens otram, un pie pontona paliek laiks laivu maiņai. Uz citu mēģinājumu tas nonāk tieši mērķa vietā. Izslēdziet, ja secība apzināti vajadzīga tieši tāda.',
  'listopt.betrieb.steg': 'Pie pontona un pie pontona ieejas',
  'listopt.betrieb.amSteg': 'Starti pie pontona',
  'listopt.betrieb.vorSteg': 'Starti pie pontona ieejas',
  'listopt.betrieb.steg.hint':
    'Pēc starta, kas ir laivā, tik daudz startu ir “pie pontona”, nākamie “pie pontona ieejas” (katram no 0 līdz {max}) – skatītāju sarakstā un starta secībā. “Uz pontona ieeju”: kas pie tiem pieder, tam jābūt pie pontona ieejas.',
  'listopt.betrieb.wkr': 'Tiesnešu datu ievades kavējums',
  'listopt.betrieb.wkrRueckstand': 'Brīdināt no … neievadītiem startiem',
  'listopt.betrieb.wkrWarnung': 'Kavējuma gadījumā',
  'listopt.betrieb.wkrWarnung.warnen': 'tikai brīdināt',
  'listopt.betrieb.wkrWarnung.nachfragen': 'pirms rādīšanas jautāt',
  'listopt.betrieb.wkrAuto': 'Automātiskais režīms: rādīt nākamo startu, tiklīdz visi trases tiesneši ir nosūtījuši',
  'listopt.betrieb.wkrAuto.hint': 'Tikai tad, ja katrs trases saraksts tiek ievadīts digitāli ar ierīci. Starta atļauja atskaita {n} s, un to var apturēt; jauns mēģinājums, vēlāk veicamie un atliktie starti nekad nenāk paši.',
  'listopt.betrieb.wkr.hint':
    'Tikai sarakstiem, kurus tiesneši ievada ierīcē: ja sarakstā ir vismaz tik daudz parādītu, bet neievadītu startu, cik šeit iestatīts ({min} līdz {max}; 1 = tiesnesis vēl nav nosūtījis pēdējo startu), virs “Nākamais starts” parādās brīdinājums; ar “pirms rādīšanas jautāt” starta atļauja jautā pirms katras rādīšanas – vadības datorā un starta atļaujas tālrunī. Kas 5. vārtus vai piestāšanu ievada digitāli ar vairākām laivām uz ūdens, iestata lielāku skaitli. Apturēti saraksti, saraksti, no kuriem tiesnesis atteicies, un papīra saraksti netiek skaitīti nekad. Nekas nekad netiek bloķēts – citādi izkritis tālrunis apturētu sacensības.',
  'listopt.betrieb.abstaende': 'Intervāli starp startiem',
  // „Kad … ir vismaz {ab}“: Zahl hinter das Nomen, sonst müsste das Partizip mit {ab} übereinstimmen (Stilregel satzbau).
  'listopt.betrieb.abstaende.hint':
    'Intervāls starp diviem startiem sekundēs (no {min} līdz {max}), brauciens un laivas maiņa kopā – no tā starta secība un skatītāju saraksts novērtē gaidīšanas laikus. Kad klasei izmērīto intervālu ir vismaz {ab}, spēkā ir mērījumu vidējais, pirms tam sava vērtība, citādi noklusējums: noteikumu noteiktais vai DM 2025 vidējie. Notīrīt lauku nozīmē: atkal noklusējums.',
  'listopt.betrieb.abstaende.klasse': 'Klase',
  'listopt.betrieb.abstaende.vorgabe': 'Noklusējums',
  'listopt.betrieb.abstaende.eigen': 'Sava vērtība (s)',
  'listopt.betrieb.abstaende.gemessen': 'Izmērīts',
  'listopt.betrieb.abstaende.gilt': 'Spēkā',
  'listopt.betrieb.abstaende.anzahl': '{n} intervālu | {n} intervāls | {n} intervāli',
  'listopt.betrieb.abstaende.zuletzt': 'pēdējais {zeit}',
  'listopt.betrieb.abstaende.quelle.messung': 'izmērīts',
  'listopt.betrieb.abstaende.quelle.eigen': 'sava vērtība',
  'listopt.betrieb.abstaende.quelle.vorgabe': 'noklusējums',
  // Zahl und Nomen hinter dem Doppelpunkt (Stilregel satzbau): kein Partizip, das sich nach der Zahl richten müsste.
  'listopt.betrieb.abstaende.messungen': 'Mērījumi līdz šim: {n} intervālu. | Mērījumi līdz šim: {n} intervāls. | Mērījumi līdz šim: {n} intervāli.',
  'listopt.betrieb.abstaende.uebernehmen': 'Pārņemt mērījumus kā noklusējumu',
  'listopt.betrieb.abstaende.uebernehmen.hint':
    'Klases, kurām izmērīto intervālu ir vismaz {ab}, saņem savu vidējo kā savu vērtību – tā kopā ar veidni nonāk nākamajās sacensībās.',
  'listopt.betrieb.abstaende.alleVorgabe': 'Visur atjaunot noklusējumu',
  'listopt.startnr.title': 'Starta numuri pēc vestes izmēra',
  'listopt.startnr.hint':
    'Tikai starta numuriem pēc klasēm: katrā klasē numuru diapazons pieder vienai vestu izmēru grupai (XS pieskaita S–M, XXXL – XXL). “Piešķirt automātiski” katram braucējam piešķir nākamo brīvo numuru no viņa izmēra diapazona; ja klasei ir tikai viena izmēra diapazoni, tie attiecas uz visiem. Ja diapazons ir pilns vai tā nav, numurs paliek tukšs un cilne “Braucēji” nosauc braucēju – tad numuru piešķiriet ar roku. Esošie numuri paliek, līdz tie tiek piešķirti no jauna.',
  'listopt.startnr.klasse': 'Klase',
  'listopt.startnr.von': 'no',
  'listopt.startnr.bis': 'līdz',
  'listopt.startnr.gruppe': 'Izmērs',
  'listopt.startnr.keine': 'nav diapazonu – pēc kārtas',
  'listopt.startnr.neu': '+ Diapazons',
  'listopt.startnr.entfernen': 'Noņemt diapazonu',
  'listopt.startnr.vorgabe': 'Noklusējums ({rulebook})',
  'listopt.startnr.eigen': 'savs',
  'listopt.startnr.unlesbar': 'Nav šīs klases starta numuru augoša virkne – netiek izmantots.',
  'listopt.startnr.fehlend': 'Trūkstošie numuri',
  'listopt.startnr.fehlend.hint': 'Vestes, kuru trūkst (pazaudētas, bojātas): šie numuri nekad netiek piešķirti, piem., “512, 517, 623”. Attiecas uz nākamo piešķiršanu.',
  'listopt.startnr.fehlend.unbekannt': 'Nav nevienas klases starta numurs: {werte}',

  // Gerätebetrieb (E6, SettingsView `#geraete`): der ntfy-Server; bedient wird unter Betrieb → Geräte. „device
  // operation“ = „darbs ar ierīcēm“ (Glossar operation: „norise“ ist der Ablauf der Veranstaltung).
  'listopt.geraete.title': 'Ierīces',
  'listopt.geraete.hint':
    'Tablo un skatītāju saraksts citās ierīcēs caur internetu. Šifrētos ziņojumus pārsūta ntfy serveris; darbu ar ierīcēm ieslēdz sadaļā',
  'listopt.geraete.server': 'Serveris (ntfy)',
  'listopt.geraete.server.vorgabe': 'Tukšs nozīmē: noklusējums {server}. Iestatījums ceļo kopā ar veidni un rezerves kopiju.',
  'listopt.geraete.server.zurueck': 'Noklusējums',
  'listopt.geraete.server.ungueltig': '“{eingabe}” nav servera adrese (http vai https, bez vaicājuma, enkura un piekļuves datiem). Paliek iepriekšējā.',
  'listopt.geraete.raumServer':
    'Atvērtā telpa tika izveidota ar {server}; cits serveris attiecas tikai uz jaunu telpu (Norise → Ierīces: beigt telpu, tad ieslēgt no jauna – ar jaunām saitēm).',
  'listopt.geraete.daten':
    'Caur šo serveri, tikai kad sadaļā “Norise → Ierīces” ir ieslēgts darbs ar ierīcēm, tiek sūtīts: braucēju starta numurs, vārds (pēc tablo iestatījuma “Vārdi”), piederība un klase, starta secība ar laikiem, ziņojumi un sacensību nosaukums – šifrēti un parakstīti. Servera uzturētājs neredz saturu, taču redz laikus, apjomus un IP adreses. Nekad netiek sūtīts dzimšanas datums, svars, dzimums, ievadītās vērtības un logotipi. Izņēmums: tiesnešu datu ievades pontona saraksts saņem katra braucēja papildsvaru (noapaļotu līdz solim sadaļā “Vidējie svari”) – vieglākam braucējam no tā var aptuveni atrēķināt ķermeņa svaru –, kā arī līdzbraucēju vārdus no “Norīkojumi” – pilnus, kā tur ievadīti, neatkarīgi no iestatījuma “Vārdi” – ar viņu papildsvaru.',

  // Abstufung des Ausgleichsgewichts (Nutzer 24.11.2026); „papildsvars“ nach Glossar extra_weight (UIM 960 Pkt. 3.7
  // „extra weight“, auch „ballast“), die Stufe heißt „solis“.
  'listopt.ausgleich.stufe': 'Papildsvara solis',
  'listopt.ausgleich.kg': '{kg} kg',
  'listopt.ausgleich.eigen': 'Cita vērtība …',
  'listopt.ausgleich.eigenWert': 'Sava vērtība kg',
  'listopt.ausgleich.hint':
    'Solis ir mazākais svara gabals, ko pie pontona ieliek laivā. Papildsvars vienmēr ir tā daudzkārtnis – noapaļots līdz tuvākajam solim, no puses uz augšu (ar 2 kg: 2,9 kg → 2 kg, 3 kg → 4 kg). Braucējs, kas ir vieglāks mazāk nekā par pussoli, papildsvaru nesaņem. Tas attiecas uz svēršanu, sarakstiem un pontona ierīci.',
  'listopt.ausgleich.fehler': 'Lūdzu, ievadiet skaitli no {min} līdz {max} kg, piem., {beispiel}. Paliek {kg} kg.',
  // Ausgleich der Co-Piloten (R11-07, 26.11.2026).
  'listopt.coPilotAusgleich': 'Līdzbraucēju papildsvars',
  'listopt.coPilotAusgleich.klasse': 'katrai klasei – pret klases smagāko līdzbraucēju',
  'listopt.coPilotAusgleich.alle': 'pāri visiem līdzbraucējiem – pret smagāko līdzbraucēju klasēs, kurās ir braucēji',
  'listopt.coPilotAusgleich.hint':
    'Ja klasē mainās līdzbraucēji, kopējam svaram katrā mēģinājumā jāpaliek vienādam. Vieglāks līdzbraucējs saņem starpību kā papildsvaru – noapaļotu ar augstāk iestatīto soli (līdz tuvākajam solim, no puses uz augšu), atsevišķi no braucēja papildsvara. Sarakstos tas ir iekavās aiz viņa vārda. Līdzbraucējs bez svara vai bez vārda netiek skaitīts. Līdzbraucēju vārdi un svari:',
  'listopt.coPilotAusgleich.link': 'Sacensības → Norīkojumi',

  'origin.style.aus': 'nerādīt',
  'origin.style.lang': 'pilns nosaukums',
  'origin.style.kurz': 'saīsinājums',
  'origin.style.flagge-lang': 'karogs + pilns nosaukums',
  'origin.style.flagge-kurz': 'karogs + saīsinājums',
  'origin.style.flagge': 'tikai karogs',
  'origin.style.flagNote': 'Karogi: Vācijas federālās zemes un valstis tiek atpazītas pēc koda vai nosaukuma (BY, Bayern; GER, DE, Vācija, Germany). Kas netiek atpazīts, ir rādīts kā teksts – kuri tie ir ieraksti, rāda cilne “Braucēji”. “Tikai karogs” attiecas uz ekrānu: drukā blakus ir saīsinājums, lai saraksts būtu nepārprotams arī melnbaltā drukā. Federālajām zemēm rāda zemes karogu, ko drīkst lietot ikviens, nevis iestāžu dienesta karogu.',
  'origin.style.noFlags': 'Karogi ir pieejami piederībai “Federālā zeme” un “Valsts” (sadaļā “Sacensības”), ne klubiem.',

  'short.title': 'Saīsinājumi',
  'short.hint': 'Noklusējums (pelēks laukā): Vācijas federālajām zemēm ISO kodi (BY, NW), valstīm IOC saīsinājumi (GER, SUI, NED) – gan pēc DM, gan pēc UIM noteikumiem. Paša ieraksts ir prioritārs; klubi un grupas savu saīsinājumu saņem šeit.',
  'short.name': 'Nosaukums',
  'short.short': 'Saīsinājums',
  'short.shortFor': 'Saīsinājums: {name}',
  'short.newName': 'Cits nosaukums …',
} satisfies Record<keyof typeof de, string>
