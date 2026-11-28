import { describe, expect, it } from 'vitest'
import { bietetSprache, bogenTexte, hauptSprache, isSprache, parcoursName, parcoursNameIn, SPRACHEN, sprachenFuer, teileSprache, uebersetzt, uebersetztBlock } from './sprache'
import { baue, configFor, ROH_QUELLE, ROH_REGELWERKE } from './konfig'
import { aufloesen } from './kurzform'
import type { RawPositionen, RawUebersetzung } from './schema'
import { SPRACH_CODES } from '../i18n/sprachen'
import type { Sprache } from '../types'

// Listensprache für N Sprachen (Plan Sprachen 28.11.2026, Scheibe A5): Einzelsprachen und Paare „X+en“ (A-9),
// Zusammensetzen je Teil mit der Kette A-6, Texte aus config/i18n/<id>.yaml (A-10). Tschechisch hat noch keine Datei
// und keinen Katalog – die Proben unten bauen sich eine, nur um zu prüfen, dass der Weg trägt.

describe('Sprachen der Listen (A-9)', () => {
  it('zwölf Sprachen und je Landessprache ein Paar mit Englisch – nie zwei Landessprachen, nie „en+en“', () => {
    const ids = SPRACHEN.map((s) => s.id)
    expect(ids).toHaveLength(SPRACH_CODES.length * 2 - 1)
    // Folge wie bisher Deutsch, English, Deutsch + English vor den neuen.
    expect(ids.slice(0, 2)).toEqual(['de', 'en'])
    expect(ids.filter((id) => id.includes('+'))[0]).toBe('de+en')
    expect(ids).toContain('ga+en')
    expect(ids).not.toContain('en+en')
    expect(ids.every((id) => !id.includes('+') || id.endsWith('+en'))).toBe(true)
    expect(SPRACHEN.find((s) => s.id === 'cs+en')).toEqual({ id: 'cs+en', name: 'Čeština + English', kurz: 'CS+EN' })
    expect(SPRACHEN.find((s) => s.id === 'de+en')).toEqual({ id: 'de+en', name: 'Deutsch + English', kurz: 'DE+EN' })
  })

  it('isSprache, teileSprache', () => {
    for (const ok of ['de', 'ga', 'de+en', 'lv+en']) expect(isSprache(ok), ok).toBe(true)
    for (const nein of ['fr', 'en+de', 'cs+de', 'en+en', 'de+en+cs', '', null]) expect(isSprache(nein), String(nein)).toBe(false)
    expect(teileSprache('cs+en')).toEqual(['cs', 'en'])
    expect(teileSprache('hu')).toEqual(['hu'])
    // Eine Sprache je Knopf auf dem WKR-Gerät (Scheibe A7, SG2): aus „X+en“ X.
    expect([hauptSprache('cs+en'), hauptSprache('de+en'), hauptSprache('en')]).toEqual(['cs', 'de', 'en'])
  })

  it('parcoursNameIn (Scheibe A7, SG4): nur ein Vorgabename „Parcours n“ wechselt die Sprache, ein Eigenname bleibt', () => {
    const en = parcoursName('Parcours 2', 'en')
    expect(en).not.toBe('Parcours 2')
    expect(parcoursNameIn(en, 'en', 'de')).toBe('Parcours 2')
    expect(parcoursNameIn('Parcours 2', 'de', 'en')).toBe(en)
    expect(parcoursNameIn(parcoursName('Parcours 12', 'de+en'), 'de+en', 'en')).toBe(parcoursName('Parcours 12', 'en'))
    // Eigenname mit Zahl, und ein Name, der nur in einer anderen Sprache wie der Vorgabename aussähe: bleiben.
    expect(parcoursNameIn('Hafenbecken 2', 'en', 'de')).toBe('Hafenbecken 2')
    expect(parcoursNameIn('Parcours 2', 'en', 'de')).toBe('Parcours 2')
  })

  it('angeboten ist ein Paar nur, wenn das Regelwerk beide Teile hat', () => {
    expect(sprachenFuer(['de', 'en']).map((s) => s.id)).toEqual(['de', 'en', 'de+en'])
    expect(sprachenFuer(['de']).map((s) => s.id)).toEqual(['de'])
    expect(sprachenFuer(['de', 'en', 'cs']).map((s) => s.id)).toEqual(['de', 'en', 'cs', 'de+en', 'cs+en'])
    expect(bietetSprache(['de', 'cs'], 'cs+en')).toBe(false)
  })
})

