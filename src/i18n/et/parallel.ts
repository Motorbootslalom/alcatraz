import type de from '../de/parallel'

/** Estnisch zu de/parallel.ts – genau dieselben Schlüssel. */
export default {
  'parallel.title': 'Paralleelslaalom',
  // „Dummy“ bleibt (unübersetzt wie „Dolphin“); im Satz „Dummy-sõitja“, allein (Liste, Bogen) „Dummy“ – Glossar et.
  // „Außer Wertung“ = „arvestusest väljas“ (Glossar not_scored), nie „arvestuseta“.
  'parallel.hint':
    'Kaks paralleelset trassi (A ja B). Igas stardis sõidavad kaks sama klassi sõitjat aja peale teineteise vastu (reegel 960, p 4.4). Sõidetakse kuni klassini 5. Paarid moodustatakse igas klassis stardijärjekorra järgi; kui klassis on paaritu arv sõitjaid, sõidab viimasega koos Dummy-sõitja (arvestusest väljas) – või ilma range klassieralduseta järgmise klassi esimene sõitja samas paaditüübis (seda juhtu reeglid ei käsitle). Iga paar sõidab kaks korda: varasem start on 1. katse, 2. katses vahetatakse trassid ja paadid. Paaditüübid vahelduvad – plokk koosneb neljast sõitjast.',
  'parallel.strict': 'Range klassieraldus (ainult sama klassi paarid)',
  'parallel.strictTitle':
    'Sees (vaikimisi, reegel 960 p 4.4): paarid ainult ühe klassi sees, üks Dummy-sõitja iga paaritu sõitjate arvuga klassi kohta. Väljas: sellise klassi ülejäänud sõitja sõidab järgmise klassi esimese sõitja vastu samas paaditüübis; Dummy-sõitja on ainult siis, kui paaditüübil on paaritu arv sõitjaid.',
  'parallel.orderByStartNr': 'Klassid nende väikseima stardinumbri järjekorras',
  'parallel.orderByStartNrTitle':
    'Järjestab paaditüübi klassid nende väikseima stardinumbri järgi kindla järjekorra asemel – nt kui manööverdamine algab klassiga 3. Klassid jäävad kokku. Mõeldud klassikaliste stardinumbrite jaoks (1, 2, 3 …): klassipõhiste numbrite puhul (E01, 101 …) sorditakse numbrid enne tähti, nii et Dolphin sõidaks siis pärast klasse 1 kuni 3.',
  // Rundennamen stehen auch auf den WKR-Bögen (config/sprache.ts bogenTexte, A-11). Re-run = „lisasõit“, Vorlauf =
  // „eelvoor“ (Glossar et); „kordussõit“ ist die Wiederholung nach Ausfall (repeat), nicht dieser Re-run.
  'parallel.round.pre': 'Eelvoor',
  'parallel.round.semi': 'Poolfinaal',
  'parallel.round.small': 'Väikefinaal',
  'parallel.round.final': 'Finaal',
  'parallel.round.rerun': 'Lisasõit',
  'parallel.round.rerunOf': '{round} – lisasõit',
  'parallel.round.rerunOfN': '{round} – {n}. lisasõit',
  'parallel.startlist.title': 'Stardijärjekord',
  'parallel.startlist.start': 'Start',
  'parallel.startlist.cancelled': 'jääb ära',
  'parallel.rounds.title': 'Poolfinaal, väikefinaal, finaal ja lisasõit',
  'parallel.rounds.hint':
    'Iga klassi kohta (reegel 960, p 4.4): eelvooru neli paremat sõitjat sõidavad poolfinaali, paarid stardinumbri järgi; kõik neli seatakse koos paremusjärjestusse mõlema katse aegade summa järgi. 1. ja 2. sõidavad finaali, 3. ja 4. väikefinaali (3. ja 4. koht) – kaks eraldi vooru, kummalgi oma stardijärjekord, protokollid, saatelehed ja tulemused; väikefinaal sõidetakse esimesena. Kui seal, kus järgmise vooru moodustamiseks on vaja otsust, jääb võrdne tulemus, sõidavad asjaomased sõitjad mõlemad katsed lisasõidus uuesti (p 5.2.6). Iga voor lukustatakse iga klassi jaoks käsitsi niipea, kui eelmine voor on täielikult sisestatud – siis on olemas selle protokollid, saatelehed ja sisestus. Pärast poolfinaali on korraga järjekorras väikefinaal ja finaal, kummalgi oma nupp.',
  'parallel.rounds.assumptions':
    'Eeldused, mida reegel 960 ei reguleeri (korraldus): kui eelvoorus on 3 arvestatud sõitjat, sõidetakse poolfinaal Dummy-sõitjaga ja kolmas on siis 3. kohal, väikefinaal jääb selle klassi jaoks ära; kui arvestatud sõitjaid on 2, sõidetakse kohe finaal; kui arvestatud sõitjaid on 1, kehtib eelvooru 1. koht. Poolfinaalis, väikefinaalis või finaalis diskvalifitseeritud sõitja paigutatakse vooru paremusjärjestuses viimaseks (poolfinaal: 4. koht, väikefinaal: 4. koht, finaal: 2. koht) ja ta säilitab selle koha punktid; kaks diskvalifitseeritud sõitjat jagavad kohta. Sama kehtib lisasõidus (eelvooru puhul kasutaja otsusel): see otsustab ainult võrdsete tulemustega sõitjate järjestuse, selles diskvalifitseeritud sõitja paigutatakse grupi tagumisele kohale. Väiksem stardinumber alustab trassil A; väikefinaal sõidetakse enne finaali.',
  // Nur, solange PARALLEL_ANNAHMEN.finalsZusammen gilt (21.11.2026): sonst stimmte der Satz nicht.
  'parallel.rounds.assumptionFinals': '„Kõik klassid edasi“ lukustab pärast poolfinaali väikefinaali ja finaali koos (mõlemad tulenevad samast poolfinaalist).',
  'parallel.rounds.none': 'Eelvooru järgsed voorud on olemas alles siis, kui eelvooru stardijärjekord on lukustatud („Lukusta põimimine“).',
  'parallel.rounds.state.leer': 'lukustatud, midagi pole veel sisestatud',
  'parallel.rounds.state.laeuft': 'sisestamisel',
  'parallel.rounds.state.fertig': 'täielik',
  'parallel.rounds.staleShort': 'ei vasta enam eelmistele tulemustele',
  // In den Hinweisen der Listen und der Druckdatei: Solange der Plan nicht passt, gibt es kein Gesamtergebnis.
  'parallel.rounds.staleHint': 'stardijärjekord ei vasta enam eelmistele tulemustele: kustutage ja lukustage uuesti',
  'parallel.rounds.stale':
    'Selle klassi lukustatud stardijärjekord ei vasta enam eelmise vooru tulemustele (näiteks pärast protesti või parandatud sisestust). See jääb, nagu see prinditi, ega muutu automaatselt. Et see uuesti koostada: kustutage voor ja lukustage see uuesti – seejärel printige vooru protokollid uuesti. Seni pole klassil paralleelslaalomi koondtulemust ega individuaalarvestust.',
  // „Qualified“ steht in Anführung, wo die Oberfläche auf die (unter UIM englische) Wertungsliste zeigt (SP-01).
  'parallel.rounds.rerun':
    'Võrdne tulemus sõitjate {numbers} vahel seal, kus järgmise vooru moodustamiseks on vaja otsust – ka parem üksikkatse neid ei erista. Nad peavad mõlemad katsed lisasõidus uuesti sõitma; pärast seda arvestatakse ainult lisasõidu aega (reegel 960, p 5.2.6). Seni ei ole vooru tulemustes kedagi märgitud kvalifitseerunuks („Qualified“), poolfinaalis kedagi finaali; eelvoorus on võrdsete tulemustega sõitjate taga olevatel kohtadel juba oma UIM-punktid – lisasõidus diskvalifitseeritud sõitja paigutatakse grupi tagumisele kohale.',
  'parallel.rounds.next': 'Järgmisena: {round} – {pairs}',
  'parallel.rounds.fix': 'Lukusta {round}',
  // „Alle Klassen weiter“ (Wunsch des Nutzers vom 19.11.2026): die nächste Runde aller Klassen in einem Schritt.
  'parallel.rounds.all': 'Kõik klassid edasi: lukusta {rounds}',
  'parallel.rounds.allHint': 'Lukustab järgmise vooru ühe sammuga järgmistele klassidele: {classes}. Voor sõidetakse põimitult nagu eelvoor: väikesed ja suured paadid vahelduvad.',
  // Zusatz zu allHint, nur wenn „Alle Klassen weiter“ gerade beide Finals einer Klasse festschreibt (21.11.2026).
  'parallel.rounds.allFinals': 'Pärast poolfinaali väikefinaal ja finaal koos.',
  'parallel.rounds.allStay': 'Jäävad praegu paigale: {classes}',
  'parallel.rounds.stay.laeuft': '{class} ({round}: veel pole täielik)',
  'parallel.rounds.stay.rerun': '{class} (kõigepealt {round}, lukustatakse klasside kaupa)',
  'parallel.rounds.stay.veraltet': '{class} ({round}: ei vasta enam eelmistele tulemustele)',
  'parallel.rounds.release': 'Kustuta {round} …',
  // Hinter „vahekaardil“ folgt der Verweis auf den Reiter (nav.erfassung) – der Name bleibt im Nominativ.
  'parallel.rounds.waiting': '{round}: jätkatakse alles siis, kui iga sõitja on sõitnud mõlemad katsed või on diskvalifitseeritud. Andmed sisestatakse vahekaardil',
  'parallel.rounds.done': 'Kõik voorud on sõidetud – paralleelslaalomi koondtulemus on kindel:',
  'parallel.rounds.heat': 'Klass',
  'parallel.rounds.head': 'Stardijärjekord · starte: {n} (paarid on eraldatud joonega)',
  'parallel.rounds.planHint': 'Lukustatud ja põimitud nagu eelvoor: väikesed ja suured paadid vahelduvad, klassid samas järjekorras nagu eelvoorus – nii on stardid kohtunikuprotokollides. Iga paar sõidab oma kaks katset samas plokis, 2. katses vahetatud trasside ja paatidega. Kui vooru protokollid on prinditud, voorus on midagi sisestatud või see on vahekaardil „Võistluspäev“ alanud, lisatakse hiljem lukustatud klass ainult lõppu.',
  'parallel.rounds.printed': '{round}: protokollid prinditud {time} – vooru järjestus jääb; hiljem lukustatud klass lisatakse ainult lõppu.',
  'parallel.rounds.printedShort': 'protokollid prinditud',
  'parallel.rounds.unprint': 'Vabasta printimislukk …',
  'parallel.rounds.unprint.heading': 'Kas vabastada printimislukk – {round}?',
  'parallel.rounds.unprint.text': '{round}: protokolle ei loeta siis enam prindituks. Kui pärast seda mõni klass lukustatakse või kustutatakse, järjestatakse voor ümber (väike ja suur paat vaheldumisi) ning selle protokollid ja saatelehed tuleb uuesti printida. Kui voorus on juba väärtusi sisestatud või see on vahekaardil „Võistluspäev“ alanud, jääb selle järjestus igal juhul kindlaks.',
  'parallel.rounds.unprint.confirm': 'Vabasta printimislukk',
  'parallel.rounds.reorder.heading': 'Kas järjestada ümber: {rounds}?',
  'parallel.rounds.reorder.text': 'Selles voorus on juba teiste klasside starte. Uue klassiga põimitakse see uuesti (väike ja suur paat vaheldumisi) – teiste klasside stardid nihkuvad. Selle vooru juba prinditud protokollid ja saatelehed ei vasta siis enam ja tuleb uuesti printida.',
  'parallel.rounds.reorder.confirm': 'Lukusta ja järjesta ümber',
  'parallel.rounds.release.heading': 'Kas kustutada {round} – {class}?',
  'parallel.rounds.release.text': 'Klassi stardid eemaldatakse selle vooru stardijärjekorrast; teiste klasside stardid jäävad, kuid nihkuvad protokollides ettepoole (kuni voorus pole midagi sisestatud, põimitakse see uuesti). Vooru juba prinditud protokollid ja saatelehed ei vasta siis enam.',
  // „{starter} sõitja“ im Genitiv („klassi 3 sõitja ajad“) stimmt für jede Zahl – ohne eigene Zahlform.
  'parallel.rounds.release.values':
    '{n} sisestatud väärtus läheb kaotsi (klassi {starter} sõitja ajad, vead, diskvalifikatsioonid ja linnukesed „sisestatud“ selles voorus). Seda saab taastada ainult ajaloo kaudu. | {n} sisestatud väärtust läheb kaotsi (klassi {starter} sõitja ajad, vead, diskvalifikatsioonid ja linnukesed „sisestatud“ selles voorus). Neid saab taastada ainult ajaloo kaudu.',
  'parallel.rounds.release.confirm': 'Kustuta voor',
  'parallel.rounds.release.confirmValues': 'Kustuta voor ja {n} väärtus | Kustuta voor ja {n} väärtust',
  'parallel.stage.title': 'Koondtulemused',
  'parallel.stage.open': 'Paralleelslaalomi koondtulemus veel puudub: {classes}. See tekib, kui klass on sõitnud kõik oma voorud; voorud lukustatakse vahekaardil',
  'parallel.stage.done': 'Paralleelslaalomi koondtulemus on kindel: {classes}. Kohad 1 ja 2 finaalist, 3 ja 4 väikefinaalist, alates 5. kohast eelvoorust.',
  'parallel.results.toFinal': 'Finaal 1–2',
  'parallel.results.toFinal34': 'Väikefinaal',
  'parallel.results.rerunNote': 'Koht on otsustatud lisasõiduga (p 5.2.6): seal, kus oli vaja otsust, jäi võrdne tulemus püsima – pärast lisasõitu arvestatakse ainult selle aega.',
  'parallel.results.deadHeatSemi': '{class}, poolfinaal: võrdne tulemus sõitjate {numbers} vahel finaali ja väikefinaali piiril (3. ja 4. koht) – ka parem üksikkatse neid ei erista. Kohtadele 1 ja 2 sõidavad ainult {n}: need sõitjad peavad mõlemad katsed lisasõidus uuesti sõitma ja arvestatakse ainult lisasõidu aega (reegel 960, p 5.2.6); nad säilitavad kohad, millel nad olid võrdsed. Kuni lisasõit pole sõidetud, ei näita nimekiri klassi MITTE ÜHEGI sõitja kohta, millist finaali ta sõidab. Lisasõit lukustatakse vahekaardil',
  'parallel.fixed': 'Lukustatud – seda plaani enam ümber ei arvutata.',
  'parallel.live': 'Veel avatud – plaan järgib sõitjate koosseisu, kuni põimimine lukustatakse.',
  'parallel.warn.unplaced': 'Pole lukustatud plaanis: {names}. Nende lisamiseks vabastage põimimine ja lukustage see uuesti.',
  'parallel.warn.missing': 'Lukustatud plaani sõitjaid, keda enam pole: {n} – nende asemel on Dummy; kui paari mõlemad sõitjad puuduvad, jääb start ära. Ülejäänud positsioonid jäävad.',
  'parallel.warn.boat': 'Klassi muudeti pärast lukustamist: {names}. Paar ja paaditüüp ei sobi enam; vabastage põimimine ja lukustage see uuesti.',
  'parallel.attempt': 'Katse',
  'parallel.smallBoats': 'Väikesed paadid:',
  'parallel.largeBoats': 'Suured paadid:',
  // Nach einer Zahl ab 2 der Partitiv Singular („2 Dummy-sõitjat“), Glossar et stil.zahlformen.
  'parallel.plusDummy': '{starters} + {n} Dummy-sõitja | {starters} + {n} Dummy-sõitjat',
  'parallel.stats': 'Starte: {starts} · paare: {pairs} · plokke: {blocks}',
  'parallel.empty': 'Paralleelslaalomi jaoks pole sõitjaid – seda sõidetakse ainult kuni klassini 5.',
  'parallel.head': 'Stardijärjekord · starte: {n} (nelja sõitja plokid on eraldatud joonega)',
  'parallel.boat': 'Paat',
  'parallel.parcoursA': 'Trass A',
  'parallel.parcoursB': 'Trass B',
  'parallel.cancelled': 'jääb ära – selle stardi mõlemat sõitjat pole enam',
  'parallel.swapTitle': '2. katse – trassid ja paadid vahetatud',
  'parallel.dummy': 'Dummy',
  'parallel.dummyNote': 'arvestusest väljas · {boat}',
  // Die drei Listen je Racecourse: Zeit, Steg, Fahrweg – der Fahrweg heißt hier „parkuur“ (course), die Bahn „trass“.
  'parallel.lists.hint':
    'Igas voorus kuus protokolli: kummalegi trassile A ja B aeg, pontoon ja parkuur. Read on lukustatud stardijärjekorra stardid läbi kõigi klasside; rida n on kõigil kuuel protokollil sama start. Dummy on viirutatud rida ilma sisestusteta, samuti start, mis jääb ära.',
  'parallel.lists.needPlan': 'Paralleelslaalomi protokollid on olemas alles siis, kui selle stardijärjekord on lukustatud („Lukusta põimimine“) – muidu oleks paberil teine järjekord kui see, mida hiljem sõidetakse:',
  'parallel.lists.round': 'Voor',
  'parallel.lists.racecourse': 'Trass',
  // en „than pontoon and racecourse“ meint den Fahrweg (de „Steg und Fahrweg“): „parkuur“, dazu „sama trassi“.
  'parallel.lists.pages': 'Iga protokoll jagatakse eraldi võimalikult vähestele lehekülgedele ja stardid jaotatakse neile ühtlaselt (pole peaaegu tühja viimast lehekülge): aja protokollile mahub leheküljele rohkem starte kui sama trassi pontooni- ja parkuuriprotokollile. Lehekülg lõpeb ainult ploki lõpus. Millised read kokku kuuluvad, näitab veerg „Start“. Tühje ridu ei ole – järelregistreerimine tuleb sisse uue stardijärjekorra kaudu.',
  'parallel.runsheet.hint': 'Igas voorus kaks saatelehte, üks kummagi trassi kohta, iga selle kolme protokolli prinditud lehe jaoks kastike – see aitab õiged lehed kokku koguda ja koos hoida. Selle QR-kood avab andmesisestuses ainult selle trassi protokollid. Tulemuste töötlemise sammud on ainult trassi A saatelehel. Virnad lähevad pärast vooru tulemuste töötlemisse.',
  'parallel.attempt.1': '1. katse',
  'parallel.attempt.2': '2. katse',
  'parallel.results.hint':
    'Iga vooru ja klassi kohta katsete nimekiri (kaks tabelit, trahvisekunditega parkuuri igas kohas) ja vooru tulemused, mida arvutatakse jooksvalt sisestatud väärtustest – ning paralleelslaalomi koondtulemused, kui klass on kõik voorud sõitnud. Prinditakse see, mida valik näitab.',
  'parallel.results.needPlan': 'Paralleelslaalomi tulemused on olemas alles siis, kui selle stardijärjekord on lukustatud („Lukusta põimimine“) – ainult stardijärjekorrast selgub, kes millises katses millisel trassil sõidab:',
  'parallel.results.empty':
    'Paralleelslaalomi kohta pole veel midagi sisestatud. Andmed sisestatakse vahekaardil',
  'parallel.results.attempts': 'Katsed',
  'parallel.results.result': 'Tulemused',
  'parallel.results.combined': 'Koguaeg',
  'parallel.results.qualified': 'Kvalifitseerus',
  'parallel.results.continued': '{title} (järg)',
  'parallel.results.view': 'Katsete vaade',
  'parallel.results.view.attempt': 'katse järgi',
  'parallel.results.view.racecourse': 'trassi järgi',
  'parallel.results.viewNote':
    'Vaade jagab katsete nimekirja osadeks „1. katse“ ja „2. katse“ (veeruga „Trass“) või „Trass A“ ja „Trass B“ (veeruga „Katse“). Väärtused, paremusjärjestus ja nimekirja ajatempel on mõlemas samad.',
  'parallel.results.scope.alles': 'katsed ja tulemused',
  'parallel.results.scope.attempts': 'ainult katsed',
  'parallel.results.scope.result': 'ainult tulemused',
  'parallel.results.order': 'Järjestus',
  'parallel.results.rules':
    'Iga vooru arvestus: liidetakse mõlema katse ajad koos trahvisekunditega; midagi ei jäeta välja. Sõitja, kes pole katset veel sõitnud, on tulemuseta 1. kohal. Eelvoor: diskvalifitseeritud katse (ka X „Ei startinud“) diskvalifitseerib sõitja kogu paralleelslaalomist – jagatud viimane koht ilma punktideta; kui klass on täielik, on {n} paremat kvalifitseerunud („Qualified“) ja kõigil nende taga on näidatud nende koha UIM-punktid. Poolfinaal, väikefinaal ja finaal: diskvalifitseeritud sõitja paigutatakse vooru paremusjärjestuses viimaseks ja ta säilitab selle koha punktid. Kohtade 1 ja 2 punktid on näidatud finaali tulemustes, kohtade 3 ja 4 punktid väikefinaali tulemustes, kõik koondtulemustes.',
  'parallel.results.tie': 'Kui mõlema katse aegade summa (koos trahvidega) on võrdne, on paremusjärjestuses eespool sõitja, kellel on parem üksikkatse aeg (koos trahvidega).',
  'parallel.results.deadHeat': '{class}, eelvoor: võrdne tulemus edasipääsu piiril sõitjate {numbers} vahel – ka parem üksikkatse neid ei erista. Poolfinaali ja finaalidesse pääsevad ainult {n} paremat: need sõitjad peavad mõlemad katsed lisasõidus uuesti sõitma ja arvestatakse ainult lisasõidu aega (reegel 960, p 5.2.6); nad säilitavad kohad, millel nad olid võrdsed. Lisasõidus diskvalifitseeritud sõitja paigutatakse grupi tagumisele kohale. Kuni lisasõit pole sõidetud, ei ole KOGU klassis kedagi märgitud kvalifitseerunuks („Qualified“) ja grupi ees olevatel kohtadel pole veel UIM-punkte (tagapool olevad kohad enam ei muutu ja neil on punktid juba olemas); klassi edasipääs on blokeeritud, lisasõit lukustatakse vahekaardil',
  'parallel.results.open': 'Veel pole täielik: {classes}. Märge „Qualified“ (kvalifitseerunud) ja punktid ilmuvad alles siis, kui klassi iga sõitja on sõitnud mõlemad katsed või on diskvalifitseeritud.',
  'parallel.results.decided': 'Täielik, edasipääsenud sõitjad on kindlaks määratud: {classes}.',
  // Disziplin = „ala“ (Glossar et stil.verwechslungen), nicht „osavõistlus“ (Stage).
  'parallel.results.team': 'Niipea kui paralleelslaalomi kohta on midagi sisestatud, arvestab võistkonnaarvestus UIM-punktide järgi manööverdamise ja paralleelslaalomi punkte. Klasside individuaalarvestus on jaotises „Individuaalarvestus“ (valik ülal), kui klassi alad on lõpetatud.',
  'parallel.plan.kept': 'Selle plaani kohta on väärtusi sisestatud. Seetõttu jääb see lukustatuks ka siis, kui põimimine on vabastatud, ja ülal olevaid lüliteid ei saa muuta – muidu ei oleks paber, andmesisestus ja plaan enam kooskõlas. See kaob alles käsuga „Kustuta kõik sisestatud väärtused“ (Võistlus → Näidisandmed), mitte juba siis, kui viimane üksik väli tühjendatakse.',
} satisfies Record<keyof typeof de, string>
