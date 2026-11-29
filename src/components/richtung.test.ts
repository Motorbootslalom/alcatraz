/// <reference types="node" />
import { afterEach, describe, expect, it } from 'vitest'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { computed, defineComponent, h } from 'vue'
import { mount } from '@vue/test-utils'
import { parse } from 'vue/compiler-sfc'
import AnzeigeTafel from './anzeige/AnzeigeTafel.vue'
import BogenBlatt from './bogen/BogenBlatt.vue'
import BogenSeite from './bogen/BogenSeite.vue'
import ListenDokument from './ListenDokument.vue'
import ZuschauerListe from './zuschauer/ZuschauerListe.vue'
import WkrZuletzt from './wkr/WkrZuletzt.vue'
import { configFor } from '../config/konfig'
import { bogenTexte } from '../config/sprache'
import { musterZeilen, type BogenSeite as BogenSeiteModell } from '../lib/bogen'
import { reducer } from '../state/reducer'
import { sichtOeffentlich, sichtZuschauer } from '../betrieb/sicht'
import { PARALLEL_BEREICH } from '../betrieb/folge'
import { betriebsStand, festgeschrieben, uimParallelStand, zeigeNaechsten } from '../testHilfen'
import { richtungVon, tIn, tnIn, type Locale, type SprachCode } from '../i18n'
import { stelleWkrText, zellenText, type WkrText } from './wkr/texte'
import type { ZuletztZeile } from '../geraete/erfassen'
import type { AppState, OeffentlicheSicht } from '../types'

// Schreibrichtung (Plan Sprachen, NACHTRAG 2 – Scheibe A9, 28.11.2026; SPRACH_ANNAHMEN RTL1/RTL2). Fachliche Regel des
// Nutzers vom 28.11.2026: Ist eine Sprache von rechts nach links gewählt, steht die Oberfläche gespiegelt – NIE gespiegelt
// wird, was am Parcours hängt (Zeichnungen, Seiten der Bojen, Folge der Tor-Spalten, Anordnung der Maske nach Blick),
// Zeiten, Startnummern, Codes, QR-Codes; dort dreht sich höchstens die Schrift einzelner Texte. Arabisch hat noch keinen
// Katalog – die Tests spielen es über die Sprache der Sicht bzw. der Liste, so wie es später ankommt.

const SRC = join(process.cwd(), 'src')

interface Knoten {
  type: number
  tag?: string
  props?: { type: number; name: string; value?: { content: string }; arg?: { content: string }; exp?: { content: string } }[]
  children?: Knoten[]
  /** Text (type 2) als Zeichenkette, Interpolation (type 5) als Ausdruck. */
  content?: string | { content: string }
}

/** Alle Elemente der Vorlage einer .vue-Datei (der rohe Baum von compiler-sfc, v-if-Zweige eingeschlossen). */
function elemente(datei: string): Knoten[] {
  const ast = parse(readFileSync(join(SRC, datei), 'utf8')).descriptor.template?.ast as Knoten | undefined
  const alle: Knoten[] = []
  const lauf = (k: Knoten) => {
    if (k.type === 1) alle.push(k)
    for (const c of k.children ?? []) lauf(c)
  }
  if (ast) lauf(ast)
  return alle
}
/** Wie elemente(), aber je Element mit seinen Vorfahren (innen zuletzt) – für Regeln, die ein `dir` weiter oben gelten lassen. */
function mitVorfahren(datei: string): { k: Knoten; vorfahren: Knoten[] }[] {
  const ast = parse(readFileSync(join(SRC, datei), 'utf8')).descriptor.template?.ast as Knoten | undefined
  const alle: { k: Knoten; vorfahren: Knoten[] }[] = []
  const lauf = (k: Knoten, vorfahren: Knoten[]) => {
    if (k.type === 1) alle.push({ k, vorfahren })
    for (const c of k.children ?? []) lauf(c, k.type === 1 ? [...vorfahren, k] : vorfahren)
  }
  if (ast) lauf(ast, [])
  return alle
}
/** Alle .vue-Dateien unter src/, relativ zu src/. */
function vueDateien(ordner = SRC): string[] {
  return readdirSync(ordner).flatMap((name) => {
    const pfad = join(ordner, name)
    return statSync(pfad).isDirectory() ? vueDateien(pfad) : name.endsWith('.vue') ? [relative(SRC, pfad)] : []
  })
}
/** Sichtbarer Text, den ein Element selbst trägt: Textknoten und die Ausdrücke seiner Interpolationen. */
const eigenerText = (k: Knoten): string =>
  (k.children ?? [])
    .flatMap((c) => (c.type === 2 && typeof c.content === 'string' ? [c.content] : c.type === 5 && typeof c.content === 'object' ? [c.content.content] : []))
    .join(' ')
