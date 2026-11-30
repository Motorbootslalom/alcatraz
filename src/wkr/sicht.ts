import type { AppState, CellKind, ClassId, CoPilotRolle, ParallelRunde, PunktId, Sprache, StartRef, WkrPunkt, WkrStatus } from '../types'
import { configFor, type Konfig } from '../config/konfig'
import { codeKlassenOf } from '../config/catalog'
import { hauptSprache, type BogenTexte } from '../config/sprache'
import type { Column } from '../types'
import { bereicheZumStand, betriebVon, laeufeVonPunkt, lage, rundeVonPunkt } from '../betrieb/folge'
import { defFuerKlasse } from '../lib/bogen'
import { erfasstKennung, listenFelder, teilHaken, werteVon } from '../lib/eingaben'
import { codeHoechstens } from '../lib/codes'
import { ausgleichAmSteg, coPilotenAmSteg, type CoPilotStand } from '../lib/ausgleich'
import { wkrSpracheFuer } from '../lib/listensprache'
import { RACECOURSE_PARCOURS } from '../lib/parallelSchluessel'
import { geraetVonZeile } from '../state/reducer/wkr'
import { abgeschlossenePunkte, abschlussVon, OHNE_PUNKT, TEILE } from './abschluss'
import { WKR_ANNAHMEN } from './annahmen'
import { bojenHalt } from './bojen'
import { bestandOhneLauf, istParcoursListe, istTischListe, listenKennung, teileVon, teilVonZelle, type Liste } from './liste'
import { ampelImStand, laufLage } from './ampel'
import { danach, schlange, type SchlangenStart } from './schlange'
import { geraeteKennung, listenSeite } from './versuch'

// Die Sicht einer Liste (Plan docs/plan-wkr-w1.md §3.1, 21.11.2026): das EINE, was die WKR-Geräte einer Liste vom
// Stand zu sehen bekommen – über die verschlüsselte Gruppe der Liste (geraete/wkrGruppen.ts). Gebaut wie
// betrieb/sicht.ts `sichtZuschauer`: jedes Objekt Feld für Feld neu, nie eine Referenz aus dem Stand durchgereicht –
// ein neues Feld im Stand landet so nie still auf der Leitung (Schlüssel-Test in sicht.test.ts).
//
// Datenschutz (F6, F11, F17): nie Name, Herkunft, Geburtsdatum, Gewicht, Geschlecht; keine Werte (auch nicht der
// eigenen Liste – das Gerät kennt, was es geschickt hat), keine Summen, keine Wertung. Ausnahmen: bei einer
// Rückfrage des Geräts der Wert genau dieser Zelle (`steht`, F11) und – nur an der Steg-Liste – das Ausgleichsgewicht
// je Start (`ausgleich`, Nutzer 24.11.2026, WKR_ANNAHMEN AG1; nie Körper- oder Durchschnittsgewicht) sowie je Klasse die
// Co-Piloten mit Namen und Ausgleichsgewicht in Klammern (`coPiloten`, Nutzer 27.11.2026, CP1–CP4, CP10; Namen nur aus der
// Besetzung, nie aus der Starterliste und nie am Start – ist ein Co-Pilot selbst Starter, geht sein Name trotzdem als
// Co-Pilot hinaus, wie eingetragen, unabhängig von der Einstellung „Namen“). Die Sicht ist EIN Inhalt der Listen-Gruppe: Jedes Gerät derselben Liste (am Steg auch das des anderen
// Teils) kann sie ganz lesen, also auch `steht`, `ausgleich`, `coPiloten`, Ablehnungen und Hinweise der anderen – nie
// ein Gerät einer anderen Liste (WKR_ANNAHMEN.rueckfrageInListe, Prüfbefund 21.11.2026).
// Rein und zeitunabhängig: gleicher Stand und gleiches `extra` ⇒ gleiche Sicht (der Host vergleicht nach Inhalt).

