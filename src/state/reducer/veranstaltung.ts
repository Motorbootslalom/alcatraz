// Veranstaltung: leerer Stand (emptyState), Name, Jahr, Datum, Läufe, Art, Herkunft, Kennung; Stand laden und zurücksetzen.

import type { AppState, EventKind, OriginMode } from '../../types'
import { SCHEMA_VERSION } from '../../types'
import { POKAL_LEER } from '../../config/pokal'
import { DEFAULT_AUFBAU, DEFAULT_BESCHRIFTUNG, DEFAULT_REGELWERK, regelwerkOf } from '../../config/catalog'
import { istKennung } from '../../lib/qr'
import { WKR_LEERZEILEN_CLUB, WKR_LEERZEILEN_SEITE_VORGABE, WKR_LEERZEILEN_VORGABE } from './listen'
import { ERGEBNIS_LISTEN_VORGABE } from './wertung'
import { LOGO_HOEHE_VORGABE_MM } from '../../lib/logo'
import { anzeigeVorgabe, betriebLeer } from './betrieb'
import { laeufeNachRegel } from './regelwerk'
import { wkrLeer } from './wkr'
import { istTag, verschiebeJahre } from '../../lib/datum'
import { AUSGLEICH_STUFE_VORGABE } from '../../domain/gewicht'
import { SPRACH_ANNAHMEN } from '../../i18n/sprachen'

export type VeranstaltungAenderung =
  | { type: 'SET_EVENT'; patch: Partial<Pick<AppState, 'eventName' | 'eventJahr' | 'laufCount'>> }
  /**
   * Datum der Veranstaltung (erster Wettkampftag, JJJJ-MM-TT); '' nimmt es weg. Ein Tag, den es nicht
   * gibt, ändert nichts (24.11.2026; für die Warnung zur Starterlaubnis nach Geburtstag).
   */
  | { type: 'SET_EVENT_DATUM'; datum: string }
  | { type: 'SET_EVENT_KIND'; eventKind: EventKind }
  | { type: 'SET_ORIGIN_MODE'; originMode: OriginMode }
  | { type: 'LOAD_STATE'; state: AppState }
  /** `kennung`: die Kennung der neuen Veranstaltung (lib/qr.ts) – eine andere als bisher. */
  | { type: 'RESET_ALL'; kennung?: string; regelwerk?: string }
  /**
   * Der Veranstaltung ihre Kennung für die QR-Codes geben. Wirkt nur, solange sie keine hat:
   * Gedruckte Bögen tragen die Kennung, sie darf sich danach nicht mehr ändern.
   */
  | { type: 'SET_KENNUNG'; kennung: string }

/**
 * Das Jahr der Veranstaltung setzen. Beispielstarter (Starter.beispiel) wandern um dieselbe Zahl Jahre mit, damit sie zu
 * ihrer Klasse passen (Nutzer 30.11.2026: „Wichtig ist auch, dass die Beispieldaten dann auch zum ausgewählten Jahrgang
 * passt.“); echte Starter bleiben – passt ihr Jahrgang nicht mehr, sagt es der Reiter „Starter“. Rein.
 */
function mitJahr(state: AppState, jahr: number): AppState {
  if (!Number.isInteger(jahr) || jahr === state.eventJahr) return jahr === state.eventJahr ? state : { ...state }
  const um = jahr - state.eventJahr
  const starters = state.starters.some((s) => s.beispiel) ? state.starters.map((s) => (s.beispiel ? { ...s, geburtsdatum: verschiebeJahre(s.geburtsdatum, um) } : s)) : state.starters
  return { ...state, eventJahr: jahr, starters }
}

/**
 * Zustand einer frisch angelegten Veranstaltung im Regelwerk `regelwerk` (unbekannt oder fehlend: die Vorgabe aus
 * regelwerke.yaml). Welches eine neue Veranstaltung bekommt, folgt der Oberflächensprache (A-25, Nutzer 29.11.2026):
 * Der Store fragt main.ts beim ersten Start und bei RESET_ALL – der Reducer kennt die Sprache nicht.
 */
