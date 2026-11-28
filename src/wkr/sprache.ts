import type { ClassId, Sprache } from '../types'
import { configFor, resolveRegelwerkId, type Konfig } from '../config/konfig'
import { bietetSprache, hauptSprache, parcoursNameIn, type BogenTexte } from '../config/sprache'
import { isLocale, LOCALES, RUECKFALL_SPRACHE, type Locale } from '../i18n/kern'
import type { SprachCode } from '../i18n/sprachen'
import { laufVonPunkt } from '../betrieb/folge'
import { zerlegeLauf } from '../lib/eingaben'
import { zerlegeAttempt } from '../lib/parallelSchluessel'
import { OHNE_PUNKT } from './abschluss'
import { istTischListe, liesListe } from './liste'
import { maskenJeKlasse, punktTitelAus, startTitelAus, type ListenSicht, type ListenStart, type MaskenFeld } from './sicht'

// Die WKR-Maske in jeder Sprache des Regelwerks (Plan Sprachen 28.11.2026, docs/plan-sprachen.md §3.2 „Weg B“,
// Scheibe A7; WKR_ANNAHMEN SG1–SG6, SPRACH_ANNAHMEN.maskeAufDemGeraet A-16). Die Übersetzung entsteht auf dem Gerät:
// Die Sicht der Liste trägt nur ihre eigene Sprache (Masken in einer, aus „X+en“ X) und dazu Regelwerk, Beschriftung
// und „eigener Aufbau“ (`rw`, `bs`, `eigen`). Mit jeder weiteren Sprache auf der Leitung passte die Sicht nicht mehr in
// eine Nachricht (bis 43 % der Sicht waren schon die eine zweite Sprache, Plan §3.1).
//
// Rein, ohne Vue und ohne Speicher. Warum es sicher ist: Struktur, Codes, Punkte, `max`, `danach`, Buchstaben und
// Kennungen kommen immer vom Host – ersetzt werden nur Texte, zugeordnet nach Kennung bzw. Code. Ein Titel (Liste,
// Bereich, Punkt, Start, Klasse) und ein Spalten- oder Bojenkopf wechseln nur, wenn die Sprache der Liste sie genau so
// geschrieben hätte; was nicht trifft – eine andere Programmfassung, ein Eigenname, ein unbekanntes Regelwerk oder
// Beschriftungsschema –, behält den Text der Liste. Schlimmstenfalls steht also ein Text in der Sprache der Liste, nie
// ein falscher.

/**
 * Die Sprache der Maske auf dem Gerät (SG2): die Wahl unter „Mehr“, sonst die der Liste – aus „X+en“ X –, solange
 * keine Sicht da ist die der Geräte-Oberfläche (`geraet`). Kennt dieses Programm die Sprache der Liste nicht (kein
 * Katalog, Host neuer), die Rückfall-Sprache (A-6) – die Bedientexte stehen dann ohnehin in ihr.
 */
export function maskenSprache(sicht: Pick<ListenSicht, 'sprache'> | null, wahl: Locale | undefined, geraet: Locale): Locale {
  if (wahl) return wahl
  if (!sicht) return geraet
  const haupt = hauptSprache(sicht.sprache)
  return isLocale(haupt) ? haupt : RUECKFALL_SPRACHE
}

/**
 * Die Sprachen des Regelwerks der Sicht – `null`, wenn dieses Programm das Regelwerk nicht kennt (Host neuer): Dann
 * wird nichts übersetzt, configFor fiele sonst still auf das erste Regelwerk zurück.
 */
function regelwerkSprachen(rw: string): readonly string[] | null {
  return typeof rw === 'string' && resolveRegelwerkId(rw) === rw ? configFor({ regelwerk: rw }).getRegelwerk().sprachen : null
}

/**
 * In welchen Sprachen (mit Katalog) das Gerät die Maske dieser Sicht zeigen kann (SG1, SG6): die der Maske selbst und
 * jede, die das Regelwerk anbietet. In jeder anderen wechseln nur die Bedientexte, Codes und Titel bleiben in der
 * Sprache der Liste – „Mehr → Sprache“ sagt das (WkrMehr `nur-bedientexte`).
 */