/**
 * Fassung der Sicht der Liste: zählt hoch, wenn sich ihre Form ändert (Geräte zeigen nur dieselbe Fassung). `lv` steht
 * nur INNEN: Ein Gerät verwirft eine Sicht anderer `lv` still (geraete/erfassen.ts istListenSicht) – neu laden lässt es
 * allein `sv` (betrieb/sicht.ts SICHT_FASSUNG, außen an jeder Nachricht, F7). Deshalb hebt jede neue `lv` auch `sv` an
 * (Prüfbefund 27.11.2026; sicht.test.ts „Fassung“ hält beide zusammen fest). Die Sätze „lässt es über F7 neu laden“
 * bei 10 und 13 stimmten damals nicht: Ohne neue `sv` blieb ein altes Gerät bei seiner abgelegten Sicht stehen.
 * 3 seit W3 (21.11.2026): `andere` (zweite Sprache der Maske, F13); bei zweisprachiger Liste stehen die Masken
 * (`klassen`) deutsch, die englischen in `andere` (G9).
 * 4 seit W4.1 (21.11.2026): `MaskenFeld.boje` und `AndereFeld.boje` (Bojen-Maske, P15) – ein Gerät mit altem Programm
 * zeigte eine Bojen-Liste sonst als „Maske folgt“ bzw. ohne Halte.
 * 5 seit W4.3 (21.11.2026; entfallen 24.11.2026, siehe 13): „Nicht vorbeigekommen“ (GeraeteZeile.n, Ablehnung `nv-nicht-erlaubt`). Die Form der Sicht
 * bleibt; die Fassung zählt trotzdem hoch, damit ein Gerät mit altem Programm „aktualisieren“ zeigt, statt einen
 * solchen Start ohne Meldung zu verlieren, und kein alter Bedienrechner eine Zeile mit `n` als „fehlerfrei“ übernimmt
 * (er schickte Fassung 4 – das neue Gerät liest sie nicht; P16).
 * 6 seit der Parcours-Ampel (Nutzer 21.11.2026, P-03, R6-10): `ampel` (nur Parcours-Listen: Ampel des gezeigten
 * Starts, AM9) und `laeuft` (der laufende Punkt läuft noch – Rückfrage vor „Liste abschließen“).
 * 7 seit dem Gerät-Feinschliff (Nutzer 21.11.2026, W3-07, W4-13): Katalog-Einträge mit `aus` (Code gilt laut Regelwerk
 * in dieser Klasse nicht – ausgegraut, aber drückbar, GF2) und `bild` je Klasse (Parcours-Zeichnung unter den Knöpfen,
 * GF9) – ein altes Gerät zeigte sonst nichts davon.
 * 8 seit den WKR-Namen aus der Veranstaltung (Nutzer 21.11.2026, W3-13, WKR_ANNAHMEN WN1): `wkrName` = Name aus der
 * WKR-Einteilung für GENAU diese Liste – ein altes Gerät fragte sonst weiter nur beim Abschluss.
 * 9 seit den Listen ohne Lauf (W5.3, 22.11.2026, KN3): an der Liste am Tisch `bestand` (Startnummer, Klasse,
 * erledigt – nie Namen) und `offen` {n, m} statt einer Schlange, Punkt `ohne` – ein altes Gerät zeigte sonst „nichts
 * zu tun“ und schickte Kennungen, die es nicht kennt.
 * 10 seit mehreren Disq. je Bojenzelle (R7-14, 22.11.2026, WKR_ANNAHMEN BZ8): Die Form der Sicht bleibt gleich, aber
 * Zellen heißen jetzt „5, J, D“ – ein altes Gerät läse davon nur den ersten Buchstaben und schickte „5J“, das wertGilt
 * ablehnt. Die neue Fassung sollte es über F7 neu laden lassen (tat es ohne neue `sv` nicht, siehe oben).
 * 11 seit dem Ausgleichsgewicht am Steg (Nutzer 24.11.2026, WKR_ANNAHMEN AG1–AG3): `ListenStart.ausgleich` an den
 * Starts der Steg-Liste – ein altes Gerät zeigte es nicht, der WKR am Ablegen verließe sich auf ein Blatt, das es
 * digital nicht mehr gibt. Seit der Abstufung des Ausgleichsgewichts (24.11.2026) kann der Wert eine Nachkommastelle haben
 * („1,5“ bei 0,5 kg) – bewusst KEINE neue Fassung: Die Form bleibt `number | 'fehlt'`, und schon die Geräte der
 * Fassung 11 schreiben die Zahl über domain/gewicht.ts gewichtText mit dem Dezimalzeichen der Liste.
 * 12 seit der Höchstzahl je Code (Nutzer 24.11.2026, WKR_ANNAHMEN CM1–CM7): Katalog-Einträge tragen `max` (schon
 * aufgelöst: YAML oder die allgemeine Grenze CM2) und ggf. `danach` (Disq.-Buchstabe für den Tipp nach `max`) – ein
 * altes Gerät zählte weiter bis „×62“ und schickte Zeilen, die der Bedienrechner jetzt ablehnt (wkr/zeile.ts wertGilt).
 * 13 seit „Nicht gestartet · Disq. X“ (Nutzer 24.11.2026, WKR_ANNAHMEN NG1–NG8): Die Form der Sicht bleibt, aber ein
 * Gerät der Fassung ≤ 12 schickt „nicht vorbeigekommen“ mit `n` und ohne Zellen – das kennt der Bedienrechner nicht
 * mehr und nähme die Zeile als „fehlerfrei“ – bzw. Disq. J statt X. Die neue Fassung sollte es über F7 neu laden
 * lassen (tat es ohne neue `sv` nicht, siehe oben).
 * 14 seit den Co-Piloten am Steg (Nutzer 27.11.2026, WKR_ANNAHMEN CP1–CP10): `coPiloten` je Klasse an der Steg-Liste –
 * ein altes Gerät zeigte sie nicht, der WKR am Steg sähe nicht, wer als Co-Pilot ins Boot gehört. Zusammen mit `sv` 9,
 * damit ein altes Gerät wirklich neu lädt statt still stehen zu bleiben (CP9).
 * 15 seit der Maske in jeder Sprache (Plan Sprachen 28.11.2026, Scheibe A7, Weg B, WKR_ANNAHMEN SG1–SG6): `rw`
 * (Regelwerk), `bs` (Beschriftung) und `eigen` (Liste aus einem eigenen Aufbau); `andere` (die eine zweite Sprache
 * seit 3) entfällt – das Gerät übersetzt selbst (wkr/sprache.ts sichtInSprache). Ein altes Gerät fände seine zweite
 * Sprache nicht mehr; zusammen mit `sv` 10 lädt es neu.
 * 16 seit dem 30.11.2026 (Nutzer, WKR_ANNAHMEN TX1/TX2): Auf der Leitung fehlt `text` an Katalog-Einträgen und
 * Disq.-Buchstaben – das Gerät füllt ihn aus seinem Programm (wkr/sichtTexte.ts) –, dazu `pf` (Programmfassung des
 * Hosts). Ein altes Gerät zeigte leere Knöpfe; zusammen mit `sv` 13 lädt es neu.
 */
export const LISTEN_SICHT_FASSUNG = 16

/**
 * Hinweise des Bedienrechners an die Geräte einer Liste (Rückkanal, nur Codes und Startnummer): prüfen, Papier
 * übernimmt, Verbindung unterbrochen, wieder digital. Hier statt in geraete/, damit die Sicht nichts von dort braucht.
 */
export const WKR_HINWEISE = ['pruefen', 'papier', 'unterbrochen', 'weiter-digital'] as const
export type WkrHinweis = (typeof WKR_HINWEISE)[number]

