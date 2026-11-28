import { afterEach, describe, expect, it } from 'vitest'
import { setLocale } from '../../i18n'
import { uhrzeitText } from './texte'

// Uhrzeit im Betrieb (Geräteliste, Erfassung ◆, Matrix): heute nur „14:32“, an einem anderen Tag mit Datum davor –
// nach SPRACHDATEN (A-3, Plan Sprachen 28.11.2026, Scheibe A2) statt „Deutsch oder nicht“. Nie mm/dd.

afterEach(() => setLocale('de'))

describe('uhrzeitText', () => {
  const jetzt = new Date(2026, 10, 28, 9, 0).getTime()
  const gestern = new Date(2026, 10, 27, 14, 32).getTime()

  it('heute nur die Uhrzeit, sonst das Datum davor – deutsch „27.11.“, englisch ISO', () => {
    setLocale('de')
    expect(uhrzeitText(new Date(2026, 10, 28, 8, 5).getTime(), jetzt)).toBe('08:05')
    expect(uhrzeitText(gestern, jetzt)).toBe('27.11. 14:32')
    setLocale('en')
    expect(uhrzeitText(gestern, jetzt)).toBe('2026-11-27 14:32')
  })

  it('Sprachen ohne Katalog nach ihrer Datumsform: punkt kurz, iso lang', () => {
    expect(uhrzeitText(gestern, jetzt, 'cs')).toBe('27.11. 14:32')
    expect(uhrzeitText(gestern, jetzt, 'lv')).toBe('27.11. 14:32')
    expect(uhrzeitText(gestern, jetzt, 'hu')).toBe('2026-11-27 14:32')
    expect(uhrzeitText(gestern, jetzt, 'ga')).toBe('2026-11-27 14:32')
  })
})