export function emptyState(regelwerkWahl?: string): AppState {
  const regelwerk = regelwerkOf(regelwerkWahl ?? DEFAULT_REGELWERK).id
  return {
    schemaVersion: SCHEMA_VERSION,
    eventName: '',
    eventJahr: 2026,
    // Kein Datum: Die Warnung zum Geburtstag prüft dann nur den Jahrgang (24.11.2026).
    eventDatum: '',
    eventKind: 'meisterschaft',
    startNrMode: 'klasse',
    regelwerk,
    aufbau: DEFAULT_AUFBAU,
    eigeneAufbauten: [],
    laufCount: 3,
    versucheNacheinander: regelwerkOf(regelwerk).versucheNacheinander === true,
    einteilung: {},
    boote: {},
    coPiloten: {},
    // Ausgleich der Co-Piloten je Klasse – so steht es im DM-Reglement C3 (R11-07, 26.11.2026).
    coPilotAusgleich: 'klasse',
    wkrLeerzeilen: WKR_LEERZEILEN_VORGABE,
    wkrLeerzeilenKlasse: {},
    wkrLeerzeilenSeite: WKR_LEERZEILEN_SEITE_VORGABE,
    wkrRueckseite: false,
    eingaben: {},
    abgemeldet: [],
    abgemeldetBis: {},
    streichlaeufe: 'auto',
    wkrClubGemeinsam: true,
    wkrGemeinsamFolge: 'getrennt',
    // Meisterschaft: je Klasse ein Bogen, bis gemeinsame Bögen gewählt sind (R11-03, 26.11.2026).
    wkrMeisterschaftGemeinsam: 'aus',
    ergebnisListen: ERGEBNIS_LISTEN_VORGABE,
    kennung: '',
    listenStand: {},
    beispielStarter: false,
    wkrZeilenJeSeite: 0,
    wkrTeilenAb: 0,
    beschriftung: DEFAULT_BESCHRIFTUNG,
    wkrSprachen: {},
    // Der Aushang der Codes in der Sprache des Regelwerks, wie bis zum 28.11.2026 (SP-01).
    codesSprache: SPRACH_ANNAHMEN.codesAushangVorgabe,
    tor5MitParcours: false,
    zusatzListen: {},
    laufzettelLayout: 'seite',
    // Die Laufzettel in der Sprache der Oberfläche, soweit das Regelwerk sie anbietet (R15-01, 29.11.2026).
    laufzettelSprache: SPRACH_ANNAHMEN.laufzettelVorgabe,
    pokal: POKAL_LEER,
    nichtWerten: {},
    dolphinPraefix: 'E',
    // Startnummern-Bereiche: die Vorgabe des Regelwerks (beim Lesen aufgelöst), keine fehlenden Westen (19.11.2026).
    startNrBereiche: {},
    fehlendeStartNr: [],
    parallelZebra: true,
    // Anfangs keine Logos, unter jedem Regelwerk (Entscheidung des Nutzers vom 16.11.2026).
    logos: { links: null, rechts: null },
    logoHoeheMm: LOGO_HOEHE_VORGABE_MM,
    // Betrieb am Wettkampftag: noch nichts begonnen; die Anzeigetafel mit ihren Vorgaben (16.11.2026).
    betrieb: betriebLeer(),
    anzeige: anzeigeVorgabe(),
    // Gerätebetrieb (E6): die Vorgabe des Programms (geraete/themen.ts NTFY_VORGABE); verbunden wird erst, wenn
    // jemand den Raum bewusst öffnet (Betrieb → Geräte).
    geraeteServer: '',
    // Digitale WKR-Erfassung (W1, 21.11.2026): keine Liste digital, nichts offen.
    wkr: wkrLeer(),
    sollgewicht: {},
    // Abstufung des Ausgleichsgewichts (24.11.2026): ganze kg wie vor der Einstellung.
    ausgleichStufe: AUSGLEICH_STUFE_VORGABE,
    verzahnungLocked: false,
    showBirthdate: true,
    listOrigin: 'lang',
    originShort: {},
    originMode: 'verein',
    starters: [],
    parcoursList: [
      { id: 'par_1', name: 'Parcours 1', classIds: ['E', '1', '2', '3'], wechselFaktor: 2 },
      { id: 'par_2', name: 'Parcours 2', classIds: ['4', '5', '6', '7'], wechselFaktor: 2 },
    ],
    boats: { klein: 2, gross: 2 },
    class4Small: false,
    parallelOrderByStartNr: false,
    parallelStreng: true,
    parallelPlaene: {},
    parallelGedruckt: {},
    runningNumbers: { enabled: false, source: 'manoever', start: 1, skipText: '' },
    // Läufe und Streichläufe wie nach der Wahl des Regelwerks (UIM 2/1, Regel 960) – sonst die Werte oben.
    ...laeufeNachRegel(regelwerk),
  }
}

