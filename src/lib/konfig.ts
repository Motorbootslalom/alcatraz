import { computed, type ComputedRef } from 'vue'
import { useStore } from '../state/store'
import { locale, type Locale } from '../i18n'
import { configFor, type Konfig } from '../config/konfig'
import type { AppState, Sprache } from '../types'
import { codesSpracheFuer, laufzettelSpracheFuer, useListenSprache, wkrSpracheAller, wkrSpracheFuer } from './listensprache'

/**
 * Die Konfiguration zum Stand der Veranstaltung: Regelwerk, eigene Aufbauten und Bezeichnung
 * der Bojen-Seiten kommen aus dem Store. Weil `configFor` rein ist, genügt ein `computed` –
 * ein Wechsel des Regelwerks oder ein neuer eigener Aufbau wirkt von selbst überall, ohne
 * dass eine Ansicht etwas neu laden müsste.
 *
 * Die Sprache ist die des Regelwerks (lib/listensprache.ts): für Wertungslisten und die Namen der
 * Listen in den Einstellungen und der WKR-Einteilung. Die Wettkampfrichter-Bögen haben ihre Sprache
 * je Parcours und Liste – siehe {@link useBogenKonfig} –, der Aushang der Codes und die Laufzettel
 * ihre eigene ({@link useCodesKonfig}, {@link useLaufzettelKonfig}).
 *
 * `oberflaeche`: für die Erfassung. Sie ist Bedienung, gedruckt wird dort nichts – ihre
 * Spaltenköpfe stehen wie alles um sie herum in der Sprache der Oberfläche, soweit das
 * Regelwerk sie hat; sonst in der Sprache des Regelwerks (A-17, 28.11.2026: unter UIM englisch,
 * vorher deutsch – config/build.ts wählt). Die Bögen, von denen abgetippt wird, können je Parcours
 * und Liste eine andere Sprache haben; die Spalten sind in jeder dieselben.
 *
 * Die Bezeichnung der Bojen-Seiten gilt immer: Die Erfassung tippt vom Bogen ab und muss
 * dieselben Köpfe zeigen. Die Wertungslisten nennen die Bojen unabhängig davon R und L
 * (lib/ergebnis.ts).
 */
export function useKonfig(optionen: { oberflaeche?: boolean } = {}): ComputedRef<Konfig> {
  const { state } = useStore()
  const { listenLocale } = useListenSprache()
  return computed(() =>
    configFor({
      regelwerk: state.value.regelwerk,
      sprache: optionen.oberflaeche ? locale.value : listenLocale.value,
      beschriftung: state.value.beschriftung,
      eigeneAufbauten: state.value.eigeneAufbauten,
    }),
  )
}

/**
 * Die Konfiguration, mit der der Bogen einer Liste auf einem Parcours (im Parallelslalom: auf
 * einem Racecourse) gezeichnet wird: wie {@link useKonfig}, aber in der Sprache, die dort für
 * diese Liste gewählt ist (jede Sprache des Regelwerks, auch ein Paar „X + English“). Aufbau, Spalten
 * und Kennungen sind in jeder Sprache dieselben – nur die Texte wechseln. `configFor` merkt sich jede
 * Fassung (bis 32, config/konfig.ts MAX_GEMERKT); so viele Sprachen und Paare wählt niemand auf einmal.
 * Reaktiv, wenn in einem `computed` oder in der Vorlage aufgerufen.
 */
export function useBogenKonfig(): (typeId: string, parcoursId: string | undefined) => Konfig {
  const { state } = useStore()
  return (typeId, parcoursId) => konfigIn(state.value, wkrSpracheFuer(state.value, parcoursId, typeId))
}

/**
 * Die Konfiguration der Veranstaltung in einer frei gewählten Sprache der Bögen – für die Beispielansicht der Listen
 * (components/WkrVorschau.vue, Nutzer 29.11.2026: „Die Beispiel WKR Listen sollen auch in den anderen Sprachen angezeigt
 * werden können“). Ob das Regelwerk die Sprache anbietet, prüft der Aufrufer (lib/listensprache.ts bietetAn).
 */
export function useSprachKonfig(): (sprache: Sprache) => Konfig {
  const { state } = useStore()
  return (sprache) => konfigIn(state.value, sprache)
}

/**
 * Wie {@link useBogenKonfig}, für eine Auswahl, die eine Liste über mehrere Parcours
 * zusammenfasst: in der Sprache ihrer Bögen, wenn alle Parcours dieselbe haben, sonst in der
 * des Regelwerks (lib/listensprache.ts `wkrSpracheAller`).
 */
export function useAuswahlKonfig(): (typeId: string, parcoursIds: readonly string[]) => Konfig {
  const { state } = useStore()
  return (typeId, parcoursIds) => konfigIn(state.value, wkrSpracheAller(state.value, parcoursIds, typeId))
}

/**
 * Die Konfiguration des Aushangs der Codes (SP-01, Nutzer 28.11.2026) – im Reiter „Listen“ und in der Druckdatei: wie
 * {@link useKonfig}, aber in der Sprache, die für den Aushang gewählt ist (lib/listensprache.ts codesSpracheFuer: ohne
 * Wahl die des Regelwerks, sonst eine Landessprache allein oder als Paar „X + English“). `sprache` ist die geltende –
 * für die Schreibrichtung des Blatts.
 */
export function useCodesKonfig(): { sprache: ComputedRef<Sprache>; konfig: ComputedRef<Konfig> } {
  const { state } = useStore()
  const sprache = computed(() => codesSpracheFuer(state.value))
  return { sprache, konfig: computed(() => konfigIn(state.value, sprache.value)) }
}

/**
 * Die Konfiguration der Laufzettel (R15-01, Nutzer 29.11.2026) – Manövrieren und Parallelslalom: wie {@link useKonfig},
 * aber in der Sprache der Laufzettel (lib/listensprache.ts laufzettelSpracheFuer: ohne Wahl die der Oberfläche, soweit
 * das Regelwerk sie anbietet, sonst die des Regelwerks; nie ein Paar). Für die Namen der Listen und die Arbeitsschritte
 * auf dem Zettel; welche Bögen es gibt, sagt weiter {@link useKonfig}. `sprache` ist die geltende – für die Texte
 * (i18n texteIn) und die Schreibrichtung des Zettels.
 */
export function useLaufzettelKonfig(): { sprache: ComputedRef<Locale>; konfig: ComputedRef<Konfig> } {
  const { state } = useStore()
  const sprache = computed(() => laufzettelSpracheFuer(state.value, locale.value))
  return { sprache, konfig: computed(() => konfigIn(state.value, sprache.value)) }
}

const konfigIn = (stand: Pick<AppState, 'regelwerk' | 'beschriftung' | 'eigeneAufbauten'>, sprache: Sprache) =>
  configFor({ regelwerk: stand.regelwerk, sprache, beschriftung: stand.beschriftung, eigeneAufbauten: stand.eigeneAufbauten })
