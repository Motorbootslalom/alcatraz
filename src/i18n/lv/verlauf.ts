import type de from '../de/verlauf'

/** Lettisch zu de/verlauf.ts – genau dieselben Schlüssel. */
export default {
  // „Offline-Speicher“ = „bezsaistes krātuve“, „Fassung“ = „versija“, „Stand“ = „stāvoklis“, „Sicherung“ = „rezerves
  // kopija“, „Vorlage“ = „veidne“, „Verlauf“ = „vēsture“ (glossar/lv.yaml backup, template, history).
  'offline.title': 'Bez interneta',
  'offline.state.bereit': 'Gatavs darbam bezsaistē',
  'offline.state.vorbereiten': 'Tiek sagatavota bezsaistes krātuve …',
  'offline.state.nicht': 'Nav bezsaistes krātuves',
  'offline.state.datei': 'Viena faila versija – darbojas bez interneta',
  'offline.state.neu': 'Pieejama jauna versija',
  // {n} ohne Zahlform (auch Deutsch nur eine Form) – darum „failu skaits: {n}“ statt eines Nomens hinter der Zahl.
  'offline.about.bereit': 'Programma pilnībā atrodas šajā ierīcē (failu skaits: {n}, koda versija {commit}). Pārlādēšana, jauna cilne un pārlūkprogrammas restartēšana darbojas bez interneta – tajā pašā adresē un šajā pārlūkprogrammā.',
  'offline.about.vorbereiten': 'Programma tiek ielādēta šajā ierīcē. Lūdzu, saglabājiet savienojumu, līdz šeit parādās “Gatavs darbam bezsaistē”.',
  'offline.about.datei': 'Šī versija ir viens fails šajā ierīcē. Tai nav vajadzīgs ne internets, ne bezsaistes krātuve.',
  'offline.about.entwicklung': 'Izstrādes serveris neveido bezsaistes krātuvi.',
  'offline.about.browser': 'Šī pārlūkprogramma šeit nepiedāvā bezsaistes krātuvi (piemēram, privātajā logā vai bez https). Bez interneta lapu tad nevar pārlādēt. Risinājums: cita pārlūkprogramma vai viena faila versija.',
  'offline.about.fehler': 'Bezsaistes krātuvi neizdevās iestatīt vai pilnībā ielādēt. Lietotne darbojas, taču bez interneta to nevar pārlādēt. Risinājums: ar savienojumu “Mēģināt vēlreiz” vai pārlādēt lapu – vai izmantot viena faila versiju.',
  'offline.dataNote': 'Sacensību dati neatkarīgi no tā atrodas šajā pārlūkprogrammā.',
  'offline.update.text':
    'Ir gatava jauna Alcatraz versija. Kamēr ir ievadīti braucēji, paliek pašreizējā versija – arī pēc pārlādēšanas, pārlūkprogrammas vai datora restartēšanas –, līdz šeit vai galvenē tiek nospiests “Atjaunināt”.',
  // „Atjaunināt“ wie „Update“ in lettischen Oberflächen; Knopf hier und in der Kopfzeile gleich.
  'offline.update.take': 'Atjaunināt',
  'offline.update.button': 'Atjaunināt',
  'offline.update.busy': 'Atjaunina …',
  'offline.update.title': 'Ir gatava jauna versija ({fassung}). “Atjaunināt” saglabā stāvokli vēsturē, pārslēdz versiju un pārlādē šo logu. Dati paliek.',
  'offline.update.backupName': 'pirms atjaunināšanas uz {fassung}',
  'offline.update.note': '“Atjaunināt” vispirms saglabā stāvokli vēsturē (“pirms atjaunināšanas uz …”), pārslēdz versiju un pārlādē šo logu. Dati paliek.',
  'offline.update.empty': 'Ja nav braucēju, Alcatraz jaunu versiju pārņem pats, kad tiek atvērts. Citādi paliek pašreizējā versija, līdz kāds nospiež “Atjaunināt” – arī pēc pārlādēšanas un restartēšanas.',
  'offline.version.running': 'Darbojas: {fassung}',
  'offline.version.ready': 'Gatava: {fassung}',
  'offline.update.loading': 'Tiek lejupielādēta jauna versija …',
  'offline.replaced.text': 'Citā logā tika pārslēgts uz jaunu versiju. Šis logs vēl darbojas ar veco – lūdzu, pārlādējiet. Dati paliek.',
  'offline.replaced.reload': 'Pārlādēt',
  'offline.search': 'Meklēt jaunu versiju',
  'offline.retry': 'Mēģināt vēlreiz',
  'offline.search.laeuft': 'Meklē …',
  'offline.search.aktuell': 'Jaunas versijas nav.',
  'offline.search.laedt': 'Atrasta jauna versija, tā tiek lejupielādēta …',
  'offline.search.neu': 'Ir gatava jauna versija.',
  'offline.search.unvollstaendig': 'Atrasta jauna versija, bet to neizdevās pilnībā lejupielādēt – iespējams, tā šobrīd tiek publicēta. Paliek šī versija; lūdzu, meklējiet vēlreiz vēlāk.',
  'offline.search.fehlgeschlagen': 'Bezsaistes krātuvi atkal neizdevās iestatīt. Vai ir savienojums?',
  'offline.search.kein-netz': 'Nav savienojuma – paliek šī versija.',
  'offline.single': '↓ Lejupielādēt viena faila versiju',
  'offline.singleNote': 'Viens HTML fails, kas darbojas ar dubultklikšķi bez interneta – līdzņemšanai USB zibatmiņā. Tam ir sava datu krātuve: stāvokli uz to var pārnest tikai ar rezerves kopiju.',
  'offline.persist.title': 'Dati šajā pārlūkprogrammā',
  'offline.persist.ja': 'Pārlūkprogramma ir apsolījusi pati neizdzēst šīs lapas datus.',
  'offline.persist.nein': 'Pārlūkprogramma nav apsolījusi saglabāt šīs lapas datus: ja krātuvē pietrūkst vietas vai lapa ilgi nav apmeklēta, tā drīkst tos izdzēst.',
  'offline.persist.nicht-moeglich': 'Šajā pārlūkprogrammā nav iespējas apsolīt datu saglabāšanu.',
  'offline.persist.unbekannt': '…',
  'offline.persist.ask': 'Lūgt apsolījumu',
  'offline.persist.denied': 'Pārlūkprogramma atteica. Dažas pārlūkprogrammas piekrīt tikai tad, ja lapa tiek izmantota biežāk, saglabāta grāmatzīmēs vai instalēta kā lietotne.',
  // „beim nächsten Start“ meint das Öffnen der App, nicht den Start eines Starters – darum „startējot lietotni“.
  'offline.second.bereit': 'Katra izmaiņa tiek glabāta divās šīs pārlūkprogrammas krātuvēs. Ja pēc pēkšņa pārtraukuma vienā no tām trūkst pēdējās izmaiņas, nākamreiz, startējot lietotni, tiek izmantota jaunākā – ar paziņojumu. Pēdējie stāvokļi ir redzami sadaļā “Faili → Vēsture”.',
  'offline.second.nicht-verfuegbar': 'Otrā krātuve šajā pārlūkprogrammā nav pieejama: pēc pēkšņa pārtraukuma (avārija, izlādējies akumulators) var trūkt pēdējās minūtes ievadīto datu.',
  'offline.second.gestoert': 'Otrajā krātuvē pēdējo reizi neizdevās ierakstīt: pēc pēkšņa pārtraukuma var trūkt pēdējo ievadīto datu.',
  'offline.second.pruefen': '…',
  'offline.persist.backup': 'Īstā aizsardzība joprojām ir rezerves kopijas fails – pret pazaudētu vai bojātu ierīci un pret pārlūkprogrammas datu dzēšanu ar roku.',

  'files.title': 'Faili',
  'files.intro': 'Visi dati atrodas tikai šajā pārlūkprogrammā. To glabāšanai, nodošanai citiem vai nākamajām sacensībām ir trīs faili.',
  'files.download.sicherung': 'Rezerves kopija',
  'files.download.vorlage': 'Veidne',
  'files.download.starter': 'Braucēju dati',
  'files.about.sicherung': 'Viss par šīm sacensībām. Satur vārdus un dzimšanas datumus – lūdzu, glabājiet rūpīgi.',
  'files.about.vorlage': 'Tikai iestatījumi (noteikumi, izvietojums, savi izvietojumi, saraksti, saīsinājumi, maršruti, laivas) – bez braucējiem, nosaukuma, gada, tiesnešu vārdiem un līdzbraucēju vārdiem un svariem. Nākamajām sacensībām.',
  'files.about.starter': 'Tikai braucēji. Satur vārdus un dzimšanas datumus – lūdzu, glabājiet rūpīgi.',
  'files.upload': 'Ielādēt failu …',
  'files.uploadNote': 'Rezerves kopija, veidne vai braucēju dati – fails pats zina, kas tas ir. Pirms pārrakstīšanas tiek jautāts.',
  'files.invalid': 'Šis fails nav no Alcatraz vai ir bojāts.',
  // {time} hinter „saglabāta/saglabāti“ (gespeichert am), damit der Fall des Datums nicht sichtbar wird.
  'files.confirm.sicherung': 'Vai ielādēt rezerves kopiju, kas saglabāta {time}?\n\nViss stāvoklis šajā pārlūkprogrammā tiks aizstāts.',
  'files.confirm.vorlage': 'Vai ielādēt veidni, kas saglabāta {time}?\n\nIestatījumi tiks aizstāti. Braucēji, nosaukums, gads, tiesnešu sadalījums un līdzbraucēji paliek (laivas nāk no veidnes); savi izvietojumi arī paliek, veidnes izvietojumi tiek pievienoti. Logotipi nāk no veidnes; ja tai kādai pusei logotipa nav, paliek pašreizējais.',
  'files.confirm.starter': 'Vai ielādēt braucēju datus, kas saglabāti {time}?\n\nBraucēju saraksts tiks aizstāts. Iestatījumi paliek.',
  'files.done.sicherung': '✓ Rezerves kopija ielādēta.',
  'files.done.vorlage': '✓ Veidne ielādēta.',
  'files.done.starter': '✓ Braucēju dati ielādēti.',
  // Subjekt und Verb folgen der Zahl: one bei 1, 21 …, sonst Nominativ Plural (zero gleich other).
  'files.classErrors': 'Nekas nav importēts: failā {n} braucēji ir klasēs, kas neatbilst viņu dzimšanas gadam ({names}). Noteicošais ir sacensību gads ({year}). | Nekas nav importēts: failā {n} braucējs ir klasē, kas neatbilst dzimšanas gadam ({names}). Noteicošais ir sacensību gads ({year}). | Nekas nav importēts: failā {n} braucēji ir klasēs, kas neatbilst viņu dzimšanas gadam ({names}). Noteicošais ir sacensību gads ({year}).',

  'history.title': 'Vēsture',
  'history.intro':
    'Katra izmaiņa papildus tiek ierakstīta otrā šīs pārlūkprogrammas krātuvē. Tā glabā pēdējos stāvokļus: katru no tiem var atjaunot – pašreizējais netiek zaudēts, tas pats parādās vēsturē. Tā var droši kaut ko izmēģināt.',
  'history.privacy':
    'Vēsture satur vārdus un rezultātus. Tā atrodas tikai šajā ierīcē un nav iekļauta nevienā failā; “Atiestatīt visu” to arī izdzēš. Pret pazaudētu ierīci palīdz tikai rezerves kopija.',
  'history.state.pruefen': 'Tiek pārbaudīta otrā krātuve …',
  'history.state.nicht-verfuegbar':
    'Otrā krātuve un vēsture šajā pārlūkprogrammā nav pieejamas (piemēram, privātajā logā). Lietotne strādā kā līdz šim ar vienu krātuvi – jo svarīgāka ir rezerves kopija.',
  'history.state.gestoert':
    'Otrajā krātuvē pēdējo reizi neizdevās ierakstīt (pilna vai bloķēta). Lietotne turpina darbu ar pirmo krātuvi; nākamā izmaiņa mēģinās vēlreiz.',
  'history.keep.label': 'Pašreizējā stāvokļa nosaukums',
  'history.keep.placeholder': 'piem., pirms testa',
  // „Stand merken“ = „paturēt“ (behalten); gemerkte Stände heißen „paturētie stāvokļi“.
  'history.keep.button': 'Paturēt stāvokli',
  // {n} und {days} sind feste Grenzen (lib/verlauf.ts VERLAUF_GRENZEN: 100 Stände, 30 Tage) – „100 stāvokļu“ im Genitiv
  // der Menge, „par 30 dienām“ im Dativ Plural.
  'history.keep.note': 'Paturētie stāvokļi paliek, līdz tos izdzēš. Pārējos aizstāj jaunāki: ne vairāk kā {n} stāvokļu, ne vecāki par {days} dienām.',
  'history.keep.failed': 'Stāvokli neizdevās saglabāt.',
  'history.keep.done': '✓ Stāvoklis “{name}” paturēts.',
  'history.empty': 'Vēsturē vēl nav stāvokļu.',
  'history.current': 'pašreizējais stāvoklis',
  'history.kept': 'paturēts',
  'history.restore': 'Atjaunot',
  'history.delete': 'Dzēst',
  'history.deleteConfirm': 'Vai dzēst paturēto stāvokli “{name}”?',
  // „Stand vom {time}“ = „stāvoklis uz {time}“ (Stand zum Zeitpunkt, wie „stāvoklis uz 1. janvāri“).
  'history.confirm':
    'Vai atjaunot stāvokli uz {time}?\n\n{what}\n\nPašreizējais stāvoklis netiek zaudēts: tas paliek vēsturē, un to var atgūt no turienes.',
  'history.done': '✓ Stāvoklis uz {time} atjaunots. Iepriekšējais ir vēsturē.',
  'history.gone': 'Šī stāvokļa vairs nav vai to nevar nolasīt.',
  'history.changes': '{n} izmaiņu | {n} izmaiņa | {n} izmaiņas',
  'history.more': 'Rādīt vecākus ({n})',
  'history.size': '{kb} kB',
  'history.what.eingabe': 'Datu ievade',
  'history.what.eingabenGeloescht': 'Visas ievadītās vērtības izdzēstas',
  'history.what.eingabenTeilGeloescht': 'Ievadītās vērtības izdzēstas (izvēle)',
  'history.what.beispielwerte': 'Ievietotas parauga vērtības',
  'history.what.beispielBesetzung': 'Ievietoti parauga tiesneši',
  'history.what.beispielGewichte': 'Ievietoti parauga svari',
  'history.what.beispielBoote': 'Ievietotas parauga laivas',
  'history.what.beispielCoPiloten': 'Ievietoti parauga līdzbraucēji',
  // Partizip und Nomen folgen der Zahl: one bei 1, 21 …, sonst Nominativ Plural (zero gleich other); in Klammern als
  // reine Zählangabe wie app.starters (zero Genitiv Plural).
  'history.what.import': 'Importēti {n} braucēji | Importēts {n} braucējs | Importēti {n} braucēji',
  'history.what.starterNeu': 'Pievienoti {n} braucēji | Pievienots {n} braucējs | Pievienoti {n} braucēji',
  'history.what.beispielStarter': 'Izveidots parauga braucēju sastāvs ({n} braucēju) | Izveidots parauga braucēju sastāvs ({n} braucējs) | Izveidots parauga braucēju sastāvs ({n} braucēji)',
  'history.what.starter': 'Braucēji mainīti',
  // {class} = „Klase 3“ bringt sein Nomen mit – darum hinter einem Doppelpunkt (glossar/lv.yaml stil.probebilder (4)).
  'history.what.klasseGewechselt': 'Braucējs pārvietots: {class}',
  'history.what.reihenfolge': 'Secība mainīta ({class})',
  'history.what.reihenfolgeAlle': 'Mainīta visu klašu secība',
  'history.what.starterGeloescht': 'Braucēji noņemti',
  'history.what.starterAbgemeldet': 'Braucējs ievadīts kā nestartējis',
  // „atcelt izstāšanos“ = Abmeldung zurücknehmen (glossar/lv.yaml withdraw).
  'history.what.starterAngemeldet': 'Atcelta braucēja izstāšanās',
  'history.what.gewicht': 'Ievadīts svars',
  'history.what.coPilotGewicht': 'Ievadīts līdzbraucēja svars',
  'history.what.aufbau': 'Mainīts izvietojums',
  'history.what.regelwerk': 'Mainīti noteikumi',
  'history.what.veranstaltung': 'Mainīti sacensību dati',
  'history.what.parcours': 'Mainīti maršruti',
  'history.what.besetzung': 'Mainīti norīkojumi',
  'history.what.mannschaft': 'Mainīts komandu vērtējums',
  'history.what.einstellung': 'Mainīti iestatījumi',
  'history.what.sicherung': 'Ielādēta rezerves kopija',
  'history.what.vorlage': 'Ielādēta veidne',
  'history.what.prototyp': 'Pārņemts stāvoklis no mijkārtojuma prototipa',
  'history.what.geladen': 'Stāvoklis ielādēts',
  'history.what.verlauf': 'Atjaunots stāvoklis uz {time}',
  'history.what.verlaufName': 'Atjaunots stāvoklis “{name}” ({time})',
  'history.what.zurueckgesetzt': 'Viss atiestatīts',
  'history.what.start': 'Stāvoklis atverot',
  'history.what.abbruch': 'Atjaunots pēc pārtraukuma (stāvoklis uz {time})',
  'history.what.verdraengt': 'Vecāks stāvoklis, ko aizstāja atjaunošana pēc pārtraukuma',
  'history.what.gemerkt': 'Paturēts stāvoklis',
  // {round} = Name der Runde (parallel.round.*, verschiedene Geschlechter und Zahlen: „Priekšsacīkstes“ nur Plural) –
  // darum „kārta“ (heat) davor und der Name hinter einem Gedankenstrich.
  'history.what.rundeFest': 'Paralēlais slaloms: fiksēta kārta – {round} ({class})',
  'history.what.rundeGeloest': 'Paralēlais slaloms: dzēsta kārta – {round} ({class})',
  'history.what.druckGeloest': 'Paralēlais slaloms: atbrīvota drukas fiksācija – {round}',
  // Nach {n} der Dativ von „klase“: Einzahl bei 1, 21 …, sonst Plural (zero gleich other).
  'history.what.rundenFestAlle': 'Paralēlais slaloms: nākamā kārta fiksēta {n} klasēm | Paralēlais slaloms: nākamā kārta fiksēta {n} klasei | Paralēlais slaloms: nākamā kārta fiksēta {n} klasēm',
  'history.what.nichtWerten': 'Mainīts “Nevērtēt disciplīnu”',
  'history.what.eingabeGeraet': 'Vērtības no ierīces “{device}” ({list})',
  'history.what.rueckfrage': 'Izlemts tiesneša ierīces jautājums',
  'history.what.vorschlag': 'Izlemts tiesneša ierīces ieteikums',
  'history.what.wkrListe': 'Mainīts saraksta {list} ievades veids',
  'history.what.wkrAbschluss': 'Mainīta saraksta {list} noslēgšana',
  'history.what.wkrPapierAb': 'Saraksts {list} no kāda starta pārslēgts uz papīru',
  // R11-11 (26.11.2026): Wiederholung nach Ausfall – Startnummer, Klasse und Lauf hängt VerlaufPanel an (27.11.2026).
  // „atkārtojums“, nie „papildbrauciens“ (= re-run; glossar/lv.yaml repeat).
  'history.what.wiederholungAusfall': 'Atkārtojums pēc atteices – vērtības atmestas:',
  'history.what.wiederholungAufgehoben': 'Tomēr bez atkārtojuma – vērtības atgūtas:',

  'backup.reset': 'Atiestatīt visu',
  'backup.resetConfirm':
    'Vai dzēst visus šo sacensību braucējus un iestatījumus?\n\nTiks izdzēsta arī vēsture šajā pārlūkprogrammā – ar visiem paturētajiem stāvokļiem. To var atsaukt tikai ar rezerves kopiju.',
  // {n} ohne Zahlform (auch Deutsch nur eine Form) – darum „braucēju skaits: {n}“.
  'backup.legacy.text':
    'Šajā pārlūkprogrammā vēl ir stāvoklis no mijkārtojuma prototipa (braucēju skaits: {n}).',
  'backup.legacy.button': 'Pārņemt stāvokli',
  'backup.legacy.confirm':
    'Vai pārņemt stāvokli no mijkārtojuma prototipa?\n\nPašreizējais stāvoklis Alcatraz tiks aizstāts.',
} satisfies Record<keyof typeof de, string>