const attribut = (k: Knoten, name: string) => k.props?.find((p) => p.type === 6 && p.name === name)?.value?.content
const gebunden = (k: Knoten, name: string) => k.props?.find((p) => p.type === 7 && p.name === 'bind' && p.arg?.content === name)?.exp?.content
const hatKlasse = (k: Knoten, klasse: string) => (attribut(k, 'class') ?? '').split(/\s+/).includes(klasse)

/**
 * Die Stellen, die am Parcours hängen oder Zahlen zeigen, mit festem `dir="ltr"` (RTL2) – je Komponente das Element.
 * Kommt eine Stelle dazu, gehört sie hierher (und in die Liste der Wurzelkarte, Feste Regeln „nie spiegeln“).
 */
const NIE_GESPIEGELT: { datei: string; was: string; ist: (k: Knoten) => boolean }[] = [
  { datei: 'components/bogen/BogenSeite.vue', was: 'Tabelle des WKR-Bogens (Folge der Tor-Spalten)', ist: (k) => hatKlasse(k, 'bogen-tabelle') },
  { datei: 'components/bogen/BogenBild.vue', was: 'Parcours-Zeichnung gedreht (SVG)', ist: (k) => hatKlasse(k, 'bogen-bild-svg') },
  { datei: 'components/bogen/BogenBild.vue', was: 'Parcours-Zeichnung (Bild)', ist: (k) => k.tag === 'img' },
  { datei: 'components/erfassung/ErfassungTabelle.vue', was: 'Erfassungstabelle (Tor-Spalten, Codes)', ist: (k) => hatKlasse(k, 'erf-tabelle') },
  { datei: 'components/erfassung/ZeitZelle.vue', was: 'Zeitfeld der Erfassung', ist: (k) => k.tag === 'input' },
  { datei: 'components/wkr/WkrTabelle.vue', was: 'Maske „Tabelle“ (Spalten wie der Bogen)', ist: (k) => hatKlasse(k, 'wkr-tabelle-blatt') },
  { datei: 'components/wkr/WkrBojen.vue', was: 'Bojen-Maske nach Blick', ist: (k) => hatKlasse(k, 'wkr-bojen') },
  { datei: 'components/wkr/WkrWegUmschalter.vue', was: 'Hin/Rück in Fahrtfolge', ist: (k) => hatKlasse(k, 'wkr-bojen-weg') },
  // Prüfbefund 28.11.2026: Die Ortswahl der Disq. erbte die Richtung der Maske, links und rechts tauschten gegen WkrBojen.
  { datei: 'components/wkr/WkrDisqOrt.vue', was: 'Ortswahl der Disq.: Bojen-Zeilen nach Blick', ist: (k) => hatKlasse(k, 'wkr-bojen-zeile') },
  { datei: 'components/wkr/WkrBild.vue', was: 'Maske „Bild“: Zeichnung und Treffer', ist: (k) => hatKlasse(k, 'wkr-bild-figur') },
  { datei: 'components/wkr/WkrBild.vue', was: 'Maske „Bild“: Hin/Rück', ist: (k) => k.tag === 'nav' && hatKlasse(k, 'wkr-bild-weg') },
  { datei: 'components/wkr/WkrBild.vue', was: 'Maske „Bild“: Ersatzliste der Bojen', ist: (k) => hatKlasse(k, 'wkr-bild-ersatz') },
  { datei: 'components/wkr/WkrParcoursBild.vue', was: 'Parcours-Zeichnung der Maske', ist: (k) => k.tag === 'img' },
  { datei: 'components/wkr/WkrZiffern.vue', was: 'Ziffernblock', ist: (k) => hatKlasse(k, 'wkr-ziffern-tasten') },
  { datei: 'components/wkr/WkrAusweichen.vue', was: 'Ziffernblock „Andere Startnummer“', ist: (k) => hatKlasse(k, 'wkr-ziffern-tasten') },
  { datei: 'components/wkr/WkrZeiten.vue', was: 'Wert eines Zeitfelds', ist: (k) => hatKlasse(k, 'wkr-zeit-feld-wert') },
  { datei: 'components/wkr/WkrStarterKarte.vue', was: 'Startnummer der Karte', ist: (k) => hatKlasse(k, 'wkr-startnr') },
  { datei: 'components/anzeige/AnzeigeBereich.vue', was: 'Startnummer der Tafel', ist: (k) => hatKlasse(k, 'anzeige-startnr') },
  { datei: 'components/QrCode.vue', was: 'QR-Code', ist: (k) => hatKlasse(k, 'qr-code') },
  { datei: 'components/BlickErklaerung.vue', was: 'Zeichnung zum Blick auf den Parcours', ist: (k) => hatKlasse(k, 'blick-erklaerung') },
  { datei: 'components/ZuordnungImBild.vue', was: 'Zeichnung im Aufbau-Assistenten', ist: (k) => hatKlasse(k, 'zib-bild') },
  // Seit der Sprache des Code-Aushangs (SP-01, 28.11.2026) kann der Aushang arabisch stehen – die Codes bleiben ltr.
  { datei: 'components/CodesAushang.vue', was: 'Codes im Aushang', ist: (k) => hatKlasse(k, 'lg-code') },
]

