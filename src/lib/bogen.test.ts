import { afterEach, describe, expect, it } from 'vitest'
import { configFor, REGELWERK_INFOS } from '../config/konfig'
import { isLocale, LOCALES, setLocale, SPRACH_CODES } from '../i18n'
import {
  backNeedsFlip,
  bogenSeiten,
  columnsForClass,
  defFuerKlasse,
  hasDescription,
  listenFuerKlasse,
  musterZeilen,
  type BogenAuftrag,
} from './bogen'
import { angeboteneSprachen, bietetAn, regelwerkSprache, tafelSprachen, waehlbar, wkrSpracheAller, wkrSpracheFuer } from './listensprache'
import { regelwerkInfo } from '../config/build'
import { validateRawConfig } from '../config/validate'
import { parcoursSvg } from './parcoursQuelle'

const dm = configFor({ regelwerk: 'dm-2026' })
const uim = configFor({ regelwerk: 'uim-2026', sprache: 'en' })

const auftrag = (typeId: string, klasse: string, mehr: Partial<BogenAuftrag> = {}): BogenAuftrag => ({
  typeId,
  klassen: [klasse],
  lauf: 1,
  zeilen: musterZeilen(10, 'M'),
  eventName: 'Hafenpokal 2026',
  aufbauId: 'alcatraz',
  ...mehr,
})
const spalten = (seite: { leaves: Array<{ colKey: string; subIndex?: number }> }) =>
  seite.leaves.map((l) => (l.subIndex === undefined ? l.colKey : `${l.colKey}#${l.subIndex}`))

afterEach(() => setLocale('de'))

describe('Muster-Startnummern', () => {
  it('tragen einen Buchstaben davor und sind damit keine echten Startnummern', () => {
    expect(musterZeilen(3, 'M').map((z) => z.nr)).toEqual(['M1', 'M2', 'M3'])
    expect(musterZeilen(2, 'S').map((z) => z.nr)).toEqual(['S1', 'S2'])
    expect(musterZeilen(12, 'M').every((z) => /^\D/.test(z.nr))).toBe(true)
    expect(musterZeilen(0, 'M')).toEqual([])
    expect(musterZeilen(-3, 'M')).toEqual([])
  })
})

describe('Listen eines Aufbaus je Klasse', () => {
  it('Alcatraz: Mann-über-Bord erst ab Klasse 4', () => {
    expect(listenFuerKlasse(dm, { aufbau: 'alcatraz' }, '7')).toEqual(['zeit', 'vorsteg', 'steg', 'gate135', 'gate245', 'tor5', 'mueb', 'parcours', 'knoten'])
    expect(listenFuerKlasse(dm, { aufbau: 'alcatraz' }, '2')).toEqual(['zeit', 'vorsteg', 'steg', 'gate135', 'gate245', 'tor5', 'parcours', 'knoten'])
  })

  it('Berlin hat andere Listen als Alcatraz', () => {
    expect(listenFuerKlasse(dm, { aufbau: 'berlin' }, '7')).toEqual(['steg', 'bstartziel', 'brechts', 'blinks', 'knoten'])
    expect(listenFuerKlasse(dm, { aufbau: 'berlin', zusatzListen: { knoten: false } }, '7')).toEqual(['steg', 'bstartziel', 'brechts', 'blinks'])
  })

  it('UIM kennt die Klassen 6 und 7 nicht', () => {
    expect(listenFuerKlasse(uim, { aufbau: 'alcatraz' }, '7')).toEqual([])
    expect(listenFuerKlasse(uim, { aufbau: 'alcatraz' }, '5')).toContain('mueb')
  })
})

