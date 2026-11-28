/// <reference types="node" />
import { afterEach, describe, expect, it } from 'vitest'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { nextTick } from 'vue'
import { locale, setLocale, spracheDerSeite, wertImText } from './index'

// Schreibrichtung und Ziffern (Plan Sprachen, NACHTRAG 2 – Scheibe A9 „Arabisch und Schreibrichtung“, 28.11.2026;
// SPRACH_ANNAHMEN RTL1–RTL6). Arabisch hat noch keinen Katalog (LOCALES bleibt de, en): Geprüft wird, dass die Wege
// schon tragen – und dass Deutsch und Englisch sich dabei nicht ändern.

afterEach(() => setLocale('de'))

describe('Seite: lang und dir (RTL1, i18n/index.ts spracheDerSeite)', () => {
  it('die Oberfläche setzt lang UND dir; heute immer ltr', async () => {
    setLocale('en')
    await nextTick()
    expect(document.documentElement.lang).toBe('en')
    expect(document.documentElement.dir).toBe('ltr')
    setLocale('de')
    await nextTick()
    expect(document.documentElement.lang).toBe('de')
    expect(document.documentElement.dir).toBe('ltr')
  })

  it('eine Sprache von rechts nach links spiegelt die Seite; zurück auf die Oberfläche wieder ltr', () => {
    spracheDerSeite('ar')
    expect(document.documentElement.lang).toBe('ar')
    expect(document.documentElement.dir).toBe('rtl')
    spracheDerSeite(locale.value)
    expect(document.documentElement.dir).toBe('ltr')
  })
})

describe('Fenster mit eigener Sprache (RTL1)', () => {
  it('lang und dir der Seite setzt nur spracheDerSeite – Tafel, Zuschauerliste und Gerät rufen sie mit der Sprache ihrer Sicht', () => {
    const fremd: string[] = []
    for (const datei of quelldateien(SRC)) {
      const pfad = relative(SRC, datei).split('\\').join('/')
      if (pfad === 'i18n/index.ts') continue
      readFileSync(datei, 'utf8')
        .split('\n')
        .forEach((zeile, i) => {
          if (/documentElement\.(lang|dir)\s*=[^=]/.test(zeile) || /documentElement\.setAttribute\(\s*['"](lang|dir)/.test(zeile)) fremd.push(`${pfad}:${i + 1}`)
        })
    }
    expect(fremd).toEqual([])
    for (const app of ['AnzeigeApp.vue', 'ZuschauerApp.vue', 'GeraetApp.vue']) expect(readFileSync(join(SRC, app), 'utf8'), app).toMatch(/spracheDerSeite\(s(icht\.value)?\.sprache\)/)
  })
})

// Wächter (RTL3): Jede Stelle, die Intl Zahlen schreiben lässt, nimmt die Kennung aus intlZahlKennung – sonst schreibt
// ein Browser mit älteren ICU-Daten unter „ar“ (oder ganz ohne Sprache unter einer arabischen Browsersprache) ١٢٣.
// localeCompare, Intl.Collator, Intl.PluralRules und Intl.DisplayNames schreiben keine Ziffern und zählen nicht.
const SRC = join(process.cwd(), 'src')
function quelldateien(ordner: string): string[] {
  return readdirSync(ordner).flatMap((name) => {
    const pfad = join(ordner, name)
    if (statSync(pfad).isDirectory()) return quelldateien(pfad)
    return /\.(ts|vue)$/.test(name) && !/\.test\.ts$/.test(name) ? [pfad] : []
  })
}
const ZAHLEN_AUS_INTL = /(?:\btoLocale(?:Date|Time)?String|\bIntl\.(?:NumberFormat|DateTimeFormat|RelativeTimeFormat|ListFormat|DurationFormat))\s*\(([^)]*)/g

describe('Ziffern immer 0–9 (RTL3)', () => {
  it('jeder Aufruf, der Intl Zahlen schreiben lässt, nimmt intlZahlKennung – keiner ohne Sprache', () => {
    const ohne: string[] = []
    let gefunden = 0
    const dateien = quelldateien(SRC)
    expect(dateien.length).toBeGreaterThan(300)
    for (const datei of dateien) {
      readFileSync(datei, 'utf8')
        .split('\n')
        .forEach((zeile, i) => {
          if (/^\s*(\/\/|\*|\/\*)/.test(zeile)) return
          for (const treffer of zeile.matchAll(ZAHLEN_AUS_INTL)) {
            gefunden++
            if (!treffer[1].includes('intlZahlKennung(')) ohne.push(`${relative(SRC, datei)}:${i + 1}: ${zeile.trim()}`)
          }
        })
    }
    expect(ohne).toEqual([])
    // Heute genau eine Stelle (components/betrieb/GeraeteRaum.vue, Kontingent) – ohne Fund wäre der Wächter still grün.
    expect(gefunden).toBeGreaterThan(0)
  })
})

describe('Werte in einem Satz von rechts nach links (RTL9)', () => {
  it('Codes, Bojenzellen und Zeiten stehen isoliert – „5, J, D“ nie als „J, D ,5“; jede Sprache von links nach rechts unverändert', () => {
    for (const wert of ['5, J, D', '2x6, 20', '1:23.45', 'X']) {
      expect(wertImText('ar', wert)).toBe(`\u2068${wert}\u2069`)
      expect(wertImText('ar+en', wert)).toBe(`\u2068${wert}\u2069`)
      for (const sprache of ['de', 'en', 'cs', 'de+en', 'fi+en']) expect(wertImText(sprache, wert)).toBe(wert)
    }
  })
})
