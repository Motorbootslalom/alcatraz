import { computed, type ComputedRef } from 'vue'
import { isLocale, SPRACH_ANNAHMEN, SPRACH_CODES, texteIn, type Locale, type SprachCode } from '../i18n'
import { useStore } from '../state/store'
import { REGELWERK_INFOS, resolveRegelwerkId } from '../config/konfig'
import { bietetSprache, sprachenFuer, teileSprache, type SprachEintrag } from '../config/sprache'
import type { KuerzelNorm } from '../domain/kuerzel'
import type { AppState, CodesSprache, LaufzettelSprache, Sprache } from '../types'

// Die Sprache der gedruckten Listen – an EINER Stelle. Wer die Listensprache braucht, fragt
// hier und nicht `locale`: Die Sprache der Oberfläche gehört zum Gerät, die der Listen zur
// Veranstaltung.
//
// Es gibt zwei Arten von Listen, und für jede eine Antwort:
//
// - Alle Listen außer den Wettkampfrichter-Bögen, dem Aushang der Codes und den Laufzetteln (Starter-,
//   Gewichts-, Vorsteg- und Wertungslisten) stehen in der Sprache des Regelwerks: DM deutsch,
//   UIM englisch. Ein Aushang gehört zur Ausschreibung – er darf nicht davon abhängen, in welcher
//   Sprache gerade jemand das Programm bedient. Die Sprache steht im YAML des Regelwerks
//   (`listenSprache`), nicht hier: `regelwerkSprache`, `listenLocale`.
// - Der Aushang der Codes hat EINE Sprache für die Veranstaltung (`codesSprache` im Stand, Nutzer
//   28.11.2026, SP-01): ohne Wahl die des Regelwerks, sonst eine Landessprache allein oder mit
//   Englisch – er hängt am Steg, wo Fahrer und Wettkampfrichter ihn lesen: `codesSpracheFuer`.
// - Die Laufzettel (R15-01, Nutzer 29.11.2026) stehen ohne Wahl in der Sprache der Oberfläche, soweit das Regelwerk
//   sie anbietet, sonst in der des Regelwerks; wählbar ist jede Einzelsprache des Regelwerks (`laufzettelSprache` im
//   Stand). Sie bleiben bei der Auswertung, werden nicht ausgehängt: `laufzettelSpracheFuer`.
// - Die Wettkampfrichter-Bögen haben ihre Sprache je Parcours und Liste (`wkrSprachen` im
//   Stand, gebaut wie die WKR-Einteilung): Am Steg sitzt, wer da ist – die eine Position braucht
//   den Bogen in der Sprache des Regelwerks, die andere in ihrer Landessprache, eine dritte
//   zweisprachig –, und auf jedem Parcours (im Parallelslalom auf jedem Racecourse) sitzt eine
//   eigene Gruppe (Entscheidung des Nutzers vom 15.11.2026). Ohne Wahl gilt die Sprache des
//   Regelwerks: `wkrSpracheFuer`.
//
// Wählen lässt sich nur, was das Regelwerk anbietet (`sprachen` im YAML, Plan Sprachen 28.11.2026, Scheibe A6):
// `angeboteneSprachen` – seine Einzelsprachen und jedes Paar „X + English“, dessen Teile es hat (A-9); `waehlbar`, wenn
// es mehr als eine ist. Die DM hat ihre Texte nur deutsch, dort bleiben alle Bögen deutsch. Eine gemerkte Wahl bleibt
// im Stand, auch wenn das Regelwerk sie nicht (mehr) anbietet, gilt dann aber nicht – sie gilt wieder, sobald das
// Regelwerk wechselt (SPRACH_ANNAHMEN.wahlNurWennAngeboten). Ebenso die Sprache der Anzeigetafel: `tafelSprachen`
// (SP-06), die Rückfall-Regel in betrieb/sicht.ts anzeigeSprache.

const infoVon = (regelwerk: string) => {
  const id = resolveRegelwerkId(regelwerk)
  return REGELWERK_INFOS.find((r) => r.id === id)
}

