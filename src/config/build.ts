import { CLASS_IDS } from '../domain/classes'
import { istKuerzelNorm, type KuerzelNorm } from '../domain/kuerzel'
import type { CellKind, Column, DisqDef, ErrorDef, ErrorGroup, SheetDef, Sprache, TrennerDesign } from '../types'
import { STICH_KRITERIEN, type RawAufbauEintrag, type RawConfig, type RawDisq, type RawDisziplin, type RawKatalog, type RawPosition, type RawRegelwerk, type RawRegelwerkTexte, type RawSchritt, type RawSpalte, type RawUebersetzung, type StichKriterium } from './schema'
import { feldKennungen } from './feld'
import { findeKombi, kombiReihenfolge } from './kombi'
import { bietetSprache, bogenText, bogenTexte, GRUNDSPRACHE, INLINE_SPRACHE, teileSprache, uebersetzt, uebersetztBlock, wertAnhaengen, type BogenTexte, type TextTabelle } from './sprache'
import { abwandlung, aufbauIds, mitZeiten, nummerierung } from './zeitnahme'
import { bildVorgabe } from '../lib/parcoursbild'
import { isLocale, type Locale } from '../i18n/kern'
import { mitRtlTeil, SPRACH_ANNAHMEN, zeileInRichtung, type SprachCode } from '../i18n/sprachen'

/**
 * Woher die Texte einer Konfiguration kommen (Plan Sprachen 28.11.2026, Scheibe A5, A-10): deutsch aus dem YAML selbst,
 * Englisch inline (`en`, `titelEn` … im Regelwerk, Positionen in i18n/en.yaml), jede weitere Sprache aus ihrer Datei
 * config/i18n/<id>.yaml – die Regelwerkstexte dort nach Code (`uebersetzungen.<id>.regelwerke.<regelwerk>`), die
 * Positionen nach deutschem Wortlaut. Jeder Leser liefert den Text schon in der Sprache der Konfiguration
 * (config/sprache.ts uebersetzt: zweisprachig je Teil, Rückfall A-6). Vorher nahm ein Uebersetzer `(de, en?)`.
 */
interface Leser {
  /** Ein Regelwerkstext: `de` aus dem YAML, `inline` sein englischer Wortlaut, `ablage` holt ihn aus der Datei einer Sprache. */
  rw(de: string, inline: string | undefined, ablage: (r: RawRegelwerkTexte) => unknown): string
  /** Wie `rw`, für ganze Sätze: zweisprachig untereinander (config/sprache.ts uebersetztBlock). */
  rwBlock(de: string, inline: string | undefined, ablage: (r: RawRegelwerkTexte) => unknown): string
  /** Titel oder Spaltenname einer Position nach deutschem Wortlaut (`texte`); `inline` = `titelEn` geht vor en.yaml. */
  pos(de: string, inline?: string): string
}

/** Nur ein nicht leerer Text zählt – YAML liefert auch Zahlen, `null` oder Objekte. */
const textOder = (x: unknown): string | undefined => (typeof x === 'string' && x !== '' ? x : undefined)

/**
 * Die Texte je Teil der Sprache und je Sprache der Kette SPRACH_ANNAHMEN.rueckfall (A-6) – nur die vorhandenen: Was
 * im Teil fehlt, nimmt config/sprache.ts uebersetzt aus der Kette, die dafür hier schon mitkommt.
 */
function jeTeil(teile: readonly SprachCode[], text: (teil: SprachCode) => unknown): Partial<Record<SprachCode, string>> {
  const out: Partial<Record<SprachCode, string>> = {}
  for (const teil of new Set([...teile, ...SPRACH_ANNAHMEN.rueckfall])) {
    const x = textOder(text(teil))
    if (x !== undefined) out[teil] = x
  }
  return out
}

// Wandelt die geparste (zusammengeführte) YAML-Konfiguration in die interne
// Darstellung um. Positionen binden Fehler-Kataloge und Hinweise per Verweis ein.

export interface ResolvedAufbau {
  id: string
  name: string
  /** Disziplin: Ihre Aufbauten teilen sich die Eingaben und die Wertungslisten. */
  disziplin: string
  /** Positions-IDs dieses Aufbaus (nur existierende, in Reihenfolge). */
  order: string[]
  /** Positionen mit `schnellauswahl: true`, die nicht schon in `order` stehen
   *  (z. B. Varianten wie „ohne Start/Ziel“), in YAML-Reihenfolge. Nicht Teil
   *  der Standard-Bögen bzw. des kompletten Laufs, aber in der Schnellauswahl
   *  und den Menüs wählbar. */
  zusatz: string[]
  /** Zusammenlegen möglich: die Liste, was sie ersetzt, und die Reihenfolge damit. */
  kombi?: { positionId: string; ersetzt: string[]; order: string[] }
  /** Kursvariante: eigene Parcoursbilder je Klasse (Dateiname ohne Endung). */
  kurs?: { id: string; name: string; bilder: Record<string, string> }
  /** Ein eigener Aufbau aus dem Browser, nicht aus dem Repo. */
  eigen?: boolean
  /** Spalten, die die Listen dieses Aufbaus nicht haben: Position → Spalten-Keys. */
  ohneSpalten?: Record<string, string[]>
}

/** Umschaltbares Bezeichnungs-Schema (Bojen-Kürzel), z. B. Rechts/Links. */
export interface BeschriftungScheme {
  id: string
  name: string
  tokens: Record<string, string>
  /** Räumliches Schema (Pfeile): an "von hinten" betrachteten Positionen spiegeln. */
  raeumlich: boolean
}

