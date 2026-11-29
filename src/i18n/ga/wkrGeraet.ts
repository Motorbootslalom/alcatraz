import type de from '../de/wkrGeraet'

/**
 * Irisch zu de/wkrGeraet.ts – genau dieselben Schlüssel. Die WKR-Maske auf dem Handy (W3.3): Sprache der MASKE
 * (components/wkr/texte.ts useWkrText), nie t(). Begriffe nach UIM Regel 960 über das englische Gegenstück (race
 * official, leaving/mooring am pontoon, pontoon entry, attempt, Disq.), irisch nach src/i18n/glossar/ga.yaml:
 * oifigeach rása, fágáil/feistiú, pontún, réamhphontún, iarracht, Dích., ráschúrsa, geata, baoi, aicme, ríomhaire
 * rialaithe (Bedienrechner, „operator’s computer“), cead tosaithe, foirm (Maske), triail (Probe), cleachtadh (Übung),
 * dréacht (Entwurf), bileog pháipéir (Papierbogen), uimhir rása / Uimh. (Startnummer). Knöpfe im Imperativ 2. Person
 * Einzahl, Sätze unpersönlich (autonomes Verb: „seoltar“, „iontráiltear“) – Glossar stil.anrede/knoepfe.
 * Undo „Cealaigh“, Cancel „Cuir ar ceal“ (Glossar undo: nie zweimal „Cealaigh“ auf einer Maske); „← Zurück“ heißt
 * „← Siar“ wie der Zurück-Knopf der Browser auf Irisch, weil „AR AIS“ auf derselben Maske der Rückweg ist.
 * „offen“ (noch zu erfassen) = „le déanamh“, nicht „oscailte“ (geöffnet). Platzhalter nie hinter einem Wort, das
 * mutiert (Glossar mutationen_und_platzhalter): {punkt} und {liste} vorn mit Doppelpunkt oder hinter „Tá“, {klasse}
 * hinter „ – “. Maschinell übersetzt, noch zu bestätigen (Plan Sprachen 28.11.2026, SP-12).
 */