/** Ein Start, wie ihn das Gerät sieht: nur, was am Steg ohnehin auf der Tafel steht, ohne Namen (F6). */
export interface ListenStart {
  /**
   * Kennung des Starts (`refKey`) – so schickt das Gerät seine Zeile (`s`). Nach einem Ausfall die des Versuchs
   * (`["w", n, refKey]`, wkr/versuch.ts, R11-11 26.11.2026); für das Gerät bleibt sie undurchsichtig.
   */
  key: string
  startNr: string
  klasse: ClassId
  /** Lauf bzw. Runde und Attempt in der Sprache der Liste („1. Lauf“, „Semi-finals · Attempt 2“). */
  titel: string
  /** Lauf-Schlüssel der Werte. */
  lauf: string
  /** Im Parallelslalom die Seite der Liste. */
  seite?: 'A' | 'B'
  /** Boot der Klasse (AppState.boote), wenn eingetragen. */
  boot?: string
  /**
   * Nur Steg-Listen (seit Fassung 11, Nutzer 24.11.2026, WKR_ANNAHMEN AG1–AG3): das Ausgleichsgewicht in kg
   * (lib/ausgleich.ts ausgleichAmSteg – dieselbe Rechnung wie die Papierliste, gerundet auf die Abstufung
   * der Veranstaltung, also ggf. mit Nachkommastelle wie 1.5), 0 = keines nötig, 'fehlt' = noch nicht gewogen. Fehlt, wenn die Klasse kein Durchschnittsgewicht hat. Nie Körper- oder Durchschnittsgewicht.
   */
  ausgleich?: number | 'fehlt'
  /**
   * Nur bei geteilten Listen (Steg): welcher Teil vom Gerät nichts mehr braucht – erfasst, oder für diesen Teil auf
   * Papier (Pause, Abschluss mit „Rest auf Papier“) bzw. sein Punkt abgeschlossen. Seit dem Steg-Zeitversatz (Nutzer
   * 21.11.2026, WKR_ANNAHMEN.stegAnlegenNachlaufend) auch: braucht NOCH nichts – das Anlegen eines Starts im Boot, vorab
   * oder in „danach“.
   */
  teile?: { ab: boolean; an: boolean }
  /** Die Klasse hat diese Liste nicht: grau „entfällt“. */
  entfaellt?: 'klasse'
  /** Noch nicht gezeigt, aber schon zu erfassen (Vorsteg). */
  vorab?: true
  /**
   * Punkt (Lauf bzw. Runde) des Starts – seit Fassung 6 (21.11.2026, W3-40): Abgeschlossen wird nur noch über das Band,
   * oft wenn der nächste Lauf schon begann; die Prüfansicht muss die offenen Starts DES abzuschließenden Punkts kennen
   * (sonst fehlte „Rest auf Papier“ und der Bedienrechner lehnte mit `offen` ab).
   */
  punkt?: WkrPunkt
}

/**
 * Ein Co-Pilot der Klasse, wie ihn das Steg-Gerät sieht (seit Fassung 14, Nutzer 27.11.2026, WKR_ANNAHMEN CP1–CP4):
 * Rolle, Name und – nur wo die Papierliste eine Klammer druckt – das Ausgleichsgewicht. Der Schlüssel heißt bewusst
 * `coPilot`, nicht `name`: Ein `name` in der Sicht bleibt verboten (Schlüssel-Test in sicht.test.ts) – an einem Start
 * stünde er für den Starter; Namen kommen nur aus der Besetzung (CP1).
 */
export interface ListenCoPilot {
  rolle: CoPilotRolle
  /** Name, wie in der Besetzung eingetragen (ohne Leerraum am Rand), nie leer. */
  coPilot: string
  /** kg über 0 (Vielfaches der Abstufung) bzw. 'fehlt' = nicht gewogen; fehlt, wo das Papier keine Klammer druckt (CP4). */
  ausgleich?: number | 'fehlt'
}

/**
 * Ein Starter einer Liste ohne Lauf (W5.3, KN3): nur, was der WKR am Tisch ohnehin sieht – Startnummer und Klasse –,
 * und ob die Liste ihn schon hat (Haken). Nie ein Name (F6).
 */
export interface ListenBestand {
  /** Kennung des Starts ohne Lauf (`["o", starterId]`) – so schickt das Gerät seine Zeile (`s`). */
  key: string
  startNr: string
  klasse: ClassId
  erledigt: boolean
}

/** Ein Feld der Maske, aufgelöst für eine Klasse und in der Sprache der Maske (der Liste, aus „X+en“ X – SG2). */
export interface MaskenFeld {
  kennung: string
  kind: CellKind
  label: string
  /** Teil der Liste (Steg: Ablegen/Anlegen); fehlt bei gemeinsamen Spalten und ungeteilten Listen. */
  teil?: 'ab' | 'an'
  /**
   * Fehlerkatalog (nur `code`). `aus`: Der Code gilt laut Regelwerk in dieser Klasse nicht (YAML `abKlasse`/`klassen`,
   * config/catalog.ts codeKlassenOf) – die Maske graut ihn aus, drückbar bleibt er (Nutzer 21.11.2026, W3-07, GF2).
   * `max` (seit Fassung 12, Nutzer 24.11.2026, CM1/CM2): so oft höchstens je Lauf, schon aufgelöst (lib/codes.ts
   * codeHoechstens); `danach`: Disq.-Buchstabe für den Tipp nach `max` – nur, wenn dieses Feld ihn annimmt (CM3).
   */
  katalog?: { code: string; punkte: number; text: string; aus?: true; max: number; danach?: string }[]
  /**
   * Disq.-Buchstaben, die hier gelten (`buoy`, `code`, `disq`); X nur, wo die Knöpfe es anbieten (F5: Steg-Ablegen,
   * Vorsteg). „Nicht gestartet · Disq. X“ unter „Mehr“ braucht X hier nicht (24.11.2026, NG3).
   */
  disq?: { code: string; text: string }[]
  /** Nur Bojen auf dem Fahrweg (W4, P15): wo die Boje liegt und wie ihr Kopf auf dem Bogen heißt. */
  boje?: MaskenBojeAngabe
}

/**
 * Die Bojen-Angabe eines Felds (W4.1, Plan docs/plan-wkr-w4.md §4.2, 21.11.2026): nur Fahrweg-Angaben aus wkr/bojen.ts
 * und Bogentexte – das Gerät kennt den Aufbau nicht, und der Kopf der Unterspalte (Beschriftungsschema R/L, I/A,
 * Land/See, Pfeile) steht nur am Host.
 */
