import type de from '../de/veranstaltung'

/** Lettisch zu de/veranstaltung.ts – genau dieselben Schlüssel. */
export default {
  'event.title': 'Sacensības',
  'event.intro':
    'Visi dati paliek šajā pārlūkprogrammā. Nav ne servera, ne pierakstīšanās – lai saglabātu datus vai pārnestu tos uz citu datoru, sadaļā “Iestatījumi” lejupielādējiet rezerves kopiju. Tikai tad, ja sadaļā “Norise → Ierīces” ir ieslēgts darbs ar ierīcēm, braucēju starta numurs, vārds, piederība un klase tiek šifrēti nosūtīti caur ārēju serveri uz tablo un skatītājiem.',
  'event.name': 'Nosaukums',
  // Erfundener Name wie „Möwepokal“ (kaija = Möwe); Ordnungszahl mit Punkt (glossar/lv.yaml stil.ordnungszahlen).
  'event.namePlaceholder': 'piem., 30. Kaijas kauss',
  'event.year': 'Gads',
  'event.date': 'Datums',
  'event.dateHint': 'Datums: pirmā sacensību diena, nav obligāts.',
  // „tiesības startēt“ statt „starta atļauja“ – das ist im Glossar die Start-Freigabe (glossar/lv.yaml start_release).
  // „gesperrt wird nichts“ = niemandem wird der Start verboten („aizliegts“), nicht „fiksēt“ (festschreiben, lock).
  'event.dateHintGeburtstag': 'Pēc tā cilne “Braucēji” pārbauda tiesības startēt atkarībā no dzimšanas dienas ar dienas precizitāti ({grenzen}) – tikai kā norādi, nekas netiek aizliegts. Dzimšanas gadiem joprojām noteicošais ir sacensību gads.',
  // {class} = „Klase 3“ bringt sein Nomen mit, darum ein Gedankenstrich davor (glossar/lv.yaml stil.probebilder (4));
  // „no 6. dzimšanas dienas“ (ab dem 6. Geburtstag) passt mit Ordnungszahl zu jeder Zahl.
  'event.dateGrenzeAb': '{class} – no {jahre}. dzimšanas dienas',
  'event.dateGrenzeBis': '{class} – tikai pirms {jahre}. dzimšanas dienas',
  'event.dateOtherYear': 'Datums ir {year}. gadā, sacensības – {eventYear}. gadā: dzimšanas gadi tiek rēķināti pēc {eventYear}. gada, dzimšanas dienas – pēc datuma. Vai kāds no abiem nav pareizs?',
  'event.kind': 'Veids',
  'event.kind.meisterschaft': 'Čempionāts',
  'event.kind.club': 'Kluba čempionāts',
  'event.runs': 'Mēģinājumi',
  'event.origin': 'Piederība',
  'event.origin.verein': 'Klubs',
  'event.origin.bundesland': 'Federālā zeme',
  'event.origin.land': 'Valsts',
  'event.origin.none': 'nav',
  // „noteikumi“ (Plural) für das Regelwerk, wie lettisch „sacensību noteikumi“.
  'event.rulebook': 'Noteikumi',
  'event.rulebookLocked': 'Rezultāti jau ir ievadīti – noteikumus vairs nevar mainīt: no tiem ir atkarīgi saraksti, lauki un vērtēšana. To atkal varēs izdarīt, kad visas ievadītās vērtības būs izdzēstas (“Dzēst visas ievadītās vērtības” sadaļā “Parauga dati”).',
  'event.setup': 'Izvietojums',
  'event.setupManoever': 'Manevrēšanas izvietojums',
  // „course“ = maršruts, „racecourse“ = trase (glossar/lv.yaml course, racecourse); die Liste „Fahrweg“ ist der
  // maršruts je Trase.
  'event.parallelSetup': 'Paralēlais slaloms ir atsevišķas sacensības citā maršrutā, tāpēc tam ir savs izvietojums: “{setup}” (laiks, pontons un maršruts katrai trasei A un B). Tā protokoli atrodami sadaļā “Saraksti”, tiklīdz starta secība ir fiksēta.',
  'event.rulebookNote.manoever': 'Saskaņā ar šiem noteikumiem notiek tikai manevrēšana.',
  'event.rulebookNote.parallel': 'Saskaņā ar šiem noteikumiem ir divas atsevišķas sacensības: manevrēšana un paralēlais slaloms. Paralēlā slaloma starta secība atrodama sadaļā “Mijkārtojums”.',
  'event.setupNote': 'Izvietojums nosaka, kur sēž tiesneši un kādus sarakstus viņi aizpilda. Kurš sēž pie kura saraksta, tiek iestatīts zemāk blokā “Norīkojumi”. Savus izvietojumus var izveidot sadaļā “Iestatījumi”.',
  'event.foreignClasses': 'Noteikumos {rulebook} šādu klašu nav, taču tajās vēl ir braucēji: {classes}.',
  'event.preview': 'Parauga skats: tā izskatās šī izvietojuma saraksti',
  'event.note':
    'Gads nosaka, kuri dzimšanas gadi pieder kurai klasei. Kluba čempionātā piederība netiek rādīta.',

  'event.setupOwn': '{name} (savs)',

  'demo.title': 'Parauga dati',
  // „Starterfeld“ = „braucēju sastāvs“; die Besetzung (crew.title) heißt „Norīkojumi“, damit beides verschieden bleibt.
  'demo.intro':
    'Lai izmēģinātu, var izveidot braucēju sastāvu ar izdomātiem vārdiem. Īstos braucējus importē cilnē “Braucēji”.',
  'demo.perClass': 'Braucēji katrā klasē',
  'demo.perClass.sum': 'kopā {n} (ieteikums {gesamt})',
  'demo.perClass.reset': 'Atiestatīt',
  'demo.perClass.resetTitle': 'Aizmirst ar roku iestatītos skaitļus un kopskaitu no jauna sadalīt pa visām klasēm',
  'demo.perClass.handTitle': 'Iestatīts ar roku – paliek arī pēc kopskaita maiņas',
  'demo.total': 'Braucēji kopā',
  'demo.total.redraw': 'Jauns ieteikums',
  'demo.total.redrawTitle': 'Sagatavot jaunu ieteikumu: kopskaits šāda veida sacensībām atbilstošā diapazonā, sadalīts pa klasēm – aizstāj arī skaitļus katrā klasē',
  // Die Spanne {von}–{bis} hinter „braucēju skaits“, damit kein Nomen der Zahl folgen muss (glossar/lv.yaml
  // stil.zahlformen.satzbau).
  'demo.total.hint': 'Ieteikums {art}: braucēju skaits {von}–{bis}. Pa klasēm viņi sadalās kā īstos sastāvos – maz jaunākajā, visvairāk 4. un 5. klasē. Skaitu katrā klasē pēc tam var mainīt; jauns kopskaits tos sadala no jauna.',
  // {art} steht in demo.total.hint nach „Ieteikums“ im Dativ (für wen der Vorschlag gilt).
  'demo.total.art.club': 'kluba čempionātam',
  'demo.total.art.verein': 'čempionātam ar klubiem',
  'demo.total.art.land': 'čempionātam pēc federālajām zemēm vai valstīm',
  'demo.generate': 'Izveidot parauga braucēju sastāvu',
  'demo.confirm': 'Vai aizstāt esošos braucējus ({n}) ar izdomātiem?',
  'demo.origins': 'Piederības (tukšs = neierobežoti)',
  'demo.origins.unlimited': 'neierobežoti',
  'demo.origins.hint': 'Ar skaitli braucēji pēc kārtas tiek sadalīti tikai pa tik daudziem klubiem, federālajām zemēm vai valstīm (atkarībā no sacensību piederības veida) – tā var izmēģināt komandu vērtējumu.',
  'demo.origins.none': 'Parauga braucēji nesaņem piederību – nav ko sadalīt.',
  'demo.originNote': 'Braucēji saņem piederību, kas augstāk izvēlēta sacensībām: {origin}.',
  'demo.originNote.club': 'Kluba čempionāts – čempionāts bez klubiem: parauga braucēji nesaņem piederību.',
  'demo.originNote.none': 'Augstāk sacensībām nav izvēlēta piederība (“nav”): braucēji to nesaņem.',
  'demo.crew.title': 'Tiesneši un svēršana',
  'demo.crew.intro': 'Lai varētu apskatīt protokolus ar vārdiem un papildsvarus: izdomāti tiesneši katram sarakstam blokā “Tiesneši” (divi līdz trīs cilvēki sarakstā) un izdomāti svari ap katras klases vidējo svaru – daļa vieglāki, lai rastos papildsvari. Tāpat kā īstie vārdi, tie tiek glabāti rezerves kopijā, nekad veidnē.',
  'demo.crew.fill': 'Ievietot parauga tiesnešus',
  'demo.crew.count': 'Saraksti ar tiesnešiem: {done} no {total}',
  'demo.crew.noLists': 'Nav saraksta, kam norīkot tiesnešus: vēl nav neviena maršruta.',
  // „kāds“ (jemand) hängt nicht an der Zahl der Namen; nach {n} steht nur der Lokativ von „saraksts“ (1, 21 … Einzahl).
  'demo.crew.confirm': '{n} sarakstos jau kāds ir ierakstīts. Vai aizstāt ar izdomātiem vārdiem? Pārējie norīkojumi paliek. | {n} sarakstā jau kāds ir ierakstīts. Vai aizstāt ar izdomātiem vārdiem? Pārējie norīkojumi paliek. | {n} sarakstos jau kāds ir ierakstīts. Vai aizstāt ar izdomātiem vārdiem? Pārējie norīkojumi paliek.',
  'demo.weights.fill': 'Ievietot parauga svarus',
  // zero wie other: Subjekt mit Partizip im Nominativ Plural („10 braucēji ir nosvērti“), one in der Einzahl (1, 21).
  'demo.weights.confirm': '{n} braucēji jau ir nosvērti. Vai aizstāt svarus ar izdomātiem? | {n} braucējs jau ir nosvērts. Vai aizstāt svaru ar izdomātu? | {n} braucēji jau ir nosvērti. Vai aizstāt svarus ar izdomātiem?',
  'demo.values.heatNote': 'Tiek aizpildīts tikai izvēlētais; tas, kas tur jau ievadīts, tiek aizstāts. Paralēlā slaloma kārtu var izvēlēties, tiklīdz tās starta secība ir fiksēta.',

  'demo.values.roundNote': 'Šajā kārtā aizpilda tikai tos mēģinājumus, kuriem vēl nekas nav ievadīts – visas pārējās vērtības paliek (kārtas pēc priekšsacīkstēm tiek fiksētas pa klasēm).',
  'demo.values.what': 'Ko aizpildīt',
  'demo.values.clearSelected': 'Dzēst izvēles vērtības',
  'demo.values.clearSelectedConfirm': 'Vai dzēst izvēles ievadītās vērtības? Visas pārējās vērtības paliek.',
  'demo.values.title': 'Parauga vērtības',
  'demo.values.intro': 'Aizpilda visus izvēlētā izvietojuma tiesnešu protokolus ar ticamām nejaušām vērtībām (laiki, bojas, sodi, diskvalifikācijas atbilstoši agrāko sacensību biežumam) – datu ievades un rezultātu izmēģināšanai.',
  'demo.values.timing': 'Hronometrāža',
  'demo.values.timing.stoppuhr': 'Hronometri (2–3 laiki)',
  'demo.values.timing.lichtschranke': 'Gaismas barjera (viens laiks)',
  'demo.values.runs': 'Mēģinājumi',
  'demo.values.runsUpTo': 'līdz {n}. mēģinājumam',
  'demo.values.fill': 'Ievietot parauga vērtības',
  'demo.values.confirm': 'Vai aizstāt šo mēģinājumu ievadītās vērtības ar parauga vērtībām?',
  'demo.values.clear': 'Dzēst visas ievadītās vērtības',
  'demo.values.clearConfirm': 'Vai tiešām dzēst visus ievadītos laikus, sodus un diskvalifikācijas?',
  'demo.values.count': 'Ievadītas {n} vērtības. | Ievadīta {n} vērtība. | Ievadītas {n} vērtības.',

  // „Besetzung“ = „norīkojumi“ (Zuteilung von Booten, Co-Piloten und Wettkampfrichtern); der Block der WKR-Einteilung
  // heißt „Tiesneši“ (glossar/lv.yaml race_official).
  'crew.title': 'Norīkojumi',
  'crew.intro': 'Ko rīkotājs nosaka šīm sacensībām: ar kuru laivu brauc katra klase, kurš brauc kā līdzbraucējs un kurš tiesnesis sēž pie kura saraksta.',
  'crew.status.empty': 'vēl nekas nav ievadīts',
  'crew.status': 'Laivas {boats} no {classes} · Līdzbraucēji {copilots} no {copilotClasses} · Tiesneši {judges}',
  'crew.classes.title': 'Laivas un līdzbraucēji',
  'crew.classes.hint': 'Katrai klasei laiva (piem., numurs, tips vai motors), līdzbraucējs un – ja kāds var aizvietot – līdzbraucēja aizvietotājs, katrs pēc vēlēšanās ar svaru. Laiva un līdzbraucēji tiek drukāti saraksta “Papildsvari” galvenē (Saraksti → Svaru saraksti → pontonam), abi līdzbraucēji viens zem otra, papildsvars iekavās aiz vārda – un tāpat pontona ierīcē digitālajā tiesnešu datu ievadē. Ar Enter pāriet uz nākamo lauku.',
  'crew.classes.coPilotRule': 'Noteikumi {rulebook} paredz līdzbraucēju šādās klasēs: {classes}.',
  'crew.boat': 'Laiva',
  'crew.coPilot': 'Līdzbraucējs',
  // {name} = Name der Klasse („Klase 3“) mit eigenem Nomen – darum ein Gedankenstrich statt eines Dativs.
  'crew.boatFor': 'Laiva – {name}',
  'crew.coPilotFor': 'Līdzbraucējs – {name}',
  // Ersatz-Co-Pilot und Gewichte (R11-07, 26.11.2026); „extra weight“ wie UIM 960 Pkt. 3.7 und die Liste „Extra weights“
  // – lettisch „papildsvars“ (glossar/lv.yaml extra_weight), Ersatz „aizvietotājs“ (substitute).
  'crew.coPilotSubstitute': 'Līdzbraucēja aizvietotājs',
  'crew.coPilotSubstituteFor': 'Līdzbraucēja aizvietotājs – {name}',
  'crew.weight': 'Svars',
  'crew.coPilotWeightFor': 'Līdzbraucēja svars – {name}',
  'crew.coPilotSubstituteWeightFor': 'Līdzbraucēja aizvietotāja svars – {name}',
  'crew.coPilot.ballast': '+{kg} kg papildsvars',
  'crew.coPilot.weightMissing': 'trūkst svara',
  // Prüfbefund 27.11.2026: Ein Gewicht ohne Namen zählt nicht für den Ausgleich (gelöschter Name = Person fällt weg).
  'crew.coPilot.nameMissing': 'tiek ņemts vērā tikai ar vārdu',
  'crew.coPilot.compensationClass':
    'Līdzbraucēju papildsvars katrā klasē: līdzbraucējs, kas ir vieglāks par savas klases smagāko līdzbraucēju, saņem starpību – noapaļotu tāpat kā braucējiem. Sarakstos tas ir norādīts iekavās aiz viņa vārda.',
  'crew.coPilot.compensationAll':
    'Līdzbraucēju papildsvars visās klasēs kopā: līdzbraucējs, kas ir vieglāks par smagāko līdzbraucēju to klašu vidū, kurās ir braucēji, saņem starpību – noapaļotu tāpat kā braucējiem. Sarakstos tas ir norādīts iekavās aiz viņa vārda.',
  'crew.coPilot.compensationChange': 'Mainīt: Iestatījumi → Vidējie svari',
  'crew.boatPlaceholder': 'piem., laiva 1',
  'crew.coPilotNone': 'nav paredzēts',
  'crew.sample.boats': 'Parauga laivas',
  'crew.sample.boatsTitle': 'Ievietot izdomātus laivu nosaukumus visām klasēm – izmēģināšanai',
  // Nach {n} der Dativ von „klase“: Einzahl bei 1, 21 …, sonst Plural (auch bei 10–20 – der Genitiv der Zahlform gilt nur
  // im Nominativ).
  'crew.sample.boatsConfirm': '{n} klasēm jau ir ievadītas laivas. Vai aizstāt ar izdomātiem nosaukumiem? | {n} klasei jau ir ievadīta laiva. Vai aizstāt ar izdomātu nosaukumu? | {n} klasēm jau ir ievadītas laivas. Vai aizstāt ar izdomātiem nosaukumiem?',
  'crew.sample.coPilots': 'Parauga līdzbraucēji',
  'crew.sample.coPilotsTitle': 'Ievietot izdomātus līdzbraucējus un līdzbraucēju aizvietotājus ar svaru klasēm, kurās noteikumi to paredz – izmēģināšanai',
  'crew.sample.coPilotsConfirm': '{n} klasēm jau ir ievadīti līdzbraucēji. Vai aizstāt ar izdomātiem vārdiem un svariem? | {n} klasei jau ir ievadīti līdzbraucēji. Vai aizstāt ar izdomātiem vārdiem un svariem? | {n} klasēm jau ir ievadīti līdzbraucēji. Vai aizstāt ar izdomātiem vārdiem un svariem?',
  'crew.sample.noCoPilots': 'Noteikumi nevienā klasē neparedz līdzbraucēju.',
  'crew.privacyNote': 'Laivas ir iekļautas arī veidnē. Līdzbraucēju vārdi un svari – tāpat kā tiesnešu vārdi – tiek glabāti tikai rezerves kopijā: veidnē nav personas datu. Sarakstos nekad nav redzams līdzbraucēja svars, tikai viņa papildsvars; tablo, skatītāju saraksts un ierīces no tā nesaņem neko.',
  // Dahinter folgt der Verweis „Sacensības → Norīkojumi“ (SettingsView.vue), darum „sadaļā“.
  'crew.moved': 'Kurš sēž pie kura saraksta (tiesneši), līdzbraucēji un laivas tiek iestatīti sadaļā',
} satisfies Record<keyof typeof de, string>
