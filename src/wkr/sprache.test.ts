import { describe, expect, it } from 'vitest'
import { reducer } from '../state/reducer'
import { configFor } from '../config/konfig'
import { bogenTexte } from '../config/sprache'
import { LOCALES, RUECKFALL_SPRACHE } from '../i18n/kern'
import { uimParallelStand, wkrBetriebsStand, zeigeNaechsten } from '../testHilfen'
import type { AppState, Sprache } from '../types'
import { listenKennung, type Liste } from './liste'
import { sichtListe, type ListenSicht, type ListenSichtExtra } from './sicht'
import { koepfeBleiben, maskenSprache, sichtInSprache, startsInSprache, uebersetzbareSprachen } from './sprache'

// Die WKR-Maske in jeder Sprache des Regelwerks, übersetzt auf dem Gerät (Plan Sprachen 28.11.2026 §3.2 „Weg B“,
// Scheibe A7, WKR_ANNAHMEN SG1–SG4). Maßstab: Was das Gerät aus der Sicht in der Sprache der Liste macht, ist genau die
// Sicht, die der Host in der gewählten Sprache gebaut hätte – also dieselben Texte wie das frühere `andere`, und mehr
// (Punkt und Starts). Nur erfundene Starter (testHilfen).

const UIM = configFor({ regelwerk: 'uim-2026' })
const DM = configFor({ regelwerk: 'dm-2026' })
const EXTRA: ListenSichtExtra = { geraete: { g1: { bis: 7 } } }
const P1 = 'par_1'

/** UIM: Lauf 1 auf Parcours 1 begonnen, die Listen digital, zwei Starts gezeigt; Sprache der Bögen nach Wahl. */
function uimManoever(typeIds: string[], sprache?: Sprache): AppState {
  let u = uimParallelStand()
  u = reducer(u, { type: 'BETRIEB_BEGINNEN', bereich: P1, punkt: 'lauf:1', zeit: 500 })
  for (const t of typeIds) u = reducer(u, { type: 'WKR_LISTE', liste: listenKennung({ bereich: P1, typeId: t, racecourse: null }), modus: 'digital', zeit: 100 })
  u = zeigeNaechsten(zeigeNaechsten(u, P1, 1000), P1, 1100)
  return sprache ? { ...u, wkrSprachen: { [P1]: Object.fromEntries(typeIds.map((t) => [t, sprache])) } } : u
}

/** UIM Parallelslalom: Vorlauf begonnen; Sprache der Bögen auf Racecourse A nach Wahl. */
function uimParallel(typeIds: string[], sprache?: Sprache): AppState {
  const u = reducer(uimParallelStand(), { type: 'BETRIEB_BEGINNEN', bereich: 'parallel', punkt: 'runde:pre', zeit: 500 })
  return sprache ? { ...u, wkrSprachen: { 'racecourse-a': Object.fromEntries(typeIds.map((t) => [t, sprache])) } } : u
}

const MANOEVER = ['gate135', 'gate245', 'steg', 'vorsteg', 'tor5', 'mueb', 'zeit']
const PARALLEL = ['steg', 'parallelparcours', 'zeit']
const manoever = (typeId: string): Liste => ({ bereich: P1, typeId, racecourse: null })
const parallelA = (typeId: string): Liste => ({ bereich: 'parallel', typeId, racecourse: 'A' })