describe('Bogen-Modell (DM 2026)', () => {
  it('Kopf: Veranstaltung, Liste, Klasse, Lauf, Parcours und WKR-Name', () => {
    const [seite, ...rest] = bogenSeiten(dm, auftrag('gate135', '4', { parcours: 'Parcours 2', wkr: 'A. Muster', lauf: 2 }))
    expect(rest).toEqual([])
    expect(seite).toMatchObject({
      eventName: 'Hafenpokal 2026',
      titel: 'Tor 1 / 3 / 5',
      klassenText: 'Klasse 4',
      laufText: '2. Lauf',
      parcours: 'Parcours 2',
      wkr: 'A. Muster',
      orientation: 'portrait',
      pageIndex: 0,
      pageCount: 1,
      zeigtKlasse: false,
    })
  })

  it('ohne Parcours-Namen (nur ein Parcours) bleibt die Zeile weg', () => {
    expect(bogenSeiten(dm, auftrag('steg', '4'))[0].parcours).toBeUndefined()
    expect(bogenSeiten(dm, auftrag('steg', '4', { parcours: '  ' }))[0].parcours).toBeUndefined()
  })

  it('Spalten je Klasse: Tor 1 / 3 / 5 in Klasse 4, 5 und 7', () => {
    const k4 = bogenSeiten(dm, auftrag('gate135', '4'))[0]
    const k5 = bogenSeiten(dm, auftrag('gate135', '5'))[0]
    const k7 = bogenSeiten(dm, auftrag('gate135', '7'))[0]
    // Klasse 4 fährt Tor 1 auf der Rückfahrt nicht, Speed 2 und das dritte Tor 1 nur Klasse 7.
    expect(spalten(k4)).toEqual(['start#0', 't1a#0', 't1a#1', 't3a#0', 't3a#1', 't5#0', 't5#1', 't3b#0', 't3b#1', 'ziel#0', 'disq', 'sum'])
    expect(spalten(k5)).toContain('t1b#0')
    expect(spalten(k5)).not.toContain('speed2')
    expect(spalten(k7)).toEqual(expect.arrayContaining(['t1b#1', 'speed2', 't1c#0', 't1c#1']))
    expect(k7.twoRow).toBe(true)
    expect(k7.columns.map((c) => c.key)).toEqual(columnsForClass(dm.getSheetDef('gate135').columns, '7').map((c) => c.key))
  })

  it('Alcatraz und Berlin: dieselbe Klasse, andere Listen und Spalten', () => {
    const steg = bogenSeiten(dm, auftrag('steg', '7'))[0]
    expect(spalten(steg)).toEqual(['fehlerAB', 'fpab', 'fehlerAN', 'fpan', 'disq', 'sum', 'bemerkung'])
    expect(steg.twoRow).toBe(false)
    const rechts = bogenSeiten(dm, auftrag('brechts', '7', { aufbauId: 'berlin' }))[0]
    expect(rechts.titel).toBe('Rechts')
    expect(spalten(rechts)).toEqual(expect.arrayContaining(['t1a#0', 't3b#1', 'fehler', 'fp', 't1c#1', 'disq', 'sum']))
    expect(rechts.def.bildNeben).toBe(true)
    // Berlin Rechts ohne Mann-über-Bord (Klasse 3): keine Fehler-Spalte, also auch keine Fehlerpunkte in der Legende.
    const ohne = bogenSeiten(dm, auftrag('brechts', '3', { aufbauId: 'berlin' }))[0]
    expect(spalten(ohne)).not.toContain('fehler')
    expect(ohne.def.errorTable).toBeUndefined()
    expect(defFuerKlasse(dm.getSheetDef('brechts'), '7').errorTable?.length).toBeGreaterThan(0)
  })

  it('Zeilen: Muster-Nummern, drei Leerzeilen, jede fünfte grau, leere Zellen je Blatt-Spalte', () => {
    const seite = bogenSeiten(dm, auftrag('gate245', '6'))[0]
    expect(seite.rows.map((r) => r.nr)).toEqual(['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', '', '', ''])
    expect(seite.rows.filter((r) => !r.fixed).map((r) => r.key)).toEqual(['_p0_x0', '_p0_x1', '_p0_x2'])
    expect(seite.rows.flatMap((r, i) => (r.shaded ? [i + 1] : []))).toEqual([5, 10])
    for (const r of seite.rows) {
      expect(r.cells).toHaveLength(seite.leaves.length)
      expect(r.cells.every((c) => c.display === '' && c.gilt)).toBe(true)
    }
    expect(bogenSeiten(dm, auftrag('gate245', '6'), { leerzeilen: 0 })[0].rows).toHaveLength(10)
  })

  it('Querformat und Liste ohne Lauf: Knoten', () => {
    const seite = bogenSeiten(dm, auftrag('knoten', '3', { aufbauId: 'bawue' }))[0]
    expect(seite.orientation).toBe('landscape')
    expect(seite.laufText).toBeUndefined()
    expect(seite.bild).toBeUndefined()
  })

  it('Bild: Zeichnung der Klasse, Abblendung und Drehung der Position; die Kursvariante bringt ihr eigenes mit', () => {
    const seite = bogenSeiten(dm, auftrag('gate135', '5'))[0]
    expect(seite.bild).toEqual({ datei: 'Klasse5', vorgabe: dm.getSheetDef('gate135').bildErzeugen, drehung: 90 })
    expect(seite.bild?.vorgabe.dim).toContain('Tor2')
    expect(bogenSeiten(dm, auftrag('moewe135', '5', { aufbauId: 'moewe' }))[0].bild?.datei).toBe('Klasse5_Moewe')
    expect(bogenSeiten(dm, auftrag('zeit', '5'))[0].bild).toBeUndefined()
  })

  it('jede mitgelieferte Position mit Bild trägt ihre Vorgabe, und die Zeichnung jeder Klasse ist eingebunden', () => {
    for (const k of [dm, uim]) {
      for (const p of k.getPositions()) expect(!!p.bildErzeugen, p.typeId).toBe(!!p.courseImageDir)
      for (const a of k.getAufbauten()) {
        for (const klasse of k.regelwerk.klassen) expect(parcoursSvg(k.bildDatei(a.id, klasse)), `${a.id} ${klasse}`).toBeTruthy()
      }
    }
  })

  it('Seitenaufteilung: ohne Messung eine Seite, mit Kapazität in Fünferschritten', () => {
    const viele = auftrag('steg', '4', { zeilen: musterZeilen(24, 'M') })
    expect(bogenSeiten(dm, viele)).toHaveLength(1)
    const seiten = bogenSeiten(dm, viele, { kapazitaet: 20 })
    expect(seiten.map((s) => s.rows.filter((r) => r.fixed).length)).toEqual([15, 9])
    expect(seiten.map((s) => [s.pageIndex, s.pageCount])).toEqual([
      [0, 2],
      [1, 2],
    ])
    // Leerzeilen auf jeder Seite, mit eigenen Schlüsseln.
    expect(seiten[1].rows.filter((r) => !r.fixed).map((r) => r.key)).toEqual(['_p1_x0', '_p1_x1', '_p1_x2'])
    // Grau wird über den ganzen Bogen gezählt: M20 ist die fünfte Zeile der zweiten Seite.
    expect(seiten[1].rows.filter((r) => r.shaded).map((r) => r.nr)).toEqual(['M20', ''])
    expect(bogenSeiten(dm, viele, { zeilenJeSeite: 10 }).map((s) => s.rows.filter((r) => r.fixed).length)).toEqual([10, 10, 4])
  })

  it('wenig Platz je Blatt: Leerzeilen stehen einmal am Ende statt auf jeder Seite', () => {
    // Fünf Zeilen je Blatt, drei Leerzeilen: Auf jeder Seite blieben nur zwei Starter (drei Blätter).
    const sechs = auftrag('steg', '4', { zeilen: musterZeilen(6, 'M') })
    const eng = bogenSeiten(dm, sechs, { kapazitaet: 2, zeilenKapazitaet: 5 })
    expect(eng.map((s) => s.rows.map((r) => r.nr || '·'))).toEqual([
      ['M1', 'M2', 'M3', 'M4', 'M5'],
      ['M6', '·', '·', '·'],
    ])
    expect(new Set(eng.flatMap((s) => s.rows.map((r) => r.key))).size).toBe(9)
    expect(eng.flatMap((s) => s.rows.filter((r) => r.shaded).map((r) => r.nr))).toEqual(['M5'])
    // Das letzte Blatt trägt nie nur Leerzeilen.
    const fuenf = bogenSeiten(dm, auftrag('steg', '4', { zeilen: musterZeilen(5, 'M') }), { kapazitaet: 2, zeilenKapazitaet: 5 })
    expect(fuenf.map((s) => s.rows.filter((r) => r.fixed).length)).toEqual([4, 1])
    // Passt alles auf ein Blatt oder ist genug Platz, bleibt es bei den Leerzeilen je Seite.
    expect(bogenSeiten(dm, auftrag('steg', '4', { zeilen: musterZeilen(2, 'M') }), { kapazitaet: 2, zeilenKapazitaet: 5 })).toHaveLength(1)
    const weit = bogenSeiten(dm, auftrag('steg', '4', { zeilen: musterZeilen(24, 'M') }), { kapazitaet: 20, zeilenKapazitaet: 23 })
    expect(weit.map((s) => s.rows.filter((r) => !r.fixed).length)).toEqual([3, 3])
  })

  it('verbaut die Erfassung nicht: Zeilen hängen an der Starter-ID, Zellen lassen sich füllen', () => {
    const zeilen = [
      { nr: '12', id: 'st_a' },
      { nr: '13', id: 'st_b' },
    ]
    const seite = bogenSeiten(dm, auftrag('steg', '4', { zeilen }), {
      leerzeilen: 0,
      anzeige: (zeile, colKey) => (zeile === 'st_b' && colKey === 'sum' ? '15' : ''),
    })[0]
    expect(seite.rows.map((r) => r.key)).toEqual(['st_a', 'st_b'])
    const sum = seite.leaves.findIndex((l) => l.colKey === 'sum')
    expect(seite.rows.map((r) => r.cells[sum].display)).toEqual(['', '15'])
  })

  it('mehrere Klassen auf einer Seite (Clubmeisterschaft): alle Spalten, je Zeile nur die ihrer Klasse', () => {
    const zeilen = [
      { nr: 'M1', klasse: '4' },
      { nr: 'M2', klasse: '7' },
    ]
    const seite = bogenSeiten(dm, { ...auftrag('gate135', '4', { zeilen }), klassen: ['4', '7'] }, { leerzeilen: 1 })[0]
    expect(seite.zeigtKlasse).toBe(true)
    expect(seite.klassenText).toBe('Klassen 4, 7')
    expect(spalten(seite)).toEqual(spalten(bogenSeiten(dm, auftrag('gate135', '7'))[0]))
    const speed2 = seite.leaves.findIndex((l) => l.colKey === 'speed2')
    expect(seite.rows.map((r) => r.cells[speed2].gilt)).toEqual([false, true, true])
    expect(seite.rows.map((r) => r.klasse)).toEqual(['4', '7', undefined])
    // Das Bild der höheren Klasse zeigt den längeren Parcours.
    expect(seite.bild?.datei).toBe('Klasse7')
  })

  it('mehrere Klassen: Hat eine Klasse die ganze Liste nicht, gilt für ihre Zeile keine Spalte', () => {
    // Mann-über-Bord gibt es erst ab Klasse 4; die Spalten selbst nennen keine Klassen.
    const zeilen = [
      { nr: 'M1', klasse: '2' },
      { nr: 'M2', klasse: '4' },
    ]
    const seite = bogenSeiten(dm, { ...auftrag('mueb', '4', { zeilen }), klassen: ['2', '4'] }, { leerzeilen: 1 })[0]
    expect(seite.rows.map((r) => r.cells.every((c) => c.gilt))).toEqual([false, true, true])
    expect(seite.rows[0].cells.some((c) => c.gilt)).toBe(false)
  })

  it('mehrere Klassen: Dieselbe Nummer in zwei Klassen ergibt verschiedene Zeilenschlüssel', () => {
    const zeilen = [
      { nr: '12', klasse: '4' },
      { nr: '12', klasse: '7' },
      { nr: '13', klasse: '7', id: 'st_c' },
    ]
    const seite = bogenSeiten(dm, { ...auftrag('steg', '4', { zeilen }), klassen: ['4', '7'] }, { leerzeilen: 0 })[0]
    // Die Starter-ID geht vor; ohne sie hält die Klasse die Schlüssel auseinander.
    expect(seite.rows.map((r) => r.key)).toEqual(['4:12', '7:12', 'st_c'])
    // Eine Klasse allein: Der Schlüssel bleibt die Nummer (Muster-Zeilen).
    expect(bogenSeiten(dm, auftrag('steg', '4', { zeilen: musterZeilen(2, 'M') }), { leerzeilen: 0 })[0].rows.map((r) => r.key)).toEqual(['M1', 'M2'])
  })
})

