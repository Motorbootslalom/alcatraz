import { describe, expect, it } from 'vitest'
import type { Locale } from '../i18n'
import { SPRACH_CODES, SPRACHDATEN } from '../i18n/sprachen'
import { ergebnisTexte } from './ergebnisText'

// Zahlen auf Wertungslisten und in der Erfassung mit dem Dezimalzeichen der Sprache (A-5, Plan Sprachen 28.11.2026,
// Scheibe A2): Komma oder Punkt kommt aus SPRACHDATEN, nicht aus einem Vergleich mit 'de'. Eine Kennung ohne Katalog
// steht hier als `Locale` – ihre Wörter fallen auf Englisch zurück (A-6).

const texte = (id: string) => ergebnisTexte(() => id as Locale)

describe('ergebnisTexte – Dezimalzeichen je Sprache', () => {
  it('deutsch Komma, englisch Punkt – wie bisher', () => {
    const de = texte('de')
    const en = texte('en')
    expect([de.dezimalZeichen(), en.dezimalZeichen()]).toEqual([',', '.'])
    expect([de.sekundenText(8169), en.sekundenText(8169)]).toEqual(['81,69', '81.69'])
    expect([de.zeitText(8169), en.zeitText(8169)]).toEqual(['01:21,69', '01:21.69'])
    expect([de.abstandZelle(250), en.abstandZelle(250)]).toEqual(['+2,50', '+2.50'])
    expect([de.zeitRoh('1,2345'), en.zeitRoh('1,2345')]).toEqual(['1,2345', '1.2345'])
    expect(en.zeitAnzeige(8169)).not.toContain(',')
  })

  it('neue Sprachen nach SPRACHDATEN: tschechisch, finnisch Komma, irisch Punkt', () => {
    expect(texte('cs').sekundenText(8169)).toBe('81,69')
    expect(texte('fi').zeitText(8169)).toBe('01:21,69')
    expect(texte('ga').sekundenText(8169)).toBe('81.69')
    expect(texte('ga').zeitRoh('1,2345')).toBe('1.2345')
    for (const id of SPRACH_CODES) {
      const t = texte(id)
      expect(t.dezimalZeichen(), id).toBe(SPRACHDATEN[id].dezimal)
      expect(t.zeitAnzeige(8169).includes(SPRACHDATEN[id].dezimal === ',' ? '.' : ','), id).toBe(false)
    }
  })

  // Seit Scheibe B4 (29.11.2026) haben alle dreizehn einen Katalog: 'pl' spricht polnisch (vorher stand es hier für
  // „ohne Katalog“), eine unbekannte Kennung ('xx', bekommt nie einen) fällt mit Wörtern UND Zeichen auf Englisch (A-6).
  it('Wörter und Zeichen einer Sprache mit Katalog sind ihre; eine unbekannte fällt auf Englisch', () => {
    expect(texte('pl').punkteZelle(true, null)).not.toBe(texte('en').punkteZelle(true, null))
    expect(texte('pl').punkteZelle(false, 1234)).toBe('12,34')
    expect(texte('xx').punkteZelle(true, null)).toBe(texte('en').punkteZelle(true, null))
    expect(texte('xx').punkteZelle(false, 1234)).toBe('12.34')
  })
})
