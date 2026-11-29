import type de from '../de/erfassung'

/**
 * Litauisch zu de/erfassung.ts – genau dieselben Schlüssel.
 *
 * Paket P3 (Plan Sprachen 28.11.2026, §5.2), Begriffe nach glossar/lt.yaml: Erfassung = „duomenų įvedimas“ (Reiter
 * „Įvedimas“), erfassen/abtippen = „įvesti“, Bogen und Liste des Aufbaus = „protokolas“, Blattstapel = „protokolų
 * krūva“, Aufbau = „išdėstymas“, Laufzettel = „kontrolinis lapas“, Parcours = „distancija“, Racecourse = „trasa“,
 * Steg = „lieptas“, Vorsteg = „laukimo zona“, Stoppuhr = „chronometras“, Lichtschranke = „šviesos barjeras“ (wie
 * veranstaltung.ts), Wiederholung nach Ausfall = „pakartojimas po gedimo“ (wie betrieb.ts; nie „persirungimas“ – das
 * ist der Re-run des Parallelslaloms), Rückfrage = „klausimas“ (wie betrieb.wkr.*). Förmliche Anrede (jūs) auch dort,
 * wo de/ duzt (capture.wkr.ersetzen.text). Zahlen ohne Zahlform stehen hinter Doppelpunkt („protokolų: {sheets}“) oder
 * nach „iš“ („{done} iš {total}“), damit der Fall nicht an der Zahl hängt; Zahlformen one | few | other. Zeiten mit
 * Komma wie SPRACHDATEN.lt.dezimal.
 */