describe('sichtInSprache – wie am Host gebaut (SG1, SG4)', () => {
  it('UIM Manövrieren: englische Sicht → deutsch ist genau die deutsche Sicht des Hosts, und zurück', () => {
    const en = uimManoever(MANOEVER)
    const de = uimManoever(MANOEVER, 'de')
    for (const t of MANOEVER) {
      const sEn = sichtListe(en, UIM, manoever(t), EXTRA)
      const sDe = sichtListe(de, UIM, manoever(t), EXTRA)
      expect(sEn.sprache, t).toBe('en')
      expect(sichtInSprache(sEn, 'de'), t).toEqual(sDe)
      expect(sichtInSprache(sDe, 'en'), t).toEqual(sEn)
    }
    // Stichproben: Bereich (Vorgabename „Parcours 1“ ↔ „Course 1“), Punkt, Start, Klasse, Kopf einer Boje.
    const s = sichtInSprache(sichtListe(en, UIM, manoever('gate135'), EXTRA), 'de')
    expect([s.bereich, s.punkt?.titel, s.schlange[0].titel, s.klassen['1']!.titel, s.titel]).toEqual(['Parcours 1', '1. Lauf', '1. Lauf', 'Klasse 1', 'Tor 1 / 3 / 5'])
    expect(s.klassen['1']!.felder!.find((f) => f.kennung === 't1a|hin seiteA')!.boje!.titel).toBe('Tor 1')
  })

  it('UIM Parallelslalom: Racecourse, Runde, „Attempt“ und Bojen wie am Host', () => {
    const en = uimParallel(PARALLEL)
    const de = uimParallel(PARALLEL, 'de')
    for (const t of PARALLEL) {
      const sEn = sichtListe(en, UIM, parallelA(t), EXTRA)
      expect(sichtInSprache(sEn, 'de'), t).toEqual(sichtListe(de, UIM, parallelA(t), EXTRA))
    }
    const s = sichtInSprache(sichtListe(en, UIM, parallelA('parallelparcours'), EXTRA), 'de')
    expect([s.bereich, s.punkt?.titel]).toEqual(['Parcours A', 'Vorlauf'])
  })

  it('zweisprachige Liste „X+en“: Masken in X, in X bleibt sie wie sie ist; Englisch übersetzt auch den zweisprachigen Kopf', () => {
    const zwei = sichtListe(uimManoever(['gate135'], 'de+en'), UIM, manoever('gate135'), EXTRA)
    expect(sichtInSprache(zwei, 'de')).toBe(zwei)
    expect(zwei.bereich).toBe('Parcours 1 / Course 1')
    expect(sichtInSprache(zwei, 'en')).toEqual(sichtListe(uimManoever(['gate135'], 'en'), UIM, manoever('gate135'), EXTRA))
  })

  it('Sprache der Liste oder nicht angeboten: dieselbe Referenz – DM kennt nur Deutsch; je Sicht und Sprache einmal gerechnet', () => {
    const { s } = { s: wkrBetriebsStand() }
    const dm = sichtListe(s, DM, manoever('steg'), EXTRA)
    expect(sichtInSprache(dm, 'de')).toBe(dm)
    expect(sichtInSprache(dm, 'en')).toBe(dm)
    const en = sichtListe(uimManoever(['steg']), UIM, manoever('steg'), EXTRA)
    expect(sichtInSprache(en, 'en')).toBe(en)
    expect(sichtInSprache(en, 'de')).toBe(sichtInSprache(en, 'de'))
    // Ein Regelwerk, das dieses Programm nicht kennt (Host neuer), übersetzt nichts – configFor fiele aufs erste zurück.
    const fremd = { ...en, rw: 'regelwerk-2099' }
    expect(sichtInSprache(fremd, 'de')).toBe(fremd)
  })

  it('Was nicht trifft, bleibt: Eigenname des Parcours, fremde Kennung, fremder Titel, unbekannter Punkt-Titel', () => {
    const en = sichtListe(uimManoever(['gate135']), UIM, manoever('gate135'), EXTRA)
    const felder = en.klassen['1']!.felder!
    const anders: ListenSicht = {
      ...en,
      titel: 'Mein Bogen',
      bereich: 'Hafenbecken 2',
      punkt: { id: 'lauf:1', titel: 'Erster Durchgang' },
      klassen: { ...en.klassen, '1': { ...en.klassen['1']!, felder: [...felder, { kennung: 'fremd', kind: 'text', label: 'Remark of tomorrow' }] } },
    }
    const de = sichtInSprache(anders, 'de')
    expect([de.titel, de.bereich, de.punkt?.titel]).toEqual(['Mein Bogen', 'Hafenbecken 2', 'Erster Durchgang'])
    expect(de.klassen['1']!.felder!.at(-1)).toEqual({ kennung: 'fremd', kind: 'text', label: 'Remark of tomorrow' })
    // Die übrigen Felder sind trotzdem übersetzt.
    expect(de.klassen['1']!.felder!.find((f) => f.kennung === 't1a|hin seiteA')!.boje!.titel).toBe('Tor 1')
  })

  it('Spalten- und Bojenköpfe nur, wenn die Liste sie genau so schrieb: unbekanntes Beschriftungsschema, andere Fassung (Prüfbefund 28.11.2026)', () => {
    const mitSchema = (s: AppState): AppState => ({ ...s, beschriftung: 'ia' })
    const en = sichtListe(mitSchema(uimManoever(['gate135'])), UIM, manoever('gate135'), EXTRA)
    const de = sichtListe(mitSchema(uimManoever(['gate135'], 'de')), UIM, manoever('gate135'), EXTRA)
    const koepfe = (s: ListenSicht) => s.klassen['1']!.felder!.map((f) => [f.label, f.boje?.titel, f.boje?.unter])
    const codes = (s: ListenSicht) => s.klassen['1']!.felder!.map((f) => f.katalog?.map((e) => e.text))
    // Bekanntes Schema (außen/innen statt rechts/links): wie am Host.
    expect(en.bs).toBe('ia')
    expect(sichtInSprache(en, 'de')).toEqual(de)
    // Unbekanntes Schema (Host neuer): configFor nähme still die Vorgabe – die Köpfe hießen „H R“ statt „H A“. Sie
    // bleiben also in der Sprache der Liste; die Codes hängen am Regelwerk und wechseln.
    const fremd = sichtInSprache({ ...en, bs: 'schema-2099' }, 'de')
    expect(koepfe(fremd)).toEqual(koepfe(en))
    expect(codes(fremd)).toEqual(codes(de))
    // Andere Programmfassung derselben Kennung: Was die Liste anders schrieb, bleibt; was trifft, wechselt.
    const felder = en.klassen['1']!.felder!
    const i = felder.findIndex((f) => f.boje)
    const neu = felder.map((f, j) => (j === i ? { ...f, label: 'Gate 1 outer (new)', boje: { ...f.boje!, unter: 'out' } } : f))
    const g = sichtInSprache({ ...en, klassen: { ...en.klassen, '1': { ...en.klassen['1']!, felder: neu } } }, 'de').klassen['1']!.felder!
    expect([g[i].label, g[i].boje!.titel, g[i].boje!.unter]).toEqual(['Gate 1 outer (new)', de.klassen['1']!.felder![i].boje!.titel, 'out'])
    expect(g.filter((_, j) => j !== i).map((f) => f.label)).toEqual(de.klassen['1']!.felder!.filter((_, j) => j !== i).map((f) => f.label))
  })

  it('„Versuche nacheinander“: Punkt mit allen Läufen („1. Lauf / 2. Lauf / 3. Lauf“) in die andere Sprache', () => {
    const de = sichtListe(uimManoever(['vorsteg'], 'de'), UIM, manoever('vorsteg'), EXTRA)
    const lauf = (s: 'de' | 'en', n: number) => bogenTexte(s).lauf(n)
    const mehrere: ListenSicht = { ...de, punkt: { id: 'lauf:1', titel: [1, 2, 3].map((n) => lauf('de', n)).join(' / ') } }
    expect(sichtInSprache(mehrere, 'en').punkt).toEqual({ id: 'lauf:1', titel: [1, 2, 3].map((n) => lauf('en', n)).join(' / ') })
  })

  it('eigener Aufbau (SG3): Codes, Disq.-Buchstaben und Klassen übersetzt; Spalten- und Bojenköpfe, Name der Liste bleiben', () => {
    const en = sichtListe(uimManoever(['gate135']), UIM, manoever('gate135'), EXTRA)
    const de = sichtListe(uimManoever(['gate135'], 'de'), UIM, manoever('gate135'), EXTRA)
    const eigen: ListenSicht = { ...en, eigen: true }
    const u = sichtInSprache(eigen, 'de')
    expect(u.titel).toBe(en.titel)
    expect(u.klassen['1']!.titel).toBe('Klasse 1')
    const [fu, fe, fd] = [u, en, de].map((s) => s.klassen['1']!.felder!)
    expect(fu.map((f) => [f.label, f.boje?.titel])).toEqual(fe.map((f) => [f.label, f.boje?.titel]))
    expect(fu.map((f) => f.disq?.map((d) => d.text))).toEqual(fd.map((f) => f.disq?.map((d) => d.text)))
    expect(fu.map((f) => f.katalog?.map((e) => e.text))).toEqual(fd.map((f) => f.katalog?.map((e) => e.text)))
    // Struktur bleibt die vom Host: Codes, Punkte, max.
    expect(fu.map((f) => f.katalog?.map((e) => [e.code, e.punkte, e.max]))).toEqual(fe.map((f) => f.katalog?.map((e) => [e.code, e.punkte, e.max])))
  })

  it('startsInSprache: Titel der Schlange des Geräts nach derselben Regel; nichts zu tun → dasselbe Feld', () => {
    const en = sichtListe(uimParallel(['parallelparcours']), UIM, parallelA('parallelparcours'), EXTRA)
    const de = sichtListe(uimParallel(['parallelparcours'], 'de'), UIM, parallelA('parallelparcours'), EXTRA)
    const schlange = en.danach.map((s) => ({ ...s, geschaetzt: true as const }))
    expect(schlange.length).toBeGreaterThan(0)
    expect(startsInSprache(schlange, en, 'de').map((s) => s.titel)).toEqual(de.danach.map((s) => s.titel))
    expect(startsInSprache(schlange, en, 'de')[0].geschaetzt).toBe(true)
    expect(startsInSprache(schlange, en, 'en')).toBe(schlange)
    expect(startsInSprache(schlange, null, 'de')).toBe(schlange)
  })
})