describe('Bogen-Modell (UIM 2026, englisch)', () => {
  it('Titel, Klasse, Lauf und feste Texte auf Englisch; Dolphin statt Klasse E', () => {
    const seite = bogenSeiten(uim, auftrag('gate135', 'E', { parcours: 'Parcours 1' }))[0]
    expect(seite.titel).toBe('Gate 1 / 3 / 5')
    expect(seite.klassenText).toBe('Class Dolphin')
    expect(seite.laufText).toBe('Attempt 1')
    expect(seite.texte.nr).toBe('No.')
    expect(seite.texte.wkr).toBe('Race official:')
    expect(seite.texte.unterschrift).toBe('Signature of race official')
    expect(seite.def.disqTableTitle).toContain('Disqualification')
  })

  it('die Klassen-Spalte nennt den Namen der Klasse, nicht ihre Kennung', () => {
    const zeilen = [
      { nr: 'S1', klasse: 'E' },
      { nr: 'S2', klasse: '1' },
    ]
    const seite = bogenSeiten(uim, { ...auftrag('steg', 'E', { zeilen }), klassen: ['E', '1'] }, { leerzeilen: 1 })[0]
    expect(seite.klassenText).toBe('Classes Dolphin, 1')
    expect(seite.rows.map((r) => r.klasseText)).toEqual(['Dolphin', '1', undefined])
  })

  it('UIM hat eigene Spalten: Knoten ohne Schotstek', () => {
    const cols = (k: typeof dm) => bogenSeiten(k, auftrag('knoten', '3', { aufbauId: 'bawue' }))[0].columns.map((c) => c.key)
    expect(cols(dm)).toContain('schotstek')
    expect(cols(uim)).not.toContain('schotstek')
    expect(bogenSeiten(uim, auftrag('steg', '3'))[0].columns.map((c) => c.label)).toContain('Remarks')
  })

  it('nach den DM-Regeln bleiben die Listen deutsch, auch wenn Englisch verlangt ist', () => {
    const seite = bogenSeiten(configFor({ regelwerk: 'dm-2026', sprache: 'en' }), auftrag('steg', '3'))[0]
    expect(seite.titel).toBe('Steg')
    expect(seite.texte.wkr).toBe('WKR:')
  })
})