export default {
  'wkr.geraet.uebung': 'CLEACHTADH',
  'wkr.geraet.listen': 'Liostaí ar an ngléas seo',
  'wkr.geraet.reiter.freigabe': 'Cead tosaithe',
  'wkr.geraet.verbindung.ja': 'ceangailte',
  'wkr.geraet.verbindung.nein': 'dícheangailte',
  // Feldtest 21.11.2026 (N11): in den ersten Sekunden nach dem Öffnen/Neuladen neutral statt rot.
  'wkr.geraet.verbindung.aufbau': 'ag ceangal …',
  'wkr.geraet.verbindung.uebung': 'as líne (cleachtadh)',
  // Nach einer Zahl steht die Einzahl; „líne“ (l) zeigt keine Anfangsmutation – alle fünf Formen gleich.
  'wkr.geraet.wartend.titel':
    '{n} líne ag fanacht le deimhniú | {n} líne ag fanacht le deimhniú | {n} líne ag fanacht le deimhniú | {n} líne ag fanacht le deimhniú | {n} líne ag fanacht le deimhniú',
  'wkr.geraet.getrennt':
    'Gan cheangal – lean ort ag iontráil, {n} líne ag fanacht | Gan cheangal – lean ort ag iontráil, {n} líne ag fanacht | Gan cheangal – lean ort ag iontráil, {n} líne ag fanacht | Gan cheangal – lean ort ag iontráil, {n} líne ag fanacht | Gan cheangal – lean ort ag iontráil, {n} líne ag fanacht',
  'wkr.geraet.getrennt.seit':
    'Gan cheangal le {min} min – lean ort ag iontráil, {n} líne ag fanacht | Gan cheangal le {min} min – lean ort ag iontráil, {n} líne ag fanacht | Gan cheangal le {min} min – lean ort ag iontráil, {n} líne ag fanacht | Gan cheangal le {min} min – lean ort ag iontráil, {n} líne ag fanacht | Gan cheangal le {min} min – lean ort ag iontráil, {n} líne ag fanacht',
  // N12: ohne wartende Zeile keine „0 líne ag fanacht“.
  'wkr.geraet.getrennt.ohne': 'Gan cheangal – lean ort ag iontráil',
  'wkr.geraet.getrennt.seitOhne': 'Gan cheangal le {min} min – lean ort ag iontráil',
  'wkr.geraet.getrennt.papier': 'Níos faide gan cheangal? Bileog pháipéir ó Uimh. {nr} ar aghaidh',
  'wkr.geraet.ohneQuittung': 'Gan deimhniú – seiceáil an ceangal',
  // N13 (Feldtest 21.11.2026): mit Knopf „Oscail 601“ – vorher kam man von der Meldung nicht in den Start.
  'wkr.geraet.hinweis.pruefen': 'Iarrann an t-oibreoir: seiceáil tosú {nr}',
  'wkr.geraet.hinweis.oeffnen': 'Oscail {nr}',
  'wkr.geraet.hinweis.papier': 'Ríomhaire rialaithe: tá an bhileog pháipéir i bhfeidhm ó Uimh. {nr}',
  'wkr.geraet.hinweis.unterbrochen':
    'Ríomhaire rialaithe: briseadh an ceangal – seiceáil ó Uimh. {nr} ar aghaidh, le do thoil',
  'wkr.geraet.hinweis.weiter-digital': 'Ríomhaire rialaithe: leanann an liosta seo ar aghaidh go digiteach',
  'wkr.geraet.gesehen': 'Feicthe',

  'wkr.geraet.boot': 'Bád {boot}',
  // Regel 960 Pkt. 3.7 „extra weight“ (24.11.2026, WKR_ANNAHMEN AG3) = meáchan breise (Glossar extra_weight, Kurzform
  // = Text); „gan“ ohne Lenition, weil der Genitiv „breise“ das Nomen bestimmt (Caighdeán).
  'wkr.geraet.ausgleich.kg': 'Meáchan breise {kg} kg',
  'wkr.geraet.ausgleich.kein': 'gan meáchan breise',
  'wkr.geraet.ausgleich.fehlt': 'Meáchan breise: níor meádh',
  'wkr.geraet.ausgleich.wort': 'Meáchan breise',
  // Co-Piloten am Steg (27.11.2026, WKR_ANNAHMEN CP5/CP6): Regel 960 Pkt. 2 „co-driver“ = comhthiománaí; Klammer wie
  // auf der Liste „Ausgleichsgewichte“ (lists.coPilot.*); „Ionadaí“ kurz, das ganze Wort als Tooltip.
  'wkr.geraet.coPilot.haupt': 'Comhthiománaí {name}',
  'wkr.geraet.coPilot.ersatz': 'Ionadaí {name}',
  'wkr.geraet.coPilot.ersatzWort': 'Comhthiománaí ionadaí',
  'wkr.geraet.coPilot.ag': '(+{kg} kg)',
  'wkr.geraet.coPilot.fehlt': '(gan mheá)',
  'wkr.geraet.gesendet': 'seolta',
  'wkr.geraet.gesendetNr': 'Tosú {nr} seolta',
  'wkr.geraet.geschaetzt': 'measta (gan cheangal)',
  'wkr.geraet.vorab': 'gan taispeáint fós',
  'wkr.geraet.ausserDerReihe': 'lasmuigh den ord',

  // Feldtest 21.11.2026, Befund 3: „Nr.“ war unklar – darum das ganze Wort (Glossar race_number).
  'wkr.geraet.suche': 'Uimhir rása eile …',
  'wkr.geraet.sucheZu': 'Uimhir rása eile – dún',
  'wkr.geraet.sucheOk': 'An tosú seo',
  'wkr.geraet.nichtGefunden': 'Níl Uimh. {nr} in ord an liosta seo.',
  'wkr.geraet.abbrechen': 'Cuir ar ceal',

  // Mit Gedankenstrich: Die Klasse kommt mit eigenem Wort im Nominativ („Aicme Dolphin“, Glossar probebilder (4)).
  'wkr.geraet.parcoursBild': 'Ráschúrsa – {klasse}',
  'wkr.geraet.code.aus': 'ní bhaineann sé leis an aicme seo de réir na rialacha',
  // Höchstzahl je Code (Nutzer 24.11.2026, WKR_ANNAHMEN CM3/CM4): Zeile im Knopf am Höchstwert.
  'wkr.geraet.code.max': 'ar a mhéad {n}×',
  'wkr.geraet.code.danach': 'ceann eile = Dích. {disq}',
  'wkr.geraet.code.danachGesetzt': 'Dích. {disq} socraithe',
  // „pen.“ der englischen Maske (penalty points) = Kurzform „pion.“ des Glossars (penalty).
  'wkr.geraet.punkte': '{n} pion.',
  'wkr.geraet.steg.ab': 'Fágáil',
  'wkr.geraet.steg.an': 'Feistiú',
  'wkr.geraet.steg.fertig': 'Tada le déanamh',
  'wkr.geraet.steg.offen': '{n} le déanamh',
  'wkr.geraet.disq': 'Dích.',
  'wkr.geraet.disqKnopf': 'DÍCH',
  // Befund 10 (21.11.2026): Der Umschaltknopf nennt das Ziel – bei offenen Disq.-Buchstaben zurück zu den Fehlern
  // (englisch PENALTY, irisch PIONÓS nach dem Glossar).
  'wkr.geraet.fehlerKnopf': 'PIONÓS',
  // N1/N2 (21.11.2026): Overlay nach dem Abschicken, Band ohne Antwort.
  'wkr.geraet.uebertragen.start': 'Tosú {nr}',
  'wkr.geraet.uebertragen.laeuft': 'á sheoladh …',
  'wkr.geraet.uebertragen.wartet': 'seolta – ag fanacht le deimhniú …',
  'wkr.geraet.uebertragen.folgt': 'Tosú {nr} seolta – deimhniú le teacht',
  // N7 (21.11.2026): Bildschirm kann ausgehen. Der Weg in den Einstellungen übersetzt (unsicher, wie ihn ein Handy
  // auf Irisch nennt).
  'wkr.geraet.wach.titel': 'D’fhéadfadh an scáileán múchadh.',
  'wkr.geraet.wach.tipp':
    'Méadaigh am múchta an scáileáin ar an bhfón (Socruithe → Taispeáint → Am múchta an scáileáin).',
  'wkr.geraet.wach.ohneHttps':
    'Gan https ní féidir leis an leathanach é a choinneáil ar siúl – méadaigh am múchta an scáileáin ar an bhfón (Socruithe → Taispeáint → Am múchta an scáileáin).',
  'wkr.geraet.wach.ausblenden': 'Folaigh',
  'wkr.geraet.disq.gesetzt': 'socraithe',
  'wkr.geraet.disq.nochmal': 'tapáil arís',
  'wkr.geraet.x.frage': 'Tosú {nr}: níor thosaigh (X)?',
  'wkr.geraet.x.text': 'Ciallaíonn “X”: níor tharla an tosú seo. Ná socraigh é ach más fíor nár thosaigh an bád.',
  // Glossar stil.knoepfe: Der Knopf nennt die Handlung, kein „Tá“ (Ja).
  'wkr.geraet.x.ja': 'Socraigh X',
  'wkr.geraet.vorsteg.hinweis': 'Baineann sé le gach iarracht de chuid an tiománaí seo.',

  // Hauptknöpfe am Handy: höchstens etwa 10 Zeichen je Zeile, kein Wort länger (Glossar stil.probebilder (1)).
  'wkr.geraet.fehlerfrei': 'Gan phionós ✓',
  'wkr.geraet.fehlerfrei.ab': 'Fágáil i gceart ✓',
  'wkr.geraet.fehlerfrei.an': 'Feistiú i gceart ✓',
  'wkr.geraet.fehlerfreiText': 'gan phionós',
  'wkr.geraet.inOrdnung': 'Ceart go leor ✓',
  'wkr.geraet.abschicken': 'Seol · {was}',
  'wkr.geraet.abschicken.ab': 'Seol fágáil · {was}',
  'wkr.geraet.abschicken.an': 'Seol feistiú · {was}',
  // Seit 26.11.2026 (R11-30 (2)) mit Pfeil nach links ↩, gezeichnet in WkrFuss.vue, nicht im Text (fehlt in den
  // Schriften). Undo „Cealaigh“, Cancel auf derselben Maske „Cuir ar ceal“ (Glossar undo).
  'wkr.geraet.zurueck': 'Cealaigh',

  'wkr.geraet.zuletzt': 'Le déanaí',
  'wkr.geraet.entwuerfe': 'Dréachtaí {n}',
  'wkr.geraet.entwurf': 'Dréacht',
  'wkr.geraet.oeffnen': 'Oscail',
  'wkr.geraet.korrigieren': 'Ceartaigh',
  'wkr.geraet.soLassen': 'Fág mar atá',
  'wkr.geraet.rueckgaengig': 'Cealaigh',
  'wkr.geraet.rueckfrage': 'Ríomhaire rialaithe: tá iontráil eile ann do thosú {nr} ({steht})',
  'wkr.geraet.abgelehnt': 'Níor glacadh le tosú {nr}: {grund}',
  'wkr.geraet.verworfen': 'Dhiúltaigh an freastalaí don teachtaireacht.',
  'wkr.geraet.stufe.uebernommen': 'glactha',
  'wkr.geraet.stufe.unterwegs': 'ar an mbealach',
  'wkr.geraet.stufe.rueckfrage': 'ceist',
  'wkr.geraet.stufe.abgelehnt': 'diúltaithe',
  'wkr.geraet.stufe.vorschlag': 'moladh',
  'wkr.geraet.verwaist': 'Níl tosú {nr} san ord a thuilleadh (curtha siar). An dréacht a choinneáil?',
  'wkr.geraet.behalten': 'Coinnigh',
  'wkr.geraet.verwerfen': 'Caith amach',

  'wkr.geraet.korrektur.titel': 'Ceartúchán – tosú {nr}',
  'wkr.geraet.korrektur.vorschlagTitel': 'Ceartúchán – tosú {nr} – mar mholadh amháin',
  'wkr.geraet.korrektur.abschicken': 'Seol an ceartúchán',
  'wkr.geraet.korrektur.vorschlag': 'Seol mar mholadh',
  'wkr.geraet.korrektur.abbrechen': 'Cuir an ceartúchán ar ceal',
  'wkr.geraet.korrektur.frage': 'Tosú {nr} a cheartú?',
  'wkr.geraet.korrektur.frageVorschlag': 'Tosú {nr}: an ceartúchán a sheoladh mar mholadh?',

  'wkr.geraet.mehr': 'Tuilleadh …',
  'wkr.geraet.mehr.zu': 'Níos lú',
  'wkr.geraet.bemerkung': 'Nótaí',
  'wkr.geraet.pausieren': 'Sos (páipéar)',
  // „Sign off“ = logáil amach (das Gerät meldet sich ab), nie „aistarraing“ (ein Starter zieht zurück, Glossar withdraw).
  'wkr.geraet.abmelden': 'Logáil amach',
  'wkr.geraet.abmelden.frage': 'Logáil amach ón liosta seo?',
  'wkr.geraet.abmelden.text':
    'As seo amach, tá an bhileog pháipéir i bhfeidhm; baintear an liosta den ghléas seo. Taispeánann an ríomhaire rialaithe ó cén tosú ar aghaidh, agus is féidir an liosta a shannadh arís ann.',
  'wkr.geraet.weiter': 'Lean ar aghaidh go digiteach',

  'wkr.geraet.ruhe.warte': 'Ag ceangal leis an ríomhaire rialaithe …',
  'wkr.geraet.ruhe.warte.lange':
    'An bhfuil sé ag tógáil níos faide? Athlódálann “Athcheangail” an leathanach – fanann na dréachtaí agus a bhfuil seolta.',
  'wkr.geraet.neuVerbinden': 'Athcheangail',
  'wkr.geraet.ruhe.leer': 'Níl aon bhád ar an ráschúrsa.',
  'wkr.geraet.ruhe.naechster': 'An chéad tosú eile: {nr} ({klasse})',
  'wkr.geraet.ruhe.pausiert': 'Ar sos – tá an bhileog pháipéir i bhfeidhm',
  'wkr.geraet.ruhe.abgemeldet': 'Logáilte amach – tá an bhileog pháipéir i bhfeidhm',
  'wkr.geraet.ruhe.papier': 'Chuir an ríomhaire rialaithe an liosta seo ar pháipéar.',
  'wkr.geraet.ruhe.papier.hint': 'Iontráil ar an mbileog pháipéir, le do thoil – níl aon rud le tapáil anseo.',
  'wkr.geraet.ruhe.abgeschlossen': '{punkt} curtha i gcrích ✓',
  'wkr.geraet.ruhe.abgeschlossen.hint': 'Ní théann ceartúcháin chuig an ríomhaire rialaithe anois ach mar mholadh.',
  'wkr.geraet.ruhe.entfaellt': '{liste}: níl feidhm leis ({klasse})',
  'wkr.geraet.ruhe.spaeter': 'Níl foirm ann don liosta seo fós – iontráil ar an mbileog pháipéir, le do thoil.',
  // „Withdrawn“ = die Liste wurde dem Gerät entzogen (bainte), kein Rücktritt eines Starters (aistarraingt).
  'wkr.geraet.ruhe.entzogen': 'Bainte – ní iontrálann an gléas seo a thuilleadh.',
  'wkr.geraet.ruhe.abmeldung': 'Logáilte amach as {liste} – tá an bhileog pháipéir i bhfeidhm.',
  'wkr.geraet.ruhe.abmeldung.hint':
    'Le hiontráil go digiteach arís: sann an liosta don ghléas seo arís ar an ríomhaire rialaithe.',
  'wkr.geraet.ruhe.abmeldung.zuletzt': 'Seolta as seo le déanaí:',
  'wkr.geraet.ruhe.entzogen.entwuerfe': 'Dréachtaí nár seoladh – cóipeáil ar an mbileog pháipéir iad, le do thoil:',
  'wkr.geraet.ruhe.keineListe': 'Níl aon liosta sannta don ghléas seo.',
  // --- W3.4: Tuilleadh (Abschluss, Ansicht, Sprache, Probe), Liste abschließen, Probe, Übung ---
  // „Ansicht“ = amharc (wie „amharc samplach“, Glossar sample_data), nicht „taispeáint“ (Display im Handy-Menü).
  'wkr.geraet.ansicht': 'Amharc',
  'wkr.geraet.ansicht.geraet': 'Mar an gléas',
  'wkr.geraet.ansicht.sonne': 'Grian',
  'wkr.geraet.ansicht.hell': 'Geal',
  'wkr.geraet.ansicht.dunkel': 'Dorcha',
  'wkr.geraet.ansicht.links': 'Ciotach',
  // Die Namen der Sprachen stehen nicht im Katalog: Eigennamen aus i18n/sprachen.ts sprachName (A-20, 28.11.2026).
  'wkr.geraet.sprache': 'Teanga',
  // Scheibe A7, SG6 (28.11.2026): Der Satz nennt den Grund für genau die gewählte Sprache.
  'wkr.geraet.sprache.nurBedien':
    'Fanann na cóid agus na teidil i dteanga an liosta – níl siad sna rialacha sa teanga seo.',
  // Prüfbefund 28.11.2026 (WKR_ANNAHMEN SG3): Liste aus einem eigenen Aufbau (leagan amach) – nur Codes und Disq.-Texte wechseln.
  'wkr.geraet.sprache.eigeneKoepfe':
    'Leagan amach saincheaptha: fanann ainm an liosta agus ceannteidil na gcolún agus na mbaoithe i dteanga an liosta; ní athraíonn ach na cóid agus téacsanna Dích.',
  'wkr.geraet.probe': 'Triail',
  'wkr.geraet.uebung.ende': 'Fág an cleachtadh',
  // Übung: andere Klasse vorziehen (Nutzer 22.11.2026, R7-45, WKR_ANNAHMEN Y4).
  'wkr.geraet.uebung.vorziehen': 'Bog aicme chun tosaigh',
  'wkr.geraet.uebung.vorziehenHint':
    'Tagann an chéad tosú eile ón aicme seo, ansin leanann an gnáthord ar aghaidh.',
  'wkr.geraet.uebung.beenden': 'Stop an cleachtadh',
  'wkr.geraet.uebung.erklaerung.titel': 'Mar a oibríonn an cleachtadh',
  'wkr.geraet.uebung.erklaerung':
    'Tosuithe 1–{n} gan ainmneacha, in aicmí na rialacha. Tagann na tosuithe ceann ar cheann, mar a thaispeánann an cead tosaithe iad. Tagann an deimhniú go gairid tar éis duit é a sheoladh, agus anois is arís ceist. Ní théann aon rud chuig an ríomhaire rialaithe.',

  'wkr.geraet.abschluss': 'Dún an liosta',
  'wkr.geraet.abschluss.titel': 'Dún {liste} · {punkt}',
  'wkr.geraet.abschluss.teil': 'Do chuid féin amháin: {teil}',
  'wkr.geraet.abschluss.abgeschickt': '{n} seolta',
  'wkr.geraet.abschluss.offen': '{n} le déanamh: {nrs}',
  'wkr.geraet.abschluss.x': '{n} X: {nrs}',
  // 24.11.2026 (WKR_ANNAHMEN NG1): „Did not start · Disq. X“ unter „Tuilleadh“ – der Regelwerkstext von X
  // (uim-2026.yaml); „níor thosaigh“ ist der feste Vermerk (Glossar did_not_start).
  'wkr.geraet.nichtGestartet': 'Níor thosaigh · Dích. X',
  'wkr.geraet.nichtGestartet.frage': 'Níor thosaigh {nr}?',
  'wkr.geraet.nichtGestartet.hint':
    'Iontráiltear X (níor thosaigh) i gcolún Dích. na bileoige seo – agus sin uile. Leis sin, fágtar an tosú ar lár san iarracht seo ar gach bileog agus sna torthaí.',
  'wkr.geraet.nichtGestartet.text': 'níor thosaigh (Dích. X)',
  'wkr.geraet.abschluss.leer': '{punkt}: níl aon líne de do chuid ann fós.',
  'wkr.geraet.name': 'Ainm (oifigeach rása)',
  'wkr.geraet.name.einteilung':
    'Ó shannadh na n-oifigeach rása san imeacht. Athraigh anseo é má tá duine eile i bhfeighil na bileoige seo.',
  'wkr.geraet.name.abweichend':
    'Athraithe ar an ngléas seo – an té atá sannta san imeacht: {name}. Feictear an difríocht ar an ríomhaire rialaithe.',
  'wkr.geraet.name.eigen': 'Iontráilte ar an ngléas seo – níl aon duine sannta san imeacht.',
  'wkr.geraet.name.ohne':
    'Níl aon duine sannta san imeacht. Iarrfar an t-ainm nuair a dhúnfar an bhileog, nó iontráil anseo é.',
  'wkr.geraet.name.setzen': 'Úsáid an t-ainm seo',
  'wkr.geraet.name.zurueck': 'Mar atá sannta',
  'wkr.geraet.abschluss.name': 'Ainm an oifigigh rása',
  'wkr.geraet.abschluss.namePflicht': 'Iontráil an t-ainm, le do thoil – is ionann é agus síniú.',
  'wkr.geraet.abschluss.rest': 'Iarmhar ar pháipéar',
  'wkr.geraet.abschluss.rest.hint': 'Tá na tosuithe eile ar an mbileog pháipéir.',
  'wkr.geraet.abschluss.restPflicht':
    'Tá tosuithe fós le déanamh – cuir tic le “Iarmhar ar pháipéar”, nó ní féidir an liosta a dhúnadh.',
  'wkr.geraet.abschluss.unterwegs': 'Dúnadh ar an mbealach …',
  'wkr.geraet.abschluss.angenommen': '{punkt} dúnta ✓',
  'wkr.geraet.abschluss.abgelehnt': 'Níor dúnadh: {grund}',
  // „Fill ar …“ (zurückkehren), nicht „Ar ais“ – das ist der Rückweg der Bojen-Maske.
  'wkr.geraet.abschluss.zurueck': 'Fill ar an bhfoirm',
  'wkr.geraet.abschluss.band': 'Tá {punkt} thart – an liosta a dhúnadh?',
  // Nutzer 21.11.2026 (W3-40, AM10): Das Band nennt den Zweck; „Tuilleadh → Dún an liosta“ entfiel.
  'wkr.geraet.abschluss.zweck':
    'Síniú – {punkt}: gach aicme den iarracht seo ar an liosta seo; tagann sé in áit an tsínithe ar an mbileog.',
  // R6-10: Rückfrage, solange der Lauf noch läuft.
  'wkr.geraet.abschluss.laeuft.titel': 'Tá {punkt} fós ar siúl',
  'wkr.geraet.abschluss.laeuft': 'Tá {punkt} fós ar siúl ({was}) – an liosta a dhúnadh mar sin féin?',
  'wkr.geraet.abschluss.laeuft.unterwegs': '{nrs} ar an ráschúrsa',
  // Einzahl nach der Zahl, Anlaut je Form: tosú | thosú (2) | thosú (3–6) | dtosú (7–10) | tosú (Glossar zahlformen).
  'wkr.geraet.abschluss.laeuft.offen':
    '{n} tosú fós le teacht | {n} thosú fós le teacht | {n} thosú fós le teacht | {n} dtosú fós le teacht | {n} tosú fós le teacht',
  'wkr.geraet.abschluss.laeuft.ja': 'Dún mar sin féin',
  'wkr.geraet.abschluss.laeuft.nein': 'Fan',
  // Parcours-Ampel in der Starterkarte (Nutzer 21.11.2026, P-03, AM9).
  'wkr.geraet.ampel.gruen': 'saor chun tosú',
  'wkr.geraet.ampel.rot': 'ar an ráschúrsa',
  'wkr.geraet.ampel.frei': 'réidh go léir',
  // Wie „Iarracht 2“ (Glossar attempt): Nomen vorn, die Zahl dahinter – keine Ordnungszahl, keine Mutation.
  'wkr.geraet.punkt.lauf': 'Iarracht {n}',

  'wkr.geraet.probe.band': 'Triail – ní sheoltar aon rud',
  'wkr.geraet.probe.bandFertig': 'Tá an triail thart',
  'wkr.geraet.probe.ende': 'Seoltar as seo amach: taispeántar anseo gach tosú a thaispeánann an cead tosaithe.',
  'wkr.geraet.probe.endeUebung':
    'Ar aghaidh leis an gcleachtadh: taispeántar anseo gach tosú cleachtaidh – ní sheoltar aon rud.',
  // „athdhéan“ (wiederholen) ist sonst die Wiederholung nach Ausfall (Glossar repeat) – hier dasselbe Wort, gemeint
  // ist nur die Probe.
  'wkr.geraet.probe.wiederholen': 'Athdhéan an triail',
  'wkr.geraet.probe.titel': 'Triail',
  'wkr.geraet.probe.ueberspringen': 'Scipeáil',
  'wkr.geraet.probe.schritt': 'Céim {i} as {n}:',
  'wkr.geraet.probe.code': 'Tapáil an cód {code}.',
  'wkr.geraet.probe.zurueck': 'Tapáil “{knopf}”.',
  'wkr.geraet.probe.haupt': 'Tapáil “{knopf}” – bogann an fhoirm ar aghaidh.',
  'wkr.geraet.probe.x': 'Tapáil X faoi dhó, ansin “{knopf}”.',
  'wkr.geraet.probe.warte':
    'Seo mar a bhogann an fhoirm ar aghaidh: fanann an uimhir ar feadh nóiméid, ansin splanc – ar feadh 1 s ní ghlacann sí le haon rud.',
  'wkr.geraet.probe.fertig': 'Tá an triail déanta.',
  'wkr.geraet.probe.los': 'Seo linn',

  // Wahl der Übung: spricht die Oberflächensprache (t()).
  'wkr.geraet.uebung.titel': 'Cleachtadh as líne',
  'wkr.geraet.uebung.hint':
    'Tosuithe cumtha; ní théann aon rud chuig ríomhaire rialaithe. Ní shábháiltear ach socruithe an amhairc.',
  'wkr.geraet.uebung.regelwerk': 'Rialacha',
  'wkr.geraet.uebung.dm': 'Rialacha DM',
  'wkr.geraet.uebung.uim': 'Riail UIM 960',
  'wkr.geraet.uebung.liste': 'Liosta',
  'wkr.geraet.uebung.steg': 'Pontún',
  'wkr.geraet.uebung.stegAb': 'Pontún – fágáil amháin',
  'wkr.geraet.uebung.stegAn': 'Pontún – feistiú amháin',
  'wkr.geraet.uebung.tor5': 'Geata 5',
  'wkr.geraet.uebung.mueb': 'Fear thar bord',
  'wkr.geraet.uebung.vorsteg': 'Réamhphontún',
  'wkr.geraet.uebung.start': 'Tosaigh an cleachtadh',
  'wkr.geraet.uebung.link': 'Cleachtadh as líne',
  'wkr.geraet.uebung.koppeln': 'Péireáil an gléas seo',
  // W4.2 Bojen-Maske (21.11.2026): Spaltenköpfe wie auf dem Bogen kommen aus der Sicht, hier nur Bedientexte.
  // Hin/Rück = AMACH/AR AIS (Glossar outward/return_run, „an turas amach“, „an turas ar ais“).
  'wkr.geraet.bojen.weg': 'Treo',
  'wkr.geraet.bojen.hinweg': 'AMACH',
  'wkr.geraet.bojen.rueckweg': 'AR AIS',
  'wkr.geraet.bojen.gesetzt': '✔ {punkte}',
  'wkr.geraet.bojen.zaehler': '{n}× = {punkte}',
  'wkr.geraet.bojen.zaehlerLeer': '0×',
  'wkr.geraet.bojen.max': 'ar a mhéad {n}×',
  // „Touched“ = buailte (getroffen), die Berührung „bualadh“ (2 bhualadh) – kurz und am Wasser verständlich.
  'wkr.geraet.bojen.beruehrt': 'Buailte',
  'wkr.geraet.bojen.durchfahrt': '2ú dul thart (cuairt luais)',
  'wkr.geraet.bojen.durchfahrtKurz': '(2ú dul thart)',
  'wkr.geraet.bojen.klassenWechsel': 'Aire, athrú aicme! {klasse}',
  'wkr.geraet.probe.boje': 'Ag “{halt}”, tapáil an cnaipe “{knopf}”.',
  'wkr.geraet.probe.bojeZaehler': 'Ag “{halt}”, tapáil “{knopf}” faoi dhó – áirítear sin mar 2 bhualadh ({punkte}).',
  'wkr.geraet.probe.bojeRueckweg': 'Tapáil “{knopf}” – tá baoithe an turais ar ais ansin.',
  'wkr.geraet.probe.bojeAbschicken': 'Seol',
  'wkr.geraet.probe.bojeDisq':
    'Tapáil “{boje}” ag “{halt}” (bualadh). Ansin “{knopf}”, agus roghnaigh “{halt}” “{boje}” – nó brúigh “{boje}” agus coinnigh síos é. Tapáil “{code}” faoi dhó, ansin “Déanta” – fanann na pointí, cuirtear an litir leo.',
  'wkr.geraet.bojen.disqModus': 'Dích. ag baoi …',
  'wkr.geraet.bojen.disqTitel': 'Dích. ag {boje}',
  'wkr.geraet.bojen.disqHint':
    'Uimhir rása {nr}: fanann na pointí ag an mbaoi seo, cuirtear na litreacha leo. Is féidir níos mó ná ceann amháin – ansin “Déanta”.',
  // Mehrfachwahl an einer Boje (BZ7, 22.11.2026 – R7-14): „Déanta“ schließt die Wahl und zeigt wieder die Bojen.
  'wkr.geraet.bojen.disqFertig': 'Déanta',
  'wkr.geraet.bojen.disqFertigMit': 'Déanta · {codes}',
  'wkr.geraet.bojen.disqOrt': 'Dích. – ag cén baoi?',
  'wkr.geraet.bojen.disqOrtText':
    'Uimhir rása {nr}: cén áit ar dícháilíodh an tiománaí? Gan áit: “Gan bhaoi / an ráschúrsa ar fad”.',
  'wkr.geraet.bojen.disqKeineBoje': 'Gan bhaoi / an ráschúrsa ar fad',
  // Nutzer 24.11.2026: „← Zurück“ statt „← Andere Stelle“. „Siar“ wie der Zurück-Knopf der Browser; „Ar ais“ ist auf
  // derselben Maske der Rückweg.
  'wkr.geraet.bojen.disqOrtZurueck': '← Siar',
  'wkr.geraet.bojen.disqGesetzt': 'Dích. {code}',
  'wkr.geraet.bojen.hin': 'Amach',
  'wkr.geraet.bojen.rueck': 'Ar ais',
  'wkr.geraet.bojen.ansicht': 'Baoithe',
  'wkr.geraet.bojen.ansicht.gedreht': 'Ar ais iompaithe',
  'wkr.geraet.bojen.ansicht.gedreht.text':
    'An turas amach agus ar ais san ord céanna: tá gach geata nó baoi san áit chéanna ar an dá chluaisín.',
  'wkr.geraet.bojen.ansicht.fahrt': 'Ord an turais',
  'wkr.geraet.bojen.ansicht.fahrt.text':
    'An dá chluaisín mar a théann an bád: an turas ar ais ón gcasadh go dtí an ceann scríbe.',
  'wkr.geraet.bojen.ansicht.untereinander': 'Gach rud in aon liosta',
  'wkr.geraet.bojen.ansicht.untereinander.text':
    'Cluaisín amháin gan lasc: an turas amach agus ar ais faoi bhun a chéile, mar a théann an bád.',
  'wkr.geraet.uebung.liste.gate135': 'Geata 1/3/5',
  'wkr.geraet.uebung.liste.knoten': 'Snaidhmeanna (ag an mbord)',
  'wkr.geraet.uebung.liste.zeit': 'Am (coimeád ama)',
  'wkr.geraet.uebung.liste.gate245': 'Geata 2/4/5',
  'wkr.geraet.uebung.liste.parcoursms': 'Ráschúrsa le tosú/ceann scríbe',
  'wkr.geraet.uebung.liste.parallel': 'Slalom comhthreomhar, ráschúrsa A',
  // W5.1 Pad-Rahmen und Maskenwahl (22.11.2026, Plan docs/plan-wkr-w5.md §4)
  'wkr.geraet.seite': 'Scuaine agus iontrálacha',
  'wkr.geraet.seite.schlange': 'Scuaine',
  'wkr.geraet.seite.aktiv': 'gníomhach',
  'wkr.geraet.seite.eintraege': 'Iontrálacha – seo a sheolfar',
  'wkr.geraet.seite.punkte': '{n} pion.',
  // PD5: Band beim Wechsel des Laufs („23 · IARRACHT 2“), großgeschrieben ohne mutierten Anlaut vorn (Glossar gross_klein).
  'wkr.geraet.attempt': '{nr} · IARRACHT {n}',
  'wkr.geraet.maske': 'Foirm',
  'wkr.geraet.maske.knoepfe': 'Cnaipí',
  'wkr.geraet.maske.bild': 'Pictiúr',
  'wkr.geraet.maske.text': 'Tábla',
  'wkr.geraet.maske.folgt': '{maske} le teacht',
  // W5.5 (22.11.2026): Maske „Tábla“ für Geübte (WkrTabelle, TB1–TB5).
  'wkr.geraet.maske.nurPad': '{maske} (táibléad amháin)',
  // Spaltenkopf der Startnummer wie auf irischen Listen (Glossar race_number „Uimh.“).
  'wkr.geraet.tabelle.nr': 'Uimh.',
  'wkr.geraet.tabelle.stand': 'Stádas',
  'wkr.geraet.tabelle.tasten': 'Tab/Enter: an chéad chill eile · Enter sa chill dheireanach: seol',
  'wkr.geraet.tabelle.tastenKorrektur':
    'Ceartúchán: le Enter sa chill dheireanach fiafraítear “sean → nua” · Esc: cuir ar ceal',
  // cill (f2): chill nach 1 (aon), 2 und 3–6, gcill nach 7–10, cill ab 11 (Glossar zahlformen).
  'wkr.geraet.tabelle.fehlerZahl':
    'Seiceáil {n} chill | Seiceáil {n} chill | Seiceáil {n} chill | Seiceáil {n} gcill | Seiceáil {n} cill',
  'wkr.geraet.tabelle.fehler.zeichen-fremd': 'Níl an carachtar seo bailí anseo',
  'wkr.geraet.tabelle.fehler.code-unbekannt': 'Ní cód pionóis den bhileog seo é',
  'wkr.geraet.tabelle.fehler.boje-punkte': 'Ní réitíonn na pointí (5 an bualadh)',
  'wkr.geraet.tabelle.fehler.zeit-unlesbar': 'Ní féidir an t-am a léamh',
  'wkr.geraet.tabelle.fehler.zu-lang': 'Rófhada',
  'wkr.geraet.tabelle.fehler.nicht-darstellbar': 'Ní féidir é mar seo (litir faoi dhó nó colún mícheart)',
  // „attempt“ meint hier den nächsten Anlauf an demselben Fehler (deutsch „Versuch“) – irisch ebenfalls „iarracht“
  // (Glossar attempt, Hinweis: dasselbe Wort wie im Rulebook).
  'wkr.geraet.tabelle.fehler.code-zu-oft':
    'Rómhinic – ní tharlaíonn an pionós seo chomh minic sin in aon iarracht amháin',
  'wkr.geraet.tabelle.fehler.code-danach': 'Rómhinic – is dícháiliú an chéad iarracht eile (colún Dích.)',
  'wkr.geraet.maske.fest': 'Socraithe ag an ríomhaire rialaithe.',
  // W5.2 Maske „Pictiúr“ (22.11.2026, Plan docs/plan-wkr-w5.md §5)
  'wkr.geraet.bild': 'Pictiúr den ráschúrsa – {klasse}',
  'wkr.geraet.bild.racecourse': 'Ráschúrsa {rc}',
  'wkr.geraet.bild.startZiel': 'Tosú/ceann scríbe',
  'wkr.geraet.bild.weg': 'Turas',
  'wkr.geraet.bild.hin': 'AMACH',
  'wkr.geraet.bild.rueck': 'AR AIS',
  'wkr.geraet.bild.rueck2': 'AR AIS 2 · cuairt luais',
  'wkr.geraet.bild.ersatz': 'Baoithe an liosta seo',
  // Namensnennung unter der Parcours-Zeichnung auf dem Gerät (Prüfbefund 22.11.2026, CC BY-NC-SA 4.0 Abschnitt 3(a))
  'wkr.geraet.nachweis':
    'Léaráid: {urheber}, curtha in oiriúint do Alcatraz (rothlaithe, maolaithe, marcáilte). Foinse: {quelle} (leagan {commit}).',
  'wkr.geraet.nachweis.lizenz': 'Ceadúnas: {lizenz}',
  'wkr.geraet.bild.disqTippe': 'Uimhir rása {nr}: tapáil an baoi sa phictiúr inar dícháilíodh an tiománaí.',
  'wkr.geraet.bild.disqAbbrechen': 'Cuir ar ceal',
  'wkr.geraet.bild.schalter': '✔ {punkte}',
  'wkr.geraet.bild.zaehler': '{n}×',
  // Lage der Zeichnung unter „Tuilleadh → Amharc“ (Nutzer 24.11.2026, BL1): seit 26.11.2026 (R11-13, BL7) auch die
  // Klassen nach Start/Ziel (nicht mehr nach dem Steg); der Satz nennt, wo die Wende liegt. Klassen „Tosú/ceann scríbe
  // …“, Parallelslalom kurz „Tosú …“: bestätigt 27.11.2026 (R12-18 (1)). „suíomh“ = Lage, nicht „ionad“ (Position
  // eines WKR, Glossar position).
  'wkr.geraet.bild.lage': 'Suíomh na léaráide',
  'wkr.geraet.bild.lage.klasse.links': 'Tosú/ceann scríbe ar chlé',
  'wkr.geraet.bild.lage.klasse.oben': 'Tosú/ceann scríbe ag an mbarr',
  'wkr.geraet.bild.lage.klasse.rechts': 'Tosú/ceann scríbe ar dheis',
  'wkr.geraet.bild.lage.klasse.unten': 'Tosú/ceann scríbe ag an mbun',
  'wkr.geraet.bild.lage.klasse.links.text': 'Tosú/ceann scríbe ar chlé, geata 5 ar dheis.',
  'wkr.geraet.bild.lage.klasse.oben.text': 'Tosú/ceann scríbe ag an mbarr, geata 5 ag an mbun.',
  'wkr.geraet.bild.lage.klasse.rechts.text': 'Tosú/ceann scríbe ar dheis, geata 5 ar chlé.',
  'wkr.geraet.bild.lage.klasse.unten.text': 'Tosú/ceann scríbe ag an mbun, geata 5 ag an mbarr.',
  'wkr.geraet.bild.lage.parallel.links': 'Tosú ar chlé',
  'wkr.geraet.bild.lage.parallel.oben': 'Tosú ag an mbarr',
  'wkr.geraet.bild.lage.parallel.rechts': 'Tosú ar dheis',
  'wkr.geraet.bild.lage.parallel.unten': 'Tosú ag an mbun',
  'wkr.geraet.bild.lage.parallel.links.text': 'Tosú/ceann scríbe ar chlé, baoi 5 ar dheis.',
  'wkr.geraet.bild.lage.parallel.oben.text': 'Tosú/ceann scríbe ag an mbarr, baoi 5 ag an mbun.',
  'wkr.geraet.bild.lage.parallel.rechts.text': 'Tosú/ceann scríbe ar dheis, baoi 5 ar chlé.',
  'wkr.geraet.bild.lage.parallel.unten.text': 'Tosú/ceann scríbe ag an mbun, baoi 5 ag an mbarr.',
  // Prüfbefund 24.11.2026 (BL1): „Automatisch“ = keine eigene Wahl, die Zeichnung liegt wie auf dem Bogen, soweit der
  // Platz es zulässt (wkr/bild.ts wirksameDrehung).
  'wkr.geraet.bild.lage.auto': 'Uathoibríoch',
  'wkr.geraet.bild.lage.vorgabe':
    'Uathoibríoch: tá an léaráid mar atá sí ar an mbileog, a mhéad a cheadaíonn an spás. Baineann suíomh eile leis an ngléas seo agus leis an liosta seo amháin.',
  'wkr.geraet.probe.bild': 'Sa phictiúr, tapáil an baoi “{knopf}” ag “{halt}”.',
  'wkr.geraet.uebung.maske': 'Foirm',
  // W5.3 Knoten-Prüfliste am Tisch (22.11.2026, KN7/KN8)
  'wkr.geraet.ziffern.loeschen': 'Scrios an digit deireanach',
  'wkr.geraet.pruef.nr': 'Uimh.',
  'wkr.geraet.pruef.offen': 'le déanamh {n} / {m}',
  'wkr.geraet.pruef.tippen': 'Iontráil an uimhir rása',
  'wkr.geraet.pruef.unbekannt': 'Níl Uimh. {nr} ar an liosta seo.',
  'wkr.geraet.pruef.korrektur': 'Sheol tú Uimh. {nr} cheana – is ceartúchán é seo anois.',
  'wkr.geraet.pruef.erledigt':
    'Tá Uimh. {nr} iontráilte cheana. Is féidir leat é a sheoladh mar sin féin – fiafraíonn an ríomhaire rialaithe má tá difríocht ann.',
  'wkr.geraet.pruef.letzte': 'Deireanach: {nr} {stand}',
  'wkr.geraet.pruef.richtig': 'ceart',
  'wkr.geraet.pruef.falsch': 'mícheart · {n}',
  // KN9–KN11 (Nutzer 22.11.2026, R8-27/R8-31/R8-32): Vorschlag, „Alle richtig“, Rückfrage bei erfasster Nummer.
  // Ja/Nein nach der Handlung benannt (Glossar stil.knoepfe): „Ceartaigh é“ / „Fág é“; frageOffen nennt beide.
  'wkr.geraet.pruef.vorschlag': 'An chéad cheann eile: {nr} ({klasse})',
  'wkr.geraet.pruef.alleRichtig': '✓ Iad uile ceart',
  'wkr.geraet.pruef.restRichtig': '✓ An chuid eile ceart · Σ {n}',
  'wkr.geraet.pruef.frage': 'Tá Uimh. {nr} iontráilte cheana – é a cheartú?',
  'wkr.geraet.pruef.frageJa': 'Ceartaigh é',
  'wkr.geraet.pruef.frageNein': 'Fág é',
  'wkr.geraet.pruef.frageOffen': 'Roghnaigh “Ceartaigh é” nó “Fág é” ar dtús',
  'wkr.geraet.pruef.abschicken': 'Seol · Σ {n}',
  'wkr.geraet.pruef.korrigieren': 'Seol an ceartúchán · Σ {n}',
  'wkr.geraet.pruef.offene': 'Le déanamh ({n})',
  'wkr.geraet.pruef.abgeschlossen': 'Liosta dúnta',
  // W5.4 Zeit-Listen mit Ziffernblock (22.11.2026, WKR_ANNAHMEN ZT1–ZT4)
  'wkr.geraet.zeit.felder': 'Réimsí ama',
  'wkr.geraet.zeit.komma': 'Pointe deachúlach',
  'wkr.geraet.zeit.deutung': '= {min} min {sek} s',
  'wkr.geraet.zeit.deutungSek': '= {sek} s',
  'wkr.geraet.zeit.unlesbar': 'ní féidir é a léamh mar seo',
  'wkr.geraet.zeit.getippt': '(clóscríofa: {text})',
  // am (m3, Vokal): nur nach 7–10 eklipsiert („n-am“), sonst unverändert (Glossar zahlformen, iarracht).
  'wkr.geraet.zeit.nochOffen':
    '{n} am fós ar iarraidh | {n} am fós ar iarraidh | {n} am fós ar iarraidh | {n} n-am fós ar iarraidh | {n} am fós ar iarraidh',
  'wkr.geraet.zeit.abschicken': 'Seol na hamanna ✓',
  'wkr.geraet.keineZeit.kurz': 'gan am',
  'wkr.geraet.keineZeit.knopf': 'Gan am ag “{feld}” …',
  'wkr.geraet.keineZeit.frage': 'Cén fáth nach bhfuil am ag “{feld}”?',
  'wkr.geraet.keineZeit.stand': '{feld}: gan am – {grund}',
  'wkr.geraet.keineZeit.aufheben': 'Cealaigh',
  'wkr.geraet.keineZeit.grund.anlage': 'theip ar an gcóras coimeád ama',
  'wkr.geraet.keineZeit.grund.nichtImZiel': 'níor chríochnaigh',
  'wkr.geraet.keineZeit.grund.anderes': 'cúis eile',
  'wkr.geraet.probe.zeit':
    'Iontráil {zeit} ag “{feld}” – taispeántar faoina bhun conas a léann an ríomhaire rialaithe é.',
  // Mit dem Dezimalzeichen der Sprache (Punkt wie im Englischen, SPRACHDATEN.ga.dezimal), wie die Taste es schreibt.
  'wkr.geraet.probe.zeitWert': '83.45',
  'wkr.geraet.probe.zeitRest':
    'Tá an eochaircheap bogtha go dtí an chéad réimse eile. Is roghnach na hamanna eile – mar chleachtadh, iontráil am anseo nó roghnaigh “{knopf}”.',
} satisfies Record<keyof typeof de, string>