export function uebersetzbareSprachen(sicht: Pick<ListenSicht, 'sprache' | 'rw'>): Locale[] {
  const angeboten = regelwerkSprachen(sicht.rw)
  const haupt = hauptSprache(sicht.sprache)
  return LOCALES.map((l) => l.id).filter((id) => id === haupt || (angeboten !== null && bietetSprache(angeboten, id)))
}

/**
 * Wechseln in `wahl` nur Codes, Disq.-Texte und Titel, während Name der Liste, Spalten- und Bojenköpfe in der Sprache
 * der Liste bleiben? So bei einer Liste aus einem eigenen Aufbau (SG3), den das Gerät nicht kennt – „Mehr → Sprache“
 * sagt das (WkrMehr `eigene-koepfe`), damit die gemischte Maske nicht wie ein Fehler aussieht (Prüfbefund 28.11.2026:
 * vor Weg B übersetzte der Host auch diese Köpfe über `andere`). Nicht für die Sprache der Liste und nicht für eine,
 * die das Regelwerk gar nicht übersetzt (dort gilt der Satz `nur-bedientexte`).
 */
export function koepfeBleiben(sicht: Pick<ListenSicht, 'sprache' | 'rw' | 'eigen'>, wahl: Locale): boolean {
  return sicht.eigen === true && wahl !== hauptSprache(sicht.sprache) && uebersetzbareSprachen(sicht).includes(wahl)
}

/** Eine übersetzte Sicht und der Titel eines Starts der Schlange des Geräts (dieselbe Regel wie in der Sicht). */
interface Uebersetzung {
  sicht: ListenSicht
  startTitel(start: Pick<ListenStart, 'titel' | 'lauf'>): string
}

/**
 * Je Sicht und Sprache einmal gerechnet (Plan §3.2: „je Sicht und Sprache zwischengespeichert“): Mehrere Teile der
 * Maske fragen dieselbe Sicht, und eine neue Sicht ist ein neues Objekt – alte fallen mit ihr weg (WeakMap).
 */
const GEMERKT = new WeakMap<ListenSicht, Map<SprachCode, Uebersetzung | null>>()

function uebersetzung(sicht: ListenSicht, wahl: SprachCode): Uebersetzung | null {
  let jeSprache = GEMERKT.get(sicht)
  if (!jeSprache) GEMERKT.set(sicht, (jeSprache = new Map()))
  if (!jeSprache.has(wahl)) jeSprache.set(wahl, baue(sicht, wahl))
  return jeSprache.get(wahl) ?? null
}

/**
 * Die Sicht in der Sprache `wahl` (SG1). Ist `wahl` schon die Sprache der Maske oder bietet das Regelwerk sie nicht an,
 * kommt dieselbe Sicht zurück (gleiche Referenz). Sonst eine Kopie, in der nur Texte stehen, die `wahl` spricht; ihre
 * `sprache` ist dann `wahl`.
 */
export function sichtInSprache(sicht: ListenSicht, wahl: SprachCode): ListenSicht {
  return uebersetzung(sicht, wahl)?.sicht ?? sicht
}

/**
 * Starts der Schlange des Geräts (geraete/erfassen.ts, aus der Sicht der Liste abgeleitet) mit ihren Titeln in `wahl` –
 * nach derselben Regel wie die Sicht. Ändert sich nichts, kommt dasselbe Feld zurück.
 */
export function startsInSprache<T extends Pick<ListenStart, 'titel' | 'lauf'>>(starts: readonly T[], sicht: ListenSicht | null, wahl: SprachCode): readonly T[] {
  const u = sicht ? uebersetzung(sicht, wahl) : null
  if (!u) return starts
  let anders = false
  const out = starts.map((s) => {
    const titel = u.startTitel(s)
    if (titel === s.titel) return s
    anders = true
    return { ...s, titel }
  })
  return anders ? out : starts
}