/** Die Sprachen im YAML des Regelwerks (`sprachen`); ohne Angabe nur die seiner Listen. */
const sprachenVon = (regelwerk: string): readonly string[] => infoVon(regelwerk)?.sprachen ?? [regelwerkSprache(regelwerk)]

/**
 * Was das Regelwerk für die Wettkampfrichter-Bögen anbietet (Plan Sprachen §2.1): seine Einzelsprachen und jedes Paar
 * „X + English“, dessen beide Teile es hat (A-9), als Einträge von config/sprache.ts SPRACHEN (Kennung, Eigenname,
 * Kürzel) in der Folge der Sprachwahl. Unter der DM nur Deutsch, unter UIM heute Deutsch, English, Deutsch + English.
 */
export function angeboteneSprachen(regelwerk: string): ReadonlyArray<SprachEintrag> {
  return sprachenFuer(sprachenVon(regelwerk))
}

/** Bietet das Regelwerk diese Sprache der Bögen an? Bei einem Paar müssen es beide Teile sein. */
export function bietetAn(regelwerk: string, sprache: Sprache): boolean {
  return bietetSprache(sprachenVon(regelwerk), sprache)
}

/** Lässt sich die Sprache der Bögen wählen – bietet das Regelwerk mehr als eine an? */
export function waehlbar(regelwerk: string): boolean {
  return angeboteneSprachen(regelwerk).length > 1
}

/**
 * Die Sprachen der Anzeigetafel unter einem Regelwerk (SP-06, SPRACH_ANNAHMEN.tafelImmer), in der Folge der Sprachwahl:
 * jede Einzelsprache, die das Regelwerk anbietet, seine Listensprache und die, die die Tafel unter jedem Regelwerk
 * spricht (Englisch) – nur Sprachen mit Katalog, denn die Texte der Tafel kommen aus ihm. Keine Paare. Unter der DM
 * Deutsch und English wie bisher; unter UIM, was es anbietet.
 */
export function tafelSprachen(regelwerk: string): readonly Locale[] {
  const sprachen = sprachenVon(regelwerk)
  const gilt = (s: SprachCode) => sprachen.includes(s) || s === regelwerkSprache(regelwerk) || SPRACH_ANNAHMEN.tafelImmer.includes(s)
  // Folge aus SPRACH_CODES (Sprachwahl), nur mit Katalog (isLocale).
  return SPRACH_CODES.filter(gilt).filter(isLocale)
}

/**
 * Die Wahlen der Sprache des Code-Aushangs unter einem Regelwerk außer „wie das Regelwerk“ (SP-01, Nutzer 28.11.2026:
 * „Also Englisch + Landesprache und nur in Landesprachen.“): je Landessprache L, die das Regelwerk anbietet (jede
 * Einzelsprache außer der zweiten jedes Paars, SPRACH_ANNAHMEN.paareMit – also auch Deutsch), zuerst „L + English“, dann
 * „L“ allein, in der Folge der Sprachwahl; nur was das Regelwerk anbietet und nicht schon seine eigene Sprache ist (die
 * steht als „wie das Regelwerk“ vorn). Unter der DM keine, unter UIM seit Scheibe B1 de+en, de, cs+en, cs, ar+en, ar.
 */
export function codesSprachen(regelwerk: string): Sprache[] {
  const angeboten = angeboteneSprachen(regelwerk).map((s) => s.id)
  const vorgabe = regelwerkSprache(regelwerk)
  const landessprachen = angeboten.filter((s) => teileSprache(s).length === 1 && s !== SPRACH_ANNAHMEN.paareMit)
  return landessprachen
    .flatMap((l): Sprache[] => [`${l}+${SPRACH_ANNAHMEN.paareMit}` as Sprache, l])
    .filter((s) => angeboten.includes(s) && s !== vorgabe)
}

