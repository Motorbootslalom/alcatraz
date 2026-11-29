import type de from '../de/listenoptionen'

/**
 * Irisch zu de/listenoptionen.ts – genau dieselben Schlüssel. Wörter nach dem Glossar (src/i18n/glossar/ga.yaml):
 * oifigeach rása = race official (WKR), bileog oifigigh rása = WKR-Bogen, cúrsa = course, ráschúrsa = racecourse,
 * leagan amach = setup, seicliosta = Laufzettel, idirfhí = Verzahnung, lána = Spur, clár taispeána = Anzeigetafel,
 * cead tosaithe = Start-Freigabe, réamhphontún = Vorsteg, meáchan breise = Ausgleichsgewicht. „Regelwerk“ =
 * „leabhar rialacha“ (Gen. „an leabhair rialacha“). Die Stufe des Ausgleichsgewichts heißt „aonad“, nicht „céim“
 * (das ist im Glossar die Stage). Zeilen einer Tabelle „ró“ (Pl. rónna) wie Microsoft Excel auf Irisch.
 * Ein Platzhalter steht nie hinter „do“, „i“, „ar“ (Mutation fiele auf ihn) – dann Doppelpunkt oder „ – “.
 */
export default {
  'wkr.title': 'Oifigigh rása',
  'wkr.intro':
    'Cé atá ag gach liosta – iontráilte uair amháin do na haicmí agus na hiarrachtaí go léir in ionad ar gach liosta arís. Tá a oifigigh rása féin ag gach cúrsa; braitheann an t-ainm ar liosta ar a aicme. Brúigh Enter chun dul go dtí an chéad réimse eile. Ní choinnítear na hainmneacha ach anseo; taispeánann an t-amharc samplach thuas, in aice leis an leagan amach, iad i gceann na liostaí.',
  'wkr.list': 'Liosta',
  'wkr.name': 'Ainm',
  'wkr.nameFor': 'Ainm: {list}, {parcours}',
  'wkr.moreLists': 'Liostaí nach bhfuil in úsáid ach a bhfuil ainm orthu fós',
  'wkr.noClasses': 'gan aicme',
  'wkr.notUsed': 'Níl an liosta seo ag aon aicme ar an gcúrsa seo.',
  'wkr.noParcours': 'Níl aon chúrsa ann fós. Socraítear na cúrsaí agus a n-aicmí faoi',
  'wkr.classesNote':
    'Is iad na liostaí seo liostaí an leagain amach a roghnaíodh. Le leagan amach eile, coinnítear na hainmneacha do na liostaí atá ann freisin. Na haicmí ar gach cúrsa: socraítear iad faoi',
  'wkr.privacyNote': 'Tá na hainmneacha sa chúltaca ach ní sa teimpléad: ní bhíonn ainmneacha daoine i dteimpléad.',
  'wkr.languageFor': 'Teanga na bileoige {list}, {parcours}',
  'wkr.languageAll': 'Teanga gach bileoige:',
  'wkr.languageAllApply': 'Cuir i bhfeidhm',
  'wkr.languageAllSame': 'Tá gach bileog sa teanga seo: {language}.',
  'wkr.languageAllParallel': 'Baineann “Teanga gach bileoige …” leis an dá thábla, ráschúrsaí A agus B freisin.',
  // Sätze ohne Aufzählung genau zweier Sprachen (Plan Sprachen §1.5, 28.11.2026): Das Regelwerk kann mehr anbieten.
  // Ausnahme Aushang der Codes: eigene Sprache unter Einstellungen → Listen (SP-01, Nutzer 28.11.2026).
  'wkr.languageNote': 'Le hais gach ainm tá teanga a bhileoige mar chód gearr, dátheangach le “+EN” (mar shampla DE+EN): in aghaidh an liosta agus an chúrsa, mar go suíonn grúpa ar leith ar gach cúrsa, agus do na haicmí agus na hiarrachtaí go léir. Is í teanga an leabhair rialacha ({language}) an réamhshocrú; priontáiltear na liostaí eile inti – seachas na seicliostaí agus fógra na gcód, a socraítear a dteanga faoi Socruithe → Liostaí.',
  'wkr.parallel.title': 'Slalom comhthreomhar: ráschúrsa A agus B',
  // „sa slalom“ verlangte „sa tslalom“ (t vor s nach sa) – darum der Doppelpunkt vorn.
  'wkr.parallel.intro': 'Slalom comhthreomhar: cé atá ag gach bileog – am, pontún agus cúrsa in aghaidh an ráschúrsa. Tá teanga na bileoige in aice leis an ainm, in aghaidh an ráschúrsa agus an liosta – ar leith ón ainliú.',

  'preview.title': 'Cuma na liostaí',
  'preview.mark': 'Sampla',
  'preview.tabs': 'Ionaid an leagain amach',
  'preview.intro':
    'Liostaí an leagain amach a roghnaíodh d’aicme amháin, cluaisín amháin in aghaidh an ionaid – le huimhreacha rása samplacha in ionad tiománaithe fíora. Ní phriontáiltear an t-amharc samplach riamh.',
  'preview.names':
    'Taispeántar i gceann an liosta an t-ainm atá sannta don liosta ar chúrsa na haicme – le taispeáint amháin. Mura bhfuil aon duine sannta, feictear an líne bhán mar a bhíonn ar pháipéar. Ní féidir ainmneacha a iontráil ach faoi',
  'preview.class': 'Aicme',
  'preview.rows': 'Rónna samplacha',
  'preview.sprache': 'Teanga',
  'preview.sprache.eingeteilt': 'de réir an leithdháilte',
  'preview.uebung': 'Is féidir le hoifigigh rása iontráil a chleachtadh ar fhón nó ar thaibléad – scan an cód QR le do ghléas féin:',
  'preview.numberPrefix': 'S',
  // Nach einer Zahl die Einzahl; „liosta“ (l) zeigt keine geschriebene Mutation – alle fünf Formen gleich.
  'preview.count': '{n} liosta | {n} liosta | {n} liosta | {n} liosta | {n} liosta',
  'preview.countParallel':
    '{n} liosta (slalom comhthreomhar) | {n} liosta (slalom comhthreomhar) | {n} liosta (slalom comhthreomhar) | {n} liosta (slalom comhthreomhar) | {n} liosta (slalom comhthreomhar)',
  // tosú: 1 tosú | 2 thosú | 5 thosú | 7 dtosú | 11 tosú (Glossar zahlformen).
  'preview.parallelNote':
    'Slalom comhthreomhar: réamhbhabhta amháin le {n} tosú, uimhreacha rása samplacha i mbloic mar a phriontáiltear iad (4 nó 2 thosú) agus ró Dummy amháin mar léiriú. Anseo, áiríonn “Rónna samplacha” na tosuithe, slánaithe suas go péirí iomlána (déanann gach péire dhá iarracht). | Slalom comhthreomhar: réamhbhabhta amháin le {n} thosú, uimhreacha rása samplacha i mbloic mar a phriontáiltear iad (4 nó 2 thosú) agus ró Dummy amháin mar léiriú. Anseo, áiríonn “Rónna samplacha” na tosuithe, slánaithe suas go péirí iomlána (déanann gach péire dhá iarracht). | Slalom comhthreomhar: réamhbhabhta amháin le {n} thosú, uimhreacha rása samplacha i mbloic mar a phriontáiltear iad (4 nó 2 thosú) agus ró Dummy amháin mar léiriú. Anseo, áiríonn “Rónna samplacha” na tosuithe, slánaithe suas go péirí iomlána (déanann gach péire dhá iarracht). | Slalom comhthreomhar: réamhbhabhta amháin le {n} dtosú, uimhreacha rása samplacha i mbloic mar a phriontáiltear iad (4 nó 2 thosú) agus ró Dummy amháin mar léiriú. Anseo, áiríonn “Rónna samplacha” na tosuithe, slánaithe suas go péirí iomlána (déanann gach péire dhá iarracht). | Slalom comhthreomhar: réamhbhabhta amháin le {n} tosú, uimhreacha rása samplacha i mbloic mar a phriontáiltear iad (4 nó 2 thosú) agus ró Dummy amháin mar léiriú. Anseo, áiríonn “Rónna samplacha” na tosuithe, slánaithe suas go péirí iomlána (déanann gach péire dhá iarracht).',
  'preview.parallelNoteEmpty':
    'Slalom comhthreomhar: gan rónna samplacha, liostaí réamhbhabhta gan aon tosú. Ó ró samplach amháin suas, feictear na bloic (4 nó 2 thosú) agus an ró Dummy; anseo, áiríonn “Rónna samplacha” na tosuithe, slánaithe suas go péirí iomlána.',
  'preview.parcours': 'cúrsa de réir na hidirfhí: {parcours}',
  'preview.noParcours': '{class}: níl an aicme ar aon chúrsa fós – mar sin níl aon ainm i gceann na bileoige, agus tá na bileoga i dteanga an leabhair rialacha. Socraítear aicmí na gcúrsaí faoi',
  'preview.noLists': 'Níl aon liosta ag an leagan amach seo – {class}.',

  // „ró“ (r) zeigt keine geschriebene Mutation – alle fünf Formen gleich.
  'sheet.overflow':
    '⚠ Ní théann sé ar bhileog A4 amháin (thart ar {n} ró sa bhreis): bogann an cur síos agus an síniú go leathanach eile nuair a phriontáiltear é – taispeánann an líne dhearg deireadh an leathanaigh. | ⚠ Ní théann sé ar bhileog A4 amháin (thart ar {n} ró sa bhreis): bogann an cur síos agus an síniú go leathanach eile nuair a phriontáiltear é – taispeánann an líne dhearg deireadh an leathanaigh. | ⚠ Ní théann sé ar bhileog A4 amháin (thart ar {n} ró sa bhreis): bogann an cur síos agus an síniú go leathanach eile nuair a phriontáiltear é – taispeánann an líne dhearg deireadh an leathanaigh. | ⚠ Ní théann sé ar bhileog A4 amháin (thart ar {n} ró sa bhreis): bogann an cur síos agus an síniú go leathanach eile nuair a phriontáiltear é – taispeánann an líne dhearg deireadh an leathanaigh. | ⚠ Ní théann sé ar bhileog A4 amháin (thart ar {n} ró sa bhreis): bogann an cur síos agus an síniú go leathanach eile nuair a phriontáiltear é – taispeánann an líne dhearg deireadh an leathanaigh.',
  'sheet.backOverflow':
    '⚠ Tá an cur síos níos airde ná an leath den bhileog a fheictear nuair a fhilltear suas í, agus gearrfar é sa phrionta.',

  'listopt.title': 'Liostaí',
  'listopt.birthdate': 'Taispeáin an dáta breithe ar liostaí na dtiománaithe',
  'listopt.origin': 'Bunús ar liostaí na dtiománaithe',
  'listopt.note': 'Taispeánann na torthaí an bunús mar ghiorrúchán nuair atá ceann socraithe. Mura bhfuil giorrúchán ann, taispeántar an t-ainm iomlán.',
  // Die Namen der Sprachen stehen nicht im Katalog: Eigennamen aus i18n/sprachen.ts sprachName (A-20, 28.11.2026).
  'listopt.language': 'Teanga na liostaí',
  'listopt.language.rule': 'Priontáiltear gach liosta i dteanga an leabhair rialacha {rulebook}: {language} – is cuma cén teanga atá sa chomhéadan. Baineann sé seo le liostaí na dtiománaithe, liostaí meáchain, liosta an réamhphontúin, na torthaí agus – mura roghnaítear a mhalairt – fógra na gcód.',
  'listopt.language.sheets': 'Maidir le bileoga oifigigh rása, is féidir an teanga a roghnú in aghaidh na bileoige agus an chúrsa – aon teanga de chuid an leabhair rialacha, dátheangach le Béarla freisin:',
  'listopt.language.sheetsFixed': 'Priontáiltear bileoga oifigigh rása sa teanga seo freisin: níl téacsanna an leabhair rialacha ach sa teanga seo.',
  // Sprache des Aushangs der Codes (SP-01, Nutzer 28.11.2026); „fógra na gcód“ wie lists.kind.codes („code notice“).
  'listopt.codes.sprache': 'Teanga d’fhógra na gcód',
  'listopt.codes.sprache.regelwerk': 'de réir an leabhair rialacha ({language})',
  'listopt.codes.sprache.hint': 'Crochtar fógra na gcód ag an bpontún do thiománaithe agus d’oifigigh rása – i dteanga náisiúnta más mian leat, ina haonar nó le Béarla, agus mar an gcéanna sa leabhrán torthaí. Fanann na torthaí, liostaí na dtiománaithe agus liostaí meáchain i dteanga an leabhair rialacha.',
  'listopt.runsheet.sprache': 'Teanga na seicliostaí',
  'listopt.runsheet.sprache.oberflaeche': 'ar nós an chomhéadain ({language})',
  'listopt.runsheet.sprache.hint': 'Fanann na seicliostaí leis an bhfoireann torthaí agus ní dhéantar iad a fhoilsiú: mura roghnaítear a mhalairt, priontáiltear iad i dteanga an chomhéadain má thairgeann an leabhar rialacha í, nó i dteanga an leabhair rialacha murach sin. Is féidir aon teanga den leabhar rialacha a roghnú.',
  // „Form“ = cruth, nicht „leagan amach“ (das ist im Glossar der Aufbau).
  'listopt.runsheet': 'Cruth na seicliostaí',
  'listopt.runsheet.seite': 'líne amháin in aghaidh an leathanaigh (bosca chun tosaigh)',
  'listopt.runsheet.liste': 'líne amháin in aghaidh na bileoige (boscaí taobh le taobh)',
  'listopt.runsheet.hint': '“Líne amháin in aghaidh an leathanaigh”: tá a líne féin ag gach leathanach priontáilte agus an bosca chun tosaigh (“Geata 1 / 3 / 5 – leathanach 1”); má tá go leor leathanach ann, leagtar na línte amach i roinnt colún. Teastaíonn níos lú spáis ó “Líne amháin in aghaidh na bileoige”: tá boscaí na leathanach taobh le taobh agus uimhir an leathanaigh in aice le gach ceann.',
  'listopt.wkr.title': 'Bileoga oifigigh rása',
  'listopt.wkr.blank': 'Rónna folmha in aghaidh na haicme',
  'listopt.wkr.blankHint': 'Faigheann duine a iontráiltear tar éis na priontála ceann de na rónna folmha ag deireadh na haicme, líonta de láimh. Má théann bileog thar roinnt leathanach, bíonn siad ar gach leathanach.',
  'listopt.wkr.blankPage': 'Rónna folmha in aghaidh an leathanaigh',
  'listopt.wkr.blankPageHint': 'Páipéar a spáráil: ar bhileoga comhroinnte roinneann aicmí an leathanaigh na rónna folmha. Bíonn siad uair amháin ag deireadh gach leathanaigh faoi “Iontrálacha déanacha” in ionad i ndiaidh gach aicme. Dá gcosnóidís bileog eile ina n-aonar, fágtar ar lár iad go léir ach ceann amháin.',
  'listopt.wkr.blankPageHintFolge': 'Bileoga comhroinnte san ord tosaithe: bíonn na rónna folmha ag deireadh gach leathanaigh le cill aicme fholamh – d’iontrálacha déanacha aon aicme. Dá gcosnóidís bileog eile ina n-aonar, fágtar ar lár iad go léir ach ceann amháin.',
  'listopt.wkr.blankSingle': 'Rónna folmha in aghaidh na haicme (bileoga le haicme amháin)',
  'listopt.wkr.perClass': 'Difriúil d’aicmí aonair',
  'listopt.wkr.blankFor': 'Rónna folmha – {name}',
  'listopt.wkr.reset': 'Ar ais go {n} do gach aicme',
  'listopt.wkr.back': 'Priontáil an cur síos (pionóis, dícháilithe, léaráid an chúrsa) ar chúl na bileoige',
  'listopt.wkr.backHint': 'Fágann sé seo níos mó spáis do thiománaithe ar thosach na bileoige – úsáideach do leaganacha amach le cur síos mór. Priontáil ar an dá thaobh.',
  'listopt.wkr.clubJoint': 'Spáráil páipéar: gach aicme de liosta ar bhileog amháin, gan léaráid an chúrsa',
  'listopt.wkr.clubJointHint': 'Baineann sé le craobhacha club. Bíonn colúin nach bhfuil ag aicme stríocach ina rónna. Gan an rogha seo, fanann liostaí le léaráid an chúrsa ina gceann amháin in aghaidh na haicme, ionas go bhfeicfidh gach aicme a léaráid féin.',
  // Meisterschaft (DM, UIM): gemeinsame Bögen auf Wunsch, Vorgabe aus (R11-03, 26.11.2026).
  'listopt.wkr.joint': 'Bileoga comhroinnte: aicmí a bhfuil bileoga comhionanna acu ar leathanach amháin',
  'listopt.wkr.jointHint': 'Gan é, bíonn a bileoga féin ag gach aicme i gcraobh. Nuair atá sé ar siúl, roinneann aicmí a bhfuil bileoga comhionanna acu (na colúin chéanna, an léaráid chéanna den chúrsa) leathanach – mar a bhíonn ag craobh chlub. Fanann liostaí a bhfuil léaráid dhifriúil acu ó aicme go haicme ina gceann amháin in aghaidh na haicme. Clúdaíonn seicliosta ansin na haicmí go léir a roinneann bileoga, de ghnáth an cúrsa iomlán agus an iarracht iomlán. Fanann an scóráil in aghaidh na haicme.',
  'listopt.wkr.jointPaperHint': 'Bíonn colúin nach bhfuil ag aicme stríocach ina rónna. Gan léaráid an chúrsa níl ach an cur síos ag an oifigeach rása – má thiomáineann na haicmí cúrsaí difriúla, níl léaráid na haicme aige. Gan an rogha seo, fanann liostaí le léaráidí difriúla ina gceann amháin in aghaidh na haicme.',
  'listopt.wkr.folge': 'Aicmí ar bhileoga comhroinnte',
  'listopt.wkr.folge.getrennt': 'ar leith: bloc amháin in aghaidh na haicme, an aicme mar cheannteideal os a chionn',
  'listopt.wkr.folge.verzahnung': 'de réir na hidirfhí: measctha san ord tosaithe, an aicme i gcolún in aice leis an uimhir rása',
  'listopt.wkr.folgeHint': 'Baineann sé le gach bileog a bhfuil roinnt aicmí uirthi – le “Spáráil páipéar” nó gan é. “De réir na hidirfhí”: léann an t-oifigeach rása an bhileog ó bharr go bun san ord ina dtagann na báid; bíonn na rónna folmha d’iontrálacha déanacha ag deireadh gach leathanaigh. Leanann an iontráil sonraí an t-ord céanna rónna. Fanann an scóráil in aghaidh na haicme sa dá chás.',
  'listopt.wkr.rows': 'Tiománaithe in aghaidh an leathanaigh (0 = uathoibríoch)',
  'listopt.wkr.splitFrom': 'Roinn ó … tiománaí ar aghaidh (0 = i gcónaí)',
  'listopt.wkr.rowsHint': 'Uathoibríoch: tomhaistear cad a théann ar bhileog agus roinntear go cothrom ina chúigí (24 tiománaí → 15 + 9). Le huimhir sheasta (5 ar a laghad), bíonn an líon sin tiománaithe ar gach leathanach. Ní bhaineann “Roinn ó” ach le huimhir sheasta: ní roinntear ach aicmí a bhfuil an méid sin tiománaithe ar a laghad iontu – le 15 agus 25, faigheann aicmí de 25 nó níos mó 15 in aghaidh an leathanaigh, fanann aicmí níos lú ar bhileog amháin. Mura dtéann leathanach ar an mbileog mar sin, roinntear go huathoibríoch é. Áiríonn na seicliostaí na leathanaigh mar a phriontáiltear iad.',
  'listopt.wkr.rowsClub': 'Craobh chlub: ní bhaineann an uimhir sheasta le bileoga comhroinnte roinnt aicmí. Roinntear go huathoibríoch iad i gcónaí, ionas nach dtéann aon aicme thar dhá bhileog gan ghá.',
  'listopt.wkr.rowsJoint': 'Bileoga comhroinnte roinnt aicmí: ní bhaineann an uimhir sheasta leo. Roinntear go huathoibríoch iad i gcónaí, ionas nach dtéann aon aicme thar dhá bhileog gan ghá.',
  'listopt.wkr.rowsParallel': 'Slalom comhthreomhar: roinntear gach bileog léi féin, ar an líon leathanach is lú is féidir, go cothrom agus i gcónaí ag deireadh bloic (4 nó 2 thosú). Is iad “Tiománaithe in aghaidh an leathanaigh” agus “Roinn ó” an teorainn uachtarach tosuithe in aghaidh an leathanaigh ansin, slánaithe síos go bloic iomlána.',
  'listopt.wkr.parallelZebra': 'Slalom comhthreomhar: gach dara ró liath',
  'listopt.wkr.parallelZebraHint': 'Ar bhileoga oifigigh rása agus ar na hoird tosaithe (slalom comhthreomhar). Fanann ró Dummy stríocach, agus fanann an líne throm ag deireadh gach bloic.',
  'listopt.wkr.combo': 'Déanann geata 5 monatóireacht ar an ráschúrsa freisin',
  'listopt.wkr.comboHint': 'Breathnaíonn oifigeach rása amháin ar an dul isteach i ngeata 5 agus ar an ráschúrsa ar bhileog amháin (“{list}”); fágtar an bhileog ráschúrsa ar leith ar lár. An méid atá iontráilte cheana do gheata 5 (dícháiliú, nóta, tic “taifeadta”, ainm an oifigigh rása), bogann sé chuig an mbileog chomhroinnte agus ar ais nuair a mhúchtar é. Coinnítear baoithe, pionóis agus amanna ar aon nós.',
  'listopt.wkr.extra': 'Bileoga breise',
  'listopt.wkr.extraPreset': '(réamhshocrú: {rulebook})',
  'listopt.wkr.extraHint': 'Bileoga nach bhfuil sa leagan amach “{setup}” féin. An méid a roghnaítear anseo, priontáiltear é, coinnítear é i sannadh na n-oifigeach rása, iontráiltear é, scóráiltear é agus áirítear é ar an seicliosta mar bhileoga an leagain amach. Tá na bileoga a éilíonn an leabhar rialacha roghnaithe cheana agus is féidir iad a dhíroghnú.',
  'listopt.wkr.sides': 'Taobhanna na mbaoithe: ainmneacha',
  'listopt.wkr.sidesHint': 'Seo mar a thugtar ar an dá bhaoi de gheata ar bhileoga oifigigh rása agus san iontráil sonraí. Tugann na torthaí R agus L orthu i gcónaí.',
  'listopt.results.title': 'Torthaí',
  'listopt.results.hint': 'Tá dhá leagan ann: “Clár fógraí” don liosta poiblí agus “Inmheánach” duit féin. Athraítear eatarthu díreach ag na torthaí.',
  'listopt.results.names': 'Ainmneacha',
  'listopt.results.names.voll': 'iomlán',
  'listopt.results.names.kurz': 'sloinne giorraithe (M.)',
  'listopt.results.names.ohne': 'gan ainmneacha',
  'listopt.results.internNames': 'Taispeántar na hainmneacha go hiomlán anseo i gcónaí.',

  'listopt.logo.title': 'Lógónna ar na liostaí',
  'listopt.logo.hint': 'Lógó amháin ar chlé agus ceann eile ar dheis i gceanntásc gach liosta a phriontáiltear, agus ar bhileoga oifigigh rása agus ar sheicliostaí freisin. Gan lógó, fanann an ceanntásc mar atá. Laghdaítear an íomhá nuair a léitear isteach í, agus coinnítear sa chúltaca agus sa teimpléad í.',
  'listopt.logo.links': 'Lógó ar chlé',
  'listopt.logo.rechts': 'Lógó ar dheis',
  'listopt.logo.choose': 'Roghnaigh íomhá …',
  'listopt.logo.replace': 'Ionadaigh …',
  'listopt.logo.remove': 'Bain',
  'listopt.logo.preview': 'Réamhamharc: {seite}',
  'listopt.logo.empty': 'Gan lógó',
  'listopt.logo.info': '{breite} × {hoehe} px · {format} · {kb} kB',
  'listopt.logo.lowRes': 'Ag airde {mm} mm, níl ach thart ar {dpi} dpi ann – d’fhéadfadh sé a bheith doiléir sa phrionta.',
  'listopt.logo.busy': 'Íomhá á laghdú …',
  'listopt.logo.height': 'Airde na lógónna (mm)',
  'listopt.logo.heightHint': 'Baineann sé leis an dá lógó ar gach liosta: {min} go {max} mm, réamhshocrú {vorgabe} mm; ar bhileoga oifigigh rása {bogen} mm ar a mhéad. Leanann an leithead an cóimheas treoíochta ({breite} mm ar a mhéad). Fágann lógónna níos airde níos lú spáis do rónna – athroinntear leathanaigh na liostaí dá réir.',
  'listopt.logo.error.typ': 'Ní thacaítear leis an bhformáid comhaid seo – úsáid PNG, JPEG, WebP, GIF nó SVG.',
  // Zahl nicht vor das Nomen (Glossar zahlformen.ohne_zahl): „meigipicteilíní: {mp}“.
  'listopt.logo.error.gross': 'Tá an íomhá rómhór (ar a mhéad: {mb} MB, meigipicteilíní: {mp}). Fanann an lógó roimhe seo.',
  'listopt.logo.error.lesbar': 'Níorbh fhéidir an íomhá a léamh. Fanann an lógó roimhe seo.',
  'listopt.logo.error.speicher': 'Leis an lógó seo bheadh stóras an bhrabhsálaí lán. Fanann an lógó roimhe seo – roghnaigh íomhá níos lú.',

  // Anzeigetafel (Plan vom 16.11.2026): „clár taispeána“ (Glossar display_board, Gen. „an chláir thaispeána“),
  // vorläufig wie das englische „display board“ – das Rulebook hat kein Wort dafür. Die Bedienung steht im Reiter
  // „Betrieb“ (betrieb.ts).
  'listopt.anzeige.title': 'Clár taispeána',
  'listopt.anzeige.hint':
    'Taispeánann an clár taispeána, i bhfuinneog dá chuid féin, cé atá ag tosú – ceadaithe faoi “Reáchtáil”. Socraítear anseo cad a thaispeánann sé. Ní thaispeánann sé dátaí breithe, meáchain ná luachanna iontráilte riamh.',
  'listopt.anzeige.kopfzeile': 'Ceanntásc',
  'listopt.anzeige.kopfzeile.zeigen': 'Taispeáin an ceanntásc',
  'listopt.anzeige.kopfzeile.hint': 'Fág folamh: ainm agus bliain na himeachta.',
  'listopt.anzeige.bereiche': 'Cúrsaí ar an gclár taispeána comhroinnte',
  'listopt.anzeige.bereiche.hint': 'Taobh le taobh nó ceann os cionn a chéile, ag brath ar an scáileán. Faoi “Reáchtáil” is féidir clár taispeána dá chuid féin a thabhairt do gach cúrsa freisin.',
  'listopt.anzeige.bereiche.parallel':
    'Ní thaispeánann an clár taispeána comhroinnte an slalom comhthreomhar uaidh féin go dtí go mbeidh babhta curtha ar siúl ansin; anseo is féidir é a roghnú nó a dhíroghnú go buan freisin.',
  'listopt.anzeige.davor': 'Taispeáin an tosú roimhe seo',
  'listopt.anzeige.parcoursName': 'Taispeáin ainm an chúrsa',
  // Nur unter UIM (Parallel-Slalom); Entscheidung des Nutzers vom 16.11.2026: Lage von A und B je nach Standort.
  'listopt.anzeige.parallelAnordnung': 'Slalom comhthreomhar: ráschúrsaí A agus B ar an gclár taispeána',
  'listopt.anzeige.parallelAnordnung.a-links': 'Ráschúrsa A ar chlé, B ar dheis',
  'listopt.anzeige.parallelAnordnung.b-links': 'Ráschúrsa B ar chlé, A ar dheis',
  'listopt.anzeige.parallelAnordnung.a-oben': 'Ráschúrsa A thuas, B thíos',
  'listopt.anzeige.parallelAnordnung.b-oben': 'Ráschúrsa B thuas, A thíos',
  'listopt.anzeige.parallelAnordnung.hint':
    'Ag brath ar an áit a bhfuil an clár taispeána – mar a fheiceann an lucht féachana na ráschúrsaí: taobh le taobh le líne dheighilte ingearach, ceann os cionn a chéile le líne chothrománach. Coinníonn an cead tosaithe, an t-ord tosaithe agus an liosta don lucht féachana A roimh B.',
  'listopt.anzeige.namen': 'Ainmneacha',
  'listopt.anzeige.namen.aushang': 'mar ar na torthaí foilsithe ({art})',
  'listopt.anzeige.skala': 'Méid an chló (%)',
  'listopt.anzeige.skala.hint': '{min} go {max} %, réamhshocrú 100 %. Éiríonn línte atá rófhada níos lú ar aon nós in ionad iad a ghearradh.',
  'listopt.anzeige.sprache': 'Teanga an chláir thaispeána',
  'listopt.anzeige.sprache.regelwerk': 'ar nós na liostaí ({language})',
  'listopt.anzeige.logos': 'Lógónna in aice leis an gceanntásc',
  'listopt.anzeige.logos.hint': 'Na lógónna ó “{logos}”, ar chlé agus ar dheis – ar chlár taispeána an ríomhaire seo amháin.',

  // Startfolge im Betrieb (Plan vom 16.11.2026, E2): wie die Start-Freigabe umstellt; E3: Am/Vor Steg, Startabstände.
  'listopt.betrieb.title': 'Ord na dtosuithe sa reáchtáil',
  'listopt.betrieb.hint':
    'Conas a athraíonn an cead tosaithe ord na dtosuithe nuair a bhogtar tosú. Ní athraíonn sé an idirfhí ná bileoga oifigigh rása riamh.',
  'listopt.betrieb.verzahnungHalten': 'Coinnigh an idirfhí nuair a bhogtar tosú',
  'listopt.betrieb.verzahnungHalten.hint':
    'Nuair a bhogtar tosú laistigh dá iarracht, bogann a lána leis: mar sin ní leanann dhá thosú den lána céanna a chéile ansin, agus fanann am ag an bpontún chun báid a athrú. Isteach in iarracht eile, téann sé go díreach go dtí an sprioc. Múch é má theastaíonn ord díreach mar atá sé.',
  'listopt.betrieb.steg': 'Ag an bpontún agus ag an réamhphontún',
  'listopt.betrieb.amSteg': 'Tosuithe ag an bpontún',
  'listopt.betrieb.vorSteg': 'Tosuithe ag an réamhphontún',
  'listopt.betrieb.steg.hint':
    'I ndiaidh an tosaithe sa bhád, bíonn an líon seo tosuithe “ag an bpontún”, na cinn ina dhiaidh “ag an réamhphontún” (0 go {max} an ceann) – ar an liosta don lucht féachana agus san ord tosaithe. “Am go dtí an réamhphontún”: caithfidh gach duine acu siúd a bheith ag an réamhphontún.',
  'listopt.betrieb.wkr': 'Riaráiste in iontráil na n-oifigeach rása',
  'listopt.betrieb.wkrRueckstand': 'Rabhadh ó … tosú oscailte ar aghaidh',
  'listopt.betrieb.wkrWarnung': 'Nuair atá riaráiste ann',
  'listopt.betrieb.wkrWarnung.warnen': 'rabhadh amháin',
  'listopt.betrieb.wkrWarnung.nachfragen': 'fiafraigh sula dtaispeántar',
  'listopt.betrieb.wkrAuto': 'Mód uathoibríoch: taispeáin an chéad tosú eile a luaithe a bheidh seolta ag oifigigh rása uile an ráschúrsa',
  // Zahl nicht vor „soicind“ (Glossar zahlformen.ohne_zahl): „ó {n} s“.
  'listopt.betrieb.wkrAuto.hint': 'Ní oibríonn sé ach nuair a iontráiltear gach liosta ráschúrsa go digiteach ar ghléas. Comhaireann an cead tosaithe síos ó {n} s agus is féidir é a stopadh; ní thagann iarracht nua, tosuithe le déanamh suas ná tosuithe curtha siar uathu féin riamh.',
  'listopt.betrieb.wkr.hint':
    'Do liostaí amháin a iontrálann na hoifigigh rása ar ghléas: má tá oiread tosuithe taispeánta oscailte ar liosta agus atá socraithe anseo ({min} go {max}; 1 = níor sheol an t-oifigeach rása an tosú deireanach fós), feictear rabhadh os cionn “An chéad tosú eile”; le “fiafraigh”, fiafraíonn an cead tosaithe roimh gach tosú a thaispeánann sé – ar an ríomhaire rialaithe agus ar an bhfón don chead tosaithe. Má iontrálann tú geata 5 nó feistiú go digiteach le roinnt bád ar an uisce, socraigh uimhir níos airde. Ní áirítear riamh liostaí ar sos, liostaí logáilte amach ná liostaí páipéir. Ní chuirtear bac ar aon rud riamh – stopfadh fón ar theip air an comórtas ar shlí eile.',
  'listopt.betrieb.abstaende': 'Eatraimh idir tosuithe',
  'listopt.betrieb.abstaende.hint':
    'An t-eatramh idir dhá thosú i soicindí ({min} go {max}), an rith agus athrú an bháid le chéile – meastar na hamanna feithimh uaidh san ord tosaithe agus sa liosta don lucht féachana. Nuair atá líon na n-eatramh tomhaiste in aicme {ab} nó níos mó, baintear úsáid as meán an tomhais, roimhe sin an luach saincheaptha, nó an réamhshocrú: réamhshocrú an leabhair rialacha nó meáin DM 2025. Má fholmhaítear réimse, is ionann é agus an réamhshocrú arís.',
  'listopt.betrieb.abstaende.klasse': 'Aicme',
  'listopt.betrieb.abstaende.vorgabe': 'Réamhshocrú',
  'listopt.betrieb.abstaende.eigen': 'Luach saincheaptha (s)',
  'listopt.betrieb.abstaende.gemessen': 'Tomhaiste',
  'listopt.betrieb.abstaende.gilt': 'I bhfeidhm',
  // eatramh (Vokal): 1 eatramh | 2 eatramh | 5 eatramh | 7 n-eatramh | 11 eatramh (Glossar zahlformen).
  'listopt.betrieb.abstaende.anzahl': '{n} eatramh | {n} eatramh | {n} eatramh | {n} n-eatramh | {n} eatramh',
  'listopt.betrieb.abstaende.zuletzt': 'deireanach: {zeit}',
  'listopt.betrieb.abstaende.quelle.messung': 'tomhaiste',
  'listopt.betrieb.abstaende.quelle.eigen': 'luach saincheaptha',
  'listopt.betrieb.abstaende.quelle.vorgabe': 'réamhshocrú',
  'listopt.betrieb.abstaende.messungen':
    'Tomhaiseadh {n} eatramh go dtí seo. | Tomhaiseadh {n} eatramh go dtí seo. | Tomhaiseadh {n} eatramh go dtí seo. | Tomhaiseadh {n} n-eatramh go dtí seo. | Tomhaiseadh {n} eatramh go dtí seo.',
  'listopt.betrieb.abstaende.uebernehmen': 'Glac leis na luachanna tomhaiste mar réamhshocruithe',
  'listopt.betrieb.abstaende.uebernehmen.hint':
    'Faigheann gach aicme a bhfuil líon a n-eatramh tomhaiste {ab} ar a laghad a meán mar luach saincheaptha – téann sé leis an teimpléad go dtí an chéad imeacht eile.',
  'listopt.betrieb.abstaende.alleVorgabe': 'Gach ceann ar ais go dtí an réamhshocrú',
  // Gerätebetrieb (E6, SettingsView `#geraete`): der ntfy-Server; bedient wird unter Betrieb → Geräte.
  'listopt.startnr.title': 'Uimhreacha rása de réir méid na veiste',
  'listopt.startnr.hint':
    'Ní bhaineann sé ach le huimhreacha rása de réir aicme: i ngach aicme, baineann raon uimhreacha le grúpa méide amháin de na veisteanna (áirítear XS le S–M, XXXL le XXL). Tugann “Sann go huathoibríoch” an chéad uimhir shaor eile ón raon dá mhéid do gach tiománaí; mura bhfuil ach raonta de mhéid amháin ag aicme, baineann sé le gach duine. Má tá an raon lán nó ar iarraidh, fanann an uimhir folamh agus luaitear an tiománaí sa chluaisín “Tiománaithe” – sann an uimhir de láimh ansin. Fanann na huimhreacha atá ann cheana go dtí go sanntar as an nua iad.',
  'listopt.startnr.klasse': 'Aicme',
  'listopt.startnr.von': 'ó',
  'listopt.startnr.bis': 'go',
  'listopt.startnr.gruppe': 'Méid',
  'listopt.startnr.keine': 'gan raonta – as a chéile',
  'listopt.startnr.neu': '+ Raon',
  'listopt.startnr.entfernen': 'Bain an raon',
  'listopt.startnr.vorgabe': 'Réamhshocrú ({rulebook})',
  'listopt.startnr.eigen': 'saincheaptha',
  'listopt.startnr.unlesbar': 'Ní sraith ardaitheach d’uimhreacha rása na haicme seo í – ní úsáidtear í.',
  'listopt.startnr.fehlend': 'Uimhreacha ar iarraidh',
  'listopt.startnr.fehlend.hint': 'Veisteanna atá ar iarraidh (caillte, briste): ní shanntar na huimhreacha seo riamh, m.sh. “512, 517, 623”. Baineann sé leis an gcéad sannadh eile.',
  'listopt.startnr.fehlend.unbekannt': 'Ní uimhir rása aon aicme: {werte}',

  'listopt.geraete.title': 'Gléasanna',
  'listopt.geraete.hint':
    'An clár taispeána agus an liosta don lucht féachana ar ghléasanna eile tríd an idirlíon. Seachadann freastalaí ntfy na teachtaireachtaí criptithe; cuirtear oibriú na ngléasanna ar siúl faoi',
  'listopt.geraete.server': 'Freastalaí (ntfy)',
  'listopt.geraete.server.vorgabe': 'Folamh: an réamhshocrú {server}. Téann an socrú leis an teimpléad agus leis an gcúltaca.',
  'listopt.geraete.server.zurueck': 'Réamhshocrú',
  'listopt.geraete.server.ungueltig': 'Ní seoladh freastalaí é “{eingabe}” (http nó https, gan iarratas, ancaire ná dintiúir). Fanann an ceann roimhe seo.',
  'listopt.geraete.raumServer':
    'Osclaíodh an seomra oscailte le {server}; ní bhaineann freastalaí eile ach le seomra nua (Reáchtáil → Gléasanna: cuir deireadh leis an seomra, ansin cuir ar siúl arís é – le naisc nua).',
  'listopt.geraete.daten':
    'Ní théann siad seo tríd an bhfreastalaí seo go dtí go gcuirtear oibriú na ngléasanna ar siúl faoi “Reáchtáil → Gléasanna”: uimhir rása, ainm (mar atá socraithe faoi “Ainmneacha” an chláir thaispeána), bunús agus aicme na dtiománaithe, ord na dtosuithe le hamanna, teachtaireachtaí agus ainm na himeachta – criptithe agus sínithe. Ní fheiceann oibreoir an fhreastalaí aon ábhar, ach feiceann sé amanna, méideanna agus seoltaí IP. Ní fhágann dáta breithe, meáchan, gnéas, luachanna iontráilte ná lógónna riamh. Eisceacht: faigheann liosta an phontúin d’iontráil na n-oifigeach rása meáchan breise gach tiománaí (slánaithe go dtí an t-aonad faoi “Meánmheáchain”) – i gcás tiománaí níos éadroime, is féidir meáchan an choirp a ríomh go garbh as –, mar aon le hainmneacha na gcomhthiománaithe ó “Sannacháin” – go hiomlán, mar a iontráladh ansin iad, is cuma cén socrú atá faoi “Ainmneacha” – agus a meáchan breise.',

  // Abstufung des Ausgleichsgewichts (Nutzer 24.11.2026); „meáchan breise“ nach Glossar extra_weight (UIM 960
  // Pkt. 3.7 „extra weight“, auch „ballast“), die Stufe heißt „aonad“ – „céim“ ist im Glossar die Stage.
  'listopt.ausgleich.stufe': 'Meáchan breise in aonaid de',
  'listopt.ausgleich.kg': '{kg} kg',
  'listopt.ausgleich.eigen': 'Luach eile …',
  'listopt.ausgleich.eigenWert': 'Luach saincheaptha in kg',
  'listopt.ausgleich.hint':
    'Is é an t-aonad an píosa meáchain is lú a chuirtear sa bhád ag an bpontún. Is iolraí den aonad é an meáchan breise i gcónaí – slánaithe go dtí an t-aonad is gaire, leath agus os a chionn suas (le 2 kg: 2.9 kg → 2 kg, 3 kg → 4 kg). Ní fhaigheann tiománaí aon mheáchan breise má tá sé níos lú ná leath aonaid faoin meánmheáchan. Baineann sé seo leis an meá, leis na liostaí agus le gléas an phontúin.',
  'listopt.ausgleich.fehler': 'Iontráil uimhir ó {min} go {max} kg, m.sh. {beispiel}. Fanann sé ag {kg} kg.',
  // Ausgleich der Co-Piloten (R11-07, 26.11.2026); Vorgabe je Klasse wie DM-Reglement C3.
  'listopt.coPilotAusgleich': 'Meáchan breise na gcomhthiománaithe',
  'listopt.coPilotAusgleich.klasse': 'in aghaidh na haicme – i gcomparáid leis an gcomhthiománaí is troime san aicme',
  'listopt.coPilotAusgleich.alle': 'thar na comhthiománaithe go léir – i gcomparáid leis an gcomhthiománaí is troime sna haicmí a bhfuil tiománaithe iontu',
  'listopt.coPilotAusgleich.hint':
    'Má athraíonn na comhthiománaithe laistigh d’aicme, ba cheart go bhfanfadh an meáchan iomlán mar an gcéanna i ngach iarracht. Faigheann comhthiománaí níos éadroime an difríocht mar mheáchan breise – slánaithe leis an aonad thuas (go dtí an t-aonad is gaire, leath suas), ar leith ó mheáchan breise an tiománaí. Taispeánann na liostaí é idir lúibíní i ndiaidh an ainm. Ní áirítear comhthiománaí nach bhfuil meáchan nó ainm aige. Ainmneacha agus meáchain na gcomhthiománaithe:',
  'listopt.coPilotAusgleich.link': 'Imeacht → Sannacháin',

  'origin.style.aus': 'folaigh',
  'origin.style.lang': 'ainm iomlán',
  'origin.style.kurz': 'giorrúchán',
  'origin.style.flagge-lang': 'bratach + ainm iomlán',
  'origin.style.flagge-kurz': 'bratach + giorrúchán',
  'origin.style.flagge': 'bratach amháin',
  'origin.style.flagNote': 'Bratacha: aithnítear stáit chónaidhme na Gearmáine agus tíortha de réir cóid nó ainm (BY, Bayern; GER, DE, An Ghearmáin, Germany). Taispeántar mar théacs aon rud nach n-aithnítear – liostaíonn an cluaisín “Tiománaithe” na hiontrálacha sin. Baineann “Bratach amháin” leis an scáileán: sa phrionta cuirtear an giorrúchán leis ionas go mbeidh an liosta soiléir i ndubh agus bán freisin. Taispeántar stáit chónaidhme na Gearmáine leis an mbratach shibhialta ar féidir le duine ar bith í a chur ar foluain, ní le bratach seirbhíse an stáit atá in áirithe d’údaráis.',
  'origin.style.noFlags': 'Tá bratacha ar fáil don bhunús “Stát” agus “Tír” (faoi “Imeacht”), ní do chlubanna.',

  'short.title': 'Giorrúcháin',
  'short.hint': 'Réamhshocrú (liath sa réimse): cóid ISO do stáit chónaidhme na Gearmáine (BY, NW), giorrúcháin an IOC do thíortha (GER, SUI, NED) – faoi rialacha DM agus UIM araon. Bíonn tosaíocht ag d’iontráil féin; faigheann clubanna agus grúpaí a ngiorrúchán anseo.',
  'short.name': 'Ainm',
  'short.short': 'Giorrúchán',
  'short.shortFor': 'Giorrúchán: {name}',
  'short.newName': 'Ainm eile …',
} satisfies Record<keyof typeof de, string>