describe('Sprache der Maske (SG2) und übersetzbare Sprachen (SG6)', () => {
  it('Wahl vor Liste, „X+en“ → X, ohne Sicht die Oberfläche; eine Sprache ohne Katalog → Rückfall', () => {
    expect(maskenSprache({ sprache: 'en' }, 'de', 'en')).toBe('de')
    expect(maskenSprache({ sprache: 'de+en' }, undefined, 'en')).toBe('de')
    expect(maskenSprache({ sprache: 'en' }, undefined, 'de')).toBe('en')
    expect(maskenSprache(null, undefined, 'de')).toBe('de')
    // 'xx' bekommt nie einen Katalog ('cs+en' bräche beim Eintragen, B1).
    expect(maskenSprache({ sprache: 'xx+en' as Sprache }, undefined, 'de')).toBe(RUECKFALL_SPRACHE)
  })

  it('DM nur Deutsch, UIM jede Sprache mit Katalog (seit Scheibe B1 auch cs und ar)', () => {
    const dm = sichtListe(wkrBetriebsStand(), DM, manoever('steg'), EXTRA)
    expect(uebersetzbareSprachen(dm)).toEqual(['de'])
    const uim = sichtListe(uimManoever(['steg']), UIM, manoever('steg'), EXTRA)
    // Aus dem Regelwerk gerechnet (i18n/CLAUDE.md „Neue Sprache“, Schritt 6): Die UIM bietet jede eingetragene Sprache
    // an – vorher stand hier ['de', 'en'], jede weitere Sprache hätte die Zeile gebrochen.
    const uimSprachen: readonly string[] = configFor({ regelwerk: 'uim-2026' }).getRegelwerk().sprachen
    expect(uebersetzbareSprachen(uim)).toEqual(LOCALES.map((l) => l.id).filter((id) => uimSprachen.includes(id)))
    expect(uebersetzbareSprachen(uim)).toEqual(expect.arrayContaining(['de', 'en', 'cs', 'ar']))
    expect(uebersetzbareSprachen({ ...uim, rw: 'regelwerk-2099' })).toEqual(['en'])
  })

  it('eigener Aufbau: Köpfe bleiben in jeder übersetzbaren Sprache außer der der Liste – „Mehr“ sagt es (Prüfbefund 28.11.2026)', () => {
    const uim = sichtListe(uimManoever(['steg']), UIM, manoever('steg'), EXTRA)
    expect(['de', 'en'].map((l) => koepfeBleiben(uim, l as 'de' | 'en'))).toEqual([false, false])
    const eigen: ListenSicht = { ...uim, eigen: true }
    expect(['de', 'en'].map((l) => koepfeBleiben(eigen, l as 'de' | 'en'))).toEqual([true, false])
    // „X+en“: die Maske spricht X – in X bleibt nichts, in Englisch die Köpfe.
    expect(['de', 'en'].map((l) => koepfeBleiben({ ...eigen, sprache: 'de+en' }, l as 'de' | 'en'))).toEqual([false, true])
    // Eine Sprache, die das Regelwerk nicht übersetzt, hat ihren eigenen Satz (nur-bedientexte).
    const dm = sichtListe(wkrBetriebsStand(), DM, manoever('steg'), EXTRA)
    expect(koepfeBleiben({ ...dm, eigen: true }, 'en')).toBe(false)
  })
})