export interface MaskenBojeAngabe {
  halt: string
  weg: 'hin' | 'rueck'
  folge: number
  /** Kopf der Spalte („Tor 1“, „Sp. 2“, „Boje 3“) in der Sprache der Maske. */
  titel: string
  /** Kopf der Unterspalte wie auf dem Bogen („H L“; Start/Ziel nur „L“); '' ohne Unterspalte. */
  unter: string
  /** Knopfspalte aus Sicht des WKR (P7): Reihenfolge der Seiten auf dem Bogen; `null` = volle Breite. */
  spalte: 0 | 1 | null
  zaehler?: true
  durchfahrt?: 2
}

/** Was der Host je Gerät der Liste dazugibt (aus seinem Register und dem Gesprächsstand, nie aus dem AppState). */
export interface ListenSichtExtra {
  geraete: Record<string, {
    /** Bis zu welcher Nachricht des Geräts alles angekommen ist (`letzteNr` im Register) – die gesammelte Quittung. */
    bis: number
    abgelehnt?: readonly { z: number | string; grund: string }[]
    hinweise?: readonly { id: number; code: WkrHinweis; startNr?: string }[]
  }>
}

export interface ListenGeraet {
  bis: number
  /** Offene Rückfragen der Zeilen dieses Geräts: `steht` = was dort steht (F11, nur diese Zelle). */
  rueckfragen: { z: string; feld: string; lauf: string; steht: string }[]
  abgelehnt: { z: string; grund: string }[]
  hinweise: { id: number; code: WkrHinweis; startNr?: string }[]
  /** Starts, deren geprüfte Fassung beim Abschluss des laufenden Punkts nicht zum Stand passte. */
  abweichend?: string[]
}

/**
 * Parcours-Zeichnung der Klasse auf dieser Liste (Nutzer 21.11.2026, W4-13, GF9): dieselbe Angabe wie das Bild des
 * Bogens (lib/bogen.ts BogenBild – Datei aus `kurse.bilder` der Klasse, Dimmen/Ausblenden der Position, Drehung). Nur
 * eine Kennung, nie das Bild: Das Gerät hat die Zeichnungen gebündelt (src/assets/parcours) und lädt nichts.
 */
export interface MaskenBild {
  datei: string
  dim: string[]
  aus: string[]
  drehung: number
}

export interface ListenSicht {
  lv: typeof LISTEN_SICHT_FASSUNG
  liste: string
  /** Name der Liste und des Bereichs in der Sprache der Liste (F13). */
  titel: string
  bereich: string
  /**
   * Sprache der Liste, wie ihr Bogen (lib/listensprache.ts wkrSpracheFuer), auch zweisprachig – Titel, Bereich, Punkt
   * und Starts stehen so; die Masken (`klassen`) in einer Sprache, aus „X+en“ in X (config/sprache.ts hauptSprache,
   * SG2). Eine auf dem Gerät übersetzte Sicht (wkr/sprache.ts sichtInSprache) trägt hier die Sprache ihrer Texte.
   */
  sprache: Sprache
  /**
   * Regelwerk und Beschriftung des Stands (seit Fassung 15, Plan Sprachen Weg B, SG1): Damit baut das Gerät dieselben
   * Masken in einer anderen Sprache (configFor) – nur die Texte, die Struktur bleibt die vom Host.
   */
  rw: string
  bs: string
  /**
   * Die Liste stammt aus einem eigenen Aufbau (seit Fassung 15, SG3): Das Gerät kennt ihn nicht und übersetzt nur Codes,
   * Disq.-Buchstaben und Titel, nie Spalten- und Bojenköpfe. Fehlt bei mitgelieferten Listen.
   */
  eigen?: true
  modus: 'digital' | 'papier' | 'beides'
  status: 'aktiv' | 'pausiert' | 'abgemeldet'
  /** Laufender Punkt; an einer Liste ohne Lauf (W5.3) immer `ohne` („Knoten“ – die ganze Liste). */
  punkt: { id: WkrPunkt; titel: string } | null
  /** Punkte, die für die ganze Liste abgeschlossen sind (am Steg: ganz oder beide Teile); am Tisch `ohne`. */
  abgeschlossen: WkrPunkt[]
  /** Nur geteilte Listen (Steg, F16): Status und abgeschlossene Punkte je Teil (der Abschluss der ganzen Liste zählt mit). */
  teile?: Record<'ab' | 'an', { status: WkrStatus; abgeschlossen: WkrPunkt[] }>
  schlange: ListenStart[]
  danach: ListenStart[]
  /** Je Klasse die Maske; `null` = die Klasse hat diese Liste nicht (entfällt). */
  klassen: Partial<Record<ClassId, { titel: string; felder: MaskenFeld[] | null; bild?: MaskenBild }>>
  geraete: Record<string, ListenGeraet>
  /**
   * Name des Wettkampfrichters dieser Liste aus der WKR-Einteilung der Veranstaltung (Nutzer 21.11.2026, W3-13, WN1) –
   * nur der eigenen Liste, nur in ihrer verschlüsselten Gruppe (Teil-Geräte am Steg: derselbe Name, die Einteilung kennt
   * keine Teile). Fehlt ohne Eintrag (dann fragt das Gerät beim Abschluss, WN3). Nie in ko/kz oder der Freigabe-Sicht.
   */
  wkrName?: string
  /**
   * Nur Parcours-Listen (AM1, AM9): die Parcours-Ampel des gezeigten Starts – grün „Start frei“, rot „im Parcours“, frei
   * „alle fertig“. Fehlt ohne Ampel (Steg, Vorsteg, nichts gezeigt, keine Parcours-Liste digital).
   */
  ampel?: { key: string; ampel: 'gruen' | 'rot' | 'frei' }
  /**
   * Der laufende Punkt läuft noch (R6-10): Startnummern unterwegs (im Boot bzw. Ampel grün/rot) und Zahl der noch
   * freien Starts. Fehlt, wenn er durch ist oder keiner läuft.
   */
  laeuft?: { punkt: PunktId; unterwegs: string[]; offen: number }
  /**
   * Nur Listen ohne Lauf (am Tisch, W5.3, KN3): alle Starter, die die Liste abnimmt, in der Folge des Stands – statt
   * einer Schlange (`schlange`/`danach` bleiben leer); der WKR tippt die Nummer ein.
   */
  bestand?: ListenBestand[]
  /** Nur Listen ohne Lauf: noch offen / alle des Bestands („offen 14 / 38“). */
  offen?: { n: number; m: number }
  /**
   * Nur Listen aus WKR_ANNAHMEN.coPilotListen (Steg, seit Fassung 14, Nutzer 27.11.2026, CP1–CP3): je Klasse der Liste
   * die Co-Piloten mit Namen in der Folge Co-Pilot, Ersatz – einmal je Klasse, nicht je Start (CP2). Klassen ohne
   * Co-Piloten mit Namen fehlen; ohne jeden fehlt das Feld.
   */
  coPiloten?: Partial<Record<ClassId, ListenCoPilot[]>>
  /**
   * Programmfassung des Hosts (Commit, lib/build.ts BUILD_COMMIT; seit Fassung 16, Nutzer 30.11.2026, TX2) – nur auf
   * der Leitung gesetzt (wkr/sichtTexte.ts sichtOhneTexte), nie von {@link sichtListe}. Das Gerät nimmt die Texte der
   * Codes aus SEINEM Programm und warnt, wenn `pf` nicht zu ihm passt (GeraetFreigabe.vue). Fehlt, wenn der Host seine
   * Fassung nicht kennt (Entwicklung ohne git), und in der Übung.
   */
  pf?: string
}