export default {
  'capture.title': 'Duomenų įvedimas',
  'capture.hint': 'Po bandymo įveskite užpildytus teisėjų protokolus: pasirinkite distanciją, klasę, bandymą ir protokolą – protokolas parodomas su tomis pačiomis eilutėmis ir stulpeliais kaip popieriuje. „visi vienas po kitu“ parodo visą vieno kontrolinio lapo protokolų krūvą. Kiekvienas įrašas iš karto išsaugomas.',
  'capture.empty': 'Vairuotojų dar nėra. Be vairuotojų nėra ką įvesti.',
  'capture.noSheets': 'Protokolų dar nėra: nė viena klasė su vairuotojais neplaukia jokioje distancijoje arba išdėstymas neturi jai protokolo. Distancijų klasės nustatomos skiltyje',
  'capture.numbersNote': 'Įrašai priklauso vairuotojui, ne numeriui – įvesti vis tiek galima. Kad eilutes būtų galima rasti, ištaisykite numerius skiltyje „Vairuotojai“.',
  'capture.overview': 'Šio bandymo protokolai',
  'capture.sum': 'Šis klasės bandymas: įvesta eilučių {done} iš {total}, protokolų: {sheets}.',
  'capture.next': 'Kitas protokolas',
  // „vienas po kitu“ = untereinander (räumlich); „vienas po kito“ hieße nacheinander.
  'capture.allStacked': 'visi vienas po kitu',
  'capture.sumHeat': 'Ši trasa: įvesta eilučių {done} iš {total}, protokolų: {sheets}.',
  'capture.sumStack': 'Ši protokolų krūva: įvesta eilučių {done} iš {total}, protokolų: {sheets}.',
  'capture.nextOpen': 'Kitas neužbaigtas protokolas',
  'capture.jump': 'Pereiti prie šios krūvos protokolų',
  'capture.results': 'Rezultatai skaičiuojami įvedant ir yra skiltyje',
  'capture.parallel':
    'Lygiagretusis slalomas įvedamas čia (viršuje pasirinkite rungtį, po ja – etapą). Pusfinalis, mažasis finalas, finalas ir persirungimas atsiranda, kai tik jie klasei užfiksuojami (Kaitaliojimas → Lygiagretusis slalomas); rezultatai – skiltyje „Sąrašai → Rezultatai → Lygiagretusis slalomas“.',
  'capture.discipline': 'Rungtis',
  'capture.progress': 'įvesta {done} iš {total}',
  // Akkusativ nach „patikrinti“: eilutę (one), eilutes (few), bei other der Genitiv Mehrzahl eilučių.
  'capture.flagged': 'patikrinti {n} eilutę | patikrinti {n} eilutes | patikrinti {n} eilučių',
  'capture.doneTitle': 'Eilutė įvesta',
  'capture.doneFor': '{nr}: įvesta',
  // „fehlerfrei“ = „be baudų“ wie der Knopf des WKR-Geräts (wkr.geraet.fehlerfrei „Be baudų ✓“).
  'capture.confirmEmpty': 'Patvirtinti {n} tuščią eilutę kaip be baudų | Patvirtinti {n} tuščias eilutes kaip be baudų | Patvirtinti {n} tuščių eilučių kaip be baudų',
  'capture.keys': 'Klaviatūra: Tab – į kitą lauką, Enter ir ↑ ↓ – stulpelyje, ← → – lauko krašte.',
  'capture.timeFormat': 'Laikai: „83,45“ – sekundės, „1,2345“ arba „1:23,45“ – 1:23,45; tinka taškas arba kablelis, kaip rodo chronometras.',
  // „Diskv.“ = Spaltenkopf der Bögen (config/i18n/lt.yaml „Disq.“), das x bleibt (Code).
  'capture.notStarted': 'Nestartavo: x stulpelyje „Diskv.“ liepto arba laukimo zonos protokole – tada eilutė užbrūkšniuojama visuose to bandymo protokoluose. Kas dar plauks, tam eilutę palikite tuščią.',
  'capture.legend': 'Šio protokolo baudos ir diskvalifikacijos',
  'capture.dropped': '{nr}, {column}: „{entries}“ šiame protokole nėra, todėl neperimta.',
  'capture.hint.zeitFehlt': 'Trūksta laiko, nors kituose protokoluose šis bandymas jau įvestas.',
  'capture.hint.zeitEinzeln': 'Įvestas tik vieno chronometro laikas.',
  'capture.hint.zeitSpanne': 'Chronometrų laikai skiriasi daugiau nei viena sekunde.',
  'capture.hint.zeitBereich': 'Laikas trumpesnis nei 20 sekundžių arba ilgesnis nei 10 minučių – įvedimo klaida?',
  'capture.hint.bojePunkte': 'Plūdurų taškai nėra 5 kartotinis arba viršija 30.',
  // Höchstzahl je Code (Nutzer 24.11.2026, WKR_ANNAHMEN CM6): nur ein Hinweis, die Zelle bleibt, wie sie ist.
  'capture.hint.codeZuOft': 'Kodas {code} įvestas daugiau nei {n}× – tiek kartų per vieną bandymą jis negali pasitaikyti. Įvedimo klaida?',
  // „Versuch“ ist hier der neue Anlauf an EINEM Element („2nd and 3rd attempt each element“) – Glossar attempt: dasselbe
  // Wort „bandymas“.
  'capture.hint.codeDanach': 'Kodas {code} įvestas daugiau nei {n}× – kitas bandymas yra diskvalifikacija. Diskv. {disq}?',
  // „Bandymai iš eilės“ = Name der Einstellung (wertung.ts scoring.consecutive).
  'capture.hint.versucheAbweichend': 'Ši eilutė galioja kiekvienam bandymui, tačiau vėlesniame bandyme čia įrašyta kas kita (iš laiko prieš „Bandymai iš eilės“). Skaičiuojama abu – kitas įrašas šioje eilutėje suvienodina visus bandymus; jei jis ištrintų X, pirmiau paklausiama. „Patvirtinti tuščias eilutes“ šios eilutės neliečia.',
  'capture.overwriteX.heading': 'Ištrinti X „{dns}“?',
  'capture.overwriteX.text': 'Vairuotojo {nr} eilutė galioja kiekvienam bandymui. Tačiau vėlesnis bandymas šiame protokole turi X („{dns}“), kurio eilutė nerodo, – jis liko iš laiko prieš „Bandymai iš eilės“. Įrašas suvienodintų visus bandymus; tada X būtų ištrintas.',
  'capture.overwriteX.keep': 'Palikti X',
  'capture.overwriteX.confirm': 'Vis tiek įvesti',
  // W2.3 (21.11.2026): digitale WKR-Erfassung in der Tabelle – ◆ Wert vom Gerät, „Papier ansehen“, Rückfrage, Vorrang 3.
  'capture.wkr.vomGeraet': 'Reikšmė iš įrenginio',
  'capture.wkr.raute': 'Reikšmė iš įrenginio: {liste} · {geraet} · {zeit}',
  'capture.wkr.xGeraet': 'X „{dns}“ gautas iš įrenginio',
  'capture.wkr.papier': 'Patikrinti popierių: šiam startui trūksta eilutės iš įrenginio arba ji vėluoja – patikrinkite popierinį protokolą.',
  // R11-11 (26.11.2026): Wiederholung nach Ausfall – auf Papier ist die erste Zeile gestrichen. Nicht „re-run“
  // (27.11.2026): das ist die Runde des Parallelslaloms (Regel 960, Pkt. 5.2.6) – darum „pakartojimas“, nie
  // „persirungimas“ (Glossar repeat/re_run).
  'capture.wiederholung': 'Pakartojimas po gedimo – įveskite pakartojimo reikšmes (protokole – tuščioje eilutėje; išbraukta eilutė negalioja).',
  'capture.wkr.papierZelle': 'Patikrinti popierių: čia trūksta dalies iš įrenginio – patikrinkite popierinį protokolą.',
  'capture.wkr.rueckfrage': 'Neišspręstas klausimas dėl reikšmės iš įrenginio – sprendžiama skiltyje Eiga → Teisėjai.',
  'capture.wkr.kopf': '{n} eilutė: patikrinti popierių | {n} eilutės: patikrinti popierių | {n} eilučių: patikrinti popierių',
  'capture.wkr.rueckfragen': '{n} neišspręstas įrenginio klausimas: | {n} neišspręsti įrenginių klausimai: | {n} neišspręstų įrenginių klausimų:',
  'capture.wkr.ersetzen.heading': 'Pakeisti reikšmę iš įrenginio?',
  'capture.wkr.ersetzen.text': '{nr} – {feld}: čia yra reikšmė iš įrenginio ({geraet}, {zeit}: {wert}). Pakeisti? Atsakymas galioja, kol neišeisite iš lauko.',
  'capture.wkr.ersetzen.leer': 'tuščia',
  'capture.wkr.ersetzen.keep': 'Palikti',
  'capture.wkr.ersetzen.confirm': 'Pakeisti',

  // „{n} iš šių vairuotojų“ beugt nicht nach der Zahl – alle drei Formen gleich (de/en ebenso zwei gleiche).
  'entries.loss': '\n\nDėmesio: {n} iš šių vairuotojų jau turi įvestų laikų arba baudų. Jie bus prarasti. | \n\nDėmesio: {n} iš šių vairuotojų jau turi įvestų laikų arba baudų. Jie bus prarasti. | \n\nDėmesio: {n} iš šių vairuotojų jau turi įvestų laikų arba baudų. Jie bus prarasti.',
  'entries.lossImport': '\n\nDėmesio: {n} vairuotojas, kuriam jau įvesti laikai arba baudos, nebėra įtrauktas į naują sąrašą (arba yra kitoje klasėje). Jo įvestos reikšmės bus prarastos. | \n\nDėmesio: {n} vairuotojai, kuriems jau įvesti laikai arba baudos, nebėra įtraukti į naują sąrašą (arba yra kitoje klasėje). Jų įvestos reikšmės bus prarastos. | \n\nDėmesio: {n} vairuotojų, kuriems jau įvesti laikai arba baudos, nebėra įtraukta į naują sąrašą (arba yra kitoje klasėje). Jų įvestos reikšmės bus prarastos.',
  'entries.replaceConfirm': 'Pakeisti vairuotojų sąrašą?',
  'entries.setupConfirm': 'Reikšmės jau įvestos. Kitas išdėstymas turi kitus protokolus ir tas pačias reikšmes gali vertinti kitaip – pavyzdžiui, pirmasis laikas tada laikomas šviesos barjero, o ne chronometro laiku, o reikšmės iš protokolų, kurių ten nėra, nebematomos.\n\nVis tiek pakeisti išdėstymą?',
  // Die Zahlform wählt {cells} (EingabenHinweis.vue: tn(…, zellen.length)); {n} Starter steht hinter dem Doppelpunkt.
  'entries.hidden': 'Išsaugota {cells} įvesta reikšmė (vairuotojų: {n}), kurios neberodo joks protokolas – pavyzdžiui, pakeitus išdėstymą ar klasę arba sumažinus bandymų skaičių. Jei tai laikas ar diskvalifikacija, ji vis dar gali būti įskaitoma vertinant. | Išsaugotos {cells} įvestos reikšmės (vairuotojų: {n}), kurių neberodo joks protokolas – pavyzdžiui, pakeitus išdėstymą ar klasę arba sumažinus bandymų skaičių. Tarp jų esantys laikai ir diskvalifikacijos vis dar gali būti įskaitomi vertinant. | Išsaugota {cells} įvestų reikšmių (vairuotojų: {n}), kurių neberodo joks protokolas – pavyzdžiui, pakeitus išdėstymą ar klasę arba sumažinus bandymų skaičių. Tarp jų esantys laikai ir diskvalifikacijos vis dar gali būti įskaitomi vertinant.',
  'entries.hidden.remove': 'Pašalinti šias reikšmes',
  'entries.hidden.confirm': 'Visam laikui pašalinti nebematomas reikšmes (iš viso: {n})? Tai, ką rodo protokolai, lieka.',
  'entries.hidden.details': 'Išsamiau',
  'entries.hidden.explain': '{n} iš šių reikšmių vis dar įskaitoma į rezultatus, nors jos nerodo joks protokolas. Patikrinkite, ar ji teisinga, – arba pašalinkite. | {n} iš šių reikšmių vis dar įskaitomos į rezultatus, nors jų nerodo joks protokolas. Patikrinkite, ar jos teisingos, – arba pašalinkite. | {n} iš šių reikšmių vis dar įskaitoma į rezultatus, nors jų nerodo joks protokolas. Patikrinkite, ar jos teisingos, – arba pašalinkite.',
  'entries.hidden.explainNone': 'Nė viena iš šių reikšmių neįskaitoma į rezultatus; jos tik išsaugotos ir yra kiekvienoje atsarginėje kopijoje.',
  'entries.hidden.noRun': 'be bandymo',
  'entries.hidden.done': 'Varnelė „Eilutė įvesta“',
  'entries.hidden.noStarter': 'Vairuotojas, kurio nebėra',
  'entries.hidden.field': 'Laukas',
  'entries.hidden.value': 'Išsaugota reikšmė',
  'entries.hidden.scoring': 'Rezultatai',
  'entries.hidden.reason': 'Kodėl nebematoma',
  'entries.hidden.counts': 'įskaitoma',
  'entries.hidden.stored': 'tik išsaugota',
  'entries.hidden.values': '{n} reikšmė | {n} reikšmės | {n} reikšmių',
  'entries.hidden.countsN': '{n} įskaitoma | {n} įskaitomos | {n} įskaitoma',
  'entries.hidden.reason.disziplin': 'Reikšmė priklauso rungčiai „{discipline}“, o ne dabartinio išdėstymo rungčiai.',
  'entries.hidden.reason.lauf': 'Bandymas viršija nustatytą bandymų skaičių ({runs}).',
  'entries.hidden.reason.starter': 'Vairuotojo nebėra.',
  'entries.hidden.unknownField': 'nežinomas laukas (raktas „{id}“)',
  'entries.hidden.reason.klasseFehlt': 'Pasirinktose taisyklėse vairuotojo klasės nėra.',
  'entries.hidden.reason.klasse': 'Vairuotojo klasė šio lauko neturi – pavyzdžiui, todėl, kad vairuotojas perėjo į kitą klasę.',
  'entries.hidden.reason.abgewaehlt': 'Protokolas nepasirinktas arba sujungtas su kitu.',
  'entries.hidden.reason.aufbau': 'Dabartinis išdėstymas šio protokolo neturi.',
  'entries.hidden.reason.unbekannt': 'Laukas nėra jokiame pasirinktų taisyklių protokole.',

  'scan.label': 'Nuskaityti protokolą',
  'scan.placeholder': 'Nuskaitykite QR kodą arba įveskite kodą, tada Enter',
  'scan.go': 'Atidaryti',
  'scan.hint': 'Kiekviename protokole ir kiekviename kontroliniame lape yra QR kodas. Rankinis skaitytuvas veikia bet kuriame rodinyje, net nespustelėjus šio lauko: protokolo kodas perkelia į tą protokolą, kontrolinio lapo kodas parodo visus jo krūvos protokolus vieną po kitu. Užveskite pelę ant QR kodo, kad pamatytumėte jo kodą tekstu.',
  'scan.close': 'Uždaryti',
  'scan.notRecognised': 'Kodas neatpažintas:',
  'scan.changed': 'Nuo spausdinimo protokolai sugrupuoti kitaip – rodomas protokolas, kuriame klasė yra dabar. Įrašai priklauso vairuotojui ir patenka į reikiamą vietą.',
  'scan.empty': '(tuščia)',
  // Glossar page: „2 psl.“ (wie listen.ts runsheet.pageN).
  'scan.page': '{n} psl.',
  'scan.error.leer': 'Kodas neįvestas.',
  'scan.error.fremd': 'Tai ne šios programos kodas (jis neprasideda ALC1 arba ALC2).',
  'scan.error.prototyp': 'Šis protokolas yra iš baudų taškų prototipo (kodas FP…) ir nepriklauso šioms varžyboms.',
  'scan.error.fassung': 'Kodas yra formato, kurio ši Alcatraz versija nežino.',
  'scan.error.kaputt': 'Kodas neišsamus arba pažeistas.',
  'scan.error.muster': 'Tai pavyzdinės peržiūros kodas, o ne išspausdinto protokolo.',
  'scan.error.veranstaltung': 'Šis protokolas priklauso kitoms varžyboms (kodas {code}, čia {own}).',
  'scan.error.regelwerk': 'Išspausdinta su taisyklėmis {printed}, dabar nustatytos {current}. Stulpeliai neatitinka protokolo.',
  'scan.error.aufbau': 'Išspausdinta su išdėstymu {printed}, dabar nustatytas {current}. Sąrašai neatitinka protokolo.',
  'scan.error.parcours': 'Šio protokolo distancijos ({code}) šiose varžybose nėra (nebėra).',
  'scan.error.klasse': 'Klasė „{code}“ nežinoma.',
  'scan.error.lauf': 'Bandymo {code} čia nėra (bandymų skaičius: {runs}).',
  'scan.error.liste': 'Sąrašo „{code}“ dabartiniame išdėstyme nėra.',
  'scan.error.runde': 'Lygiagrečiojo slalomo etapui „{code}“ čia nėra (nebėra) užfiksuotos starto tvarkos.',
  'scan.error.racecourse': 'Trasos „{code}“ nėra (yra tik A ir B).',
  'scan.error.bogen': 'Šioje distancijoje nėra (nebėra) protokolo, skirto: {printed}.',
} satisfies Record<keyof typeof de, string>