/** Kenndaten eines Regelwerks (Menü, Listen, A4-Legende). */
export interface RegelwerkInfo {
  id: string
  /** Anzeige mit Version, z. B. "DM 2026". */
  label: string
  /** Angebotene Sprachen der Listen, z. B. [de] oder [de, en] – Einzelsprachen, ein Paar geht, wenn beide Teile hier stehen. */
  sprachen: string[]
  /** Sprache aller Listen außer den Wettkampfrichter-Bögen; für diese die Vorgabe. Immer eine Sprache mit Katalog. */
  listenSprache: Locale
  /** Kürzel der Länder auf den Listen: ISO oder IOC (domain/kuerzel.ts `KuerzelNorm`). */
  laenderKuerzel: KuerzelNorm
  /** Klassen dieses Regelwerks. */
  klassen: string[]
  /** Was bei gleichem Ergebnis entscheidet, der Reihe nach; leer = der Platz wird geteilt. */
  stichentscheid: StichKriterium[]
  /** Disziplin → Listen, die das Regelwerk in jedem ihrer Aufbauten vorsieht (abwählbare Vorgabe, lib/listen.ts). */
  vorgabeListen: Record<string, string[]>
  /** Läufe und Streichläufe, die das Regelwerk vorsieht; fehlt die Angabe, macht es keine. `nurVorgabe`: nur Voreinstellung, kein Hinweis bei Abweichung. */
  wertungslaeufe?: Wertungslaeufe
  /** Disziplin → was für sie statt `stichentscheid` und `wertungslaeufe` gilt (nur die Angaben, die sie macht). */
  wertungJeDisziplin: Record<string, DisziplinWertung>
  /** Was das Regelwerk für den Aushang verlangt: Unterschrift und Uhrzeit des Aushangs, Punkte auf der Gesamtliste. */
  aushang: { unterschrift: boolean; punkte: boolean }
  /** Vorgabe „Läufe direkt nacheinander“; `undefined` = das Regelwerk kennt den Schalter nicht. */
  versucheNacheinander?: boolean
}

/** Inhalt der A4-Legende: alle Codes und Strafen eines Regelwerks. */
export interface LegendeModel {
  /** Überschriften in der gewählten Sprache. */
  texte: { titel: string; fehlercodes: string; ohneCode: string; disq: string }
  /** Dokument, aus dem die Werte stammen. */
  quelle?: string
  /** Fehlercodes je Katalog (in YAML-Reihenfolge). */
  gruppen: ErrorGroup[]
  /** Fehler ohne Code (Punkte werden direkt eingetragen). */
  direkt: Array<{ titel: string; text: string; punkte: number }>
  disq: DisqDef[]
  /** Hinweis zu den Fehlercodes (z. B. „kombinierbar“). */
  fehlerHinweis?: string
  hinweise: string[]
}

export interface ResolvedConfig {
  regelwerk: RegelwerkInfo
  legende: LegendeModel
  /** Feste Texte auf den Listen in der gewählten Sprache. */
  bogenTexte: BogenTexte
  positions: SheetDef[]
  /** Aufbauten (Setups); der erste ist der Standard. */
  aufbauten: ResolvedAufbau[]
  disziplinen: RawDisziplin[]
  /** Alle konfigurierten Disqualifikationen. */
  allDisqs: DisqDef[]
  /** Auf der Seite umschaltbare Bezeichnungs-Schemata (der erste ist Standard). */
  beschriftungen: BeschriftungScheme[]
  /** Laufzettel: Arbeitsschritte der Auswertung unter den Seiten-Checkboxen. */
  laufzettel: { titel?: string; schritte: Schritt[]; /** Auf dem Zettel des letzten Laufs. */ schritteLetzterLauf: Schritt[] }
}

