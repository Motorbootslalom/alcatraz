import { describe, expect, it } from 'vitest'
import de from './de'
import { istSprachCode } from './sprachen'

// Die Bereichsdateien aller Sprachordner (CLAUDE.md hier). de.ts setzt sie per Spread zusammen – dabei überschriebe
// derselbe Schlüssel in zwei Teilen den anderen still, das fiele sonst niemandem auf. Hier nur der Zuschnitt (Dateien,
// Schlüssel je Teil, Präfix in genau einem Teil); die Texte selbst (leer, Platzhalter, Zahlformen, NFC, Schrift,
// Kopien) prüft seit Scheibe A8 i18n.test.ts je Ordner über pruefung.ts.
//
// Bewusst über ALLE Ordner unter src/i18n/ und nicht über LOCALES (Plan Sprachen 28.11.2026, A1/B2, A-24): So prüft der
// Test auch einen Ordner, der noch nicht als Sprache eingetragen ist – eine Übersetzung ist fertig, wenn sie hier grün
// ist, bevor sie jemand einträgt.
const alleTeile = import.meta.glob<Record<string, string>>(['./*/*.ts', '!./*/*.test.ts'], { eager: true, import: 'default' })

/** Ordner → (Datei → Teil). */
const ordner = new Map<string, Map<string, Record<string, string>>>()
for (const [pfad, teil] of Object.entries(alleTeile)) {
  const [, id, datei] = pfad.match(/^\.\/([^/]+)\/(.+)$/)!
  if (!ordner.has(id)) ordner.set(id, new Map())
  ordner.get(id)!.set(datei, teil)
}
const deTeile = ordner.get('de')!

/**
 * Unterpräfixe mit eigener Datei (CLAUDE.md hier): `wkr.geraet.*` (Handy-Maske, wkrGeraet.ts, W3.3 21.11.2026) liegt
 * neben `wkr.*` (WKR-Einteilung, listenoptionen.ts) – eigener Bereich, weil die Maske in der Sprache der Liste spricht.
 */
const UNTERPRAEFIXE = ['wkr.geraet']
const praefixVon = (key: string) => UNTERPRAEFIXE.find((u) => key.startsWith(`${u}.`)) ?? key.split('.')[0]

const sortiert = (werte: Iterable<string>) => [...werte].sort()

describe('Teile der Kataloge', () => {
  it('jeder Ordner heißt nach einer Sprache aus SPRACHDATEN, de/ und en/ sind da', () => {
    for (const id of ordner.keys()) expect(istSprachCode(id), id).toBe(true)
    expect(ordner.has('de') && ordner.has('en')).toBe(true)
  })

  for (const [id, teile] of ordner) {
    if (id === 'de') continue
    it(`${id}/ ist wie de/ geschnitten: dieselben Dateien mit denselben Schlüsseln`, () => {
      expect(sortiert(teile.keys())).toEqual(sortiert(deTeile.keys()))
      for (const [datei, teil] of deTeile) expect(sortiert(Object.keys(teile.get(datei) ?? {})), datei).toEqual(sortiert(Object.keys(teil)))
    })
  }

  it('jeder Präfix steht in genau einem Teil, und de.ts setzt alle Teile zusammen', () => {
    const ort = new Map<string, string>()
    let anzahl = 0
    for (const [datei, teil] of deTeile) {
      for (const key of Object.keys(teil)) {
        const praefix = praefixVon(key)
        expect(ort.get(praefix) ?? datei, `${praefix} steht auch in ${datei}`).toBe(datei)
        ort.set(praefix, datei)
        anzahl++
      }
    }
    expect(anzahl).toBe(Object.keys(de).length)
  })
})
