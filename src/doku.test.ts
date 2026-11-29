/// <reference types="node" />
import { describe, expect, it } from 'vitest'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { basename, dirname, join, relative, resolve } from 'node:path'
import { isLocale } from './i18n/kern'
import { istSprachCode, SPRACH_ANNAHMEN, SPRACH_CODES, SPRACHDATEN, type SprachCode } from './i18n/sprachen'

// Doku und Bilder (Plan Sprachen 28.11.2026, Scheibe A8; Regeln: Projektkarte „Doku zweisprachig“, docs/technik.md
// „Doku und Bilder“). Geprüft wird per Dateisystem, was beim Eintragen einer Sprache (Phase B) und beim Aufnehmen der
// Bilder (Phase C) leicht vergessen wird:
// - jede Sprache mit Katalog hat ihre README (A-8, SP-03), jede README gehört zu einer Sprache;
// - die Sprachleisten in der ersten Zeile nennen überall dieselben Sprachen, die eigene ohne Link (READMEs: alle
//   dreizehn, verlinkt nur die eingetragenen – Scheibe B1);
// - die übrige Doku gibt es in jeder Doku-Sprache (heute de in docs/ und en in docs/en/, SP-03: sie bleibt de+en);
// - jedes verlinkte Bild existiert und ist höchstens 250 KB groß, jeder relative Verweis führt zu einer Datei;
// - die Ordner docs/bilder/<id>/ haben dieselben Dateinamen (SP-03/C2: die Doku-Sprachen alle, die übrigen genau die
//   Bilder der README), und kein Bild liegt ungenutzt herum.

const WURZEL = process.cwd()
const DOCS = join(WURZEL, 'docs')
const BILDER = join(DOCS, 'bilder')

/** „je Datei höchstens 250 KB“ (docs/technik.md „Doku und Bilder“) – in Byte, 1 KB = 1000 Byte. */
const BILD_HOECHSTENS = 250_000

/** Die Doku in docs/ selbst ist deutsch (Projektkarte); jede weitere Doku-Sprache hat einen Ordner docs/<id>/. */
/** Englische Bilder, die alle READMEs teilen (Listen unter UIM sind englisch). */
const GETEILTE_BILDER = ['wertungsliste.png', 'mannschaftswertung.png', 'parallel-results.png', 'laufzettel.png']

const DOKU_GRUND: SprachCode = 'de'

/** Nur deutsch, ohne Sprachleiste: Arbeitsprotokolle mit Zitaten (Projektkarte „Doku zweisprachig“). */
const NUR_DEUTSCH = /^(entscheidungen|plan-.*|vorschlag-.*)\.md$/

const rel = (pfad: string) => relative(WURZEL, pfad).split('\\').join('/')
const ordnerIn = (pfad: string) => readdirSync(pfad).filter((n) => statSync(join(pfad, n)).isDirectory())
const dateienIn = (pfad: string) => readdirSync(pfad).filter((n) => statSync(join(pfad, n)).isFile())
const ersteZeile = (pfad: string) => readFileSync(pfad, 'utf8').split('\n')[0].trim()

/** README einer Sprache: die der Startseite des Repositorys heißt README.md (A-8), jede andere README.<id>.md. */
const readmeVon = (id: SprachCode) => (id === SPRACH_ANNAHMEN.readmeStartseite ? 'README.md' : `README.${id}.md`)

/** Alle READMEs im Wurzelordner: Datei → Sprache (undefined, wenn die Kennung keine Sprache ist). */
function readmes(): Map<string, SprachCode | undefined> {
  const gefunden = new Map<string, SprachCode | undefined>()
  for (const datei of dateienIn(WURZEL)) {
    const m = datei.match(/^README(?:\.([^.]+))?\.md$/)
    if (!m) continue
    const id = m[1] ?? SPRACH_ANNAHMEN.readmeStartseite
    gefunden.set(datei, istSprachCode(id) ? id : undefined)
  }
  return gefunden
}

/** Doku-Sprachen in der Folge der Sprachwahl: die von docs/ und jede mit eigenem Ordner docs/<id>/. */
const dokuSprachen = (): SprachCode[] => SPRACH_CODES.filter((id) => id === DOKU_GRUND || ordnerIn(DOCS).includes(id))
const dokuOrdner = (id: SprachCode) => (id === DOKU_GRUND ? DOCS : join(DOCS, id))

/**
 * Sprachleiste, wie sie in der ersten Zeile stehen muss: die Sprachen in der Folge der Sprachwahl (A-20) mit ihrem
 * Eigennamen, die eigene ohne Link, jede andere als Link auf ihre Datei (relativ zur Datei mit der Leiste) – außer
 * `verlinkt` sagt nein (README einer Sprache, die es noch nicht gibt: Name ohne Link, Scheibe B1). `fett`: die eigene
 * fett (`**Čeština**`) – in den READMEs seit Scheibe B4 (29.11.2026), wo dreizehn Namen nebeneinander stehen und die
 * eigene ohne Link sonst nicht auffiele; die zweisprachige Doku unter docs/ bleibt ohne.
 */