// 'trenner' ist keine Datenspalte und taucht hier nicht auf (wird vorher aus der
// Spaltenliste herausgefiltert, siehe buildColumns).
const TYP_TO_KIND: Record<Exclude<RawSpalte['typ'], 'trenner'>, CellKind> = {
  boje: 'buoy',
  code: 'code',
  punkte: 'points',
  zeit: 'time',
  disq: 'disq',
  text: 'text',
  summe: 'sum',
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/** Ersetzt ganze Wörter, die in der Token-Map stehen (einmalig, ohne Kaskade). */
function resolveTokens(text: string, tokens: Record<string, string>): string {
  const keys = Object.keys(tokens)
  if (keys.length === 0) return text
  keys.sort((a, b) => b.length - a.length)
  const re = new RegExp(`\\b(${keys.map(escapeRegex).join('|')})\\b`, 'g')
  return text.replace(re, (m) => tokens[m] ?? m)
}

function katalogRows(kid: string, kat: RawKatalog | undefined, l: Leser): ErrorDef[] | undefined {
  // Höchstzahl und Buchstabe danach (24.11.2026) nur, wo das YAML sie nennt – Bogen und Legende lesen sie nicht.
  return kat?.fehler.map((f) => ({
    code: String(f.code),
    text: l.rw(f.text, f.en, (r) => r.kataloge?.[kid]?.fehler?.[String(f.code)]),
    punkte: f.punkte,
    ...(f.max !== undefined ? { max: f.max } : {}),
    ...(f.danach !== undefined ? { danach: String(f.danach) } : {}),
  }))
}

/**
 * Titel eines Katalogs. Auf den Listen steht er teils mit Doppelpunkt, als Überschrift der Legende
 * (`ohneDoppelpunkt`) ohne – in jeder Sprache für sich, bevor ein Paar sie verbindet.
 */
function katalogTitel(kid: string, kat: RawKatalog, l: Leser, ohneDoppelpunkt = false): string | undefined {
  const form = (x: unknown) => (ohneDoppelpunkt && typeof x === 'string' ? x.replace(/:\s*$/, '') : x)
  return kat.titel === undefined ? undefined : l.rw(form(kat.titel) as string, form(kat.titelEn) as string | undefined, (r) => form(r.kataloge?.[kid]?.titel))
}

function toColumn(
  sp: RawSpalte,
  tokens: Record<string, string>,
  kataloge: Record<string, RawKatalog>,
  l: Leser,
  posKatalog?: string,
  positionId?: string,
): Column {
  // Innen/Außen-Modus: aktiv, sobald das Schema innen/aussen-Tokens liefert.
  // Für eine Spalte mit `innen`-Markierung (Tore 1-4) werden die Bojen-Seiten
  // dann relativ beschriftet - die innere Seite = innen, die andere = aussen.
  // Spalten ohne Markierung (Tor 5/Start/Ziel) bleiben physisch (R/L).
  let subTokens = tokens
  if (sp.innen && tokens.innen !== undefined && tokens.aussen !== undefined) {
    subTokens = {
      ...tokens,
      seiteA: sp.innen === 'seiteA' ? tokens.innen : tokens.aussen,
      seiteB: sp.innen === 'seiteB' ? tokens.innen : tokens.aussen,
    }
  }
  return {
    key: sp.key ?? '',
    label: l.pos(sp.label ?? ''),
    kind: TYP_TO_KIND[sp.typ as Exclude<RawSpalte['typ'], 'trenner'>] ?? 'text',
    felder: feldKennungen(sp, posKatalog, positionId),
    // `subKopf`: was auf dem Bogen steht, wenn es von der Kennung abweicht (Start/Ziel nur mit der Seite).
    sub: (sp.subKopf ?? sp.sub)?.map((x) => resolveTokens(x, subTokens)),
    pointsCol: sp.punkteSpalte,
    einzeln: sp.einzeln,
    errorTable: sp.katalog ? katalogRows(sp.katalog, kataloge[sp.katalog], l) : undefined,
    grow: sp.breite,
    trenner: sp.trenner,
    subTrenner: sp.subTrenner,
    klassen: sp.klassen?.map((k) => String(k)),
    geraet: sp.geraet,
  }
}

/**
 * Baut die Spaltenliste einer Position. Einträge mit `typ: trenner` sind keine
 * echten Spalten, sondern hängen ihre Trennlinie (Design) an die LINKE Kante der
 * folgenden Spalte. Zusätzlich bleibt die Kurzform `trenner:` an einer Spalte
 * erhalten; ein vorangestellter Trenner-Eintrag hat Vorrang.
 */
function buildColumns(
  spalten: RawSpalte[],
  tokens: Record<string, string>,
  kataloge: Record<string, RawKatalog>,
  l: Leser,
  posSubTrenner?: TrennerDesign,
  posKatalog?: string,
  positionId?: string,
): Column[] {
  const cols: Column[] = []
  let pending: TrennerDesign | undefined
  for (const sp of spalten) {
    if (sp.typ === 'trenner') {
      pending = sp.design ?? 'fett'
      continue
    }
    const col = toColumn(sp, tokens, kataloge, l, posKatalog, positionId)
    if (pending) {
      col.trenner = pending
      pending = undefined
    }
    // Positions-Standard für Unter-Spalten-Trenner, sofern die Spalte nicht
    // selbst eines vorgibt.
    if (!col.subTrenner && posSubTrenner) col.subTrenner = posSubTrenner
    cols.push(col)
  }
  return cols
}

/** Disqualifikationen einer Position: alle, keine oder die eines Bereichs. */
function resolveDisq(pos: RawPosition, all: RawDisq[], l: Leser): DisqDef[] | undefined {
  if (!pos.disq || pos.disq === 'keine') return undefined
  const bereich = pos.disq
  const liste = bereich === 'alle' ? all : all.filter((d) => !d.bereiche || d.bereiche.includes(bereich))
  return liste.map((d) => disqDef(d, l))
}

const disqDef = (d: RawDisq, l: Leser): DisqDef => ({ code: String(d.code), text: l.rw(d.text, d.en, (r) => r.disqualifikationen?.[String(d.code)]) })

/** Disziplin → Kennungen ohne Dubletten; alles andere (auch die frühere Listenform) ergibt nichts. */
function vorgabeListen(raw: unknown): Record<string, string[]> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  return Object.fromEntries(
    Object.entries(raw)
      .filter(([disziplin, liste]) => disziplin !== '__proto__' && Array.isArray(liste))
      .map(([disziplin, liste]) => [disziplin, [...new Set((liste as unknown[]).filter((x): x is string => typeof x === 'string'))]]),
  )
}

/** Ein Arbeitsschritt des Laufzettels: deutsch, dazu – wenn das Regelwerk ihn nennt – der englische Wortlaut. */
export interface Schritt {
  text: string
  en?: string
  /** Gehört zum Aushang zwischen den Läufen – entfällt, wenn sie direkt nacheinander gefahren werden (lib/laufzettel.ts). */
  zwischenaushang?: true
}

const schritt = (x: RawSchritt): Schritt =>
  x && typeof x === 'object'
    ? { text: String(x.text ?? ''), ...(typeof x.en === 'string' && x.en ? { en: x.en } : {}), ...(x.zwischenaushang === true ? { zwischenaushang: true as const } : {}) }
    : { text: String(x) }

