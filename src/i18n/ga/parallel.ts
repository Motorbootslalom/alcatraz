import type de from '../de/parallel'

/** Irisch zu de/parallel.ts – genau dieselben Schlüssel. */
export default {
  // Ordnungszahlen „1ú iarracht“, „2ú hiarracht“ (dara + h vor Vokal), Plätze „3ú háit“; „slalom“ im Genitiv „an
  // tslalóim chomhthreomhair“, nach „sa/don/ón“ „tslalom“ (Glossar ga, parallel_slalom).
  'parallel.title': 'Slalom comhthreomhar',
  'parallel.hint':
    'Dhá ráschúrsa chomhthreomhara (A agus B). I ngach tosú bíonn beirt tiománaithe ón aicme chéanna ag rásaíocht in aghaidh an chloig (riail 960, pointe 4.4). Rásáiltear é suas go haicme 5. Déantar na péirí in aghaidh na haicme in ord tosaithe; má tá corruimhir tiománaithe in aicme, rásálann Dummy (gan scóráil) leis an tiománaí deireanach – nó, gan scaradh docht na n-aicmí, an chéad tiománaí den chéad aicme eile sa chineál céanna báid (ní chlúdaíonn an leabhar rialacha an cás seo). Rásálann gach péire faoi dhó: is é an tosú is luaithe an 1ú iarracht; sa 2ú hiarracht malartaítear na ráschúrsaí agus na báid. Malartaíonn na cineálacha bád – bíonn ceathrar tiománaithe i mbloc.',
  'parallel.strict': 'Scaradh docht na n-aicmí (péirí ón aicme chéanna amháin)',
  'parallel.strictTitle':
    'Air (réamhshocrú, riail 960 pointe 4.4): péirí laistigh d’aicme amháin, Dummy amháin do gach aicme ina bhfuil corruimhir tiománaithe. As: rásálann an tiománaí atá fágtha in aicme den sórt sin in aghaidh an chéad tiománaí den chéad aicme eile sa chineál céanna báid; ní bhíonn Dummy ann ach má tá corruimhir tiománaithe i gcineál báid.',
  'parallel.orderByStartNr': 'Aicmí in ord a n-uimhreach rása is ísle',
  'parallel.orderByStartNrTitle':
    'Ordaítear aicmí cineáil báid de réir a n-uimhreach rása is ísle seachas san ord seasta – m.sh. nuair a thosaíonn an t-ainliú le haicme 3. Fanann na haicmí le chéile. Ceaptha d’uimhreacha rása clasaiceacha (1, 2, 3 …): le huimhreacha in aghaidh na haicme (E01, 101 …) sórtáiltear digití roimh litreacha, agus rásálfadh Dolphin ansin i ndiaidh aicmí 1 go 3.',
  // Rundennamen stehen auch auf den WKR-Bögen (config/sprache.ts bogenTexte, A-11). Re-run = „athrás“, nie
  // „athdhéanamh“ (das ist die Wiederholung nach Ausfall, repeat); Rundenfolge und Kurzformen nach Glossar ga.
  'parallel.round.pre': 'Réamhbhabhta',
  'parallel.round.semi': 'Leathcheannais',
  'parallel.round.small': 'Don tríú háit',
  'parallel.round.final': 'Babhta ceannais',
  'parallel.round.rerun': 'Athrás',
  'parallel.round.rerunOf': '{round} – athrás',
  'parallel.round.rerunOfN': '{round} – athrás {n}',
  'parallel.startlist.title': 'Ord tosaithe',
  'parallel.startlist.start': 'Start',
  'parallel.startlist.cancelled': 'curtha ar ceal',
  'parallel.rounds.title': 'Babhtaí leathcheannais, don tríú háit agus ceannais, agus athrás',
  'parallel.rounds.hint':
    'In aghaidh na haicme (riail 960, pointe 4.4): glacann an ceathrar tiománaithe is fearr sa réamhbhabhta páirt sa bhabhta leathcheannais, na péirí de réir uimhreach rása; rangaítear an ceathrar le chéile de réir suim amanna an dá iarracht. Rásálann an 1ú agus an 2ú sa bhabhta ceannais, an 3ú agus an 4ú sa bhabhta don tríú háit (3ú agus 4ú háit) – dhá bhabhta ar leith, gach ceann acu lena ord tosaithe, a liostaí, a sheicliostaí agus a thorthaí féin; rásáiltear an babhta don tríú háit ar dtús. Má fhanann comhscór san áit a bhfuil cinneadh ag teastáil chun an chéad bhabhta eile a shocrú, déanann na tiománaithe lena mbaineann athrás den dá iarracht (pointe 5.2.6). Glasáiltear gach babhta de láimh in aghaidh na haicme a luaithe a bhíonn an babhta roimhe iontráilte go hiomlán – ansin bíonn a liostaí, a sheicliostaí agus a iontráil ann. Tar éis an bhabhta leathcheannais bíonn an babhta don tríú háit agus an babhta ceannais ar fáil in éineacht, le cnaipe dá chuid féin ag gach ceann acu.',
  'parallel.rounds.assumptions':
    'Toimhdí nach gclúdaíonn riail 960 (eagrú): le 3 thiománaí rangaithe sa réamhbhabhta rásáiltear an babhta leathcheannais le Dummy, agus bíonn an 3ú háit ag an tríú tiománaí ansin; ní bhíonn babhta don tríú háit ag an aicme; le 2 thiománaí rangaithe rásáiltear an babhta ceannais díreach; le 1 tiománaí rangaithe seasann an 1ú háit ón réamhbhabhta. Tiománaí a dhícháilítear sa bhabhta leathcheannais, sa bhabhta don tríú háit nó sa bhabhta ceannais, rangaítear ar deireadh sa bhabhta é (leathcheannais: 4ú háit, don tríú háit: 4ú háit, ceannais: 2ú háit) agus coinníonn sé pointí na háite sin; roinneann beirt tiománaithe dícháilithe an áit. Mar an gcéanna in athrás (don réamhbhabhta, mar a chinn an t-úsáideoir): ní shocraíonn sé ach ord na dtiománaithe atá ar comhscór, agus tiománaí a dhícháilítear ann, rangaítear é san áit dheireanach den ghrúpa. Tosaíonn an uimhir rása is ísle ar ráschúrsa A; rásáiltear an babhta don tríú háit roimh an mbabhta ceannais.',
  // Nur, solange PARALLEL_ANNAHMEN.finalsZusammen gilt (21.11.2026): sonst stimmte der Satz nicht.
  'parallel.rounds.assumptionFinals': 'Glasálann “Gach aicme ar aghaidh” an babhta don tríú háit agus an babhta ceannais le chéile tar éis an bhabhta leathcheannais (eascraíonn an dá cheann ón mbabhta leathcheannais céanna).',
  'parallel.rounds.none': 'Ní bhíonn na babhtaí i ndiaidh an réamhbhabhta ann go dtí go nglasáiltear ord tosaithe an réamhbhabhta (“Glasáil idirfhí”).',
  'parallel.rounds.state.leer': 'glasáilte, gan aon rud iontráilte fós',
  'parallel.rounds.state.laeuft': 'á iontráil',
  'parallel.rounds.state.fertig': 'iomlán',
  'parallel.rounds.staleShort': 'ní oireann sé do na torthaí roimhe a thuilleadh',
  // In den Hinweisen der Listen und der Druckdatei: Solange der Plan nicht passt, gibt es kein Gesamtergebnis.
  'parallel.rounds.staleHint': 'ní oireann an t-ord tosaithe do na torthaí roimhe a thuilleadh: scrios agus glasáil arís',
  'parallel.rounds.stale':
    'Ní oireann ord tosaithe glasáilte den aicme seo do thorthaí an bhabhta roimhe a thuilleadh (mar shampla tar éis agóide nó iontrála ceartaithe). Fanann sé mar a priontáladh é agus ní athraítear go huathoibríoch é. Chun é a shocrú as an nua: scrios an babhta agus glasáil arís é – ansin priontáil liostaí an bhabhta arís. Go dtí sin níl toradh foriomlán sa tslalom comhthreomhar ná comórtas aonair ag an aicme.',
  // „Qualified“ steht in Anführung, wo die Oberfläche auf die (unter UIM englische) Wertungsliste zeigt (SP-01).
  'parallel.rounds.rerun':
    'Comhscór idir {numbers} san áit a bhfuil cinneadh ag teastáil chun an chéad bhabhta eile a shocrú – ní scarann an iarracht aonair is fearr iad ach oiread. Ní mór dóibh athrás a dhéanamh den dá iarracht; ina dhiaidh sin ní áirítear ach am an athrása (riail 960, pointe 5.2.6). Go dtí sin ní thaispeánann torthaí an bhabhta “Qualified” (cáilithe) d’aon duine – sa bhabhta leathcheannais, ní luaitear aon bhabhta ceannais; sa réamhbhabhta tá a bpointí UIM cheana ag na háiteanna taobh thiar de na tiománaithe ar comhscór – tiománaí a dhícháilítear san athrás, rangaítear é san áit dheireanach den ghrúpa.',
  'parallel.rounds.next': 'Ina dhiaidh seo: {round} – {pairs}',
  'parallel.rounds.fix': 'Glasáil {round}',
  // „Alle Klassen weiter“ (Wunsch des Nutzers vom 19.11.2026): die nächste Runde aller Klassen in einem Schritt.
  'parallel.rounds.all': 'Gach aicme ar aghaidh: glasáil {rounds}',
  'parallel.rounds.allHint': 'Glasáiltear an chéad bhabhta eile ag an am céanna do na haicmí seo: {classes}. Idirfhitear an babhta mar an réamhbhabhta: báid bheaga agus mhóra gach re seal.',
  // Zusatz zu allHint, nur wenn „Alle Klassen weiter“ gerade beide Finals einer Klasse festschreibt (21.11.2026).
  'parallel.rounds.allFinals': 'Tar éis an bhabhta leathcheannais, an babhta don tríú háit agus an babhta ceannais le chéile.',
  'parallel.rounds.allStay': 'Fanann siad san áit a bhfuil siad faoi láthair: {classes}',
  'parallel.rounds.stay.laeuft': '{class} ({round} gan a bheith iomlán fós)',
  'parallel.rounds.stay.rerun': '{class} ({round} ar dtús, glasáil in aghaidh na haicme)',
  'parallel.rounds.stay.veraltet': '{class} (ní oireann {round} do na torthaí roimhe a thuilleadh)',
  'parallel.rounds.release': 'Scrios {round} …',
  'parallel.rounds.waiting': '{round}: ní leantar ar aghaidh go dtí go mbeidh an dá iarracht rásáilte ag gach tiománaí nó go mbeidh sé dícháilithe. Iontráiltear na sonraí faoi',
  'parallel.rounds.done': 'Gach babhta rásáilte – tá toradh foriomlán an tslalóim chomhthreomhair socraithe:',
  'parallel.rounds.heat': 'Aicme',
  'parallel.rounds.head': 'Ord tosaithe · tosuithe: {n} (scartar na péirí le líne)',
  'parallel.rounds.planHint': 'Glasáilte agus idirfhite mar an réamhbhabhta: báid bheaga agus mhóra gach re seal, na haicmí san ord a bhí acu sa réamhbhabhta – mar seo a bhíonn na tosuithe ar liostaí na n-oifigeach rása. Rásálann gach péire a dhá iarracht sa bhloc céanna, agus malartaíonn siad ráschúrsaí agus báid don 2ú ceann. Nuair atá a liostaí priontáilte, nuair atá sonraí iontráilte don bhabhta nó nuair atá sé tosaithe sa reáchtáil, ní chuirtear aicme a ghlasáiltear níos déanaí ach ag an deireadh.',
  'parallel.rounds.printed': '{round}: liostaí priontáilte {time} – fanann ord an bhabhta; ní chuirtear aicme a ghlasáiltear níos déanaí ach ag an deireadh.',
  'parallel.rounds.printedShort': 'liostaí priontáilte',
  'parallel.rounds.unprint': 'Scaoil glas an phriontála …',
  'parallel.rounds.unprint.heading': 'Scaoil glas an phriontála – {round}?',
  'parallel.rounds.unprint.text': '{round}: ní áirítear na liostaí mar liostaí priontáilte a thuilleadh ansin. Má ghlasáiltear nó má scriostar aicme ina dhiaidh sin, atheagraítear an babhta (bád beag agus bád mór gach re seal), agus ní mór a liostaí agus a sheicliostaí a phriontáil arís. Má tá sonraí iontráilte don bhabhta nó má tá sé tosaithe sa reáchtáil, fanann a ord seasta mar sin féin.',
  'parallel.rounds.unprint.confirm': 'Scaoil glas an phriontála',
  'parallel.rounds.reorder.heading': 'Atheagraigh {rounds}?',
  'parallel.rounds.reorder.text': 'Tá tosuithe aicmí eile sa bhabhta seo cheana. Leis an aicme nua idirfhitear as an nua é (bád beag agus bád mór gach re seal) – bogann tosuithe na n-aicmí eile. Ní oireann liostaí ná seicliostaí an bhabhta seo atá priontáilte cheana a thuilleadh agus ní mór iad a phriontáil arís.',
  'parallel.rounds.reorder.confirm': 'Glasáil agus atheagraigh',
  'parallel.rounds.release.heading': 'Scrios {round} – {class}?',
  'parallel.rounds.release.text': 'Baintear tosuithe na haicme as ord tosaithe an bhabhta seo; fanann tosuithe aicmí eile ach bogann siad suas ar na liostaí (fad nach bhfuil aon rud iontráilte don bhabhta, idirfhitear as an nua é). Ní oirfidh liostaí ná seicliostaí an bhabhta atá priontáilte cheana a thuilleadh.',
  // {starter} hinter den Doppelpunkt: Vor einem Nomen hinge dessen Anlaut an der Zahl (Glossar ga, zahlformen).
  'parallel.rounds.release.values':
    'Caillfear {n} luach iontráilte (amanna, lochtanna, dícháiliúcháin agus ticeanna “iontráilte”; tiománaithe den aicme sa bhabhta seo: {starter}). Ní féidir é a fháil ar ais ach tríd an stair. | Caillfear {n} luach iontráilte (amanna, lochtanna, dícháiliúcháin agus ticeanna “iontráilte”; tiománaithe den aicme sa bhabhta seo: {starter}). Ní féidir iad a fháil ar ais ach tríd an stair. | Caillfear {n} luach iontráilte (amanna, lochtanna, dícháiliúcháin agus ticeanna “iontráilte”; tiománaithe den aicme sa bhabhta seo: {starter}). Ní féidir iad a fháil ar ais ach tríd an stair. | Caillfear {n} luach iontráilte (amanna, lochtanna, dícháiliúcháin agus ticeanna “iontráilte”; tiománaithe den aicme sa bhabhta seo: {starter}). Ní féidir iad a fháil ar ais ach tríd an stair. | Caillfear {n} luach iontráilte (amanna, lochtanna, dícháiliúcháin agus ticeanna “iontráilte”; tiománaithe den aicme sa bhabhta seo: {starter}). Ní féidir iad a fháil ar ais ach tríd an stair.',
  'parallel.rounds.release.confirm': 'Scrios an babhta',
  'parallel.rounds.release.confirmValues': 'Scrios an babhta agus {n} luach | Scrios an babhta agus {n} luach | Scrios an babhta agus {n} luach | Scrios an babhta agus {n} luach | Scrios an babhta agus {n} luach',
  'parallel.stage.title': 'Torthaí foriomlána',
  'parallel.stage.open': 'Gan toradh foriomlán sa tslalom comhthreomhar fós: {classes}. Cruthaítear é a luaithe a bhíonn a babhtaí go léir rásáilte ag an aicme; glasáiltear na babhtaí faoi',
  'parallel.stage.done': 'Tá toradh foriomlán an tslalóim chomhthreomhair socraithe: {classes}. Áiteanna 1 agus 2 ón mbabhta ceannais, 3 agus 4 ón mbabhta don tríú háit, ó áit 5 ar aghaidh ón réamhbhabhta.',
  'parallel.results.toFinal': 'Ceannais 1–2',
  'parallel.results.toFinal34': 'Don tríú háit',
  'parallel.results.rerunNote': 'Rangú socraithe ag an athrás (pointe 5.2.6): fós cás comhscóir san áit a raibh cinneadh ag teastáil – tar éis an athrása ní áirítear ach a am.',
  'parallel.results.deadHeatSemi': '{class}, babhta leathcheannais: comhscór idir {numbers} ag an teorainn idir an babhta ceannais agus an babhta don tríú háit (3ú agus 4ú háit) – ní scarann an iarracht aonair is fearr iad ach oiread. Ní rásálann ach {n} don 1ú agus don 2ú háit: ní mór do na tiománaithe seo athrás a dhéanamh den dá iarracht, agus ní áirítear ach am an athrása (riail 960, pointe 5.2.6); coinníonn siad na háiteanna a raibh siad ar comhscór orthu. Go dtí go mbeidh an t-athrás rásáilte, ní luaitear san aicme IOMLÁN cé a rásálfaidh cén babhta ceannais. Glasáiltear an t-athrás faoi',
  'parallel.fixed': 'Glasáilte – ní ríomhtar an plean seo arís.',
  'parallel.live': 'Fós oscailte – leanann an plean réimse na dtiománaithe go dtí go nglasáiltear an idirfhí.',
  'parallel.warn.unplaced': 'Níl siad sa phlean glasáilte: {names}. Chun iad a chur leis, díghlasáil an idirfhí agus glasáil arís.',
  'parallel.warn.missing': 'Tiománaithe ón bplean glasáilte nach bhfuil ann a thuilleadh: {n} – tá Dummy ina n-áit; má tá an bheirt i bpéire imithe, cuirtear an tosú ar ceal. Fanann na hionaid eile.',
  'parallel.warn.boat': 'Athraíodh an aicme tar éis glasála: {names}. Ní oireann an péire ná an cineál báid a thuilleadh; díghlasáil an idirfhí agus glasáil arís.',
  'parallel.attempt': 'Iarracht',
  'parallel.smallBoats': 'Báid bheaga:',
  'parallel.largeBoats': 'Báid mhóra:',
  // „Dummy“ bleibt auch in der Mehrzahl unverändert (Glossar ga, unuebersetzt wie „Dolphin“).
  'parallel.plusDummy': '{starters} + {n} Dummy | {starters} + {n} Dummy | {starters} + {n} Dummy | {starters} + {n} Dummy | {starters} + {n} Dummy',
  'parallel.stats': 'Tosuithe: {starts} · Péirí: {pairs} · Bloic: {blocks}',
  'parallel.empty': 'Níl aon tiománaí don tslalom comhthreomhar – ní rásáiltear é ach suas go haicme 5.',
  'parallel.head': 'Ord tosaithe · tosuithe: {n} (scartar bloic de cheathrar tiománaithe le líne)',
  'parallel.boat': 'Bád',
  'parallel.parcoursA': 'Ráschúrsa A',
  'parallel.parcoursB': 'Ráschúrsa B',
  'parallel.cancelled': 'curtha ar ceal – níl ceachtar den bheirt tiománaithe sa tosú seo ann a thuilleadh',
  'parallel.swapTitle': '2ú hiarracht – ráschúrsaí agus báid malartaithe',
  'parallel.dummy': 'Dummy',
  'parallel.dummyNote': 'gan scóráil · {boat}',
  // Die drei Listen je Racecourse: Zeit, Steg, Fahrweg – der Fahrweg heißt hier „cúrsa“ (course), die Bahn „ráschúrsa“.
  'parallel.lists.hint':
    'Sé bhileog in aghaidh an bhabhta: am, pontún agus cúrsa do gach ceann de ráschúrsaí A agus B. Is iad na rónna tosuithe an oird tosaithe ghlasáilte, thar na haicmí go léir; is é ró n an tosú céanna ar na sé bhileog go léir. Taispeántar Dummy mar ró scáthlínithe gan iontrálacha, agus tosú nach bhfuil ag dul ar aghaidh a thuilleadh mar an gcéanna.',
  'parallel.lists.needPlan': 'Ní bhíonn bileoga an tslalóim chomhthreomhair ann go dtí go nglasáiltear a ord tosaithe (“Glasáil idirfhí”) – murach sin bheadh ord eile ar an bpáipéar seachas an ceann a rásálfar níos déanaí:',
  'parallel.lists.round': 'Babhta',
  'parallel.lists.racecourse': 'Ráschúrsa',
  'parallel.lists.pages': 'Roinntear gach bileog léi féin, ar an líon leathanach is lú is féidir, agus scaiptear na tosuithe go cothrom orthu (gan leathanach deireanach atá beagnach folamh): coinníonn bileog an ama níos mó tosuithe in aghaidh an leathanaigh ná bileoga an phontúin agus an ráschúrsa. Ní chríochnaíonn leathanach ach ag deireadh bloic. Insíonn an colún “Start” cé na rónna a bhaineann le chéile. Níl rónna folmha ann – tagann iontráil dhéanach isteach trí ord tosaithe nua.',
  'parallel.runsheet.hint': 'Dhá sheicliosta in aghaidh an bhabhta, ceann amháin do gach ráschúrsa, le bosca do gach leathanach priontáilte dá thrí liosta – cabhraíonn sé leis na leathanaigh chearta a bhailiú agus a choinneáil le chéile. Ní osclaíonn an cód QR atá air san iontráil ach liostaí an ráschúrsa seo. Níl míreanna na scórála ach ar sheicliosta ráschúrsa A. Téann na cruacha chuig an scóráil tar éis an bhabhta.',
  'parallel.attempt.1': '1ú iarracht',
  'parallel.attempt.2': '2ú hiarracht',
  'parallel.results.hint':
    'Do gach babhta agus aicme, liosta na n-iarrachtaí (dhá thábla, a thaispeánann cá háit ar tháinig na soicindí pionóis) agus torthaí an bhabhta, ríofa go leanúnach ó na hiontrálacha – agus torthaí foriomlána an tslalóim chomhthreomhair a luaithe a bhíonn a babhtaí go léir rásáilte ag aicme. Priontáiltear a bhfuil á thaispeáint ag an rogha.',
  'parallel.results.needPlan': 'Ní bhíonn torthaí an tslalóim chomhthreomhair ann go dtí go nglasáiltear a ord tosaithe (“Glasáil idirfhí”) – ní insíonn ach an t-ord tosaithe cé a rásálann ar cén ráschúrsa, iarracht ar iarracht:',
  'parallel.results.empty':
    'Gan iontrálacha don tslalom comhthreomhar fós. Iontráiltear na sonraí faoi',
  'parallel.results.attempts': 'Iarrachtaí',
  'parallel.results.result': 'Torthaí',
  'parallel.results.combined': 'Am iomlán',
  'parallel.results.qualified': 'Cáilithe',
  'parallel.results.continued': '{title} (ar lean)',
  'parallel.results.view': 'Amharc ar na hiarrachtaí',
  'parallel.results.view.attempt': 'de réir iarrachta',
  'parallel.results.view.racecourse': 'de réir ráschúrsa',
  'parallel.results.viewNote':
    'Roinneann an t-amharc liosta na n-iarrachtaí ina “1ú iarracht” agus “2ú hiarracht” (leis an gcolún ráschúrsa) nó ina “Ráschúrsa A” agus “Ráschúrsa B” (leis an gcolún iarracht). Is ionann na luachanna, an rangú agus stampa ama an liosta sa dá cheann.',
  'parallel.results.scope.alles': 'iarrachtaí agus torthaí',
  'parallel.results.scope.attempts': 'iarrachtaí amháin',
  'parallel.results.scope.result': 'torthaí amháin',
  'parallel.results.order': 'Ord',
  'parallel.results.rules':
    'Mar a scóráiltear gach babhta: suimítear amanna an dá iarracht, leis na soicindí pionóis; ní fhágtar aon iarracht as an áireamh. Tiománaí nach bhfuil iarracht rásáilte aige fós, taispeántar é san 1ú háit gan toradh. Réamhbhabhta: dícháilíonn iarracht dícháilithe (X “Níor thosaigh” freisin) an tiománaí ón tslalom comhthreomhar ar fad – áit dheireanach roinnte gan phointí; a luaithe a bhíonn an aicme iomlán, bíonn an {n} is fearr “Qualified” (cáilithe), agus taispeántar pointí UIM de réir a n-áite sa rangú do gach tiománaí taobh thiar díobh. Babhta leathcheannais, babhta don tríú háit agus babhta ceannais: tiománaí a dhícháilítear, rangaítear ar deireadh sa bhabhta é agus coinníonn sé pointí na háite sin. Taispeántar pointí áiteanna 1 agus 2 i dtorthaí an bhabhta ceannais, pointí áiteanna 3 agus 4 i dtorthaí an bhabhta don tríú háit, agus iad go léir sna torthaí foriomlána.',
  'parallel.results.tie': 'Suim chéanna ama ón dá iarracht (le pionóis): rangaítear níos airde an tiománaí a bhfuil an t-am iarrachta aonair is fearr aige (le pionóis).',
  'parallel.results.deadHeat': '{class}, réamhbhabhta: comhscór ag an teorainn cháilithe idir {numbers} – ní scarann an iarracht aonair is fearr iad ach oiread. Ní ghlacann ach an {n} is fearr páirt sa bhabhta leathcheannais agus sna babhtaí ceannais: ní mór do na tiománaithe seo athrás a dhéanamh den dá iarracht, agus ní áirítear ach am an athrása (riail 960, pointe 5.2.6); coinníonn siad na háiteanna a raibh siad ar comhscór orthu. Tiománaí a dhícháilítear san athrás, rangaítear é san áit dheireanach den ghrúpa. Go dtí go mbeidh an t-athrás rásáilte, níl AON tiománaí den aicme “Qualified” (cáilithe), agus níl pointí UIM fós ag na tiománaithe roimh an ngrúpa (ní athróidh na háiteanna taobh thiar a thuilleadh agus tá a bpointí acu cheana); tá dul ar aghaidh na haicme seo blocáilte, glasáiltear an t-athrás faoi',
  'parallel.results.open': 'Gan a bheith iomlán fós: {classes}. Ní thaispeántar “Qualified” (cáilithe) ná pointí go dtí go mbeidh an dá iarracht rásáilte ag gach tiománaí san aicme nó go mbeidh sé dícháilithe.',
  'parallel.results.decided': 'Iomlán, tá na tiománaithe a théann ar aghaidh socraithe: {classes}.',
  'parallel.results.team': 'A luaithe a bhíonn aon rud iontráilte don tslalom comhthreomhar, áiríonn an comórtas foirne de réir pointí UIM pointí an ainlithe agus an tslalóim chomhthreomhair. Tá an comórtas aonair in aghaidh na haicme faoi “Comórtas aonair” (rogha thuas) a luaithe a bhíonn disciplíní na haicme críochnaithe.',
  'parallel.plan.kept': 'Iontráladh luachanna don phlean seo. Fanann sé glasáilte dá bhrí sin fiú má dhíghlasáiltear an idirfhí, agus ní féidir na lasca thuas a athrú – murach sin ní bheadh an páipéar, an iontráil agus an plean ag teacht le chéile a thuilleadh. Ní chuirtear deireadh leis ach le “Scrios na luachanna iontráilte go léir” (Imeacht → Sonraí samplacha), ní nuair a ghlantar an réimse aonair deireanach.',
} satisfies Record<keyof typeof de, string>
