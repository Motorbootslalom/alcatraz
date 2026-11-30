import { describe, expect, it } from 'vitest'
import { reducer } from '../state/reducer'
import { configFor } from '../config/konfig'
import { hauptSprache } from '../config/sprache'
import { CLASS_IDS } from '../domain/classes'
import { wkrBetriebsStand, zeigeNaechsten } from '../testHilfen'
import type { RawAufbau } from '../config/schema'
import type { Sprache } from '../types'
import { listenKennung, type Liste } from './liste'
import { maskenJeKlasse, sichtListe, type ListenSicht } from './sicht'
import { sichtMitTexten, sichtOhneTexte } from './sichtTexte'

// Texte der Codes aus dem Programm des Geräts (Nutzer 30.11.2026, WKR_ANNAHMEN TX1): Was der Host ohne Texte schickt,
// füllt das Gerät genau so wieder auf, wie der Host es gebaut hätte – für jedes Regelwerk, jede Beschriftung, jede
// Sprache der Masken, jede Liste und jede Klasse. Nur erfundene Starter (testHilfen).

const P1 = 'par_1'
/** Vorgabe-Beschriftung der DM. */
const BS = configFor({ regelwerk: 'dm-2027' }).getBeschriftungen()[0].id
const L = (typeId: string): Liste => ({ bereich: P1, typeId, racecourse: null })
/** Über die Leitung: ohne Texte, als JSON hin und zurück, auf dem Gerät gefüllt. */
const rundlauf = (sicht: ListenSicht, programm = 'abc1234') => sichtMitTexten(JSON.parse(JSON.stringify(sichtOhneTexte(sicht, programm))) as ListenSicht)
const basis = sichtListe(zeigeNaechsten(reducer(wkrBetriebsStand(), { type: 'WKR_LISTE', liste: listenKennung(L('tor5')), modus: 'digital', zeit: 100 }), P1, 1000), configFor({ regelwerk: 'dm-2027' }), L('tor5'), { geraete: {} })

/** Eine Sicht mit den Masken aller Klassen, wie sie der Host für `rw`/`bs`/`sprache` baut (wkr/sicht.ts sichtListe). */
function sichtFuer(rw: string, bs: string, sprache: Sprache, typeId: string): ListenSicht {
  const struktur = configFor({ regelwerk: rw, beschriftung: bs })
  const masken = configFor({ regelwerk: rw, sprache: hauptSprache(sprache), beschriftung: bs })
  return { ...basis, rw, bs, sprache, liste: listenKennung(L(typeId)), klassen: maskenJeKlasse(struktur, masken, typeId, CLASS_IDS, true) }
}

describe('Texte der Codes aus dem Programm (TX1)', () => {
  it('auf der Leitung kein `text` an Katalog und Disq., dafür `pf`; das Gerät füllt alles wie der Host', () => {
    let geprueft = 0
    for (const rw of ['dm-2027', 'dm-2026', 'uim-2026']) {
      const k = configFor({ regelwerk: rw })
      const listenSprache = k.getRegelwerk().listenSprache
      const faelle: [string, Sprache][] = [
        ...k.getBeschriftungen().map((b): [string, Sprache] => [b.id, listenSprache]),
        ...(k.getRegelwerk().sprachen ?? []).map((s): [string, Sprache] => [k.getBeschriftungen()[0].id, s as Sprache]),
      ]
      for (const [bs, sprache] of faelle)
        for (const typeId of k.getPositions().map((p) => p.typeId)) {
          const sicht = sichtFuer(rw, bs, sprache, typeId)
          const leitung = JSON.stringify(sichtOhneTexte(sicht, 'abc1234'))
          expect(leitung).not.toContain('"text":')
          expect(rundlauf(sicht)).toEqual({ ...sicht, pf: 'abc1234' })
          geprueft++
        }
    }
    expect(geprueft).toBeGreaterThan(100)
  })

  it('eigener Aufbau: Texte nach Code aus dem Regelwerk, Spaltenköpfe kommen vom Host', () => {
    const eigen: RawAufbau = { id: 'eigenx7k2', name: 'Eigen', positionen: ['zeit', 'steg', { id: 'ei135', titel: 'Tor 1 / 3 / 5', blick: 'hinten', bojen: ['StartZiel_unten', 'Tor1', 'Tor3', 'Tor5_unten'] }] }
    const s = reducer(wkrBetriebsStand(), { type: 'SET_EIGENE_AUFBAUTEN', aufbauten: [eigen], aufbau: eigen.id })
    const k = configFor({ regelwerk: 'dm-2027', eigeneAufbauten: [eigen] })
    for (const typeId of ['ei135', 'steg']) {
      const sicht = sichtListe(s, k, L(typeId), { geraete: {} })
      expect(rundlauf(sicht)).toEqual({ ...sicht, pf: 'abc1234' })
    }
    expect(sichtListe(s, k, L('ei135'), { geraete: {} }).eigen).toBe(true)
  })

  it('ohne Programmfassung kein `pf`; der Eingang bleibt unberührt; ein mitgeschickter Text bleibt', () => {
    const sicht = sichtFuer('dm-2027', BS, 'de', 'steg')
    const roh = JSON.parse(JSON.stringify(sichtOhneTexte(sicht, ''))) as ListenSicht
    expect('pf' in roh).toBe(false)
    const vorher = JSON.stringify(roh)
    expect(sichtMitTexten(roh)).toEqual(sicht)
    expect(JSON.stringify(roh)).toBe(vorher)
    // Ein Text, den der Host doch schickt, gilt (der Host bleibt die Wahrheit, wo er etwas sagt).
    const mitText = structuredClone(roh)
    const feld = Object.values(mitText.klassen).flatMap((v) => v?.felder ?? []).find((f) => f.disq?.length)!
    feld.disq![0].text = 'vom Host'
    expect(Object.values(sichtMitTexten(mitText).klassen).flatMap((v) => v?.felder ?? []).some((f) => f.disq?.[0]?.text === 'vom Host')).toBe(true)
  })

  it('Regelwerk, das dieses Programm nicht kennt (Bedienrechner neuer): Texte leer, Struktur bleibt', () => {
    const sicht = sichtFuer('dm-2027', BS, 'de', 'tor5')
    const fremd = { ...(JSON.parse(JSON.stringify(sichtOhneTexte(sicht, 'neu0001'))) as ListenSicht), rw: 'dm-2099' }
    const gefuellt = sichtMitTexten(fremd)
    const felder = Object.values(gefuellt.klassen).flatMap((v) => v?.felder ?? [])
    const eintraege = felder.flatMap((f) => [...(f.katalog ?? []), ...(f.disq ?? [])])
    expect(eintraege.length).toBeGreaterThan(0)
    expect(eintraege.every((e) => e.text === '' && e.code !== '')).toBe(true)
    expect(gefuellt.pf).toBe('neu0001')
  })
})