/** Wo `dir` innerhalb eines `dir="ltr"` (oder an der Wurzel) wieder der Sprache folgt – gebunden, nicht fest. */
const NACH_DER_SPRACHE: { datei: string; was: string; ist: (k: Knoten) => boolean }[] = [
  { datei: 'components/bogen/BogenSeite.vue', was: 'Blatt', ist: (k) => attribut(k, 'ref') === 'blattEl' },
  { datei: 'components/bogen/BogenSeite.vue', was: 'Kopf des Bogens', ist: (k) => hatKlasse(k, 'bt-kopfzelle') },
  { datei: 'components/bogen/BogenSeite.vue', was: 'Fuß des Bogens (Legende, Unterschrift)', ist: (k) => hatKlasse(k, 'bt-fusszelle') },
  { datei: 'components/bogen/BogenSeite.vue', was: 'Zwischenüberschrift einer Klasse', ist: (k) => k.tag === 'th' && attribut(k, 'scope') === 'rowgroup' },
  { datei: 'components/bogen/BogenRueckseite.vue', was: 'Rückseite', ist: (k) => gebunden(k, 'class')?.includes("'bogen--rueck'") ?? false },
  { datei: 'components/ListenDokument.vue', was: 'Seite einer Liste', ist: (k) => hatKlasse(k, 'listen-seite') },
  // Gedruckt ohne ListenDokument: ohne eigenes dir erbten sie die Richtung der Oberfläche.
  { datei: 'components/LaufzettelBlatt.vue', was: 'Laufzettel', ist: (k) => hatKlasse(k, 'laufzettel') },
  { datei: 'components/CodesAushang.vue', was: 'Aushang der Codes', ist: (k) => hatKlasse(k, 'lg-blatt') },
  { datei: 'components/CodesAushang.vue', was: 'Quelle des Aushangs (letzter Teil der Sprache)', ist: (k) => hatKlasse(k, 'lg-quelle') },
  { datei: 'components/anzeige/AnzeigeTafel.vue', was: 'Tafel', ist: (k) => hatKlasse(k, 'anzeige') },
  { datei: 'components/anzeige/AnzeigeBereich.vue', was: 'eine Bahn im Paar', ist: (k) => hatKlasse(k, 'anzeige-bahn') },
  { datei: 'components/zuschauer/ZuschauerListe.vue', was: 'Zuschauerliste', ist: (k) => hatKlasse(k, 'zuschauer-liste') },
  { datei: 'components/wkr/WkrGeraet.vue', was: 'WKR-Gerät (Maskensprache)', ist: (k) => hatKlasse(k, 'wkr-geraet') },
  { datei: 'components/wkr/WkrGeraet.vue', was: 'Spalte einer Liste', ist: (k) => hatKlasse(k, 'wkr-spalte') },
  // In nie gespiegelten Teilen der Maske stehen Texte über die ganze Breite und Codes wieder in ihrer Richtung (RTL7).
  { datei: 'components/wkr/WkrBojen.vue', was: 'Hin-/Rückweg-Kopf', ist: (k) => hatKlasse(k, 'wkr-bojen-kopf') },
  { datei: 'components/wkr/WkrBojen.vue', was: 'Codes zwischen den Bojen', ist: (k) => k.tag === 'WkrKnoepfe' },
  { datei: 'components/wkr/WkrTabelle.vue', was: 'Tastenhinweis unter der Tabelle', ist: (k) => attribut(k, 'data-teil') === 'tabelle-tasten' },
]

