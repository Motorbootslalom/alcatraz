import { describe, expect, it } from 'vitest'
import { reducer, type Action } from '../state/reducer'
import { configFor } from '../config/konfig'
import { laufSchluessel, werteVon } from '../lib/eingaben'
import { wkrBoegenZumStand } from '../lib/wkrListen'
import { wkrBetriebsStand, zeigeNaechsten } from '../testHilfen'
import { erfassungsLage } from '../wkr/lage'
import { listenKennung, type Liste } from '../wkr/liste'
import { imBoot, schlange } from '../wkr/schlange'
import { pruefeZeile } from '../wkr/zeile'
import { lage, refKey } from './folge'
import { wartezeiten } from './prognose'
import { sichtOeffentlich, sichtZuschauer } from './sicht'
import type { AppState } from '../types'

// Verspätete Starter Ende zu Ende (Nutzer 29.11.2026, Notiz zu R14-11): „Starter, die später kommen, die dann den Lauf 1
// am Ende von Lauf 2 machen, mitten in Lauf 2 mit allen anderen auch ihren Lauf 2 machen und den offenen Lauf 1 am Ende,
// damit die Lücke geschlossen wird. […] Lauf 1, 2 und 3 ist also organisatorisch gemeint.“ Nachgespielt an der
// Start-Freigabe (Zurückstellen, Einreihen „ans Ende des Laufs“ bzw. „Verschieben … nach Lauf 2“), auf der Anzeigetafel,
// in der Startliste, auf den WKR-Listen (Schlange, Steg-Anlegen, Abschluss) und auf Papier. Starter erfunden
// (testHilfen: Parcours 1 fährt e1, k1, e2, k2).

const DM = configFor({ regelwerk: 'dm-2026' })
const P1 = 'par_1'
const L1 = laufSchluessel('manoevrieren', 1)
const L2 = laufSchluessel('manoevrieren', 2)
const m = (starter: string, lauf: number) => refKey({ art: 'm', starter, lauf })
const L = (typeId: string): Liste => ({ bereich: P1, typeId, racecourse: null })
const TOR = listenKennung(L('gate135'))
const STEG = listenKennung(L('steg'))
const FELD = 't1a|hin seiteA'

let uhr = 1000
/** Wie der Store: jede Action mit einer Zeit, die nur wächst (Zeigen, Abschluss und Zeilen vergleichen sie). */
const tu = (s: AppState, a: Action): AppState => reducer(s, { ...a, zeit: (uhr += 1000) } as Action)
/** „Nächster Start“ an der Start-Freigabe. */
const weiter = (s: AppState, n = 1): AppState => {
  for (let i = 0; i < n; i++) s = zeigeNaechsten(s, P1, (uhr += 1000))
  return s
}
const bereich = (s: AppState) => sichtOeffentlich(s).bereiche.find((b) => b.id === P1)!
const frei = (s: AppState) => lage(s, P1).frei.map((e) => e.key)
/** Eine Zeile vom Tor-Gerät, wie der Host sie annimmt (pruefeZeile → WKR_ZEILEN). */
function tor(s: AppState, key: string, wert: string, z: number): AppState {
  const r = pruefeZeile(s, DM, L('gate135'), undefined, 'g1', { z, s: key, c: [[FELD, wert, '']] })
  if ('fehler' in r) throw new Error(r.fehler)
  return tu(s, { type: 'WKR_ZEILEN', liste: TOR, quelle: { geraet: 'g1', name: 'Handy Tor 1' }, zeilen: [r] })
}

/** Lauf 1 begonnen, Tor 1 und Steg digital. e1 ist gezeigt, k1 fehlt noch: „Zurückstellen“ (der Nächste in der Sicht). */
function k1Fehlt(): AppState {
  uhr = 1000
  let s = wkrBetriebsStand()
  s = tu(s, { type: 'WKR_LISTE', liste: TOR, modus: 'digital' })
  s = tu(s, { type: 'WKR_LISTE', liste: STEG, modus: 'digital' })
  s = weiter(s)
  expect(bereich(s).offen[0].key).toBe(m('k1', 1))
  return tu(s, { type: 'BETRIEB_ZURUECKSTELLEN', bereich: P1, ref: bereich(s).offen[0].key })
}

