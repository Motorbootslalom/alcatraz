import { computed, inject, provide, type ComputedRef, type InjectionKey } from 'vue'
import { dezimalzeichen, richtungVon, tIn, tnIn, wertImText, type Locale, type MessageKey, type Schreibrichtung } from '../../i18n'
import { istNichtGestartet, zeitDeutung, zeitUhr, type MaskenAufbau } from '../../wkr/maske'
import type { KeineZeitGrund } from '../../types'
import type { ZeilenStufe } from '../../geraete/erfassen'

/**
 * Texte der WKR-Maske auf dem Handy (W3.3, Plan docs/plan-wkr-w3.md §5, 21.11.2026). Die Maske spricht die Sprache
 * der Liste (F13, G9: `de+en` → `de`), nicht die der Geräte-Oberfläche – deshalb tIn mit der Sprache, die WkrGeraet
 * bereitstellt (provide/inject), nie t(). Dazu die kleinen Formate, die mehrere Teile brauchen (Stufenzeichen,
 * Zellwerte als Text).
 */

type Params = Record<string, string | number>

export interface WkrText {
  sprache: ComputedRef<Locale>
  /**
   * Dezimalzeichen der Liste (i18n `dezimalzeichen`, A-5): Zeit-Taste, Uhr, „Zuletzt“ (Gewichte über domain/gewicht.ts
   * gewichtText mit `sprache`, dasselbe Zeichen). Gespeichert wird immer mit Komma (ZT2). Hier, damit kein Teil der
   * Maske eigens zwischen Sprachen unterscheidet.
   */
  dezimal: ComputedRef<',' | '.'>
  /**
   * Schreibrichtung der Maskensprache (Scheibe A9, RTL1) – für Texte, die in einem Teil stehen, der selbst nie gespiegelt
   * wird (Bojen nach Blick, Zeichnung, Tabelle: RTL2), damit sie dort wieder in ihrer Richtung stehen.
   */
  richtung: ComputedRef<Schreibrichtung>
  w(key: MessageKey, params?: Params): string
  wn(key: MessageKey, n: number, params?: Params): string
}

const WKR_TEXT: InjectionKey<WkrText> = Symbol('wkr-text')

function textFuer(sprache: ComputedRef<Locale>): WkrText {
  return {
    sprache,
    dezimal: computed(() => dezimalzeichen(sprache.value)),
    richtung: computed(() => richtungVon(sprache.value)),
    w: (key, params) => tIn(sprache.value, key, params),
    wn: (key, n, params) => tnIn(sprache.value, key, n, params),
  }
}

/** In WkrGeraet: die Sprache der Maske für alle Teile darunter. */
export function stelleWkrText(sprache: ComputedRef<Locale>): WkrText {
  const text = textFuer(sprache)
  provide(WKR_TEXT, text)
  return text
}

/** In jedem Teil der Maske; ohne WkrGeraet darüber (Tests einzelner Teile) deutsch. */
export function useWkrText(): WkrText {
  return inject(WKR_TEXT, () => textFuer(computed<Locale>(() => 'de')), true)
}

/** Stufe einer eigenen Zeile als Zeichen – nie nur Farbe (§5.2): ✓ übernommen, ↑ unterwegs, ! Rückfrage, ✗ abgelehnt, V Vorschlag. */
export function stufeZeichen(s: ZeilenStufe): string {
  switch (s.stufe) {
    case 'uebernommen':
      return '✓'
    case 'unterwegs':
      return '↑'
    case 'rueckfrage':
      return '!'
    case 'abgelehnt':
      return '✗'
    case 'vorschlag':
      return 'V'
  }
}