describe('Nie gespiegelt: fest dir="ltr" (RTL2)', () => {
  for (const { datei, was, ist } of NIE_GESPIEGELT) {
    it(`${datei}: ${was}`, () => {
      const treffer = elemente(datei).filter(ist)
      expect(treffer.length, 'Element nicht gefunden').toBeGreaterThan(0)
      for (const k of treffer) expect(attribut(k, 'dir'), `<${k.tag}>`).toBe('ltr')
    })
  }

  it('jede Ziffern-Eingabe (inputmode decimal/numeric) steht von links nach rechts – in jeder .vue-Datei', () => {
    const vue = (ordner: string): string[] =>
      readdirSync(ordner).flatMap((name) => {
        const pfad = join(ordner, name)
        return statSync(pfad).isDirectory() ? vue(pfad) : name.endsWith('.vue') ? [pfad] : []
      })
    let zahl = 0
    const ohne: string[] = []
    for (const pfad of vue(SRC)) {
      const datei = relative(SRC, pfad)
      for (const k of elemente(datei)) {
        if (k.tag !== 'input' || !/^(decimal|numeric)$/.test(attribut(k, 'inputmode') ?? '')) continue
        zahl++
        if (attribut(k, 'dir') !== 'ltr') ohne.push(datei)
      }
    }
    expect(ohne).toEqual([])
    expect(zahl).toBeGreaterThanOrEqual(4)
  })

  it('jedes Raster nach Blick (gridColumn aus boje.spalte) liegt in einem dir="ltr" – in jeder .vue-Datei', () => {
    // Prüfbefund 28.11.2026: WkrDisqOrt setzte die Bojen wie WkrBojen in zwei Spalten, aber ohne `dir` – unter einer
    // Maskensprache von rechts nach links stand Spalte 1 rechts. Eine neue Stelle mit gridColumn fällt hier auf.
    let zahl = 0
    const ohne: string[] = []
    for (const datei of vueDateien()) {
      for (const { k, vorfahren } of mitVorfahren(datei)) {
        if (!(gebunden(k, 'style') ?? '').includes('gridColumn')) continue
        zahl++
        if (![...vorfahren, k].some((v) => attribut(v, 'dir') === 'ltr')) ohne.push(`${datei} <${k.tag}>`)
      }
    }
    expect(ohne).toEqual([])
    expect(zahl).toBeGreaterThanOrEqual(2)
  })

  it('Spalten am Steg: Ablegen und Anlegen nebeneinander bleiben in ihrer Folge (WkrGeraet)', () => {
    const spalten = elemente('components/wkr/WkrGeraet.vue').find((k) => hatKlasse(k, 'wkr-spalten'))!
    expect(gebunden(spalten, 'dir')).toBe("stegNebeneinander ? 'ltr' : undefined")
  })

  it('Racecourse A und B nebeneinander wie auf dem Wasser; untereinander gibt es kein Links und Rechts (AnzeigeBereich, RTL7)', () => {
    const paar = elemente('components/anzeige/AnzeigeBereich.vue').find((k) => hatKlasse(k, 'anzeige-paar'))!
    expect(gebunden(paar, 'dir')).toBe("untereinander ? richtung : 'ltr'")
  })

  it('Rollrahmen der Tabellen stehen selbst von links nach rechts – sonst begänne ein rtl-Rahmen am Ende der Tabelle', () => {
    for (const [datei, klasse] of [
      ['components/erfassung/ErfassungTabelle.vue', 'erf-rahmen'],
      ['components/wkr/WkrTabelle.vue', 'wkr-tabelle-rahmen'],
    ] as const) {
      const rahmen = elemente(datei).filter((k) => hatKlasse(k, klasse))
      expect(rahmen.length, datei).toBe(1)
      expect(attribut(rahmen[0], 'dir'), datei).toBe('ltr')
    }
  })
})