describe('Verspäteter Starter: Lauf 1 am Ende von Lauf 2 (Nutzer 29.11.2026)', () => {
  it('zurückstellen, Lauf 2 beginnen, beim Eintreffen „ans Ende des Laufs“ einreihen: Lauf 2 an seinem Platz, danach Lauf 1', () => {
    let s = k1Fehlt()
    const titelLauf1 = bereich(s).aktuell!.titel
    const boegen = wkrBoegenZumStand(s, DM)
    s = weiter(s, 2)
    // Lauf 1 stockt nur: k1 wartet zurückgestellt, sonst ist nichts frei. „Lauf 2 beginnen“ geht trotzdem.
    expect(lage(s, P1).naechster).toBeNull()
    expect(bereich(s).zurueckgestellt.map((x) => x.key)).toEqual([m('k1', 1)])
    expect(bereich(s).naechsterPunkt?.id).toBe('lauf:2')
    s = tu(s, { type: 'BETRIEB_BEGINNEN', bereich: P1, punkt: 'lauf:2' })
    expect(frei(s)).toEqual([m('e1', 2), m('k1', 2), m('e2', 2), m('k2', 2)])
    s = weiter(s)
    // k1 ist da: Lauf 1 ans Ende des laufenden Laufs (EINREIHEN `ende` – der eigene Lauf ist vorbei).
    s = tu(s, { type: 'BETRIEB_EINREIHEN', bereich: P1, ref: m('k1', 1), wo: 'ende' })
    expect(frei(s)).toEqual([m('k1', 2), m('e2', 2), m('k2', 2), m('k1', 1)])
    expect(bereich(s).zurueckgestellt).toEqual([])
    // Startliste: k1 steht mit beiden Starts darin, Lauf 1 zuletzt, mit Wartezeit.
    const w = wartezeiten(sichtOeffentlich(s), bereich(s), uhr)
    expect(w.get(m('k1', 1))?.art).toBe('zeit')
    s = weiter(s, 3)
    // k2 ist im Boot, k1 (Lauf 1) folgt noch: Das Steg-Anlegen wartet auf den nächsten Start (WKR_ANNAHMEN T2).
    expect(lage(s, P1).aktuell?.key).toBe(m('k2', 2))
    expect(imBoot(s, P1)).toBe(m('k2', 2))
    expect(schlange(s, L('steg'), 'an').map((x) => x.key)).not.toContain(m('k2', 2))
    s = weiter(s)
    // Anzeigetafel und Zuschauer: der gezeigte Start mit SEINEM Lauf.
    const aktuell = bereich(s).aktuell!
    expect([aktuell.key, aktuell.lauf, aktuell.titel]).toEqual([m('k1', 1), 1, titelLauf1])
    expect(sichtZuschauer(sichtOeffentlich(s)).bereiche[0].aktuell?.key).toBe(m('k1', 1))
    // Lauf 2 ist zu Ende, nichts mehr offen oder nachzuholen; Lauf 3 kann beginnen.
    const l = lage(s, P1)
    expect([l.naechster, l.nachzuholen, l.zurueckgestellt, l.naechsterPunkt]).toEqual([null, [], [], 'lauf:3'])
    // WKR-Liste: k1 kommt mit seinem Lauf-1-Start in die Schlange; die Werte landen unter Lauf 1.
    const imTor = schlange(s, L('gate135')).find((x) => x.key === m('k1', 1))
    expect(imTor).toMatchObject({ lauf: L1, starter: 'k1', punkt: 'lauf:1' })
    s = tor(s, m('k1', 1), '5', 1)
    expect(werteVon(s.eingaben, L1, 'k1')[FELD]).toBe('5')
    expect(werteVon(s.eingaben, L2, 'k1')[FELD]).toBeUndefined()
    // Papier: Die Bögen ändern sich nie – k1 hat seine Zeile in Lauf 1, sie blieb nur länger frei.
    expect(wkrBoegenZumStand(s, DM)).toEqual(boegen)
  })

  it('WKR hatte Lauf 1 schon abgeschlossen: der späte Start kommt trotzdem – seine Zeile wird ein Vorschlag, nie still', () => {
    let s = weiter(k1Fehlt(), 2)
    const gezeigt = s.betrieb.bereiche[P1].gezeigt.map((g) => g.ref)
    gezeigt.forEach((key, i) => (s = tor(s, key, '0', i + 1)))
    s = tu(s, { type: 'WKR_ABSCHLUSS', liste: TOR, punkt: 'lauf:1', name: 'Erika Musterrichterin', pruefsummen: {}, restPapier: false })
    expect(s.wkr.abschluss[TOR]?.['lauf:1']).toMatchObject({ papier: [] })
    s = tu(s, { type: 'BETRIEB_BEGINNEN', bereich: P1, punkt: 'lauf:2' })
    s = weiter(s)
    s = tu(s, { type: 'BETRIEB_EINREIHEN', bereich: P1, ref: m('k1', 1), wo: 'ende' })
    s = weiter(s, 4)
    expect(lage(s, P1).aktuell?.key).toBe(m('k1', 1))
    // In der Schlange des Geräts, und in der Matrix „kommt noch“ statt Papier.
    expect(schlange(s, L('gate135')).map((x) => x.key)).toContain(m('k1', 1))
    const matrix = erfassungsLage(s, DM, P1, [], uhr, 'alle').listen.find((x) => x.liste === TOR)!
    expect(matrix.zellen[m('k1', 1)].zelle).not.toBe('papier')
    s = tor(s, m('k1', 1), '10', 9)
    expect(werteVon(s.eingaben, L1, 'k1')[FELD]).toBeUndefined()
    expect(s.wkr.vorschlaege).toMatchObject([{ ref: m('k1', 1), lauf: L1, grund: 'abgeschlossen' }])
    // Ein Start, der VOR dem Abschluss gezeigt war, bleibt draußen (Abschluss gilt, was danach kommt, ist Vorschlag).
    expect(schlange(s, L('gate135')).map((x) => x.key)).not.toContain(gezeigt[0])
  })

  it('schon vorher bekannt: „Verschieben … nach Lauf 2“ – Lauf 1 schließt ohne ihn, er fährt am Ende von Lauf 2', () => {
    uhr = 1000
    let s = weiter(wkrBetriebsStand())
    const k1 = bereich(s).offen[0].key
    s = tu(s, { type: 'BETRIEB_VERSCHIEBEN', bereich: P1, ref: k1, ziel: { nachPunkt: 'lauf:2' } })
    s = weiter(s, 2)
    // Lauf 1 ist organisatorisch zu Ende: Er wartet auf Lauf 2, statt sofort der Nächste zu sein.
    expect(lage(s, P1).naechster).toBeNull()
    expect(bereich(s).naechsterPunkt?.id).toBe('lauf:2')
    s = tu(s, { type: 'BETRIEB_BEGINNEN', bereich: P1, punkt: 'lauf:2' })
    expect(frei(s)).toEqual([m('e1', 2), m('k1', 2), m('e2', 2), m('k2', 2), k1])
    s = weiter(s, 5)
    expect(bereich(s).aktuell?.key).toBe(k1)
    expect(lage(s, P1).naechsterPunkt).toBe('lauf:3')
  })
})