describe('Zusammensetzen je Teil (A-6, A-11)', () => {
  const tor = { de: 'Tor 1 / 3 / 5', en: 'Gate 1 / 3 / 5' }

  it('jede Sprache aus der Tabelle, sonst Englisch, sonst Deutsch; ein Paar nur mit verschiedenen Teilen', () => {
    expect(uebersetzt('cs', { de: 'Steg', en: 'Pontoon', cs: 'Mólo' })).toBe('Mólo')
    expect(uebersetzt('cs', { de: 'Steg', en: 'Pontoon' })).toBe('Pontoon')
    expect(uebersetzt('cs', { de: 'Steg' })).toBe('Steg')
    expect(uebersetzt('cs+en', { de: 'Steg', en: 'Pontoon', cs: 'Mólo' })).toBe('Mólo / Pontoon')
    // Fehlt die Landessprache, stünde zweimal Englisch – es steht einmal.
    expect(uebersetzt('cs+en', { de: 'Steg', en: 'Pontoon' })).toBe('Pontoon')
    expect(uebersetzt('de+en', { de: 'Disq.', en: 'Disq.' })).toBe('Disq.')
    expect(uebersetzt('de+en', tor)).toBe('Tor 1 / 3 / 5 · Gate 1 / 3 / 5')
    expect(uebersetzt('en', { de: 'Bemerkung', en: '' })).toBe('Bemerkung')
    expect(uebersetztBlock('cs+en', { de: 'Satz.', en: 'Sentence.', cs: 'Věta.' })).toBe('Věta.\nSentence.')
  })

  it('feste Bogentexte aus den Katalogen: eine Sprache ohne Katalog fällt auf Englisch', () => {
    expect(bogenTexte('de+en').nr).toBe('Nr. / No.')
    expect(bogenTexte('de').seite(1, 2)).toBe('Seite 1 / 2')
    expect(bogenTexte('de+en').seite(1, 2)).toBe('Seite / Page 1 / 2')
    // 'xx' bekommt nie einen Katalog (mit 'cs' bräche der Test beim Eintragen, B1).
    expect(bogenTexte('xx' as Sprache).nr).toBe('No.')
    expect(bogenTexte('xx+en' as Sprache).klasse('E')).toBe('Class E')
    expect(bogenTexte('ga+en', { E: 'Dolphin' }).lauf(2)).toBe('Attempt 2')
    expect(parcoursName('Parcours 3', 'lv')).toBe('Course 3')
    expect(parcoursName('Hafenbecken', 'lv+en')).toBe('Hafenbecken')
  })
})