describe('Pfeile in Vorlagen (RTL7)', () => {
  // → ▸ ◂ ▶ ◀ ← spiegelt Unicode nicht: In Leserichtung zeigen sie nur über .pfeil-richtung (oder sie stehen in einem
  // Teil, der nie gespiegelt wird). Prüfbefund 28.11.2026: fünf in SettingsView fehlten.
  const PFEIL = /[\u2190\u2192\u25B6\u25B8\u25C0\u25C2]/u

  it('jeder Pfeil steht in .pfeil-richtung oder in einem dir="ltr" – in jeder .vue-Datei', () => {
    let zahl = 0
    const ohne: string[] = []
    for (const datei of vueDateien()) {
      for (const { k, vorfahren } of mitVorfahren(datei)) {
        if (!PFEIL.test(eigenerText(k))) continue
        zahl++
        if (!hatKlasse(k, 'pfeil-richtung') && ![...vorfahren, k].some((v) => attribut(v, 'dir') === 'ltr')) ohne.push(`${datei} <${k.tag}> ${eigenerText(k).trim()}`)
      }
    }
    expect(ohne).toEqual([])
    expect(zahl).toBeGreaterThan(10)
  })

  it('.pfeil-richtung nie um ein Zeichen, das Unicode selbst spiegelt (‹ › « », Klammern) – es zeigte sonst zurück', () => {
    // Prüfbefund 28.11.2026: „›“ vor dem aktiven Start (WkrSeite) zeigte unter rtl vom Start weg.
    const ohne: string[] = []
    for (const datei of vueDateien()) {
      for (const k of elemente(datei)) {
        if (!hatKlasse(k, 'pfeil-richtung')) continue
        // In Ausdrücken nur die Zeichenketten – `a > b` ist kein sichtbares Zeichen.
        const sichtbar = (k.children ?? []).flatMap((c) =>
          c.type === 2 && typeof c.content === 'string' ? [c.content] : c.type === 5 && typeof c.content === 'object' ? [...c.content.content.matchAll(/'([^']*)'/g)].map((m) => m[1]) : [],
        )
        if (sichtbar.some((t) => /\p{Bidi_Mirrored}/u.test(t))) ohne.push(`${datei}: ${sichtbar.join(' ')}`)
      }
    }
    expect(ohne).toEqual([])
  })
})

describe('Sonst nach der Sprache: :dir gebunden (RTL1)', () => {
  for (const { datei, was, ist } of NACH_DER_SPRACHE) {
    it(`${datei}: ${was}`, () => {
      const treffer = elemente(datei).filter(ist)
      expect(treffer.length, 'Element nicht gefunden').toBeGreaterThan(0)
      for (const k of treffer) expect(gebunden(k, 'dir'), `<${k.tag}>`).toMatch(/richtung/i)
    })
  }
})

const offen: { unmount: () => void }[] = []
afterEach(() => offen.splice(0).forEach((w) => w.unmount()))
function behalte<T extends { unmount: () => void }>(w: T): T {
  offen.push(w)
  return w
}