function leiste(eigene: SprachCode, sprachen: readonly SprachCode[], dateiVon: (id: SprachCode) => string, von: string, { verlinkt = () => true, fett = false }: { verlinkt?: (id: SprachCode) => boolean; fett?: boolean } = {}): string {
  return sprachen
    .map((id) => {
      const name = SPRACHDATEN[id].endonym
      if (id === eigene) return fett ? `**${name}**` : name
      return verlinkt(id) ? `[${name}](${relative(dirname(von), dateiVon(id)).split('\\').join('/')})` : name
    })
    .join(' · ')
}

/** Alle Markdown-Dateien der Doku: im Wurzelordner und unter docs/. */
function markdownDateien(): string[] {
  const unter = (ordner: string): string[] =>
    readdirSync(ordner).flatMap((n) => {
      const pfad = join(ordner, n)
      return statSync(pfad).isDirectory() ? unter(pfad) : n.endsWith('.md') ? [pfad] : []
    })
  return [...dateienIn(WURZEL).filter((n) => n.endsWith('.md')).map((n) => join(WURZEL, n)), ...unter(DOCS)]
}

/**
 * Relative Verweise einer Markdown-Datei als absolute Pfade (ohne #Anker): `[…](ziel)`, `src="…"`, `href="…"`. Code
 * (```-Blöcke und `…`) zählt nicht – dort stehen Muster wie `[English](en/<name>.md)`.
 */
function verweise(datei: string): string[] {
  const text = readFileSync(datei, 'utf8').replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '')
  return [...text.matchAll(/\]\(([^)\s]+)\)|(?:src|href)="([^"]+)"/g)]
    .map((m) => (m[1] ?? m[2]).split('#')[0].split('?')[0])
    .filter((ziel) => ziel !== '' && !/^[a-z][a-z0-9+.-]*:/i.test(ziel))
    .map((ziel) => resolve(dirname(datei), decodeURIComponent(ziel)))
}

const istBild = (pfad: string) => /\.(png|jpe?g|gif|svg|webp)$/i.test(pfad)

/** Bildnamen, die eine Datei zeigt (nur der Dateiname, ohne Ordner). */
const bilderVon = (datei: string) => new Set(verweise(datei).filter(istBild).map((p) => basename(p)))

const sortiert = (werte: Iterable<string>) => [...werte].sort()

describe('READMEs (A-8, SP-03)', () => {
  it('jede Sprache mit Katalog hat ihre README; jede README gehört zu einer Sprache', () => {
    // Ohne Dateien wäre der Test still grün (anderes Arbeitsverzeichnis).
    expect(existsSync(join(WURZEL, 'README.md'))).toBe(true)
    for (const id of SPRACH_CODES.filter(isLocale)) expect(existsSync(join(WURZEL, readmeVon(id))), readmeVon(id)).toBe(true)
    for (const [datei, id] of readmes()) {
      expect(id, `${datei}: keine Sprache aus SPRACHDATEN`).toBeDefined()
      expect(datei, `${datei}: die README der Startseite heißt README.md`).toBe(readmeVon(id!))
    }
  })

  // Scheibe B1 (28.11.2026, Plan C3 „Sprachleiste mit allen Eigennamen in jeder README“): Jede README nennt alle
  // dreizehn Sprachen in der Folge der Sprachwahl. Verlinkt sind nur die eingetragenen (LOCALES) – ihre README gibt es
  // (Test oben), ein Link ins Leere wäre auf GitHub ein 404. Eine README einer noch nicht eingetragenen Sprache (Phase
  // B, Paket P6) passt so ohne Änderung an den übrigen: Sie verlinkt die eingetragenen, die übrigen verlinken sie erst
  // beim Eintragen – das Paket schreibt nur seine eigene Datei. Seit Scheibe B4 (29.11.2026) sind alle dreizehn
  // eingetragen, also alle verlinkt; die eigene steht fett ohne Link.
  it('Sprachleiste: alle Sprachen in der Folge der Sprachwahl; verlinkt die eingetragenen, die eigene fett ohne Link', () => {
    for (const [datei, id] of readmes()) {
      expect(ersteZeile(join(WURZEL, datei)), datei).toBe(leiste(id!, SPRACH_CODES, (s) => join(WURZEL, readmeVon(s)), join(WURZEL, datei), { verlinkt: isLocale, fett: true }))
    }
  })

  it('jede README zeigt dieselben Bilder (Dateinamen; der Ordner darf vorläufig ein anderer sein, B1)', () => {
    const vorgabe = sortiert(bilderVon(join(WURZEL, 'README.md')))
    expect(vorgabe.length).toBeGreaterThan(5)
    for (const datei of readmes().keys()) expect(sortiert(bilderVon(join(WURZEL, datei))), datei).toEqual(vorgabe)
  })
})