describe('Konfiguration in einer weiteren Sprache (A-10, A-17)', () => {
  const uim = ROH_REGELWERKE.find((r) => r.id === 'uim-2026')!
  const quelle = aufloesen(ROH_QUELLE)
  // Eine Probe-Datei config/i18n/cs.yaml – unvollständig mit Absicht: Was fehlt, steht englisch da.
  const cs: RawUebersetzung = {
    texte: { Steg: 'cs Steg', 'Tor 1 / 3 / 5': 'cs Tor 1 / 3 / 5' },
    hinweise: { blickrichtung: 'cs Bezeichnung seiteAlang' },
    bezeichnungen: { rl: { seiteAlang: 'cs Rechts' } },
    regelwerke: {
      'uim-2026': {
        quelle: 'cs Quelle',
        disqualifikationen: { X: 'cs nicht gestartet' },
        kataloge: { stegAblegen: { titel: 'cs Ablegen (AB)', fehler: { 3: 'cs erneute Stegberührung' } } },
      },
    },
  }
  const mitCs = (sprache: Sprache, ablage: RawUebersetzung = cs) => {
    const positionen: RawPositionen = { ...quelle, uebersetzungen: { ...quelle.uebersetzungen, cs: ablage } } as RawPositionen
    const k = baue({ ...uim, sprachen: [...(uim.sprachen ?? []), 'cs'] }, positionen, { sprache })
    return { k, def: (id: string) => k.positions.find((p) => p.typeId === id)! }
  }

  it('Titel, Spalten, Kataloge und Disq. aus der Datei der Sprache, Lücken englisch', () => {
    const { def, k } = mitCs('cs')
    expect(def('steg').title).toBe('cs Steg')
    expect(def('steg').columns.map((c) => c.label)).toContain('Remarks')
    expect(def('steg').errorGroups?.[0]).toMatchObject({ title: 'cs Ablegen (AB)', rows: [{ code: '3', text: 'cs erneute Stegberührung' }, { code: '6', text: '2nd and 3rd attempt each element of the race course (each attempt)' }] })
    expect(k.allDisqs.find((d) => d.code === 'X')?.text).toBe('cs nicht gestartet')
    expect(k.legende.quelle).toBe('cs Quelle')
    // Feste Texte aus dem Katalog der Sprache, ohne ihn Englisch (A-6) – dieselben wie bogenTexte (gilt vor und nach B1).
    expect(k.bogenTexte.nr).toBe(bogenTexte('cs').nr)
    // Menünamen bleiben ohne Block `menue` deutsch (SP-08), auch in einer weiteren Sprache.
    expect(def('steg').menuLabel).toBe('Steg (Ablegen / Anlegen)')
    expect(mitCs('cs', { ...cs, menue: { 'Steg (Ablegen / Anlegen)': 'cs Menü' } }).def('steg').menuLabel).toBe('cs Menü')
  })

  it('Paar „cs+en“: je Teil, die Quelle einmal englisch, die Hinweise in zwei Spalten mit den Langnamen der Sprache', () => {
    const { def, k } = mitCs('cs+en')
    expect(def('steg').title).toBe('cs Steg / Pontoon')
    expect(def('gate135').title).toBe('cs Tor 1 / 3 / 5 · Gate 1 / 3 / 5')
    expect(def('steg').columns.find((c) => c.label.includes('Remarks'))?.label).toBe('Remarks')
    expect(k.legende.quelle).toBe(configFor({ regelwerk: 'uim-2026', sprache: 'en' }).legende.quelle)
    const [links, rechts] = def('gate135').legendNoteSpalten!
    expect(links).toContain('cs Bezeichnung cs Rechts')
    expect(rechts).toContain('Buoy designation')
    expect(rechts).not.toContain('cs ')
  })

  it('A-17: eine Sprache, die das Regelwerk nicht anbietet, ergibt seine Sprache – nicht Deutsch', () => {
    // 'xx': eine Sprache, die die UIM nie anbietet (nach B4 bietet sie jede aus SPRACH_CODES an).
    expect(configFor({ regelwerk: 'uim-2026', sprache: 'xx' as Sprache }).getSheetDef('steg').title).toBe('Pontoon')
    expect(configFor({ regelwerk: 'uim-2026', sprache: 'xx+en' as Sprache }).getBogenTexte().sprache).toBe('en')
    expect(configFor({ regelwerk: 'dm-2026', sprache: 'cs+en' }).getBogenTexte().sprache).toBe('de')
    expect(configFor({ regelwerk: 'dm-2026', sprache: 'en' }).getSheetDef('steg').title).toBe('Steg')
  })
})