describe('Gezeichnet: dir am Element (RTL1/RTL2)', () => {
  it('ListenDokument: jede Seite in der Richtung ihrer Listensprache, nicht der Oberfläche', () => {
    const doc = (sprache: string) =>
      behalte(mount(ListenDokument, { props: { laengen: [3], format: 'portrait', vorgabe: 40, sprache: sprache as Locale }, slots: { default: () => h('p', 'Inhalt') } }))
    expect(doc('de').findAll('.listen-seite').map((s) => s.attributes('dir'))).toEqual(['ltr'])
    expect(doc('ar').findAll('.listen-seite').map((s) => s.attributes('dir'))).toEqual(['rtl'])
  })

  it('WKR-Bogen: Blatt, Kopf und Fuß nach der Sprache des Bogens, die Tabelle und die Zeichnung immer ltr', () => {
    const konfig = configFor({ regelwerk: 'dm-2026' })
    const typeId = konfig.getAufbauten()[0].order.find((id) => konfig.getSheetDef(id).columns.length > 2)!
    const blatt = behalte(
      mount(BogenBlatt, {
        props: { konfig, auftrag: { typeId, klassen: ['7'], lauf: 1, zeilen: musterZeilen(3, 'M'), eventName: 'Hafenpokal 2026', aufbauId: konfig.getAufbauten()[0].id, wkr: '' } },
      }),
    )
    const seite = blatt.findComponent(BogenSeite).props('seite') as BogenSeiteModell
    for (const [sprache, richtung] of [['de', 'ltr'], ['ar', 'rtl'], ['ar+en', 'rtl']] as const) {
      const w = behalte(mount(BogenSeite, { props: { seite: { ...seite, texte: bogenTexte(sprache) } } }))
      expect(w.find('.bogen').attributes('dir'), sprache).toBe(richtung)
      expect(w.find('.bt-kopfzelle').attributes('dir'), sprache).toBe(richtung)
      expect(w.find('.bt-fusszelle').attributes('dir'), sprache).toBe(richtung)
      expect(w.find('table.bogen-tabelle').attributes('dir'), sprache).toBe('ltr')
      // Die Spalten stehen in derselben Folge wie auf dem deutschen Bogen.
      expect(w.findAll('tbody tr:not(.bt-zwischen)')[0].findAll('td').map((td) => td.attributes('data-spalte') ?? td.classes()[0]), sprache).toEqual(
        blatt.findAll('tbody tr:not(.bt-zwischen)')[0].findAll('td').map((td) => td.attributes('data-spalte') ?? td.classes()[0]),
      )
    }
  })

  it('Anzeigetafel und Zuschauerliste in der Tafel-Sprache: rtl für Arabisch, ltr sonst; die Startnummer immer ltr', () => {
    let s: AppState = festgeschrieben(reducer(betriebsStand(), { type: 'SET_REGELWERK', regelwerk: 'dm-2026' }))
    s = reducer(s, { type: 'BETRIEB_BEGINNEN', bereich: 'par_1', punkt: 'lauf:1' })
    s = zeigeNaechsten(s, 'par_1', 1000)
    const sicht = sichtOeffentlich(s)
    for (const [sprache, richtung] of [['de', 'ltr'], ['ar', 'rtl']] as const) {
      const mitSprache = { ...sicht, sprache: sprache as Locale } as OeffentlicheSicht
      const tafel = behalte(mount(AnzeigeTafel, { props: { sicht: mitSprache } }))
      expect(tafel.find('.anzeige').attributes('dir'), sprache).toBe(richtung)
      expect(tafel.find('.anzeige').attributes('lang'), sprache).toBe(sprache)
      expect(tafel.find('[data-startnr]').attributes('dir'), sprache).toBe('ltr')
      const liste = behalte(mount(ZuschauerListe, { props: { sicht: sichtZuschauer(mitSprache), jetzt: 0 } }))
      expect(liste.find('.zuschauer-liste').attributes('dir'), sprache).toBe(richtung)
    }
  })

  it('Parallelslalom auf der Tafel: Racecourse A und B nebeneinander wie auf dem Wasser (ltr), jede Bahn innen in der Tafel-Sprache', () => {
    const P = PARALLEL_BEREICH
    let s = reducer(uimParallelStand(), { type: 'BETRIEB_BEGINNEN', bereich: P, punkt: 'runde:pre' })
    const b = sichtOeffentlich(s).bereiche.find((x) => x.id === P)!
    s = reducer(s, { type: 'BETRIEB_ZEIGEN', bereich: P, ref: b.offen[0].key, vorher: null, zeit: 1000 })
    const sicht = { ...sichtOeffentlich(s), sprache: 'ar' as Locale } as OeffentlicheSicht
    const tafel = behalte(mount(AnzeigeTafel, { props: { sicht, bereiche: [P] } }))
    expect(tafel.find('.anzeige-paar').attributes('dir')).toBe('ltr')
    expect(tafel.findAll('.anzeige-bahn').map((x) => [x.attributes('data-racecourse'), x.attributes('dir')])).toEqual([
      ['A', 'rtl'],
      ['B', 'rtl'],
    ])
    // Untereinander (A oben): kein Links und Rechts – das Paar folgt der Tafel, A bleibt oben (RTL7).
    const oben = { ...sicht, einst: { ...sicht.einst, parallelAnordnung: 'a-oben' } } as OeffentlicheSicht
    const tafel2 = behalte(mount(AnzeigeTafel, { props: { sicht: oben, bereiche: [P] } }))
    expect(tafel2.find('.anzeige-paar').attributes('dir')).toBe('rtl')
    expect(tafel2.findAll('.anzeige-bahn').map((x) => x.attributes('data-racecourse'))).toEqual(['A', 'B'])
  })
})

