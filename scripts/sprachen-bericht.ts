// Bericht über die Übersetzungen der Oberfläche (Plan Sprachen 28.11.2026, docs/plan-sprachen.md §5.4, Scheibe A8).
//
//   npm run sprachen:bericht                 alle Sprachordner src/i18n/<id>/ außer der Vorlage en/
//   npm run sprachen:bericht -- cs sk        nur diese Sprachen
//   npm run sprachen:bericht -- --alle       jede Liste vollständig (sonst je Abschnitt höchstens 40 Einträge)
//
// Warnt nur und endet immer mit 0: Was den Bau aufhält, prüfen vue-tsc und die Tests (i18n.test.ts: Schlüssel,
// Platzhalter, Zahlformen, NFC, Schrift, Kopien über 5 % – dieselben Regeln aus src/i18n/pruefung.ts, hier zur Übersicht
// noch einmal; glossar.test.ts: Aufbau des Glossars). Der Bericht ist für die Durchsicht einer Übersetzung (Phase B,
// B3): Kurztexte über der Längengrenze (Kataloge und Spaltenköpfe in config/i18n/<id>.yaml), Lücken gegenüber dem
// Glossar (src/i18n/glossar/, ab B0), derselbe englische Text verschieden übersetzt, und jeder Text, der wörtlich wie
// Deutsch oder Englisch geblieben ist. Er prüft auch Ordner, die noch nicht als Sprache eingetragen sind.
//
// Vorlage jeder Übersetzung ist Englisch (Plan §5.2: „Englisch geht im Zweifel vor, weil es am Rulebook steht“), Quelle
// der Schlüssel Deutsch – die beiden Sprachen aus SPRACH_ANNAHMEN.ablage (A-10).
//
// Läuft mit Node ab 22.18 ohne Bundler (Node streicht die Typen selbst), wie parcours-sync.ts: Die Kataloge und
// src/i18n/sprachen.ts/pruefung.ts haben dafür keine Importe außer Typen.
//
// Glossar (Scheibe B0, 28.11.2026; Format im Kopf von src/i18n/glossar/begriffe.yaml): glossar/begriffe.yaml nennt die
// Begriffe einmal für alle Sprachen (`en` und `formen` = Suchwörter im englischen Text, `unuebersetzt` = bleibt
// wörtlich), glossar/<id>.yaml je Sprache die Übersetzung (`begriffe.<begriff-id>: { text, stamm, kurz }` oder nur der
// Text). pruefung.ts glossarBegriffe macht daraus die Suchliste, glossarLuecken meldet Schlüssel, deren englischer Text
// einen Begriff enthält, deren Übersetzung aber weder Stamm noch Kurzform – in den Katalogen und in den Spaltenköpfen
// von config/i18n/<id>.yaml. Der Ordner glossar/ ist keine Sprache; Deutsch, die Quelle, prüft der Bericht nicht gegen
// das Glossar.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { load as yamlLoad } from 'js-yaml'
import { istSprachCode, SPRACH_ANNAHMEN, SPRACHDATEN, type SprachCode } from '../src/i18n/sprachen.ts'
import {
  glossarBegriffe,
  glossarLuecken,
  KOPIEN_HOECHSTENS,
  kopien,
  laenge,
  pruefeKatalog,
  uneinheitlich,
  zuLang,
  type GlossarEintrag,
  type GlossarLuecke,
  type GlossarUebersetzung,
  type Texte,
} from '../src/i18n/pruefung.ts'

const wurzel = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const I18N = join(wurzel, 'src', 'i18n')
const CONFIG_I18N = join(wurzel, 'src', 'config', 'i18n')
const GLOSSAR_ORDNER = 'glossar'
const GLOSSAR = join(I18N, GLOSSAR_ORDNER)
const BEGRIFFE = join(GLOSSAR, 'begriffe.yaml')
const QUELLE: SprachCode = SPRACH_ANNAHMEN.ablage.grund
const VORLAGE: SprachCode = SPRACH_ANNAHMEN.ablage.inline
const HOECHSTENS_ZEILEN = 40

const args = process.argv.slice(2)
const alle = args.includes('--alle')
const gewuenscht = args.filter((a) => !a.startsWith('--'))