export interface Wertungslaeufe {
  laeufe: number
  streichlaeufe: number
  nurVorgabe?: true
  /** Zahl der Läufe → Streichläufe der Einstellung „nach Regel“; was fehlt, folgt der allgemeinen Regel. */
  nachRegel?: Record<number, number>
}

/** Nur eine stimmige Angabe gilt: mindestens ein Lauf, weniger Streichläufe als Läufe. */
function wertungslaeufe(raw: unknown): Wertungslaeufe | undefined {
  if (!raw || typeof raw !== 'object') return undefined
  const { laeufe, streichlaeufe = 0, nurVorgabe, nachRegel: roh } = raw as { laeufe?: unknown; streichlaeufe?: unknown; nurVorgabe?: unknown; nachRegel?: unknown }
  const ganz = (x: unknown): x is number => typeof x === 'number' && Number.isInteger(x)
  if (!(ganz(laeufe) && ganz(streichlaeufe) && laeufe >= 1 && streichlaeufe >= 0 && streichlaeufe < laeufe)) return undefined
  // Nur stimmige Einträge gelten (mindestens ein Lauf zählt); den Rest meldet die Prüfung.
  const eintraege = (roh && typeof roh === 'object' && !Array.isArray(roh) ? Object.entries(roh) : [])
    .map(([l, s]): [number, unknown] => [Number(l), s])
    .filter((e): e is [number, number] => Number.isInteger(e[0]) && e[0] >= 1 && ganz(e[1]) && e[1] >= 0 && e[1] < e[0])
  const nachRegel = eintraege.length > 0 ? { nachRegel: Object.fromEntries(eintraege) as Record<number, number> } : {}
  return { laeufe, streichlaeufe, ...(nurVorgabe === true ? { nurVorgabe: true as const } : {}), ...nachRegel }
}

/** Die Wertung einer Disziplin, soweit das Regelwerk sie eigens regelt (`wertungJeDisziplin`). */
export interface DisziplinWertung {
  stichentscheid?: StichKriterium[]
  wertungslaeufe?: Wertungslaeufe
}

/** Nur Kriterien, die die Wertung kennt, jedes einmal; Unbekanntes meldet die Prüfung (validate.ts). */
function stichKriterien(roh: unknown): StichKriterium[] {
  return [...new Set(Array.isArray(roh) ? roh : [])].filter((k): k is StichKriterium => (STICH_KRITERIEN as readonly string[]).includes(k))
}

function wertungJeDisziplin(roh: unknown): Record<string, DisziplinWertung> {
  if (!roh || typeof roh !== 'object' || Array.isArray(roh)) return {}
  const out: Record<string, DisziplinWertung> = {}
  for (const [disziplin, angabe] of Object.entries(roh as Record<string, unknown>)) {
    if (disziplin === '__proto__' || !angabe || typeof angabe !== 'object' || Array.isArray(angabe)) continue
    const a = angabe as { stichentscheid?: unknown; wertungslaeufe?: unknown }
    const laeufe = wertungslaeufe(a.wertungslaeufe)
    out[disziplin] = {
      ...(Array.isArray(a.stichentscheid) ? { stichentscheid: stichKriterien(a.stichentscheid) } : {}),
      // Ohne `nurVorgabe` und `nachRegel`: Die Läufe dieser Disziplin stellt niemand ein.
      ...(laeufe ? { wertungslaeufe: { laeufe: laeufe.laeufe, streichlaeufe: laeufe.streichlaeufe } } : {}),
    }
  }
  return out
}

/**
 * Nur eine Sprache, die das Regelwerk anbietet und für die es einen Katalog gibt (die Listen außer den Bögen setzen
 * ihre Texte über i18n texteIn); sonst seine erste solche, ohne Angabe die Grundsprache (A-10). Vorher fest „de oder en“.
 */
function listenSprache(rw: RawRegelwerk): Locale {
  const angeboten = (rw.sprachen ?? [GRUNDSPRACHE]).filter(isLocale)
  return angeboten.find((s) => s === rw.listenSprache) ?? angeboten[0] ?? GRUNDSPRACHE
}

/** Kenndaten eines Regelwerks; fehlende Angaben bekommen neutrale Standardwerte. */
export function regelwerkInfo(rw: RawRegelwerk): RegelwerkInfo {
  return {
    id: rw.id ?? 'standard',
    label: [rw.name ?? rw.id ?? 'Standard', rw.version].filter((x) => x !== undefined).join(' '),
    sprachen: rw.sprachen ?? [GRUNDSPRACHE],
    listenSprache: listenSprache(rw),
    // Unbekanntes meldet die Prüfung (validate.ts); es gilt dann ISO wie ohne Angabe.
    laenderKuerzel: istKuerzelNorm(rw.laenderKuerzel) ? rw.laenderKuerzel : 'iso',
    klassen: rw.klassen ? rw.klassen.map(String) : [...CLASS_IDS],
    // Unbekanntes meldet die Prüfung (validate.ts); gewertet wird nur, was es gibt.
    stichentscheid: stichKriterien(rw.stichentscheid),
    // Ob es die Position gibt, zeigt sich am Aufbau: Dazu kommt nur, was er als Zusatz anbietet.
    vorgabeListen: vorgabeListen(rw.vorgabeListen),
    wertungslaeufe: wertungslaeufe(rw.wertungslaeufe),
    wertungJeDisziplin: wertungJeDisziplin(rw.wertungJeDisziplin),
    aushang: { unterschrift: rw.aushang?.unterschrift === true, punkte: rw.aushang?.punkte === true },
    ...(typeof rw.versucheNacheinander === 'boolean' ? { versucheNacheinander: rw.versucheNacheinander } : {}),
  }
}

