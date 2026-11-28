import { computed, type ComputedRef } from 'vue'
import { isLocale, SPRACH_ANNAHMEN, SPRACH_CODES, texteIn, type Locale, type SprachCode } from '../i18n'
import { useStore } from '../state/store'
import { REGELWERK_INFOS, resolveRegelwerkId } from '../config/konfig'
import { bietetSprache, sprachenFuer, type SprachEintrag } from '../config/sprache'
import type { KuerzelNorm } from '../domain/kuerzel'
import type { AppState, Sprache } from '../types'

// Die Sprache der gedruckten Listen – an EINER Stelle. Wer die Listensprache braucht, fragt
// hier und nicht `locale`: Die Sprache der Oberfläche gehört zum Gerät, die der Listen zur
// Veranstaltung.
//
// Es gibt zwei Arten von Listen, und für jede eine Antwort:
//
// - Alle Listen außer den Wettkampfrichter-Bögen (Starter-, Gewichts-, Vorsteg- und
//   Wertungslisten, Laufzettel, Aushang der Codes) stehen in der Sprache des Regelwerks:
//   DM deutsch, UIM englisch. Der Aushang gehört zur Ausschreibung – er darf nicht davon
//   abhängen, in welcher Sprache gerade jemand das Programm bedient. Die Sprache steht im
//   YAML des Regelwerks (`listenSprache`), nicht hier: `regelwerkSprache`, `listenLocale`.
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

/** Die Sprache des Regelwerks: die aller Listen außer den Bögen, für diese die Vorgabe. */
export function regelwerkSprache(regelwerk: string): Locale {
  return infoVon(regelwerk)?.listenSprache ?? 'de'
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