/** Alle Teile eines Sprachordners zusammen – wie `<id>.ts` sie zusammensetzt, auch ohne Eintrag. */
async function katalog(id: string): Promise<Record<string, string>> {
  const ordner = join(I18N, id)
  const texte: Record<string, string> = {}
  for (const datei of readdirSync(ordner).filter((n) => n.endsWith('.ts') && !n.endsWith('.test.ts')).sort()) {
    const teil = (await import(pathToFileURL(join(ordner, datei)).href)) as { default: Record<string, string> }
    Object.assign(texte, teil.default)
  }
  return texte
}

/** Spaltenköpfe und Titel der Positionen (`texte` nach deutschem Wortlaut) aus config/i18n/<id>.yaml. */
function positionsTexte(id: string): Record<string, string> | undefined {
  // Deutsch ist der Wortlaut selbst: Schlüssel = Text.
  if (id === QUELLE) {
    const vorlage = positionsTexte(VORLAGE)
    return vorlage && Object.fromEntries(Object.keys(vorlage).map((k) => [k, k]))
  }
  const datei = join(CONFIG_I18N, `${id}.yaml`)
  if (!existsSync(datei)) return undefined
  const roh = yamlLoad(readFileSync(datei, 'utf8')) as { uebersetzungen?: Record<string, { texte?: Record<string, string> }> }
  return roh?.uebersetzungen?.[id]?.texte
}

/** Die Begriffe aus glossar/begriffe.yaml; undefined, solange es die Datei nicht gibt (B0). Aufbau prüft glossar.test.ts. */
function glossarEintraege(): GlossarEintrag[] | undefined {
  if (!existsSync(BEGRIFFE)) return undefined
  const roh = yamlLoad(readFileSync(BEGRIFFE, 'utf8')) as { begriffe?: GlossarEintrag[] }
  return (roh?.begriffe ?? []).filter((b) => typeof b?.id === 'string' && typeof b.en === 'string')
}

/** Die Übersetzungen einer Sprache aus glossar/<id>.yaml; undefined ohne Datei. */
function glossarUebersetzungen(id: string): Record<string, GlossarUebersetzung> | undefined {
  const datei = join(GLOSSAR, `${id}.yaml`)
  if (!existsSync(datei)) return undefined
  const roh = yamlLoad(readFileSync(datei, 'utf8')) as { begriffe?: Record<string, GlossarUebersetzung> }
  return roh?.begriffe ?? {}
}

let warnungen = 0

function abschnitt(titel: string, zeilen: string[], leer = 'nichts'): void {
  console.log(`\n  ${titel}: ${zeilen.length === 0 ? leer : zeilen.length}`)
  warnungen += zeilen.length
  for (const z of alle ? zeilen : zeilen.slice(0, HOECHSTENS_ZEILEN)) console.log(`    ${z}`)
  if (!alle && zeilen.length > HOECHSTENS_ZEILEN) console.log(`    … und ${zeilen.length - HOECHSTENS_ZEILEN} weitere (--alle)`)
}

const kurz = (text: string) => JSON.stringify(text.length > 70 ? `${text.slice(0, 67)}…` : text)

// Jeder Ordner unter src/i18n/ ist eine Sprache – außer dem Glossar.
const ordner = readdirSync(I18N).filter((n) => n !== GLOSSAR_ORDNER && statSync(join(I18N, n)).isDirectory()).sort()
const sprachen = gewuenscht.length > 0 ? gewuenscht : ordner.filter((id) => id !== VORLAGE)
const quelle = await katalog(QUELLE)
const vorlage = await katalog(VORLAGE)
const vorlagePositionen = positionsTexte(VORLAGE) ?? {}

console.log(`Bericht über die Übersetzungen (warnt nur) – Vorlage ${VORLAGE}/, Quelle der Schlüssel ${QUELLE}/`)
console.log(`Ordner: ${ordner.join(', ')}; geprüft: ${sprachen.join(', ') || '–'}`)
const eintraege = glossarEintraege()
if (!eintraege) console.log('Glossar src/i18n/glossar/begriffe.yaml fehlt noch (Plan B0) – der Abschnitt „Glossar“ entfällt.')
else console.log(`Glossar: ${eintraege.length} Begriffe (src/i18n/glossar/begriffe.yaml)`)

