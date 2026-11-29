import type de from '../de/verzahnung'

/** Ungarisch zu de/verzahnung.ts – genau dieselben Schlüssel. */
export default {
  'numbers.dolphinPrefix': 'A Dolphin-rajtszámok betűje',
  'numbers.ePrefix': 'Az E kategória betűje',
  'numbers.dolphinPrefix.hint': 'E01 vagy D01. Az újonnan kiosztott számokra érvényes; a meglévők megmaradnak, amíg a „Rajtszámok újbóli kiosztása” le nem cseréli őket. A mellényméret szerinti tartományok követik a betűt (E01–E30 helyett D01–D30); az E és a D betűt a program egyformán olvassa. Mindkét esetben úgy rendeződnek, mintha 0 állna előttük – vagyis a többi kategória elé.',

  'numbers.title': 'Rajtszámok',
  'numbers.abweichung': 'Kézzel ellenőrizendő ({n} versenyző): | Kézzel ellenőrizendő ({n} versenyző):',
  'numbers.abweichung.fehlend': 'hiányzik a mellény',
  'numbers.abweichung.fremd': 'más méret tartománya',
  'numbers.abweichung.ausserhalb': 'a tartományokon kívül',
  'numbers.abweichung.ohneGroesse': 'nincs méret',
  'numbers.abweichung.voll': 'nincs szám – a méretéhez tartozó tartomány megtelt, kérjük, ossza ki kézzel',
  'numbers.abweichung.keinBereich': 'nincs szám – a méretéhez nincs tartomány, kérjük, ossza ki kézzel',
  'numbers.abweichung.keineGroesse': 'nincs szám – nincs méret, kérjük, adjon meg méretet, vagy ossza ki kézzel',
  'numbers.mode.klasse': 'Kategóriánként',
  // Wie das Englische („Consecutive“): Die klassischen Nummern laufen über alle Klassen durch.
  'numbers.mode.klassisch': 'Folyamatos',
  'numbers.hint.klasse':
    'Minden kategóriának saját számköre van. Ha a kategóriának vannak mellényméret szerinti tartományai (Beállítások, „Rajtszámok mellényméret szerint”), minden versenyző az aktuális sorrendben a méretének megfelelő tartomány következő szabad számát kapja (pl. 501, 511, 529); a hiányzó mellények kimaradnak. Tartományok nélkül az „Automatikus kiosztás” minden kategóriát 01-től folyamatosan számoz. Egyes számok kézzel is beállíthatók a „Szerkesztés” alatt.',
  'numbers.hint.klassisch':
    'Minden versenyző egy közös, folyamatos számkört használ (1, 2, 3 …). Az „Automatikus kiosztás” az összefésülés sorrendjében számoz. Egyes számok kézzel is beállíthatók a „Szerkesztés” alatt.',
  'numbers.assign': 'Automatikus kiosztás',
  'numbers.confirm.klasse':
    'Újra kiosztja az összes rajtszámot?\n\nKategóriánként az aktuális sorrendben: mellényméret szerinti tartományokkal a méret tartományából, a hiányzó mellények kihagyásával; tartományok nélkül 01-től folyamatosan. A meglévő számok felülíródnak.',
  'numbers.confirm.klassisch':
    'Újra kiosztja az összes rajtszámot?\n\nFolyamatosan, az összefésülés sorrendjében. A meglévő számok felülíródnak.',

  'running.source': 'Sorrend alapja',
  'running.source.manoever': 'Manőverezés',
  'running.source.parallel': 'Párhuzamos szlalom',
  'running.start': 'Első szám',
  'running.skip': 'Hiányzó számok kihagyása',
  'running.skipPlaceholder': 'pl. 7, 13, 20',

  'vz.title': 'A pályák összefésülése',
  'vz.hint':
    'A kategóriák a versenyzők száma szerint a lehető legegyenletesebben oszlanak el a sávok között, így minden rajt után másik csónak következik. A kategóriablokkok áthúzhatók a sávok között, és átrendezhetők. Szünet beiktatásával a sáv a megadott számú rajtot kihagyja – a következő kategória ekkor később kapcsolódik be.',
  'vz.open': 'Az összefésülés még nyitott.',
  'vz.openNote': 'Ez határozza meg a rajtszámokat, és ezzel az összes listát. Ha már végleges – általában a nevezési határidő után –, kérjük, zárolja.',
  'vz.lock': 'Összefésülés zárolása',
  'vz.locked': 'Összefésülés zárolva.',
  'vz.numbers.stale': 'A rajtszámok nem illeszkednek az összefésüléshez.',
  'vz.numbers.ok': 'A rajtszámok követik az összefésülést.',
  'vz.numbers.note': 'A folyamatos rajtszámok az összefésülés sorrendjében követik egymást. Újra csak gombnyomásra kerülnek kiosztásra, soha nem maguktól.',
  'vz.numbers.assign': 'Rajtszámok újbóli kiosztása',
  'vz.lockedNote': 'A pályák, a sávok és a csónakok zárolva vannak, hogy a rajtszámok és a listák érvényesek maradjanak.',
  'vz.lockedNote.parallel': 'A pályák, a sávok, a csónakok és a párhuzamos szlalom rajtsorrendje zárolva vannak, hogy a rajtszámok és a listák érvényesek maradjanak.',
  'vz.unlock': 'Zárolás feloldása …',
  'vz.unlockConfirm': 'Feloldja az összefésülés zárolását?\n\nBármely módosítás érvénytelenné teheti a rajtszámokat, és ezzel az összes már kinyomtatott listát.',
  'vz.presets': 'Gyorsválasztás:',
  'vz.preset.all': '1 pálya (mind)',
  'vz.preset.split': '2 pálya ({e}–3 · 4–7)',
  'vz.presetActive': 'Ez a felosztás már aktív',
  'vz.presetApply': 'A pályák beállítása erre a felosztásra (lecseréli a jelenlegit)',
  'vz.unassigned': 'Nem hozzárendelt kategóriák (egyik pályán sem indulnak): {classes}',
  'vz.addParcours': '+ Pálya hozzáadása',

  'boats.title': 'Csónakok',
  'boats.small': 'Kis csónakok ({e}–3)',
  'boats.large': 'Nagy csónakok (4–7)',
  'boats.class4Small': 'A 4-es kategória kis csónakot használ',
  'boats.demand': '{klein}× kicsi · {gross}× nagy',
  'boats.available': 'meglévő: {klein}/{gross}',
  // {missing} = boats.extra.* (mit common.and verbunden) hinter „További“, vor der Postposition „esetén“ – im
  // Nominativ, nach der Zahl in der Einzahl (glossar/hu.yaml stil.zahlformen).
  'boats.short':
    'Az összefésülést korlátozza a rendelkezésre álló csónakok száma. Látható: {demand} ({available}). További {missing} esetén jobb összefésülés is lehetséges volna (legjobb: {optimal}).',
  'boats.ok': '✓ A csónakok elegendők a legjobb összefésüléshez. Szükséglet: {demand} ({available}).',
  'boats.extra.klein': '{n} kis csónak | {n} kis csónak',
  'boats.extra.gross': '{n} nagy csónak | {n} nagy csónak',

  'parcours.factor': '×{n}',
  'parcours.factorHint.1': 'Nincs összefésülés – a kategóriák blokkokban, egymás után indulnak.',
  'parcours.factorHint.2': 'Két sáv felváltva: A, B, A, B …',
  'parcours.factorHint.3': 'Három sáv felváltva: A, B, C, A, B, C …',
  'parcours.factorHint.4': 'Négy sáv felváltva: A, B, C, D, A, B, C, D …',
  'parcours.auto': '↺ Automatikus',
  'parcours.autoTitle': 'Az automatikus elosztás visszaállítása (a szüneteket is eltávolítja)',
  // Ohne „a(z)“ vor dem Platzhalter (glossar/hu.yaml stil.platzhalter).
  'parcours.removeConfirm': 'Eltávolítja ezt a pályát: „{name}”?',
  'parcours.classesHead': 'Kategóriák ezen a pályán · váltás ×{n}',
  'parcours.demand': 'Csónakszükséglet: {demand}',
  'parcours.reduced': 'a csónakok miatt {n} sávra csökkentve | a csónakok miatt {n} sávra csökkentve',
  'parcours.tracksHead': 'Sávok (kategóriák és szünetek áthúzása)',
  'parcours.noStarters': 'Nincsenek versenyzők – fent válasszon kategóriákat, vagy vegyen fel versenyzőket.',
  'parcours.seqHead': 'Összefésült rajtsorrend · {count}',
  'parcours.seqEmpty': 'Ezen a pályán még nincsenek versenyzők.',
  // Buchstaben-Kennung mit Bindestrich wie „A-vitamin“ (glossar/hu.yaml lane: „A-sáv“, „B-sáv“).
  'parcours.track': '{letter}-sáv',
  'parcours.addPause': '+ Szünet',
  'parcours.addPauseTitle': 'Szünet hozzáadása ehhez a sávhoz',
  'parcours.dropHere': 'Húzzon ide egy kategóriát …',
  'parcours.pause': '⏸ Szünet',
  'parcours.pauseMove': 'Szünet áthelyezése',
  'parcours.pauseShorter': 'Rövidebb',
  'parcours.pauseLonger': 'Hosszabb',
  'parcours.pauseBeats': 'Rajtok, amelyeket a sáv kihagy',
  'parcours.pauseRemove': 'Szünet eltávolítása',
  'parcours.flow': 'Váltás előnézete',
  'parcours.flowTruncated': 'Váltás előnézete (első 50 és utolsó 50)',
  'parcours.flowMore': '… még {n} …',
  'parcours.credit': 'Pályarajz: {author}, az Alcatrazhoz átdolgozva.',
  'parcours.creditSource': 'Forrás:',
  'parcours.creditRevision': 'verzió: {commit}',
  'parcours.creditLicense': 'Licenc:',
} satisfies Record<keyof typeof de, string>