export type MaskenJeKlasse = ListenSicht['klassen']

/**
 * Reihenfolge der Seiten (seiteA/seiteB), wie sie auf dem Bogen dieser Liste nebeneinander stehen (P7): aus der ersten
 * Spalte mit zwei verschiedenen Bojen. Die Kurzform ordnet die Unterspalten schon nach `blick` (von vorne die obere
 * links) – so stehen die Knöpfe, wie der WKR das Tor sieht. Ohne eine solche Spalte (nur Einzelbojen): `null`.
 */
function seitenFolge(columns: readonly Column[]): ('seiteA' | 'seiteB')[] | null {
  for (const col of columns) {
    if (col.kind !== 'buoy') continue
    const seiten = (col.felder ?? []).map((f) => bojenHalt(f)?.seite ?? null)
    if (seiten.length === 2 && seiten[0] && seiten[1] && seiten[0] !== seiten[1]) return [seiten[0], seiten[1]]
  }
  return null
}

/** Kopf der Spalte und der Unterspalte eines Felds (Feld.zelle `key` bzw. `key#i`) auf dem Bogen der Klasse. */
function bojenTexte(columns: readonly Column[], zelle: string): { titel: string; unter: string } {
  const [key, idx] = zelle.split('#')
  const col = columns.find((c) => c.key === key)
  if (!col) return { titel: '', unter: '' }
  return { titel: col.label, unter: idx !== undefined ? (col.sub?.[Number(idx)] ?? '') : '' }
}

/**
 * Die Masken je Klasse einer Liste, in der Sprache von `sprachKonfig` – geteilt von {@link sichtListe}, der Übung
 * (wkr/uebung.ts) und der Übersetzung auf dem Gerät (wkr/sprache.ts, Weg B), damit alle dieselbe Maske bauen. `konfig` ist die des Stands (welche Klasse die Liste hat);
 * `null` = die Klasse hat diese Liste nicht (entfällt) oder die Liste ist unbekannt. X „nicht gestartet“ nur, wo F5 es
 * erlaubt (`xErlaubt`: die Liste darf es; am Steg nur im Teil Ablegen und in gemeinsamen Spalten).
 */
export function maskenJeKlasse(konfig: Konfig, sprachKonfig: Konfig, typeId: string, klassenIds: Iterable<ClassId>, xErlaubt: boolean, aufbauId?: string): MaskenJeKlasse {
  const texte = sprachKonfig.getBogenTexte()
  const bekannt = konfig.getPositions().some((p) => p.typeId === typeId)
  const teile = teileVon(typeId)
  const codeKlassen = codeKlassenOf(konfig.getRegelwerk().id ?? '')
  const klassen: MaskenJeKlasse = {}
  for (const k of [...new Set(klassenIds)].sort()) {
    if (!bekannt || !konfig.positionAllowsClass(typeId, k)) {
      klassen[k] = { titel: texte.klasse(k), felder: null }
      continue
    }
    const def = defFuerKlasse(sprachKonfig.getSheetDef(typeId), k)
    const disqTabelle = def.disqTable ?? []
    // Seiten aus der ganzen Liste, nicht nur der Klasse: dieselbe Boje steht in jeder Klasse in derselben Spalte.
    const seiten = seitenFolge(sprachKonfig.getSheetDef(typeId).columns)
    const felder = listenFelder(sprachKonfig, typeId, k).map((f): MaskenFeld => {
      const out: MaskenFeld = { kennung: f.kennung, kind: f.kind, label: f.label }
      const teil = teilVonZelle(typeId, f.zelle)
      if (teil === 'ab' || teil === 'an') out.teil = teil
      if (f.kind === 'code' && f.katalog)
        out.katalog = f.katalog.map((e) => {
          const gilt = codeKlassen[e.code]
          // Höchstzahl immer aufgelöst (CM2), der Buchstabe danach nur, wo die Liste ihn annimmt (validate.ts prüft das
          // für die Listen des Regelwerks; eigene Aufbauten oder Klassen ohne Disq. lassen ihn so still weg).
          const danach = e.danach !== undefined && disqTabelle.some((d) => d.code === e.danach) ? { danach: e.danach } : {}
          return { code: e.code, punkte: e.punkte, text: e.text, ...(gilt && !gilt.includes(k) ? { aus: true as const } : {}), max: codeHoechstens(e), ...danach }
        })
      if (f.kind === 'buoy' || f.kind === 'code' || f.kind === 'disq') {
        // X „nicht gestartet“ als Knopf nur am Steg (Ablegen bzw. gemeinsame Spalte) und am Vorsteg (F5). Sonst gibt es X
        // nur über „Mehr → Nicht gestartet“ (24.11.2026, NG3) – das schreibt X allein ins Disq.-Feld, ohne diese Liste.
        const xHier = xErlaubt && (!teile || teil === WKR_ANNAHMEN.xTeil || teil === 'gemeinsam')
        out.disq = disqTabelle.filter((d) => d.code !== 'X' || xHier).map((d) => ({ code: d.code, text: d.text }))
      }
      const halt = f.kind === 'buoy' ? bojenHalt(f.kennung) : null
      if (halt) {
        const i = halt.seite && seiten ? seiten.indexOf(halt.seite) : -1
        const boje: MaskenBojeAngabe = { halt: halt.halt, weg: halt.weg, folge: halt.folge, ...bojenTexte(def.columns, f.zelle), spalte: i === 0 || i === 1 ? i : null }
        if (halt.zaehler) boje.zaehler = true
        if (halt.durchfahrt) boje.durchfahrt = halt.durchfahrt
        out.boje = boje
      }
      return out
    })
    // Parcours-Zeichnung (W4-13, GF9): nur wo der Bogen eine hat, nur mit Aufbau (sonst wüsste niemand, welche).
    const bild = aufbauId !== undefined && def.bildErzeugen ? { datei: konfig.bildDatei(aufbauId, k), dim: [...def.bildErzeugen.dim], aus: [...def.bildErzeugen.aus], drehung: def.bildDrehung ?? 0 } : null
    klassen[k] = { titel: texte.klasse(k), felder, ...(bild ? { bild } : {}) }
  }
  return klassen
}