export function wendeVeranstaltungAn(state: AppState, action: VeranstaltungAenderung): AppState {
  switch (action.type) {
    case 'SET_EVENT': {
      const { eventJahr, ...rest } = action.patch
      const next = { ...state, ...rest }
      next.laufCount = Math.max(1, Math.min(9, Math.round(next.laufCount) || 1))
      // Ist ein Datum eingetragen, bestimmt es das Jahr (Nutzer 30.11.2026: „Das darf nicht abweichen.“) – ein anderes
      // Jahr gilt dann nicht; die Ansicht sperrt das Feld ohnehin.
      return eventJahr === undefined || state.eventDatum ? next : mitJahr(next, eventJahr)
    }

    case 'SET_EVENT_DATUM': {
      const datum = action.datum === '' || istTag(action.datum) ? action.datum : state.eventDatum
      if (datum === state.eventDatum) return state
      // Das Datum nimmt sein Jahr mit (Nutzer 30.11.2026) – samt der Beispielstarter, wie beim Ändern des Jahrs.
      return datum ? mitJahr({ ...state, eventDatum: datum }, Number(datum.slice(0, 4))) : { ...state, eventDatum: datum }
    }

    case 'SET_EVENT_KIND': {
      if (action.eventKind === state.eventKind) return state
      // Eine Clubmeisterschaft zeigt keine Herkunft; beim Wechsel zurück gilt
      // wieder der Verein, bis etwas anderes gewählt wird.
      // Bei der Clubmeisterschaft zählt das Papier: gemeinsame Bögen (Vorgabe) und nur eine
      // Leerzeile je Klasse. Wer die Zahl schon selbst gewählt hat, behält sie.
      const club = action.eventKind === 'club'
      const [von, nach] = club ? [WKR_LEERZEILEN_VORGABE, WKR_LEERZEILEN_CLUB] : [WKR_LEERZEILEN_CLUB, WKR_LEERZEILEN_VORGABE]
      return {
        ...state,
        eventKind: action.eventKind,
        wkrLeerzeilen: state.wkrLeerzeilen === von ? nach : state.wkrLeerzeilen,
        originMode:
          action.eventKind === 'club' ? 'none' : state.originMode === 'none' ? 'verein' : state.originMode,
      }
    }

    case 'SET_ORIGIN_MODE':
      return { ...state, originMode: action.originMode }

    case 'LOAD_STATE':
      return action.state

    case 'RESET_ALL':
      return { ...emptyState(action.regelwerk), kennung: istKennung(action.kennung) ? action.kennung : '' }

    case 'SET_KENNUNG':
      return state.kennung || !istKennung(action.kennung) ? state : { ...state, kennung: action.kennung }
  }
}