function buildLegende(raw: RawConfig, sprache: Sprache, l: Leser): LegendeModel {
  const t = (key: Parameters<typeof bogenText>[1]) => bogenText(sprache, key)
  const einheit = raw.einheit === undefined ? t('bogen.legende.punkte') : l.rw(raw.einheit, raw.einheitEn, (r) => r.einheit)
  // Die Quelle steht nur einmal, im letzten Teil der Sprache: ein Paar „X + English“ nennt das Rulebook englisch,
  // wie bisher „de+en“ (vorher `sprache === 'de' ? 'de' : 'en'`).
  const teile = teileSprache(sprache)
  const quellSprache = teile[teile.length - 1]
  return {
    texte: {
      titel: t('bogen.legende.titel'),
      fehlercodes: `${t('bogen.legende.fehlercodes')} (${einheit})`,
      ohneCode: t('bogen.legende.ohneCode'),
      disq: t('bogen.disq'),
    },
    quelle: raw.quelle === undefined ? undefined : uebersetzt(quellSprache, regelwerkTabelle(raw, [quellSprache], raw.quelle, raw.quelleEn, (r) => r.quelle)),
    gruppen: Object.entries(raw.kataloge ?? {}).map(([kid, k]) => ({
      title: katalogTitel(kid, k, l, true),
      rows: katalogRows(kid, k, l) ?? [],
    })),
    direkt: (raw.direktpunkte ?? []).map((d) => ({
      titel: l.rw(d.titel, d.titelEn, (r) => r.direktpunkte?.[d.titel]?.titel),
      text: l.rw(d.text, d.en, (r) => r.direktpunkte?.[d.titel]?.text),
      punkte: d.punkte,
    })),
    disq: (raw.disqualifikationen ?? []).map((d) => disqDef(d, l)),
    fehlerHinweis: raw.fehlerHinweis && l.rwBlock(raw.fehlerHinweis, raw.fehlerHinweisEn, (r) => r.fehlerHinweis),
    // Ein Hinweis als bloßer Text hat keinen englischen Wortlaut; die Ablage einer Sprache nennt ihn in der Folge des Regelwerks.
    hinweise: (raw.legendeHinweise ?? []).map((h, i) =>
      typeof h === 'string' ? l.rwBlock(h, undefined, (r) => r.legendeHinweise?.[i]) : l.rwBlock(h.text, h.en, (r) => r.legendeHinweise?.[i]),
    ),
  }
}

/** Die Ablage einer Sprache für dieses Regelwerk (`uebersetzungen.<id>.regelwerke.<regelwerk>`, A-10). */
function regelwerkAblage(raw: RawConfig, teil: SprachCode): RawRegelwerkTexte | undefined {
  const ablage = raw.uebersetzungen?.[teil]?.regelwerke?.[raw.id ?? '']
  return ablage && typeof ablage === 'object' ? ablage : undefined
}

/**
 * Ein Regelwerkstext je Teil der Sprache: deutsch aus dem YAML, Englisch inline (geht vor), jede weitere Sprache aus
 * ihrer Ablage. Für die Inline-Sprache liest es keine Ablage – ihr Wortlaut steht im Regelwerk (A-10).
 */
function regelwerkTabelle(raw: RawConfig, teile: readonly SprachCode[], de: string, inline: string | undefined, ablage: (r: RawRegelwerkTexte) => unknown): TextTabelle {
  const fremd = jeTeil(
    teile.filter((teil) => teil !== INLINE_SPRACHE),
    (teil) => {
      const r = regelwerkAblage(raw, teil)
      return r ? ablage(r) : undefined
    },
  )
  return { ...fremd, de, ...(textOder(inline) ? { [INLINE_SPRACHE]: inline } : {}) }
}

/**
 * Die Sprache einer Konfiguration (A-17): die gewünschte, wenn das Regelwerk jeden Teil anbietet, sonst die des
 * Regelwerks (`listenSprache`, unter UIM englisch) – vorher fiel sie auf Deutsch. Die Wahl bleibt im Zustand
 * erhalten und greift wieder, sobald zurückgewechselt wird.
 */
function spracheFuer(regelwerk: RegelwerkInfo, gewuenscht: Sprache): Sprache {
  return bietetSprache(regelwerk.sprachen, gewuenscht) ? gewuenscht : regelwerk.listenSprache
}

