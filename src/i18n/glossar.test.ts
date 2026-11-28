/// <reference types="node" />
import { describe, expect, it } from 'vitest'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { load as yamlLoad } from 'js-yaml'
import { istSprachCode, SPRACH_ANNAHMEN } from './sprachen'
import { glossarBegriffe, type GlossarEintrag } from './pruefung'

// Das Glossar der Übersetzungen (Plan Sprachen 28.11.2026, §5.3, Scheibe B0): src/i18n/glossar/begriffe.yaml nennt die
// Begriffe einmal für alle Sprachen, glossar/<id>.yaml je Sprache die Übersetzung. Format im Kopf von begriffe.yaml;
// gelesen von scripts/sprachen-bericht.ts über pruefung.ts glossarBegriffe/glossarLuecken. Hier der Aufbau: Was der
// Bericht still überginge (eine id doppelt, ein Suchwort in zwei Begriffen, eine Übersetzung zu einer unbekannten id,
// ein fehlender Begriff), fällt hier auf. Was gut übersetzt ist, prüfen Mensch und Bericht.

const ORDNER = join(process.cwd(), 'src', 'i18n', 'glossar')
const lies = (datei: string): unknown => yamlLoad(readFileSync(join(ORDNER, datei), 'utf8'))

const roh = lies('begriffe.yaml') as { begriffe?: unknown }
const eintraege = (Array.isArray(roh?.begriffe) ? roh.begriffe : []) as GlossarEintrag[]
const nachId = new Map(eintraege.map((e) => [e.id, e]))

/** Die drei Arten des Belegs (Kopf von begriffe.yaml), dahinter frei ein Zusatz. */
const BELEG = /^(Rulebook Regel \d|Organisation \(kein Rulebook-Wort\)|Bedienung)/
const PFLICHT_TEXT = ['id', 'de', 'en', 'erklaerung', 'beleg'] as const
const FELDER = new Set([...PFLICHT_TEXT, 'formen', 'kurzEn', 'kurz', 'unuebersetzt'])
const SPRACH_FELDER = new Set(['text', 'stamm', 'kurz', 'hinweis'])

const istText = (wert: unknown): wert is string => typeof wert === 'string' && wert.trim() !== ''

/** Die Sprachdateien glossar/<id>.yaml (alles außer begriffe.yaml). */
const sprachDateien = readdirSync(ORDNER).filter((n) => n !== 'begriffe.yaml')

describe('Glossar: begriffe.yaml', () => {
  it('liest sich, rund 80–130 Begriffe', () => {
    expect(Array.isArray(roh?.begriffe)).toBe(true)
    expect(eintraege.length).toBeGreaterThanOrEqual(80)
    expect(eintraege.length).toBeLessThanOrEqual(130)
  })

  it('jeder Eintrag: Pflichtfelder, id ascii, Beleg einer der drei Arten, kurz/unuebersetzt ja/nein, keine fremden Felder', () => {
    for (const e of eintraege) {
      const wo = `${e?.id ?? JSON.stringify(e)}`
      for (const feld of PFLICHT_TEXT) expect(istText(e[feld]), `${wo}: ${feld}`).toBe(true)
      expect(e.id, wo).toMatch(/^[a-z][a-z0-9_]*$/)
      expect(e.beleg, wo).toMatch(BELEG)
      expect(typeof e.kurz, `${wo}: kurz`).toBe('boolean')
      expect(typeof e.unuebersetzt, `${wo}: unuebersetzt`).toBe('boolean')
      if (e.formen !== undefined) expect(Array.isArray(e.formen) && e.formen.every(istText), `${wo}: formen`).toBe(true)
      if (e.kurzEn !== undefined) expect(istText(e.kurzEn), `${wo}: kurzEn`).toBe(true)
      expect(Object.keys(e).filter((k) => !FELDER.has(k)), wo).toEqual([])
      for (const wert of [e.de, e.en, e.erklaerung, ...(e.formen ?? [])]) expect(wert, wo).toBe(wert.normalize('NFC'))
    }
  })

  it('jede id einmal, jedes englische Suchwort (en, formen) in genau einem Begriff', () => {
    // Stünde ein Suchwort in zwei Begriffen, verlangte der Bericht für denselben Text zwei Stämme.
    const ids = eintraege.map((e) => e.id)
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([])
    const woerter = eintraege.flatMap((e) => [e.en, ...(e.formen ?? [])].map((w) => w.toLowerCase()))
    expect(woerter.filter((w, i) => woerter.indexOf(w) !== i)).toEqual([])
  })

  it('unübersetzte Begriffe bleiben in jeder Sprache wörtlich (Suchwort = Stamm)', () => {
    const bleiben = eintraege.filter((e) => e.unuebersetzt)
    expect(bleiben.map((e) => e.en)).toEqual(expect.arrayContaining(['Dolphin', 'O.O.D.', 'IOC']))
    expect(glossarBegriffe(eintraege).every((b) => bleiben.some((e) => e.en === b.stamm))).toBe(true)
  })
})