describe('Prüfbefunde 29.11.2026: Gast und „Im Boot“ nach dem Beginn des späteren Laufs', () => {
  /** Steg digital, Lauf 1 gezeigt bis k2 (ohne `ohne`), das Anlegen der übrigen gezeigten erfasst – k2 kommt gerade zurück. */
  function bisK2(s: AppState): AppState {
    const gezeigt = s.betrieb.bereiche[P1].gezeigt.map((g) => JSON.parse(g.ref)[1] as string).filter((x) => x !== 'k2')
    expect(lage(s, P1).aktuell?.key).toBe(m('k2', 1))
    return tu(s, { type: 'SET_EINGABEN', zellen: gezeigt.map((starter) => ({ lauf: L1, starter, feld: 'erfasst.an@steg', wert: '1' })) })
  }
  /** „Lauf 2 beginnen“, dann versucht das Anlegen-Gerät, Lauf 1 abzuschließen (ohne „Rest auf Papier“), dann der nächste Start. */
  function lauf2UndAbschluss(s: AppState): AppState {
    s = tu(s, { type: 'BETRIEB_BEGINNEN', bereich: P1, punkt: 'lauf:2' })
    // Lauf 1 ist organisatorisch zu Ende: k2 ist zurück (T2), sein Anlegen steht in der Schlange …
    expect(imBoot(s, P1)).toBeNull()
    expect(schlange(s, L('steg'), 'an').map((x) => x.key)).toEqual([m('k2', 1)])
    // … der Abschluss geht nicht still an ihm vorbei …
    const vorher = s.wkr.abschluss[STEG]
    s = tu(s, { type: 'WKR_ABSCHLUSS', liste: STEG, punkt: 'lauf:1', teil: 'an', name: 'Vor1', pruefsummen: {}, restPapier: false })
    expect(s.wkr.abschluss[STEG]).toEqual(vorher)
    // … und nach dem nächsten Start steht er weiter im Anlegen.
    s = weiter(s)
    expect(schlange(s, L('steg'), 'an').map((x) => x.key)).toContain(m('k2', 1))
    return s
  }

  it('VS3: „Lauf 2 beginnen“ vor dem ersten Start – der letzte Start von Lauf 1 bleibt nicht „Im Boot“', () => {
    uhr = 1000
    const s = tu(wkrBetriebsStand(), { type: 'WKR_LISTE', liste: STEG, modus: 'digital' })
    lauf2UndAbschluss(bisK2(weiter(s, 4)))
  })

  it('ebenso mit einem zurückgestellten Start in Lauf 1 (der Ablauf für Verspätete)', () => {
    let s = weiter(k1Fehlt(), 2)
    // Vor dem Beginn hält der zurückgestellte k1 das Boot von k2 noch „Im Boot“ (Prüfbefund 21.11.2026).
    expect(imBoot(s, P1)).toBe(m('k2', 1))
    s = lauf2UndAbschluss(bisK2(s))
    expect(bereich(s).zurueckgestellt.map((x) => x.key)).toEqual([m('k1', 1)])
  })

  it('VS3 bleibt: der letzte Start von Lauf 2 vor dem eingereihten Lauf 1 und der Gast mitten in Lauf 2 sind „Im Boot“', () => {
    let s = weiter(k1Fehlt(), 2)
    s = tu(s, { type: 'BETRIEB_BEGINNEN', bereich: P1, punkt: 'lauf:2' })
    s = weiter(s)
    // Gleich nach dem ersten Start von Lauf 2 gezielt gezeigt: k1 fährt seinen Lauf 1 mitten in Lauf 2.
    s = tu(s, { type: 'BETRIEB_ZEIGEN', bereich: P1, ref: m('k1', 1), vorher: m('e1', 2) })
    expect(lage(s, P1).aktuell?.key).toBe(m('k1', 1))
    expect(imBoot(s, P1)).toBe(m('k1', 1))
  })

  it('Gast gleich nach dem ersten Start von Lauf 2, Lauf 1 schon abgeschlossen: kommt aufs Gerät und in die Matrix von Lauf 2', () => {
    let s = weiter(k1Fehlt(), 2)
    s = tu(s, { type: 'WKR_ABSCHLUSS', liste: TOR, punkt: 'lauf:1', name: 'Vor1', pruefsummen: {}, restPapier: true })
    s = tu(s, { type: 'BETRIEB_BEGINNEN', bereich: P1, punkt: 'lauf:2' })
    s = weiter(s)
    s = tu(s, { type: 'BETRIEB_ZEIGEN', bereich: P1, ref: m('k1', 1), vorher: m('e1', 2) })
    expect(schlange(s, L('gate135')).map((x) => x.key)).toContain(m('k1', 1))
    const lage2 = erfassungsLage(s, DM, P1, [], uhr, 'alle')
    expect(lage2.starts.filter((x) => !x.vorab).map((x) => x.key)).toEqual([m('e1', 2), m('k1', 1)])
    expect(lage2.listen.find((x) => x.liste === TOR)!.zellen[m('k1', 1)].zelle).not.toBe('papier')
  })

  it('B-5: Ein gezielt gezeigter Start von Lauf 2 mitten in Lauf 1 macht die übrigen Starts von Lauf 1 nicht zu Gästen', () => {
    uhr = 1000
    let s = tu(wkrBetriebsStand(), { type: 'WKR_LISTE', liste: TOR, modus: 'digital' })
    s = weiter(s)
    s = tu(s, { type: 'BETRIEB_ZEIGEN', bereich: P1, ref: m('e1', 2), vorher: m('e1', 1) })
    expect(lage(s, P1).aktuell?.key).toBe(m('e1', 2))
    // Tor 1 schließt Lauf 1 zu früh, der Rest geht aufs Papier (Prüfbefund W1, 21.11.2026).
    s = tu(s, { type: 'WKR_ABSCHLUSS', liste: TOR, punkt: 'lauf:1', name: 'Vor1', pruefsummen: {}, restPapier: true })
    s = weiter(s, 3)
    expect(s.betrieb.bereiche[P1].gezeigt.map((g) => g.ref)).toEqual([m('e1', 1), m('e1', 2), m('k1', 1), m('e2', 1), m('k2', 1)])
    // Die gewöhnlichen Starts von Lauf 1 bleiben draußen; e1/Lauf 2 gehört zum offenen Lauf 2.
    expect(schlange(s, L('gate135')).map((x) => x.key)).toEqual([m('e1', 2)])
    // Lauf 2: In der Matrix stehen nur seine eigenen Starts, nicht der Rest von Lauf 1.
    s = tu(s, { type: 'BETRIEB_BEGINNEN', bereich: P1, punkt: 'lauf:2' })
    s = weiter(s)
    expect(erfassungsLage(s, DM, P1, [], uhr, 'alle').starts.filter((x) => !x.vorab).map((x) => x.key)).toEqual([m('e1', 2), m('k1', 2)])
  })
})