/**
 * Die Co-Piloten je Klasse für die Sicht einer Steg-Liste (Nutzer 27.11.2026, WKR_ANNAHMEN CP1–CP4) – geteilt von
 * {@link sichtListe} und der Übung (wkr/uebung.ts). Nur die Klassen mit Maske (`klassen[k].felder`, die Klasse hat die
 * Liste), nur Personen mit Namen, Ausgleichsgewicht nur über lib/ausgleich.ts coPilotenAmSteg; jedes Objekt neu.
 * `undefined` = keine Klasse hat einen Co-Piloten mit Namen (das Feld fehlt).
 */
export function coPilotenJeKlasse(stand: CoPilotStand, klassen: MaskenJeKlasse): ListenSicht['coPiloten'] {
  const out: NonNullable<ListenSicht['coPiloten']> = {}
  for (const k of (Object.keys(klassen) as ClassId[]).sort()) {
    if (!klassen[k]?.felder) continue
    const personen = coPilotenAmSteg(stand, k)
    if (personen.length > 0) out[k] = personen.map((c) => ({ rolle: c.rolle, coPilot: c.name, ...(c.ausgleich !== undefined ? { ausgleich: c.ausgleich } : {}) }))
  }
  return Object.keys(out).length > 0 ? out : undefined
}

/**
 * Der Titel eines Punkts aus seinen Teilen (wie betrieb/sicht.ts sichtPunkt): „Alle Starter“ am Tisch, die Runde bzw.
 * die Läufe des Punkts („1. Lauf“, mit „Versuche nacheinander“ „1. Lauf / 2. Lauf“). Geteilt mit wkr/sprache.ts, das
 * denselben Titel auf dem Gerät in einer anderen Sprache baut (SG4).
 */
export function punktTitelAus(punkt: WkrPunkt, laeufe: readonly number[], texte: BogenTexte): string {
  if (punkt === OHNE_PUNKT) return texte.alleStarter
  const runde = rundeVonPunkt(punkt)
  if (runde !== undefined) return texte.runde(runde)
  return laeufe.map((n) => texte.lauf(n)).join(' / ')
}

/** Der Titel eines Starts aus Lauf bzw. Runde und Attempt („1. Lauf“, „Semi-finals · Attempt 2“) – wie punktTitelAus. */
export function startTitelAus(teil: { lauf: number } | { runde: ParallelRunde; attempt: number }, texte: BogenTexte): string {
  return 'runde' in teil ? `${texte.runde(teil.runde)} · ${texte.attempt} ${teil.attempt}` : texte.lauf(teil.lauf)
}

function startTitel(ref: StartRef, texte: BogenTexte): string {
  return startTitelAus(ref.art === 'p' ? { runde: ref.runde, attempt: ref.attempt } : { lauf: ref.lauf }, texte)
}

/**
 * Name des Wettkampfrichters einer Liste laut WKR-Einteilung (AppState.einteilung, Parcours × Liste; Parallelslalom
 * unter der Kennung des Racecourse, lib/parallelSchluessel.ts RACECOURSE_PARCOURS) – ohne Leerraum am Rand, '' ohne
 * Eintrag. Für die Sicht (WN1) und den Vergleich am Bedienrechner (GeraeteListe.vue, Nutzer 21.11.2026 W3-13).
 */
export function einteilungsName(stand: Pick<AppState, 'einteilung'>, liste: Liste): string {
  const nameIn = (parcoursId: string): string => {
    const eintrag = Object.hasOwn(stand.einteilung, parcoursId) ? stand.einteilung[parcoursId] : undefined
    const name = eintrag && Object.hasOwn(eintrag, liste.typeId) ? eintrag[liste.typeId] : ''
    return typeof name === 'string' ? name.trim() : ''
  }
  const eigen = nameIn(einteilungsParcours(liste))
  if (eigen !== '' || !istTischListe(liste)) return eigen
  // Am Tisch (W5.3, 22.11.2026, Auslegung beim Bau): Die Einteilung führt Knoten je Parcours – der erste eingetragene
  // Name gilt für die eine Liste am Tisch (ein „In Veranstaltung übernehmen“ schreibt unter `tisch`, das gilt zuerst).
  for (const parcoursId of Object.keys(stand.einteilung).sort()) {
    const name = nameIn(parcoursId)
    if (name !== '') return name
  }
  return ''
}