describe('Werte vom Gerät im Satz (RTL9)', () => {
  // Arabisch hat noch keinen Katalog: Die Texte fallen auf Englisch zurück, die Richtung nicht.
  const text = (sprache: SprachCode): WkrText => ({
    sprache: computed(() => sprache as Locale),
    dezimal: computed(() => '.' as const),
    richtung: computed(() => richtungVon(sprache)),
    w: (key, params) => tIn(sprache, key, params),
    wn: (key, n, params) => tnIn(sprache, key, n, params),
  })

  it('Rückfrage-Band der Maske (WkrZuletzt): was am Bedienrechner steht, je Zelle isoliert – sonst wie vorher', () => {
    // Prüfbefund 28.11.2026: `steht` ging roh in den Satz, „(5, J, D)“ stand von rechts nach links als „(J, D ,5)“ da.
    const zeile: ZuletztZeile = {
      z: 1,
      liste: 'gate135',
      s: 'k',
      sn: '7',
      punkt: null,
      korrektur: false,
      zellen: {},
      stufe: { stufe: 'rueckfrage', zellen: [{ feld: 'a', lauf: '1', steht: '5, J, D' }, { feld: 'b', lauf: '1', steht: '' }] },
    }
    const band = (sprache: SprachCode) => {
      const Huelle = defineComponent({
        setup() {
          stelleWkrText(computed(() => sprache as Locale))
          return () => h(WkrZuletzt, { zeilen: [zeile], text: () => '', entwuerfe: [], rueckgaengig: null, erledigt: new Set<number>() })
        },
      })
      return behalte(mount(Huelle)).find('[data-teil="rueckfrage"] b').text()
    }
    expect(band('ar')).toContain('\u20685, J, D\u2069, –')
    expect(band('de')).toContain('5, J, D, –')
    expect(band('de')).not.toMatch(/[\u2068\u2069]/)
  })

  it('„Zuletzt“ und Rückfragen (zellenText): von rechts nach links jeder Wert isoliert, sonst wie vorher', () => {
    const zellen = { a: '5, J, D', b: '2x6, 20' }
    expect(zellenText(zellen, null, text('ar'), '–')).toBe('\u20685, J, D\u2069 · \u20682x6, 20\u2069')
    expect(zellenText(zellen, null, text('de'), '–')).toBe('5, J, D · 2x6, 20')
    expect(zellenText(zellen, null, text('en'), '–')).toBe('5, J, D · 2x6, 20')
  })
})

describe('Hinweise der Legende auf einem Bogen von rechts nach links (RTL10)', () => {
  it('styles/bogen.css liest die Marke je Zeile (unicode-bidi: plaintext) – nur unter rtl', () => {
    const css = readFileSync(join(SRC, 'styles/bogen.css'), 'utf8')
    const regel = css.match(/\.bl-note:dir\(rtl\),\s*\.bl-note--2:dir\(rtl\) > div \{([^}]*)\}/)
    expect(regel?.[1]).toMatch(/unicode-bidi:\s*plaintext/)
    // Ohne :dir(rtl) nirgends – Bögen von links nach rechts bleiben, wie sie waren.
    expect(css.match(/unicode-bidi:\s*plaintext/g)).toHaveLength(1)
  })

  it('styles/aushang.css ebenso für die Hinweise des Code-Aushangs (SP-01, 28.11.2026) – nur unter rtl', () => {
    const css = readFileSync(join(SRC, 'styles/aushang.css'), 'utf8')
    const regel = css.match(/\.lg-hinweis:dir\(rtl\),\s*\.lg-hinweise:dir\(rtl\) > li \{([^}]*)\}/)
    expect(regel?.[1]).toMatch(/unicode-bidi:\s*plaintext/)
    expect(css.match(/unicode-bidi:\s*plaintext/g)).toHaveLength(1)
  })
})