/**
 * Die Sprache des Aushangs der Codes zum Stand (SP-01): die gewählte, wenn das Regelwerk sie anbietet
 * ({@link codesSprachen}), sonst – auch ohne Wahl – die des Regelwerks. Eine gemerkte, nicht angebotene Wahl bleibt im
 * Stand und gilt wieder, sobald das Regelwerk zurückwechselt (SPRACH_ANNAHMEN.wahlNurWennAngeboten).
 */
export function codesSpracheFuer(stand: Pick<AppState, 'regelwerk'> & Partial<{ codesSprache: CodesSprache }>): Sprache {
  const wahl = stand.codesSprache
  return wahl !== undefined && wahl !== 'regelwerk' && codesSprachen(stand.regelwerk).includes(wahl) ? wahl : regelwerkSprache(stand.regelwerk)
}

/**
 * Die Wahlen der Sprache der Laufzettel unter einem Regelwerk außer „wie die Oberfläche“ (R15-01, Nutzer 29.11.2026,
 * SPRACH_ANNAHMEN.laufzettelVorgabe): jede Einzelsprache, die das Regelwerk anbietet – auch seine eigene, damit sich
 * Englisch unter UIM bei anderer Oberfläche wählen lässt –, nur mit Katalog (die Texte des Zettels kommen aus ihm), in der
 * Folge der Sprachwahl. Keine Paare. Unter der DM nur Deutsch, unter UIM alle Sprachen mit Katalog.
 */
export function laufzettelSprachen(regelwerk: string): Locale[] {
  return angeboteneSprachen(regelwerk)
    .map((s) => s.id)
    .filter((s): s is Locale => teileSprache(s).length === 1 && isLocale(s))
}

/**
 * Die Sprache der Laufzettel zum Stand und zur Sprache der Oberfläche (R15-01): die gewählte, wenn das Regelwerk sie
 * anbietet ({@link laufzettelSprachen}); sonst – auch ohne Wahl – die der Oberfläche, wenn es sie anbietet, sonst die
 * des Regelwerks. Eine gemerkte, nicht angebotene Wahl bleibt im Stand und gilt wieder, sobald das Regelwerk
 * zurückwechselt (SPRACH_ANNAHMEN.wahlNurWennAngeboten). Rein: Die Oberfläche kommt als Wert herein.
 */
export function laufzettelSpracheFuer(stand: Pick<AppState, 'regelwerk'> & Partial<{ laufzettelSprache: LaufzettelSprache }>, oberflaeche: Locale): Locale {
  const angeboten = laufzettelSprachen(stand.regelwerk)
  const wahl = stand.laufzettelSprache
  if (wahl !== undefined && wahl !== 'oberflaeche' && (angeboten as readonly string[]).includes(wahl)) return wahl as Locale
  return angeboten.includes(oberflaeche) ? oberflaeche : regelwerkSprache(stand.regelwerk)
}

/** Die Sprache des Regelwerks: die aller Listen außer den Bögen, dem Aushang der Codes und den Laufzetteln, für diese die Vorgabe. */
export function regelwerkSprache(regelwerk: string): Locale {
  return infoVon(regelwerk)?.listenSprache ?? 'de'
}

/**
 * Das Regelwerk, das zu einer Sprache passt (A-21, A-25): das erste, dessen Listen in ihr stehen (Deutsch → DM 2027, das
 * erste in regelwerke.yaml), sonst das erste, das sie anbietet, sonst dasselbe für die Sprachen der Rückfall-Kette
 * (SPRACH_ANNAHMEN.rueckfall: Englisch → UIM). Ohne Vergleich mit einer festen Sprache – eine tschechische Oberfläche
 * bekommt so die UIM. Nutzer: Vorgabe einer neuen Veranstaltung (main.ts) und der Übung (wkr/uebung.ts).
 */
export function regelwerkFuerSprache(sprache: SprachCode, regelwerke: readonly string[] = REGELWERK_INFOS.map((r) => r.id)): string {
  for (const s of [sprache, ...SPRACH_ANNAHMEN.rueckfall]) {
    const r = regelwerke.find((id) => regelwerkSprache(id) === s) ?? regelwerke.find((id) => bietetAn(id, s))
    if (r !== undefined) return r
  }
  return regelwerke[0]
}