describe('Glossar: Sprachdateien glossar/<id>.yaml', () => {
  it('nur YAML, nie .ts – sonst hielten teile.test.ts und i18n.test.ts (./*/*.ts) den Ordner für eine Sprache', () => {
    for (const datei of readdirSync(ORDNER)) expect(datei, datei).toMatch(/\.yaml$/)
  })

  it('jede Datei heißt nach einer Sprache aus SPRACHDATEN, nicht nach der Quelle oder der Vorlage', () => {
    for (const datei of sprachDateien) {
      const id = datei.replace(/\.yaml$/, '')
      expect(istSprachCode(id), datei).toBe(true)
      expect([SPRACH_ANNAHMEN.ablage.grund, SPRACH_ANNAHMEN.ablage.inline], datei).not.toContain(id)
    }
  })

  for (const datei of sprachDateien) {
    it(`${datei}: Block stil, jeder übersetzte Begriff genau einmal, Kurzform wo verlangt, Stamm im Text`, () => {
      const sprache = lies(datei) as { stil?: unknown; begriffe?: Record<string, unknown> } | undefined
      expect(sprache?.stil && typeof sprache.stil === 'object' && Object.keys(sprache.stil).length > 0, 'stil').toBe(true)
      const begriffe = sprache?.begriffe ?? {}
      expect(Object.keys(begriffe).filter((id) => !nachId.has(id)), 'unbekannte ids').toEqual([])
      expect(Object.keys(begriffe).filter((id) => nachId.get(id)?.unuebersetzt), 'unübersetzte bleiben draußen').toEqual([])
      const id = datei.replace(/\.yaml$/, '')
      for (const e of eintraege.filter((e) => !e.unuebersetzt)) {
        const u = begriffe[e.id]
        expect(u, `${e.id} fehlt`).toBeDefined()
        const eintrag = (typeof u === 'string' ? { text: u } : u) as Record<string, unknown>
        expect(Object.keys(eintrag).filter((k) => !SPRACH_FELDER.has(k)), e.id).toEqual([])
        expect(istText(eintrag.text), `${e.id}: text`).toBe(true)
        for (const feld of ['stamm', 'kurz', 'hinweis']) if (eintrag[feld] !== undefined) expect(istText(eintrag[feld]), `${e.id}: ${feld}`).toBe(true)
        if (e.kurz) expect(istText(eintrag.kurz), `${e.id}: kurz verlangt`).toBe(true)
        const text = String(eintrag.text)
        for (const wert of [text, eintrag.stamm, eintrag.kurz]) if (typeof wert === 'string') expect(wert, e.id).toBe(wert.normalize('NFC'))
        if (typeof eintrag.stamm === 'string') expect(text.toLocaleLowerCase(id), `${e.id}: Stamm im Text`).toContain(eintrag.stamm.toLocaleLowerCase(id))
      }
    })
  }
})

describe('Glossar: nicht gebündelt', () => {
  // Kein Modul der App lädt den Ordner (Kopf von begriffe.yaml): Er läge sonst in dist/ und im Offline-Speicher.
  const SRC = join(process.cwd(), 'src')
  const quelldateien = (ordner: string): string[] =>
    readdirSync(ordner).flatMap((name) => {
      const pfad = join(ordner, name)
      if (statSync(pfad).isDirectory()) return quelldateien(pfad)
      return /\.(ts|vue)$/.test(name) && !/\.test\.ts$/.test(name) ? [pfad] : []
    })

  it('kein Import und kein import.meta.glob nennt glossar/, keine Glob-Maske unter src/i18n reicht an YAML', () => {
    const LADEN = /\bfrom\s*['"`][^'"`]*glossar|\bimport\s*\(\s*['"`][^'"`]*glossar|import\.meta\.glob[^(]*\(\s*\[?[^\])]*glossar/
    const funde = quelldateien(SRC).filter((pfad) => LADEN.test(readFileSync(pfad, 'utf8'))).map((p) => relative(SRC, p))
    expect(funde).toEqual([])
    const globs = quelldateien(join(SRC, 'i18n')).filter((pfad) => /import\.meta\.glob[^)]*\.yaml/.test(readFileSync(pfad, 'utf8')))
    expect(globs.map((p) => relative(SRC, p))).toEqual([])
  })
})