for (const id of sprachen) {
  if (!ordner.includes(id)) {
    console.log(`\n${id}: kein Ordner src/i18n/${id}/`)
    continue
  }
  const texte: Texte = await katalog(id)
  const plural = istSprachCode(id) ? SPRACHDATEN[id].plural : []
  const name = istSprachCode(id) ? SPRACHDATEN[id].endonym : '(keine Sprache aus SPRACHDATEN)'
  console.log(`\n${id} – ${name}: ${Object.keys(texte).length} Texte, Zahlformen ${plural.join(' | ') || '?'}`)

  abschnitt(
    'Pflicht (vue-tsc/i18n.test.ts halten hier an)',
    pruefeKatalog(texte, quelle, plural, istSprachCode(id) ? SPRACHDATEN[id].schrift : 'Latin').map((b) => `${b.key}: ${b.detail}`),
  )

  // Gegen Deutsch und Englisch, außer gegen sich selbst (wie i18n.test.ts).
  const gegen = new Map([[QUELLE, quelle], [VORLAGE, vorlage]].filter(([q]) => q !== id) as [string, Texte][])
  const k = kopien(texte, [...gegen.values()])
  abschnitt(
    `Wörtlich wie ${[...gegen.keys()].join('/')} (${(100 * k.anteil).toFixed(1)} % von ${k.zaehlbar}, Grenze ${100 * KOPIEN_HOECHSTENS} %) – nachsehen, ob gewollt`,
    k.kopiert.map((key) => `${key}: ${kurz(texte[key])}`),
  )

  // Gezeigt wird dieselbe Länge, die zuLang misst (laenge: die längste Form) – bei Zahlformen sonst die Summe aller
  // Formen samt „ | “, in Sprachen mit drei bis fünf Formen weit über der Grenze (Prüfbefund 28.11.2026).
  const lang = zuLang(texte, vorlage).map((z) => `${z.key}: ${kurz(z.text)} (${laenge(z.text)} > ${z.grenze}; en ${kurz(z.vorlage)})`)
  const positionen = positionsTexte(id)
  if (positionen && id !== VORLAGE) {
    // Jeder Positionstext ist ein Spaltenkopf oder Titel – alle sind Kurztexte.
    lang.push(...zuLang(positionen, vorlagePositionen, () => true).map((z) => `config/i18n ${kurz(z.key)}: ${kurz(z.text)} (${laenge(z.text)} > ${z.grenze}; en ${kurz(z.vorlage)})`))
  }
  abschnitt('Länge der Kurztexte über max(1,5 × en, en + 6)', lang)

  // Deutsch ist die Quelle der Schlüssel, keine Übersetzung des Englischen – gegen das Glossar nur die übrigen.
  if (eintraege && id !== QUELLE) {
    const uebersetzungen = glossarUebersetzungen(id)
    const begriffe = glossarBegriffe(eintraege, uebersetzungen)
    const bleiben = eintraege.filter((e) => e.unuebersetzt).length
    const titel = uebersetzungen
      ? `Glossar (${Object.keys(uebersetzungen).length} von ${eintraege.length - bleiben} Begriffen übersetzt, ${bleiben} bleiben)`
      : `Glossar (src/i18n/glossar/${id}.yaml fehlt – nur die ${bleiben} Begriffe, die bleiben)`
    const luecke = (wo: string) => (l: GlossarLuecke) =>
      `${wo}${l.key}: „${l.begriff.en}“ → „${l.begriff.stamm}…“${l.begriff.kurz ? ` bzw. „${l.begriff.kurz}“` : ''} fehlt in ${kurz(l.text)}`
    const zeilen = glossarLuecken(texte, vorlage, begriffe, id).map(luecke(''))
    if (positionen) zeilen.push(...glossarLuecken(positionen, vorlagePositionen, begriffe, id).map(luecke('config/i18n ')))
    abschnitt(`${titel}: englischer Begriff im Text, Stamm und Kurzform fehlen`, zeilen)
  }

  if (id !== VORLAGE) {
    abschnitt(
      'Derselbe englische Text verschieden übersetzt',
      uneinheitlich(texte, vorlage).map((u) => `${kurz(u.vorlage)} → ${[...u.fassungen].map(([text, keys]) => `${kurz(text)} (${keys.join(', ')})`).join(' | ')}`),
    )
  }
}

console.log(`\n${warnungen} Hinweise. Der Bericht warnt nur; ob etwas zu ändern ist, entscheidet die Durchsicht (B3).`)