describe('übrige Doku: de und en (SP-03)', () => {
  it('docs/ hat außer bilder/ nur Ordner von Sprachen; Englisch ist eine Doku-Sprache', () => {
    for (const ordner of ordnerIn(DOCS)) expect(ordner === 'bilder' || istSprachCode(ordner), `docs/${ordner}/`).toBe(true)
    // SP-03 (28.11.2026, noch zu bestätigen): Die übrige Doku bleibt deutsch und englisch; eine weitere Doku-Sprache
    // (docs/<id>/) wäre eine Entscheidung und wird hier bewusst nachgetragen.
    expect(dokuSprachen()).toEqual(['de', 'en'])
  })

  it('jede Datei gibt es in jeder Doku-Sprache, die erste Zeile verweist auf die anderen; die Protokolle nur deutsch', () => {
    const sprachen = dokuSprachen()
    const namen = new Set(sprachen.flatMap((id) => dateienIn(dokuOrdner(id)).filter((n) => n.endsWith('.md'))))
    for (const name of namen) {
      if (NUR_DEUTSCH.test(name)) {
        for (const id of sprachen) if (id !== DOKU_GRUND) expect(existsSync(join(dokuOrdner(id), name)), `${id}/${name}`).toBe(false)
        expect(ersteZeile(join(DOCS, name)), name).toMatch(/^#/)
        continue
      }
      for (const id of sprachen) {
        const datei = join(dokuOrdner(id), name)
        expect(existsSync(datei), rel(datei)).toBe(true)
        expect(ersteZeile(datei), rel(datei)).toBe(leiste(id, sprachen, (s) => join(dokuOrdner(s), name), datei))
      }
    }
  })
})

describe('Bilder und Verweise (docs/technik.md „Doku und Bilder“)', () => {
  it('jedes verlinkte Bild existiert und ist höchstens 250 KB groß; jeder relative Verweis führt zu einer Datei', () => {
    let bilder = 0
    for (const datei of markdownDateien()) {
      for (const ziel of verweise(datei)) {
        expect(existsSync(ziel), `${rel(datei)} → ${rel(ziel)}`).toBe(true)
        if (!istBild(ziel)) continue
        bilder++
        expect(statSync(ziel).size, `${rel(datei)} → ${rel(ziel)}`).toBeLessThanOrEqual(BILD_HOECHSTENS)
      }
    }
    expect(bilder).toBeGreaterThan(20)
  })

  it('docs/bilder/<id>/: je Sprache ein Ordner, nur Bilder bis 250 KB, keines ungenutzt', () => {
    const genutzt = new Set(markdownDateien().flatMap(verweise))
    for (const id of ordnerIn(BILDER)) {
      expect(istSprachCode(id), `docs/bilder/${id}/`).toBe(true)
      for (const name of dateienIn(join(BILDER, id))) {
        const pfad = join(BILDER, id, name)
        expect(istBild(pfad), rel(pfad)).toBe(true)
        expect(statSync(pfad).size, rel(pfad)).toBeLessThanOrEqual(BILD_HOECHSTENS)
        expect(genutzt.has(pfad), `${rel(pfad)}: keine Doku zeigt das Bild`).toBe(true)
      }
    }
  })

  it('dieselben Dateinamen: die Doku-Sprachen alle, jede andere Sprache genau die Bilder der README', () => {
    const [grund, ...weitere] = dokuSprachen()
    const namen = (id: string) => sortiert(dateienIn(join(BILDER, id)))
    for (const id of weitere) expect(namen(id), `docs/bilder/${id}/`).toEqual(namen(grund))
    const readme = sortiert(bilderVon(join(WURZEL, 'README.md')))
    expect(namen(grund)).toEqual(expect.arrayContaining(readme))
    // Die übrigen Sprachen haben genau die neun eigenen Bilder; die Wertungslisten und Laufzettel zeigt ihre README aus
    // docs/bilder/en/ (englisch, geteilt – Nachtrag Plan Sprachen 29.11.2026).
    const eigene = readme.filter((n) => !GETEILTE_BILDER.includes(n))
    expect(eigene).toHaveLength(9)
    for (const id of ordnerIn(BILDER)) if (!dokuSprachen().includes(id as SprachCode)) expect(namen(id), `docs/bilder/${id}/`).toEqual(eigene)
  })
})