export function buildConfig(
  raw: RawConfig,
  opts?: { raeumlich?: boolean; sprache?: Sprache; schema?: string },
): ResolvedConfig {
  const regelwerk = regelwerkInfo(raw)
  const sprache = spracheFuer(regelwerk, opts?.sprache ?? GRUNDSPRACHE)
  const teile = teileSprache(sprache)
  const ablagen: Record<string, RawUebersetzung | undefined> = raw.uebersetzungen ?? {}
  const t = (texte: TextTabelle) => uebersetzt(sprache, texte)
  /** Positionstexte je Teil nach deutschem Wortlaut (`texte`); für Englisch steht `texte` in i18n/en.yaml. */
  const positionsTabelle = (de: string, inline?: string): TextTabelle => ({
    ...jeTeil(teile, (teil) => ablagen[teil]?.texte?.[de]),
    de,
    ...(textOder(inline) ? { [INLINE_SPRACHE]: inline } : {}),
  })
  const l: Leser = {
    rw: (de, inline, ablage) => t(regelwerkTabelle(raw, teile, de, inline, ablage)),
    rwBlock: (de, inline, ablage) => uebersetztBlock(sprache, regelwerkTabelle(raw, teile, de, inline, ablage)),
    pos: (de, inline) => t(positionsTabelle(de, inline)),
  }
  /**
   * Menünamen (SP-08, noch zu bestätigen): Eine Sprache übersetzt sie erst, wenn ihre Datei einen Block `menue` hat –
   * dann aus `menue` (Positionen mit eigenem Menünamen) bzw. `texte` (sonst steht der Titel im Menü). Ohne den Block
   * gilt die Kette wie für jeden Text (A-6): Englisch hat ihn seit Scheibe B1 (28.11.2026, i18n/en.yaml), Deutsch ist
   * der Wortlaut der YAML.
   */
  const menueName = (pos: RawPosition): string =>
    t({
      ...jeTeil(teile, (teil) => {
        const ablage = ablagen[teil]
        if (!ablage?.menue) return undefined
        return pos.menue ? ablage.menue[pos.menue] : ablage.texte?.[pos.titel]
      }),
      de: pos.menue ?? pos.titel,
    })
  const allDisqs: DisqDef[] = (raw.disqualifikationen ?? []).map((d) => disqDef(d, l))
  const kataloge = raw.kataloge ?? {}
  const hinweise = raw.hinweise ?? {}
  const tokens = raw.bezeichnungen ?? {}
  const raeumlich = opts?.raeumlich ?? false

  function sheetDef(pos: RawPosition): SheetDef {
    const disqTable = resolveDisq(pos, raw.disqualifikationen ?? [], l)
    // Spalten, die es im gewählten Regelwerk nicht gibt (z. B. einzelne Knoten).
    const ohne = raw.ohneSpalten?.[pos.id] ?? []
    const spalten = pos.spalten.filter((sp) => !sp.key || !ohne.includes(sp.key))
    const kat = pos.katalog ? kataloge[pos.katalog] : undefined
    // Räumliches Schema (Pfeile) + Position von hinten betrachtet → Bojen-Seiten
    // spiegeln (Rechts erscheint dann links im Bild). Nur die Anzeige-Kürzel
    // werden getauscht, nicht die Langnamen (seiteAlang bleibt "Rechts").
    const posTokens =
      raeumlich && pos.pfeileSpiegeln
        ? { ...tokens, seiteA: tokens.seiteB ?? '', seiteB: tokens.seiteA ?? '' }
        : tokens
    // Hinweis per Verweis (ID), sonst direkt als Text; Tokens einsetzen.
    const noteRaw = pos.hinweis ? (hinweise[pos.hinweis] ?? pos.hinweis) : undefined
    // Nach dem Ersetzen leere Zeilen entfernen (z. B. wenn der iahinweis-Token
    // außerhalb des Innen/Außen-Schemas leer ist).
    const noteZeilen = (text: string, tk: Record<string, string>) =>
      resolveTokens(text, tk)
        .split('\n')
        .filter((l) => l.trim() !== '')
    const schemaId = opts?.schema ?? raw.beschriftungen?.[0]?.id ?? ''
    // Spalten-eigene Kataloge (in Reihenfolge, ohne Dubletten) → Legende zeigt
    // die Blöcke nebeneinander (z. B. Steg Ablegen / Anlegen).
    const groupIds: string[] = []
    for (const sp of spalten) {
      if (sp.katalog && kataloge[sp.katalog] && !groupIds.includes(sp.katalog)) groupIds.push(sp.katalog)
    }
    const errorGroups: ErrorGroup[] | undefined =
      groupIds.length > 0
        ? groupIds.map((id) => ({ title: katalogTitel(id, kataloge[id], l), rows: katalogRows(id, kataloge[id], l) ?? [] }))
        : undefined
    // Listen mit Fehlercodes: Hinweis aus dem Regelwerk (z. B. „kombinierbar“).
    const hatCodes = !!kat || groupIds.length > 0
    // Hinweis der Position und Hinweis zu den Codes je Teil der Sprache – zweisprachig nebeneinander (`legendNoteSpalten`),
    // jede Sprache in ihrer Spalte. Der übersetzte Hinweis nutzt dieselben Kürzel, nur die Langnamen der Bojen-Seiten
    // stehen in seiner Sprache (`bezeichnungen` je Schema). Fehlt die Übersetzung, gilt die Kette A-6; ergibt sie für
    // den zweiten Teil dieselbe Quelle wie für den ersten, bleibt er leer (vorher: noteDe/noteEn).
    const hinweisIn = (teil: SprachCode): { quelle: SprachCode; zeilen: string[] } => {
      for (const s of [teil, ...SPRACH_ANNAHMEN.rueckfall]) {
        if (s === GRUNDSPRACHE) return { quelle: s, zeilen: noteRaw ? noteZeilen(noteRaw, posTokens) : [] }
        const text = pos.hinweis ? textOder(ablagen[s]?.hinweise?.[pos.hinweis]) : undefined
        if (text) return { quelle: s, zeilen: noteZeilen(text, { ...posTokens, ...ablagen[s]?.bezeichnungen?.[schemaId] }) }
      }
      return { quelle: GRUNDSPRACHE, zeilen: noteRaw ? noteZeilen(noteRaw, posTokens) : [] }
    }
    const fehlerHinweisIn = (teil: SprachCode): { quelle: SprachCode; zeilen: string[] } => {
      if (!hatCodes || !raw.fehlerHinweis) return { quelle: teil, zeilen: [] }
      const tabelle = regelwerkTabelle(raw, [teil], raw.fehlerHinweis, raw.fehlerHinweisEn, (r) => r.fehlerHinweis)
      for (const s of [teil, ...SPRACH_ANNAHMEN.rueckfall]) {
        const text = tabelle[s]
        if (text) return { quelle: s, zeilen: [text] }
      }
      return { quelle: GRUNDSPRACHE, zeilen: [raw.fehlerHinweis] }
    }
    // Hat das Blatt einen Teil von rechts nach links („ar“, „ar+en“), trägt jede Zeile vorn die Marke der Richtung
    // IHRER Quelle (Prüfbefund 28.11.2026, RTL10): Die Legende setzt die Zeilen mit `unicode-bidi: plaintext`
    // (styles/bogen.css .bl-note), jede steht dann für sich – eine englische Zeile (Übersetzung oder Rückfall A-6) von
    // links nach rechts, der Doppelpunkt am Ende; ohne die Marke stünde sie im Absatz von rechts nach links als
    // „:Buoy designation (unique)“ da. Jedes Blatt von links nach rechts bleibt Zeichen für Zeichen, wie es war.
    const inRichtung = (h: { quelle: SprachCode; zeilen: string[] }) =>
      mitRtlTeil(sprache) ? { ...h, zeilen: h.zeilen.map((z) => zeileInRichtung(h.quelle, z)) } : h
    const [notes1, notes2] = teile.map(hinweisIn).map(inRichtung)
    const [codes1, codes2] = teile.map(fehlerHinweisIn).map(inRichtung)
    const noteErste = notes1.zeilen
    const noteZweite = notes2 && notes2.quelle !== notes1.quelle ? notes2.zeilen : []
    const codesZweite = codes2 && codes2.quelle !== codes1.quelle ? codes2.zeilen : []
    const noteLinks = [...noteErste, ...codes1.zeilen].join('\n')
    const noteRechts = [...noteZweite, ...codesZweite].join('\n')
    const legendNote = [noteLinks, noteRechts].filter(Boolean).join('\n')
    // Hängt die Fehler-Spalte von der Klasse ab, gibt es eine Legende ohne Codes: ohne
    // Fehlerpunkte, ohne den Hinweis dazu und ohne die MüB-Buchstaben.
    const codeJeKlasse = spalten.some((sp) => sp.typ === 'code' && sp.klassen)
    const ohneCodes = codeJeKlasse
      ? {
          legendNote: [...noteErste, ...noteZweite].join('\n') || undefined,
          legendNoteSpalten:
            noteErste.length > 0 && noteZweite.length > 0
              ? ([noteErste.join('\n'), noteZweite.join('\n')] as [string, string])
              : undefined,
          disqTable: resolveDisq({ ...pos, disq: pos.disq === 'mueb' ? 'parcours' : pos.disq }, raw.disqualifikationen ?? [], l),
        }
      : undefined
    return {
      typeId: pos.id,
      title: l.pos(pos.titel, pos.titelEn),
      titelDe: pos.titel,
      menuLabel: menueName(pos),
      orientation: pos.ausrichtung === 'quer' ? 'landscape' : 'portrait',
      showLauf: pos.lauf !== false,
      ...(pos.einmalJeStarter === true ? { einmalJeStarter: true } : {}),
      klassen: pos.klassen?.map((k) => String(k)),
      columns: buildColumns(spalten, posTokens, kataloge, l, pos.subTrenner, pos.katalog, pos.id),
      sumColumnKey: pos.summeSpalte,
      errorTable: pos.katalog ? katalogRows(pos.katalog, kat, l) : undefined,
      errorTableTitle: kat && pos.katalog ? katalogTitel(pos.katalog, kat, l) : undefined,
      errorGroups,
      disqTable,
      // Regelwerk und Doppelpunkt hängen am letzten Teil der Sprache (wertAnhaengen, RTL9).
      disqTableTitle: wertAnhaengen(bogenText(sprache, 'bogen.disq'), `${raw.id ? ` (${regelwerk.label})` : ''}:`),
      disqZweispaltig: (!!pos.bild || !!pos.bildImBrowser) && Math.abs(pos.bildDrehung ?? 0) !== 90,
      showDisqTable: !!disqTable && disqTable.length > 0,
      legendNote: legendNote || undefined,
      legendNoteSpalten: noteLinks && noteRechts ? [noteLinks, noteRechts] : undefined,
      ohneCodes,
      // Hier gibt es keine vorgebauten Bildordner: Der Browser blendet die Zeichnung der Klasse
      // selbst ab (lib/parcoursQuelle.ts), nichts wird nachgeladen. Deshalb trägt jede Position
      // mit erzeugtem Bild ihre Vorgabe – auch die mitgelieferten, deren `bild` im Prototyp den
      // Ordner nennt. Eigene Aufbauten (`bildImBrowser`) nennen statt eines Ordners die Quelle.
      ...(pos.bildGenerator
        ? (({ quelle, dim, aus }) => ({ courseImageDir: pos.bildImBrowser ? quelle : (pos.bild ?? quelle), bildErzeugen: { dim, aus } }))(
            bildVorgabe(pos),
          )
        : { courseImageDir: pos.bild }),
      bildDrehung: pos.bildDrehung,
      bildBreite: pos.bildBreite,
      bildNeben: pos.bildNeben,
    }
  }

  const rohPositionen = new Map((raw.positionen ?? []).map((p) => [p.id, p]))
  const positions: SheetDef[] = (raw.positionen ?? []).map((pos) => sheetDef(mitZeiten(pos)))
  const known = new Set(positions.map((p) => p.typeId))

  // Steht eine Position mehrfach in einem Aufbau (z. B. dreimal Zeit für drei
  // Zeitnahmen) oder ist sie dort abgewandelt, wird jedes Vorkommen eine eigene,
  // nummerierte Position mit eigener ID (zeit-1 …). So unterscheiden sich Kopf,
  // QR-Code, Laufzettel und Schnellauswahl. Gleiche Titel werden durchgezählt:
  // „Zeit (1)“, „Zeit (2)“ oder „Elektronische Zeiterfassung“, „Stoppuhr (1)“ ….
  const instanzen = new Map<string, SheetDef[]>() // Basis-ID → nummerierte Positionen
  function nummeriert(eintraege: Array<string | RawAufbauEintrag>): string[] {
    const plan = nummerierung(eintraege).map((e) => ({
      ...e,
      basis: !e.nid
        ? undefined
        : e.variante
          ? sheetDef(abwandlung(rohPositionen.get(e.id)!, e.variante))
          : positions.find((p) => p.typeId === e.id)!,
    }))
    const titelAnzahl = new Map<string, number>()
    for (const { basis } of plan) if (basis) titelAnzahl.set(basis.titelDe, (titelAnzahl.get(basis.titelDe) ?? 0) + 1)
    const titelBisher = new Map<string, number>()
    return plan.map(({ id, nid, n, basis }) => {
      if (!nid || !n || !basis) return id
      const k = (titelBisher.get(basis.titelDe) ?? 0) + 1
      titelBisher.set(basis.titelDe, k)
      const zusatz = (titelAnzahl.get(basis.titelDe) ?? 0) > 1 ? ` (${k})` : ''
      const liste = instanzen.get(id) ?? []
      // Eine nummerierte ID gilt überall gleich; die Prüfung meldet abweichende Abwandlungen.
      if (!liste.some((d) => d.typeId === nid)) {
        liste.push({
          ...basis,
          typeId: nid,
          title: `${basis.title}${zusatz}`,
          titelDe: `${basis.titelDe}${zusatz}`,
          menuLabel: `${basis.menuLabel}${zusatz}`,
          // Jede Zeitnahme erfasst eigene Werte; die erste entspricht der einfachen Liste.
          columns: basis.columns.map((c) => ({
            ...c,
            felder: c.felder?.map((f) => (f.includes('@') ? `${f.split('@')[0]}@${nid}` : n === 1 ? f : `${f}~${n}`)),
          })),
        })
        instanzen.set(id, liste)
      }
      return nid
    })
  }

  // Positionen mit `schnellauswahl: true` stehen jedem Aufbau als Zusatz zur
  // Verfügung (sofern sie nicht ohnehin zu ihm gehören).
  const schnell = (raw.positionen ?? []).filter((p) => p.schnellauswahl === true).map((p) => p.id)
  const standardDisziplin = raw.disziplinen?.[0]?.id ?? 'standard'
  // Aufbauten: nur existierende Positions-IDs; ohne Definition ein Standard mit allen.
  const aufbauten: ResolvedAufbau[] =
    raw.aufbauten && raw.aufbauten.length > 0
      ? raw.aufbauten.map((a) => {
          const ids = aufbauIds(a.positionen)
          const order = nummeriert(a.positionen.filter((_, i) => known.has(ids[i])))
          const kombi = findeKombi(ids, raw.positionen ?? [])
          const kurs = raw.kurse?.find((k) => k.id === a.kurs)
          return {
            id: a.id,
            name: a.name,
            ...(a.eigen ? { eigen: true } : {}),
            ...(a.ohneSpalten ? { ohneSpalten: a.ohneSpalten } : {}),
            ...(kurs
              ? {
                  kurs: {
                    id: kurs.id,
                    name: kurs.name,
                    bilder: Object.fromEntries(Object.entries(kurs.bilder ?? {}).map(([k, d]) => [String(k), d])),
                  },
                }
              : {}),
            disziplin: a.disziplin ?? standardDisziplin,
            order,
            zusatz: schnell.filter((id) => !ids.includes(id)),
            ...(kombi?.ersetzt
              ? { kombi: { positionId: kombi.id, ersetzt: kombi.ersetzt, order: kombiReihenfolge(order, kombi.id, kombi.ersetzt) } }
              : {}),
          }
        })
      : [{ id: 'standard', name: 'Standard', disziplin: standardDisziplin, order: positions.map((p) => p.typeId), zusatz: [] }]
  // Nummerierte Positionen direkt hinter ihrer Basis-Position einreihen.
  const allePositionen = positions.flatMap((p) => [p, ...(instanzen.get(p.typeId) ?? [])])

  const beschriftungen: BeschriftungScheme[] = (raw.beschriftungen ?? []).map((b) => ({
    id: b.id,
    name: b.name,
    tokens: b.tokens ?? {},
    raeumlich: b.raeumlich ?? false,
  }))

  const laufzettel = {
    titel: raw.laufzettel?.titel,
    schritte: (raw.laufzettel?.schritte ?? []).map(schritt),
    // Ohne eigene Angabe steht auf dem letzten Zettel dasselbe wie auf den anderen.
    schritteLetzterLauf: (raw.laufzettel?.schritteLetzterLauf ?? raw.laufzettel?.schritte ?? []).map(schritt),
  }

  return {
    regelwerk,
    legende: buildLegende(raw, sprache, l),
    bogenTexte: bogenTexte(sprache, raw.klassenNamen),
    positions: allePositionen,
    aufbauten,
    disziplinen: raw.disziplinen ?? [],
    allDisqs,
    beschriftungen,
    laufzettel,
  }
}
