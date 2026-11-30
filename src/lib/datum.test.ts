import { describe, expect, it } from 'vitest'
import { excelSeriennummer, liesDatum, tageImMonat, verschiebeJahre } from './datum'

// Datumsfelder ohne Datumswahl des Browsers (Entscheidung des Nutzers vom 15.11.2026): Gelesen
// werden JJJJ-MM-TT, TT.MM.JJJJ und TT/MM/JJJJ – Schrägstrich immer Tag zuerst, nie Monat/Tag.
// Seit 28.11.2026 (A-4) dazu TT.MM.JJJJ. und JJJJ. MM. TT. der neuen Sprachen.

describe('liesDatum', () => {
  it('liest die drei Schreibweisen, auch ohne führende Null', () => {
    for (const text of ['2019-12-01', '2019-12-1', '01.12.2019', '1.12.2019', '01/12/2019', '1/12/2019', ' 1. 12. 2019 ']) {
      expect(liesDatum(text), text).toEqual({ art: 'ok', iso: '2019-12-01' })
    }
  })

  // Plan Sprachen 28.11.2026 (A-4, bestätigt R15-02): die Schreibweisen der neuen Sprachen, in jeder Oberfläche.
  it('liest den Punkt am Ende (hr, lv), Leerzeichen nach den Punkten (cs, sk) und das Jahr zuerst mit Punkten (hu)', () => {
    for (const text of ['01.12.2019.', '1.12.2019.', '1. 12. 2019.', '1. 12. 2019', '2019. 12. 01.', '2019.12.01', '2019.12.1.', ' 2019. 12. 1 ']) {
      expect(liesDatum(text), text).toEqual({ art: 'ok', iso: '2019-12-01' })
    }
    // Steht das Jahr vorn, folgt der Monat – nie mehrdeutig, auch nicht bei einem Tag ≤ 12.
    expect(liesDatum('2019. 01. 12.')).toEqual({ art: 'ok', iso: '2019-01-12' })
    expect(liesDatum('2019. 13. 01.')).toEqual({ art: 'ungueltig' })
    expect(liesDatum('31.02.2019.')).toEqual({ art: 'ungueltig' })
  })

  it('Schrägstrich heißt immer Tag zuerst – nie Monat/Tag', () => {
    expect(liesDatum('12/01/2019')).toEqual({ art: 'ok', iso: '2019-01-12' })
    // Wer Monat/Tag meint, bekommt kein falsches Datum, sondern eine Meldung.
    expect(liesDatum('12/31/2019')).toEqual({ art: 'ungueltig' })
  })

  it('meldet Tage, die es nicht gibt', () => {
    expect(liesDatum('31.02.2019')).toEqual({ art: 'ungueltig' })
    expect(liesDatum('29.02.2019')).toEqual({ art: 'ungueltig' })
    expect(liesDatum('29.02.2020')).toEqual({ art: 'ok', iso: '2020-02-29' })
    expect(liesDatum('31.04.2019')).toEqual({ art: 'ungueltig' })
    expect(liesDatum('2019-13-01')).toEqual({ art: 'ungueltig' })
    expect(liesDatum('00.01.2019')).toEqual({ art: 'ungueltig' })
  })

  it('Unbekanntes ist unbekannt, Leeres leer', () => {
    expect(liesDatum('')).toEqual({ art: 'leer' })
    expect(liesDatum('   ')).toEqual({ art: 'leer' })
    for (const text of ['1.12.19', '2019/12/01', '01-12-2019', 'Mai 2019', '01.12/2019', '2019']) expect(liesDatum(text).art, text).toBe('unbekannt')
    // Ein Punkt am Ende gehört nur zu den Punkt-Schreibweisen; zwei Punkte und gemischte Trenner bleiben unbekannt.
    for (const text of ['01/12/2019.', '2019/12/01.', '01.12.2019..', '2019.12/01', '2019-12-01.', '.01.12.2019']) expect(liesDatum(text).art, text).toBe('unbekannt')
  })

  it('Schaltjahre nach dem gregorianischen Kalender', () => {
    expect([2019, 2020, 1900, 2000].map((j) => tageImMonat(j, 2))).toEqual([28, 29, 28, 29])
  })
})

describe('excelSeriennummer', () => {
  it('rechnet wie Excel (Nullpunkt 30.12.1899 ab dem 1.3.1900)', () => {
    expect(excelSeriennummer(43800)).toBe('2019-12-01')
    expect(excelSeriennummer(61)).toBe('1900-03-01')
    expect(excelSeriennummer(60)).toBeNull()
    expect(excelSeriennummer(43800.5)).toBeNull()
  })
})

describe('verschiebeJahre (Beispielstarter wandern mit dem Jahr, 30.11.2026)', () => {
  it('derselbe Tag im anderen Jahr; der 29. Februar wird zum 28., wo es ihn nicht gibt; Leeres bleibt', () => {
    expect(verschiebeJahre('2019-10-14', 2)).toBe('2021-10-14')
    expect(verschiebeJahre('2019-10-14', -3)).toBe('2016-10-14')
    expect(verschiebeJahre('2016-02-29', 1)).toBe('2017-02-28')
    expect(verschiebeJahre('2016-02-29', 4)).toBe('2020-02-29')
    expect(verschiebeJahre('', 2)).toBe('')
    expect(verschiebeJahre('2019-10-14', 0)).toBe('2019-10-14')
  })
})