/** Die Kennung, unter der die Einteilung den Namen einer Liste führt (SET_WKR_NAME `parcoursId`). */
export function einteilungsParcours(liste: Liste): string {
  return liste.racecourse !== null ? RACECOURSE_PARCOURS[liste.racecourse] : liste.bereich
}

/**
 * Die Sicht einer Liste. `konfig` ist die des Stands (Aufbau, Klassen); Texte, Spaltenköpfe und Kataloge kommen in
 * der Sprache der Liste (eigene Konfiguration, configFor merkt sie sich). `extra`: je Gerät der Liste, was nur der
 * Host weiß – nur diese Geräte stehen in `geraete`, und nur ihre Rückfragen.
 */
export function sichtListe(stand: AppState, konfig: Konfig, liste: Liste, extra: ListenSichtExtra): ListenSicht {
  const kennung = listenKennung(liste)
  const parcoursId = liste.racecourse !== null ? RACECOURSE_PARCOURS[liste.racecourse] : liste.bereich
  const sprache = wkrSpracheFuer(stand, parcoursId, liste.typeId)
  const sprachKonfig = configFor({ regelwerk: stand.regelwerk, sprache, beschriftung: stand.beschriftung, eigeneAufbauten: stand.eigeneAufbauten })
  const texte = sprachKonfig.getBogenTexte()
  const bekannt = konfig.getPositions().some((p) => p.typeId === liste.typeId)
  const teile = teileVon(liste.typeId)

  const info = bereicheZumStand(stand).find((b) => b.id === liste.bereich)
  // Am Tisch (W5.3): kein Bereich des Betriebs – „Am Tisch“ in der Sprache der Liste.
  const tisch = istTischListe(liste)
  const bereich = tisch ? texte.tisch : liste.racecourse !== null ? texte.racecourse(liste.racecourse) : info ? texte.parcoursName(info.name) : liste.bereich
  const eintrag = Object.hasOwn(stand.wkr.listen, kennung) ? stand.wkr.listen[kennung] : undefined
  const l = lage(stand, liste.bereich)

  const starterNachId = new Map(stand.starters.map((s) => [s.id, s]))
  const mitAusgleich = WKR_ANNAHMEN.ausgleichListen.includes(liste.typeId)
  // Wiederholung nach Ausfall (R11-11, 26.11.2026): je Versuch eine eigene Kennung (wkr/versuch.ts) – das Gerät hält die
  // Wiederholung so für einen neuen Start und schickt ihre Werte ohne `vorher` des abgebrochenen Versuchs. Im
  // Parallelslalom zählen nur Abbrüche, die das Boot dieser Liste trafen (R13-02, 27.11.2026).
  const betrieb = betriebVon(stand, liste.bereich)
  const seite = listenSeite(liste)
  const start = (s: SchlangenStart): ListenStart => {
    const out: ListenStart = { key: geraeteKennung(betrieb, s.key, seite), startNr: starterNachId.get(s.starter)?.startNr ?? '', klasse: s.klasse, titel: startTitel(s.ref, texte), lauf: s.lauf, punkt: s.punkt }
    if (liste.racecourse !== null) out.seite = liste.racecourse
    const boot = stand.boote[s.klasse]?.trim()
    if (boot) out.boot = boot
    // Ausgleichsgewicht (AG1/AG2): nur an der Steg-Liste, nur der Wert der einen Rechnung – nie ein Gewicht selbst.
    if (mitAusgleich) {
      const p = starterNachId.get(s.starter)
      const ag = p ? ausgleichAmSteg(stand, p) : null
      if (ag !== null) out.ausgleich = ag
    }
    if (teile && s.teileOffen) out.teile = { ab: !s.teileOffen.ab, an: !s.teileOffen.an }
    else if (teile) {
      const w = werteVon(stand.eingaben, s.lauf, s.starter)
      const ganz = !!w[erfasstKennung(liste.typeId)]
      // Hier nur „danach“ (noch nicht gezeigt): Das Anlegen braucht davon noch nichts (nachlaufend, T2/T4) – auch ein
      // Gerät ohne Verbindung schätzt es nicht in die Schlange des Anlegens.
      const anSpaeter = WKR_ANNAHMEN.stegAnlegenNachlaufend && WKR_ANNAHMEN.stegAnlegenNieGeschaetzt
      out.teile = { ab: ganz || !!w[teilHaken(liste.typeId, 'ab')], an: ganz || !!w[teilHaken(liste.typeId, 'an')] || anSpaeter }
    }
    if (s.entfaellt) out.entfaellt = s.entfaellt
    if (s.vorab) out.vorab = true
    return out
  }
  const ganzeSchlange = bekannt ? schlange(stand, liste) : []
  const inSchlange = ganzeSchlange.slice(0, WKR_ANNAHMEN.schlange)
  const spaeter = bekannt ? danach(stand, liste) : []

  // Masken je Klasse: alle Klassen des Bereichs (die Folge) und der gezeigten Starts – auch ohne Netz muss das Gerät
  // die nächsten Klassen kennen.
  // Liste ohne Lauf (W5.3, KN3): der Bestand statt einer Schlange – erledigt = Haken (wie die Schlange, nicht „eigene
  // Werte“ wie lage.ts: das Gerät soll auch nach einer Eingabe am Bedienrechner noch schicken können).
  const bestand = tisch && bekannt
    ? bestandOhneLauf(stand, konfig, liste).map(({ key, start: b }): ListenBestand => {
        const w = werteVon(stand.eingaben, b.lauf, b.starter.id)
        return { key, startNr: b.starter.startNr, klasse: b.starter.klasse, erledigt: !!w[erfasstKennung(liste.typeId)] }
      })
    : []
  const klassenIds = [...l.folge.map((e) => e.klasse), ...inSchlange.map((s) => s.klasse), ...spaeter.map((s) => s.klasse), ...bestand.map((b) => b.klasse)]
  const xErlaubt = WKR_ANNAHMEN.xListen.includes(liste.typeId)
  // Die Masken in EINER Sprache je Knopf (SG2, vorher G9): zweisprachige Liste „X+en“ → X. Jede andere Sprache baut das
  // Gerät selbst (Weg B, wkr/sprache.ts) – die Sicht trägt dafür `rw`/`bs`/`eigen`, keine zweite Sprache mehr.
  const maskenSprache = hauptSprache(sprache)
  const maskenKonfig = maskenSprache === sprache ? sprachKonfig : configFor({ regelwerk: stand.regelwerk, sprache: maskenSprache, beschriftung: stand.beschriftung, eigeneAufbauten: stand.eigeneAufbauten })
  const klassen = maskenJeKlasse(konfig, maskenKonfig, liste.typeId, klassenIds, xErlaubt, stand.aufbau)
  // Aus einem eigenen Aufbau (SG3): Ohne die eigenen Aufbauten kennt die Konfiguration die Liste nicht – so auch das Gerät.
  const eigen = bekannt && !configFor({ regelwerk: stand.regelwerk, beschriftung: stand.beschriftung }).getPositions().some((p) => p.typeId === liste.typeId)

  const abgeschlossen = abgeschlossenePunkte(stand.wkr, kennung, undefined, !!teile)
  const punkt = tisch ? null : l.laufend
  // Abweichend aus allen Abschlüssen des laufenden Punkts (ganze Liste und Teile), ohne Doppelte.
  const abweichend =
    punkt !== null
      ? [...new Set([undefined, ...(teile ? TEILE : [])].flatMap((t) => abschlussVon(stand.wkr, kennung, punkt, t)?.abweichend ?? []))]
      : undefined

  const geraete: Record<string, ListenGeraet> = {}
  for (const id of Object.keys(extra.geraete).sort()) {
    const e = extra.geraete[id]
    const g: ListenGeraet = {
      bis: e.bis,
      rueckfragen: stand.wkr.rueckfragen
        .filter((r) => r.liste === kennung && geraetVonZeile(r.zeile) === id)
        .map((r) => ({ z: r.zeile.slice(id.length + 1), feld: r.feld, lauf: r.lauf, steht: r.steht })),
      abgelehnt: (e.abgelehnt ?? []).map((a) => ({ z: String(a.z), grund: a.grund })),
      hinweise: (e.hinweise ?? []).filter((h) => (WKR_HINWEISE as readonly string[]).includes(h.code)).map((h) => ({ id: h.id, code: h.code, ...(h.startNr !== undefined ? { startNr: h.startNr } : {}) })),
    }
    if (abweichend && abweichend.length > 0) g.abweichend = [...abweichend]
    geraete[id] = g
  }

  const sicht: ListenSicht = {
    lv: LISTEN_SICHT_FASSUNG,
    liste: kennung,
    titel: bekannt ? sprachKonfig.getSheetDef(liste.typeId).title : liste.typeId,
    bereich,
    sprache,
    rw: stand.regelwerk,
    bs: stand.beschriftung,
    modus: eintrag?.modus ?? 'papier',
    status: eintrag?.status ?? 'aktiv',
    punkt: tisch ? { id: OHNE_PUNKT, titel: punktTitelAus(OHNE_PUNKT, [], texte) } : punkt !== null ? { id: punkt, titel: punktTitelAus(punkt, laeufeVonPunkt(stand, punkt), texte) } : null,
    abgeschlossen,
    schlange: inSchlange.map(start),
    danach: spaeter.map(start),
    klassen,
    geraete,
  }
  if (eigen) sicht.eigen = true
  // WKR-Name aus der Einteilung (W3-13, WN1): nur dieser Liste, als Text neu (nie das Objekt der Einteilung).
  const name = einteilungsName(stand, liste)
  if (name !== '') sicht.wkrName = name
  // Co-Piloten am Steg (Nutzer 27.11.2026, CP1–CP3): nur an diesen Listen, je Klasse mit Maske, nur benannte.
  if (WKR_ANNAHMEN.coPilotListen.includes(liste.typeId)) {
    const coPiloten = coPilotenJeKlasse(stand, klassen)
    if (coPiloten) sicht.coPiloten = coPiloten
  }
  if (tisch) {
    // Jedes Objekt neu (Feld für Feld, wie die ganze Sicht) – nie ein Name, nie ein Wert.
    sicht.bestand = bestand.map((b) => ({ key: b.key, startNr: b.startNr, klasse: b.klasse, erledigt: b.erledigt }))
    sicht.offen = { n: bestand.filter((b) => !b.erledigt).length, m: bestand.length }
  }
  // Parcours-Ampel (P-03, AM9) und „Lauf läuft noch“ (R6-10) – jedes Objekt neu, nur Kennung, Zustand, Startnummern.
  const aktuell = l.aktuell?.key ?? null
  if (bekannt && aktuell !== null && istParcoursListe(konfig, liste.typeId)) {
    const a = ampelImStand(stand, konfig, liste.bereich)
    if (a !== 'aus') sicht.ampel = { key: geraeteKennung(betrieb, aktuell, seite), ampel: a }
  }
  // Ein gezeigter Start, den diese Liste (bzw. ein Teil am Steg) noch nicht erledigt hat, ist unterwegs – auch der
  // letzte des Laufs auf dem Weg zum Anlegen (Prüfbefund 21.11.2026, R6-10).
  const lauf = tisch ? null : laufLage(stand, konfig, liste.bereich, (key) => ganzeSchlange.some((x) => x.key === key))
  if (lauf) sicht.laeuft = { punkt: lauf.punkt, unterwegs: [...lauf.unterwegs], offen: lauf.offen }
  if (teile) {
    // Status je Teil: Ist die ganze Liste pausiert/abgemeldet, gilt das für jeden Teil (Befund 21.11.2026: Ein Gerät für
    // den ganzen Steg meldete sich ab, die Sicht sagte je Teil weiter „aktiv“ – die Maske zeigte den nächsten Start).
    const teil = (t: 'ab' | 'an') => ({
      status: eintrag && eintrag.status !== 'aktiv' ? eintrag.status : (eintrag?.teile?.[t]?.status ?? 'aktiv'),
      abgeschlossen: abgeschlossenePunkte(stand.wkr, kennung, t, true),
    })
    sicht.teile = { ab: teil('ab'), an: teil('an') }
  }
  return sicht
}