describe('Listensprache', () => {
  it('alle Listen außer den Bögen stehen in der Sprache des Regelwerks: DM deutsch, UIM englisch', () => {
    expect(regelwerkSprache('dm-2026')).toBe('de')
    expect(regelwerkSprache('uim-2026')).toBe('en')
    // Ein unbekanntes Regelwerk gilt als das erste (config/konfig.ts).
    expect(regelwerkSprache('gibtsnicht')).toBe('de')
  })

  it('die Sprache steht im Regelwerk, nicht im Code: `listenSprache` aus dem YAML, sonst die erste angebotene', () => {
    expect(regelwerkInfo({ sprachen: ['de', 'en'], listenSprache: 'en' }).listenSprache).toBe('en')
    expect(regelwerkInfo({ sprachen: ['de', 'en'] }).listenSprache).toBe('de')
    expect(regelwerkInfo({ sprachen: ['en', 'de'] }).listenSprache).toBe('en')
    expect(regelwerkInfo({}).listenSprache).toBe('de')
    // Eine Sprache, die das Regelwerk nicht anbietet, gilt nicht (die Prüfung meldet sie).
    expect(regelwerkInfo({ listenSprache: 'en' }).listenSprache).toBe('de')
    expect(validateRawConfig({ listenSprache: 'en' }).some((i) => i.code === 'BAD_SPRACHE')).toBe(true)
    expect(validateRawConfig({ sprachen: ['de'], listenSprache: 'de' }).some((i) => i.code === 'BAD_SPRACHE')).toBe(false)
    // Seit 28.11.2026 (A-12) jede Sprache aus SPRACH_CODES; die Listen brauchen einen Katalog: Eine Sprache ohne ihn
    // gilt als `listenSprache` nicht, es bleibt die erste mit Katalog.
    expect(validateRawConfig({ sprachen: ['de', 'xx'] }).some((i) => i.code === 'BAD_SPRACHE')).toBe(true)
    expect(validateRawConfig({ sprachen: ['de', 'cs'], listenSprache: 'cs' }).some((i) => i.code === 'BAD_SPRACHE')).toBe(false)
    // Ohne Katalog: 'xx' (bekommt nie einen; 'cs' bräche beim Eintragen, B1) und jede Sprache, die noch keinen hat.
    expect(regelwerkInfo({ sprachen: ['xx', 'en'], listenSprache: 'xx' }).listenSprache).toBe('en')
    for (const c of SPRACH_CODES.filter((c) => !isLocale(c))) expect(regelwerkInfo({ sprachen: [c, 'en'], listenSprache: c }).listenSprache, c).toBe('en')
  })

  it('Bögen: ohne Wahl die Sprache des Regelwerks, sonst die der Liste auf ihrem Parcours – auch zweisprachig', () => {
    const uim = { regelwerk: 'uim-2026', wkrSprachen: { par_1: { steg: 'de', zeit: 'de+en' }, par_2: { steg: 'de+en' } } } as const
    expect(wkrSpracheFuer(uim, 'par_1', 'steg')).toBe('de')
    expect(wkrSpracheFuer(uim, 'par_1', 'zeit')).toBe('de+en')
    expect(wkrSpracheFuer(uim, 'par_1', 'tor135')).toBe('en')
    // Ein anderer Parcours, eine andere Gruppe: eigene Wahl oder die Vorgabe.
    expect(wkrSpracheFuer(uim, 'par_2', 'steg')).toBe('de+en')
    expect(wkrSpracheFuer(uim, 'par_2', 'zeit')).toBe('en')
    // Ohne Parcours (Klasse noch nicht eingeteilt) und ohne Wahl: die Sprache des Regelwerks.
    expect(wkrSpracheFuer(uim, undefined, 'steg')).toBe('en')
    expect(wkrSpracheFuer({ regelwerk: 'uim-2026' }, 'par_1', 'steg')).toBe('en')
    // Kennungen, die das Objekt-Urbild träfen, sind keine Wahl.
    expect(wkrSpracheFuer(uim, 'constructor', 'steg')).toBe('en')
    expect(wkrSpracheFuer(uim, 'par_1', 'constructor')).toBe('en')
  })

  it('eine Auswahl über mehrere Parcours: deren gemeinsame Sprache, sonst die des Regelwerks', () => {
    const uim = { regelwerk: 'uim-2026', wkrSprachen: { par_1: { steg: 'de', zeit: 'de' }, par_2: { steg: 'de+en', zeit: 'de' } } } as const
    expect(wkrSpracheAller(uim, ['par_1', 'par_2'], 'zeit')).toBe('de')
    expect(wkrSpracheAller(uim, ['par_1', 'par_2'], 'steg')).toBe('en')
    expect(wkrSpracheAller(uim, ['par_2'], 'steg')).toBe('de+en')
    expect(wkrSpracheAller(uim, [], 'steg')).toBe('en')
  })

  it('ohne zweite Sprache im Regelwerk bleiben die Bögen deutsch; die Wahl bleibt stehen und wirkt nicht', () => {
    // Was zur Wahl steht, kommt aus dem Regelwerk (Plan Sprachen §2.1, Scheibe A6): Einzelsprachen und Paare „X + English“.
    expect(angeboteneSprachen('dm-2026').map((s) => s.id)).toEqual(['de'])
    const uim = angeboteneSprachen('uim-2026').map((s) => s.id)
    expect(uim).toEqual(expect.arrayContaining(['de', 'en', 'de+en']))
    // Folge der Sprachwahl: erst die Einzelsprachen, dann die Paare.
    expect(uim.findIndex((id) => id.includes('+'))).toBe(uim.filter((id) => !id.includes('+')).length)
    // Paare nur „X + English“ (A-9), und nur, wenn das Regelwerk beide Teile hat.
    const uimSprachen = REGELWERK_INFOS.find((r) => r.id === 'uim-2026')!.sprachen
    for (const id of uim) expect(id.split('+').every((teil) => uimSprachen.includes(teil)) && (!id.includes('+') || id.endsWith('+en')), id).toBe(true)
    expect(waehlbar('dm-2026')).toBe(false)
    expect(waehlbar('uim-2026')).toBe(true)
    expect([bietetAn('uim-2026', 'de+en'), bietetAn('dm-2026', 'de+en'), bietetAn('dm-2026', 'de')]).toEqual([true, false, true])
    for (const wahl of ['de', 'en', 'de+en', 'cs', 'cs+en'] as const) expect(wkrSpracheFuer({ regelwerk: 'dm-2026', wkrSprachen: { par_1: { steg: wahl } } }, 'par_1', 'steg')).toBe('de')
  })

  it('eine gemerkte Sprache, die das Regelwerk nicht anbietet, gilt nicht – es gilt seine Sprache (A-17)', () => {
    // Heute (Phase A) bietet UIM nur Deutsch und Englisch: Tschechisch, auch als Paar, gilt dort (noch) nicht.
    const uim = { regelwerk: 'uim-2026', wkrSprachen: { par_1: { steg: 'cs', zeit: 'cs+en', tor135: 'de+en' } } } as const
    const angeboten = (s: string) => angeboteneSprachen('uim-2026').some((x) => x.id === s)
    expect(wkrSpracheFuer(uim, 'par_1', 'steg')).toBe(angeboten('cs') ? 'cs' : 'en')
    expect(wkrSpracheFuer(uim, 'par_1', 'zeit')).toBe(angeboten('cs+en') ? 'cs+en' : 'en')
    expect(wkrSpracheFuer(uim, 'par_1', 'tor135')).toBe('de+en')
  })

  it('Anzeigetafel (SP-06): die Einzelsprachen des Regelwerks mit Katalog, dazu immer Englisch – keine Paare', () => {
    expect(tafelSprachen('dm-2026')).toEqual(['de', 'en'])
    expect(tafelSprachen('uim-2026')).toEqual(LOCALES.map((l) => l.id).filter((id) => REGELWERK_INFOS.find((r) => r.id === 'uim-2026')!.sprachen.includes(id) || id === 'en'))
    for (const r of ['dm-2026', 'uim-2026']) {
      expect(tafelSprachen(r).every((s) => isLocale(s)), r).toBe(true)
      expect(tafelSprachen(r).some((s) => s.includes('+')), r).toBe(false)
      expect(tafelSprachen(r), r).toContain(regelwerkSprache(r))
    }
  })
})

describe('Beschreibung auf der Rückseite', () => {
  it('Hochformat wird für das Nach-oben-Klappen um 180° gedreht, Querformat nicht', () => {
    expect(backNeedsFlip('portrait')).toBe(true)
    expect(backNeedsFlip('landscape')).toBe(false)
  })

  it('erkennt Bögen ohne Beschreibung (die Rückseite bleibt leer)', () => {
    expect(hasDescription(dm.getSheetDef('zeit'))).toBe(false)
    expect(hasDescription(dm.getSheetDef('gate135'))).toBe(true)
    expect(hasDescription(dm.getSheetDef('knoten'))).toBe(true)
  })
})