/**
 * Zellwerte einer Zeile als kurzer Text für Rückfragen und „Zuletzt“: „Einfahrt Tor 5: 1, 2x20 · Disq.: A“; leere
 * Felder fallen weg, ganz leer = `leer` („fehlerfrei“). Ohne Aufbau (Klasse unbekannt) nur die Werte.
 * Bojen (W4.2, 21.11.2026, P14): Kopf wie auf dem Bogen – „Tor 1 H L: 5 · Tor 5 H R: 10“, die 2. Durchfahrt mit
 * Kurzvermerk, eine Boje ohne Unterspalte (Speedboje) nur mit dem Titel. Reihenfolge der Maske (Fahrtfolge, dann
 * Disq., Bemerkung) – nicht die der Zellen: „alt → neu“ einer Korrektur soll dieselbe Folge zeigen.
 * Zeit (W5.4, 22.11.2026): „Zeit 1: 1:23,45“ (die Uhr, wie die Maske sie zeigt) und „Zeit 2: keine Zeit“ aus `keineZeit`.
 * „Nicht gestartet“ (24.11.2026, NG1): Ein X allein heißt „nicht gestartet (Disq. X)“ – so, wie „Mehr“ es nannte
 * (vorher stand dort „⊘ nicht vorbeigekommen“ statt der Zellen).
 */
export function zellenText(
  zellen: Readonly<Record<string, string>>,
  aufbau: MaskenAufbau | null,
  t: WkrText,
  leer: string,
  keineZeit: Readonly<Record<string, KeineZeitGrund>> = {},
): string {
  if (istNichtGestartet(zellen)) return t.w('wkr.geraet.nichtGestartet.text')
  const teile: string[] = []
  const titel = new Map<string, string>()
  for (const a of aufbau?.abschnitte ?? []) {
    if (a.art === 'katalog') titel.set(a.teil.feld, a.teil.titel.replace(/:\s*$/, ''))
    else {
      const kopf = [a.halt.titel, a.halt.durchfahrt ? t.w('wkr.geraet.bojen.durchfahrtKurz') : ''].filter(Boolean).join(' ')
      for (const b of a.halt.bojen) titel.set(b.feld, [kopf, b.unter].filter(Boolean).join(' '))
    }
  }
  for (const m of aufbau?.teile ?? []) if (!titel.has(m.feld)) titel.set(m.feld, m.titel.replace(/:\s*$/, ''))
  const zeitFelder = new Set((aufbau?.zeiten ?? []).map((z) => z.feld))
  for (const z of aufbau?.zeiten ?? []) titel.set(z.feld, z.titel.replace(/:\s*$/, ''))
  if (aufbau?.disq && !titel.has(aufbau.disq.feld)) titel.set(aufbau.disq.feld, t.w('wkr.geraet.disq'))
  if (aufbau?.bemerkung) titel.set(aufbau.bemerkung, t.w('wkr.geraet.bemerkung'))
  const folge = [...new Set([...titel.keys(), ...Object.keys(zellen)])]
  const komma = t.dezimal.value
  for (const feld of [...folge, ...Object.keys(keineZeit).filter((f) => !folge.includes(f))]) {
    const name = titel.get(feld)
    if (keineZeit[feld] && !zellen[feld]) {
      teile.push(`${name ?? feld}: ${t.w('wkr.geraet.keineZeit.kurz')}`)
      continue
    }
    const roh = zellen[feld]
    if (!roh) continue
    const c = zeitFelder.has(feld) ? zeitDeutung(roh) : null
    // Codes und Zeiten von rechts nach links isoliert (RTL9): „5, J, D“ bleibt, wie es auf dem Bogen steht.
    const wert = wertImText(t.sprache.value, c !== null ? zeitUhr(c, komma) : roh)
    teile.push(name ? `${name}: ${feld === aufbau?.bemerkung ? `„${wert}“` : wert}` : wert)
  }
  return teile.length > 0 ? teile.join(' · ') : leer
}

/** Eine gesendete Zeile in der Maske „Tabelle“ (W5.5, TB5): aus „Zuletzt“, Zellen aus dem eigenen Stand. */
export interface TabellenGesendet {
  z: number
  sn: string
  zellen: Readonly<Record<string, string>>
  stufe: ZeilenStufe
  /** „Keine Zeit“ je Feld (W5.4). */
  kz?: Readonly<Record<string, string>>
}