/** Code → Text der Fehlerkataloge und der Disq.-Buchstaben des Regelwerks (für eigene Aufbauten, SG3). */
function regelwerksTexte(k: Konfig): { katalog: ReadonlyMap<string, string>; disq: ReadonlyMap<string, string> } {
  return {
    katalog: new Map(k.getLegende().gruppen.flatMap((g) => g.rows.map((r) => [r.code, r.text] as const))),
    disq: new Map(k.getAllDisqs().map((d) => [d.code, d.text] as const)),
  }
}

function baue(sicht: ListenSicht, wahl: SprachCode): Uebersetzung | null {
  if (wahl === hauptSprache(sicht.sprache)) return null
  const angeboten = regelwerkSprachen(sicht.rw)
  if (!angeboten || !bietetSprache(angeboten, wahl)) return null
  const konfigIn = (sprache?: Sprache) => configFor({ regelwerk: sicht.rw, beschriftung: sicht.bs, ...(sprache ? { sprache } : {}) })
  // Welche Klasse die Liste hat, entscheidet die Konfiguration ohne Sprache – wie am Host, nur ohne eigene Aufbauten.
  const struktur = konfigIn()
  const von = konfigIn(sicht.sprache)
  const nach = konfigIn(wahl)
  const vt = von.getBogenTexte()
  const nt = nach.getBogenTexte()
  // Die Masken stehen in EINER Sprache (bei „X+en“ in X, SG2), der Kopf in der Sprache der Liste – je ihre Probe.
  const vmt = konfigIn(hauptSprache(sicht.sprache)).getBogenTexte()
  /** Der Text in `wahl`, wenn ihn die Sprache der Liste genau so baute (SG4) – sonst `null` (er bleibt). */
  const treffer = (text: string, bau: (t: BogenTexte) => string, quelle: BogenTexte = vt): string | null => (bau(quelle) === text ? bau(nt) : null)

  const liste = liesListe(sicht.liste)
  const bekannt = liste !== null && !sicht.eigen && struktur.getPositions().some((p) => p.typeId === liste.typeId)
  // Ein Beschriftungsschema, das dieses Programm nicht kennt (Host neuer), ersetzte configFor still durch die Vorgabe –
  // die Köpfe hießen dann „H R“ statt „H A“ (Prüfbefund 28.11.2026). Dann bleiben Spalten- und Bojenköpfe, wie sie sind.
  const bsBekannt = typeof sicht.bs === 'string' && struktur.getBeschriftungen().some((b) => b.id === sicht.bs)

  // Titel der Liste: nur mitgelieferte (einen eigenen Aufbau kennt das Gerät nicht, SG3).
  const titel = bekannt && von.getSheetDef(liste.typeId).title === sicht.titel ? nach.getSheetDef(liste.typeId).title : sicht.titel
  const bereich = !liste
    ? sicht.bereich
    : istTischListe(liste)
      ? (treffer(sicht.bereich, (t) => t.tisch) ?? sicht.bereich)
      : liste.racecourse !== null
        ? (treffer(sicht.bereich, (t) => t.racecourse(liste.racecourse!)) ?? sicht.bereich)
        : parcoursNameIn(sicht.bereich, sicht.sprache, wahl)

  /** Punkt: am Tisch „Alle Starter“, eine Runde, ein Lauf – mit „Versuche nacheinander“ die Läufe 1 bis m (wkr/sicht.ts). */
  const punktTitel = (p: NonNullable<ListenSicht['punkt']>): string => {
    const n = p.id === OHNE_PUNKT ? undefined : laufVonPunkt(p.id)
    const einer = treffer(p.titel, (t) => punktTitelAus(p.id, n === undefined ? [] : [n], t))
    if (einer !== null || n === undefined) return einer ?? p.titel
    // Der Titel wird mit jedem Lauf länger – spätestens, wenn er länger ist als der gesuchte, gibt es keinen Treffer.
    for (let m = 2; ; m++) {
      const laeufe = Array.from({ length: m }, (_, i) => i + 1)
      const q = punktTitelAus(p.id, laeufe, vt)
      if (q === p.titel) return punktTitelAus(p.id, laeufe, nt)
      if (q.length > p.titel.length) return p.titel
    }
  }

  /** Start: aus seinem Lauf-Schlüssel – `parallel:<runde>/<attempt>` bzw. `<disziplin>/<lauf>`. */
  const startTitel = (s: Pick<ListenStart, 'titel' | 'lauf'>): string => {
    const attempt = zerlegeAttempt(s.lauf)
    if (attempt) return treffer(s.titel, (t) => startTitelAus({ runde: attempt.runde, attempt: attempt.attempt }, t)) ?? s.titel
    const n = zerlegeLauf(s.lauf).lauf
    return Number.isInteger(n) && n > 0 ? (treffer(s.titel, (t) => startTitelAus({ lauf: n }, t)) ?? s.titel) : s.titel
  }
  const startIn = <T extends ListenStart>(s: T): T => {
    const t = startTitel(s)
    return t === s.titel ? s : { ...s, titel: t }
  }

  // Masken: dieselben wie am Host, in `wahl` gebaut, Texte nach Kennung bzw. Code übernommen (X bauen sie überall mit –
  // es zählt nur der Text; welche Buchstaben gelten, sagt die Sicht). Spalten- und Bojenköpfe dazu einmal in der Sprache
  // der Maske gebaut (`quelle`): Ein Kopf wechselt nur, wenn die Liste ihn GENAU so schrieb (SG4 wie die Titel) – eine
  // andere Programmfassung der Positionen behält so ihren Text, statt einen fremden zu bekommen (Prüfbefund 28.11.2026).
  const klassenIds = Object.keys(sicht.klassen) as ClassId[]
  const koepfe = bekannt && bsBekannt
  const ziel = koepfe ? maskenJeKlasse(struktur, nach, liste.typeId, klassenIds, true) : null
  const quelle = koepfe ? maskenJeKlasse(struktur, konfigIn(hauptSprache(sicht.sprache)), liste.typeId, klassenIds, true) : null
  const rw = regelwerksTexte(nach)
  const feldIn = (f: MaskenFeld, z: MaskenFeld | undefined, q: MaskenFeld | undefined): MaskenFeld => {
    const text = (art: 'katalog' | 'disq', code: string, vorher: string) => z?.[art]?.find((e) => e.code === code)?.text ?? rw[art].get(code) ?? vorher
    const out: MaskenFeld = { ...f }
    // Spalten- und Bojenköpfe nur aus einer bekannten Liste (SG3) – Codes und Buchstaben hängen am Regelwerk.
    if (z && q && q.label === f.label) out.label = z.label
    if (f.katalog) out.katalog = f.katalog.map((e) => ({ ...e, text: text('katalog', e.code, e.text) }))
    if (f.disq) out.disq = f.disq.map((d) => ({ ...d, text: text('disq', d.code, d.text) }))
    if (f.boje && z?.boje && q?.boje) {
      const titel = q.boje.titel === f.boje.titel ? z.boje.titel : f.boje.titel
      const unter = q.boje.unter === f.boje.unter ? z.boje.unter : f.boje.unter
      if (titel !== f.boje.titel || unter !== f.boje.unter) out.boje = { ...f.boje, titel, unter }
    }
    return out
  }
  const klassen: ListenSicht['klassen'] = {}
  for (const k of klassenIds) {
    const v = sicht.klassen[k]
    if (!v) continue
    const zielFelder = new Map((ziel?.[k]?.felder ?? []).map((f) => [f.kennung, f]))
    const quellFelder = new Map((quelle?.[k]?.felder ?? []).map((f) => [f.kennung, f]))
    klassen[k] = {
      ...v,
      titel: treffer(v.titel, (t) => t.klasse(k), vmt) ?? v.titel,
      felder: v.felder ? v.felder.map((f) => feldIn(f, zielFelder.get(f.kennung), quellFelder.get(f.kennung))) : null,
    }
  }

  const uebersetzt: ListenSicht = {
    ...sicht,
    titel,
    bereich,
    sprache: wahl,
    punkt: sicht.punkt ? { id: sicht.punkt.id, titel: punktTitel(sicht.punkt) } : null,
    schlange: sicht.schlange.map(startIn),
    danach: sicht.danach.map(startIn),
    klassen,
  }
  return { sicht: uebersetzt, startTitel }
}
