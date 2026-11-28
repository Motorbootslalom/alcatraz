import { describe, expect, it } from 'vitest'
import { LOCALES, tIn } from '../i18n'
import { MELDUNG_MAX } from '../state/reducer/betrieb'
import { reducer } from '../state/reducer'
import { betriebsStand } from '../testHilfen'
import { sichtOeffentlich } from './sicht'
import { ALLE_VORLAGEN, MELDUNGS_VORLAGEN, gruppenTitel, vorlagenMeldung, vorlagenText, vorlagenTitel } from './meldungen'

// Meldungsvorlagen (B-8): Daten hier, Texte in i18n <id>/betrieb.ts jeder Sprache.

/**
 * Die Vorlagen jedes Sprachordners, auch eines noch nicht eingetragenen (Plan Sprachen 28.11.2026, §5.4, Scheibe A8):
 * Finnisch, Ungarisch und Estnisch werden hier zuerst knapp – das soll die Übersetzung (Phase B) sehen, bevor die
 * Sprache in LOCALES steht.
 */
const betriebTeile = import.meta.glob<Record<string, string>>('../i18n/*/betrieb.ts', { eager: true, import: 'default' })

describe('Meldungsvorlagen', () => {
  it('nach Anlass gruppiert, jede mit Titel und Text in jeder Sprache mit Katalog, eindeutig', () => {
    expect(MELDUNGS_VORLAGEN.map((g) => g.gruppe)).toEqual(['begruessung', 'dank', 'pause', 'stoerung'])
    expect(new Set(ALLE_VORLAGEN.map((v) => v.id)).size).toBe(ALLE_VORLAGEN.length)
    for (const { id: sprache } of LOCALES) {
      for (const g of MELDUNGS_VORLAGEN) expect(tIn(sprache, gruppenTitel(g.gruppe)).trim(), g.gruppe).not.toBe('')
      const titel = ALLE_VORLAGEN.map((v) => tIn(sprache, vorlagenTitel(v.id)))
      expect(new Set(titel).size, sprache).toBe(titel.length)
      for (const v of ALLE_VORLAGEN) {
        const text = vorlagenText(v.id, sprache, 'Musterpokal')
        expect(text.trim(), v.id).not.toBe('')
        // Passt ungekürzt auf die Tafel – auch mit einem langen Namen.
        expect(vorlagenText(v.id, sprache, 'x'.repeat(60)).length, v.id).toBeLessThanOrEqual(MELDUNG_MAX)
        expect(text, v.id).not.toContain('{')
      }
    }
  })

  it('jeder Sprachordner, auch ein noch nicht eingetragener: jede Vorlage passt mit einem langen Namen auf die Tafel', () => {
    expect(Object.keys(betriebTeile).length).toBeGreaterThanOrEqual(LOCALES.length)
    for (const [pfad, teil] of Object.entries(betriebTeile)) {
      for (const v of ALLE_VORLAGEN) {
        // Wie vorlagenText, nur ohne Katalog: Der Ordner muss dafür nicht eingetragen sein.
        const text = teil[`meldung.vorlage.${v.id}`].replaceAll('{veranstaltung}', 'x'.repeat(60))
        expect(text.length, `${pfad} ${v.id}`).toBeLessThanOrEqual(MELDUNG_MAX)
      }
    }
  })

  it('Begrüßungen groß auf der Tafel (Pause), Störungen als Störung', () => {
    for (const v of MELDUNGS_VORLAGEN.find((g) => g.gruppe === 'begruessung')!.vorlagen) expect(v.art, v.id).toBe('pause')
    for (const v of MELDUNGS_VORLAGEN.find((g) => g.gruppe === 'stoerung')!.vorlagen) expect(v.art, v.id).toBe('stoerung')
  })

  it('setzt den Namen der Veranstaltung ein; ohne Namen ein allgemeines Wort statt einer Lücke', () => {
    expect(vorlagenText('gutenMorgen', 'de', ' Musterpokal ')).toBe('Guten Morgen und herzlich willkommen\nzum Musterpokal')
    expect(vorlagenText('verabschiedung', 'en', 'Musterpokal')).toBe('Thank you for racing –\nsee you next time at the Musterpokal')
    expect(vorlagenText('gutenMorgen', 'de', '  ')).toBe('Guten Morgen und herzlich willkommen\nzum Wettkampf')
  })

  it('aus der Sicht: Sprache der Anzeigetafel und der Name der Veranstaltung', () => {
    const dm = betriebsStand()
    expect(vorlagenMeldung(sichtOeffentlich(dm), { id: 'gutenMorgen', art: 'pause' })).toEqual({ text: 'Guten Morgen und herzlich willkommen\nzum Musterpokal', art: 'pause' })
    const uim = reducer(dm, { type: 'SET_REGELWERK', regelwerk: 'uim-2026' })
    expect(vorlagenMeldung(sichtOeffentlich(uim), { id: 'vielErfolg', art: 'pause' }).text).toBe('Good luck to all drivers!')
    // Die Meldung geht so unverändert durch den Reducer (mehrzeilig bleibt mehrzeilig).
    const mit = reducer(dm, { type: 'BETRIEB_MELDUNG', bereich: 'par_1', meldung: vorlagenMeldung(sichtOeffentlich(dm), { id: 'mittag', art: 'pause' }) })
    expect(mit.betrieb.bereiche.par_1.meldung?.text).toBe('Mittagspause –\nweiter geht es um 13:00 Uhr')
  })
})