/** Die Kürzel der Länder auf den Listen des Regelwerks (domain/kuerzel.ts `KuerzelNorm`). */
export function laenderKuerzelFuer(regelwerk: string): KuerzelNorm {
  return infoVon(regelwerk)?.laenderKuerzel ?? 'iso'
}

type SprachStand = Pick<AppState, 'regelwerk'> & Partial<Pick<AppState, 'wkrSprachen'>>

/** Nur eigene Einträge: „constructor“ o. Ä. als Kennung träfe sonst das Objekt-Urbild. */
const eigen = (objekt: object, schluessel: string) => Object.prototype.hasOwnProperty.call(objekt, schluessel)

/**
 * Die Sprache des Bogens einer Liste auf einem Parcours (im Parallelslalom: auf einem
 * Racecourse, lib/parallelSchluessel.ts `RACECOURSE_PARCOURS`), auch zweisprachig. Ohne
 * Parcours – eine Klasse, die noch auf keinem fährt – gilt die Sprache des Regelwerks.
 */
export function wkrSpracheFuer(stand: SprachStand, parcoursId: string | undefined, typeId: string): Sprache {
  const vorgabe = regelwerkSprache(stand.regelwerk)
  if (!waehlbar(stand.regelwerk) || parcoursId === undefined) return vorgabe
  const wahl = stand.wkrSprachen ?? {}
  const liste = eigen(wahl, parcoursId) ? wahl[parcoursId] : undefined
  const sprache = liste && eigen(liste, typeId) ? liste[typeId] : undefined
  // Eine gemerkte Sprache, die das Regelwerk nicht (mehr) anbietet, gilt nicht – sie bleibt aber im Stand
  // (SPRACH_ANNAHMEN.wahlNurWennAngeboten).
  return sprache !== undefined && bietetAn(stand.regelwerk, sprache) ? sprache : vorgabe
}

/**
 * Die Sprache einer Liste über mehrere Parcours, für eine Auswahl, die sie zusammenfasst (z. B.
 * „Liste“ unter „Listen“): die ihrer Bögen, wenn alle Parcours dieselbe haben – sonst die des
 * Regelwerks, denn jede einzelne nannte nur einen Teil der Bögen richtig.
 */
export function wkrSpracheAller(stand: SprachStand, parcoursIds: readonly string[], typeId: string): Sprache {
  const sprachen = new Set(parcoursIds.map((p) => wkrSpracheFuer(stand, p, typeId)))
  return sprachen.size === 1 ? [...sprachen][0] : regelwerkSprache(stand.regelwerk)
}

/**
 * Die geltende Listensprache zum Stand der Veranstaltung, reaktiv. `t`, `tn`, `formatDate`
 * und `formatDateTime` sind die Funktionen aus src/i18n, an `listenLocale` gebunden: für
 * alles, was auf dem Blatt steht. Bedienelemente bleiben bei den Funktionen der Oberfläche.
 */
export function useListenSprache() {
  const { state } = useStore()
  /** Lässt sich die Sprache der Bögen wählen? */
  const wahl = computed(() => waehlbar(state.value.regelwerk))
  const listenLocale: ComputedRef<Locale> = computed(() => regelwerkSprache(state.value.regelwerk))
  /** Die Kürzel der Länder auf den Listen: wie die Sprache eine Angabe des Regelwerks (UIM: IOC, Regel 209). */
  const kuerzelNorm: ComputedRef<KuerzelNorm> = computed(() => laenderKuerzelFuer(state.value.regelwerk))
  /** Die Sprache des Bogens einer Liste auf einem Parcours – reaktiv, wenn in `computed` oder Vorlage gelesen. */
  const wkrSprache = (parcoursId: string | undefined, typeId: string): Sprache => wkrSpracheFuer(state.value, parcoursId, typeId)
  return { waehlbar: wahl, listenLocale, kuerzelNorm, wkrSprache, ...texteIn(() => listenLocale.value) }
}
