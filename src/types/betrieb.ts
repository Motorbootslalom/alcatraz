import type { Flagge } from '../domain/flaggen'
import type { Locale } from '../i18n'
import type { SprachCode } from '../i18n/sprachen'
import type { ClassId } from './starter'
import type { ParallelRunde } from './planung'
import type { LogoBild } from './einstellungen'
import type { ErgebnisHerkunft } from './wertung'

// Betrieb am Wettkampftag: Anzeigetafel und Start-Freigabe (Plan vom 16.11.2026, §3). Die Folge der
// Starts wird nie gespeichert, sondern aus Verzahnung und Läufen abgeleitet (betrieb/folge.ts);
// im Stand stehen nur, was gezeigt wurde, und die Abweichungen. Die Typen sind vollständig, auch
// für spätere Etappen – deren Felder bleiben bis dahin auf ihren Vorgaben (leer, aus).

/**
 * Ein Bereich des Betriebs: die Kennung eines Parcours (`parcoursList[].id`) oder `parallel` für
 * den Parallelslalom (ab E4, nur unter UIM). Gilt NUR für den Betrieb; Rechte der Geräte nutzen die
 * Kennungen der WKR-Einteilung (Racecourse A/B).
 */
export type BereichId = string

/**
 * Ein Punkt des Programms eines Bereichs: ein Lauf des Manövrierens oder eine Runde des
 * Parallelslaloms. Mit „Versuche direkt nacheinander“ gibt es nur `lauf:1`; seine Starts tragen je
 * Versuch Lauf 1 … n. So bleiben die Kennungen stabil, wenn der Schalter oder die Zahl der Läufe
 * sich ändert.
 */
export type PunktId = `lauf:${number}` | `runde:${ParallelRunde}`

/**
 * Ein Start, benannt durch das, was ihn ausmacht – nie durch seine Stelle in der Folge.
 * - `m`: Manövrieren, `starter` = Starter-ID, `lauf` = Lauf bzw. Versuch (Schlüssel der Eingaben:
 *   `eingaben[laufSchluessel(disziplin, lauf)][starter]`).
 * - `p`: Parallelslalom (ab E4), ein Start einer festgeschriebenen Runde; `a`/`b` aus
 *   `fest.starts[i].a/b`, nie aus den aufgelösten Heats (ein gelöschter Starter würde dort zum Dummy).
 * Als Text (Kennung in `gezeigt` usw.) über `refKey` in betrieb/folge.ts.
 */
export type StartRef =
  | { art: 'm'; starter: string; lauf: number }
  | { art: 'p'; runde: ParallelRunde; attempt: 1 | 2; a: string | null; b: string | null }

/**
 * Wohin ein Start verschoben wird (E2, S-4/S-6): vor oder hinter einen anderen Start (Kennung) oder an eine
 * Punktgrenze – „vor Lauf 3“ (vor dessen ersten Start), „nach Lauf 2“ (hinter dessen letzten).
 */
export type VerschiebeZiel = { vor: string } | { nach: string } | { vorPunkt: PunktId } | { nachPunkt: PunktId }

/** Art einer Meldung auf der Anzeigetafel: Hinweis, Störung oder Pause. */
export type MeldungArt = 'info' | 'stoerung' | 'pause'

/** Eine freie Meldung eines Bereichs (Störung, Wartezeit, Begrüßung …). */
export interface Meldung {
  text: string
  art: MeldungArt
}

/** Ein Start, der auf der Anzeigetafel stand: Kennung (`refKey`) und Zeitpunkt (`action.zeit`). */
export interface GezeigterStart {
  ref: string
  zeit: number
  /**
   * Wiederholung nach Ausfall (Nutzer 26.11.2026, R11-11): Dieser Versuch wurde abgebrochen – die Wettkampfleitung hat
   * eine Wiederholung entschieden, seine Werte sind verworfen (state/reducer/erfassung.ts WIEDERHOLUNG_AUSFALL). Er
   * bleibt im Verlauf der Anzeige (Tafel, „davor“), zählt aber nicht als erledigt: Der Start ist wieder offen, bis er
   * erneut gezeigt wird. Fehlt = gewöhnlich gezeigt.
   */
  abgebrochen?: true
  /**
   * Nur mit `abgebrochen`, nur im Parallelslalom (Nutzer 27.11.2026, R13-02): Nur das Boot dieser Seite wiederholt – das
   * andere ist gefahren, seine Werte bleiben, in der Wiederholung steht es als „–“. Fehlt = alle Boote des Starts (im
   * Manövrieren ist es eins, im Parallelslalom beide bzw. das eine, das fuhr).
   */
  nur?: PaarSeite
}

/** Eine Seite eines Paares im Parallelslalom: Racecourse A (`a`) oder B (`b`) – wie StartRef `a`/`b`. */
export type PaarSeite = 'a' | 'b'

/** Was im Betrieb eines Bereichs geschehen ist und wovon abgewichen wird. */
export interface BereichBetrieb {
  /** Ausdrücklich begonnene Punkte („Lauf 2 beginnen“), als Menge; freigegeben wird nach Punkt. */
  begonnen: PunktId[]
  /**
   * Wann jeder begonnene Punkt begonnen wurde (Zeit der Action BETRIEB_BEGINNEN; Prüfbefund 29.11.2026, verspätete
   * Starter, betrieb/folge.ts spaetereBeginne): Was danach gezeigt wird, fährt organisatorisch im späteren Lauf, wer
   * davor gezeigt war, ist mit dem Beginn zurück. Fehlt bei Punkten, die ohne Zeit begonnen wurden – sie zählen dort nicht.
   */
  beginn?: Partial<Record<PunktId, number>>
  /** Verlauf der Anzeige; der letzte Eintrag steht „im Boot“. */
  gezeigt: GezeigterStart[]
  /** E2, „ab hier einsteigen“: erledigt, aber nie gezeigt (keine Messung). Kennungen (`refKey`). */
  ohneAnzeige: string[]
  /** E2: zurückgestellte Starts (bleiben sichtbar). Kennungen. */
  zurueckgestellt: string[]
  /**
   * E2: Schnappschuss der umgestellten Punkte (Kennungen), nur wenn von der abgeleiteten Folge abgewichen wird;
   * Punkte, die wie abgeleitet stehen, fehlen darin und folgen der Verzahnung (betrieb/schritte.ts `schnappschuss`).
   */
  reihenfolge: string[] | null
  /** E2: Klassen, deren Boot fehlt („Boot fehlt“). */
  ausgesetzt: ClassId[]
  /** E2: „Andere Klassen vorziehen“, solange eine Klasse aussetzt. */
  vorziehen: boolean
  meldung: Meldung | null
  /**
   * Parcours-Ampel (Nutzer 21.11.2026, P-03): der Start, für den an der Start-Freigabe „Durchs Start-Tor“ getippt wurde,
   * und wann. Gespeichert wird nur dieser menschliche Auslöser – grün/rot/frei leitet wkr/ampel.ts ab. Gilt nur für den
   * gezeigten Start (`ref` = aktuell); fällt bei jedem Zeigen und Zurück weg. Fehlt = nicht per Knopf durchgefahren.
   */
  durchfahrt?: { ref: string; zeit: number }
  /**
   * „Wiederholung offen“ (Nutzer 26.11.2026, R11-11): Starts, deren gezeigter Versuch nach einem Ausfall abgebrochen
   * wurde (GezeigterStart.abgebrochen) und die die Wettkampfleitung noch nicht wieder eingereiht hat – sie fahren nicht
   * von selbst, bis sie per „Als Nächster“/„Ans Ende“/„Jetzt zeigen“ an ihre Stelle kommen. Kennungen. Fehlt = keine.
   */
  wiederholung?: string[]
}

/** Der Betrieb aller Bereiche. Ein Bereich ohne Eintrag hat noch nicht begonnen. */
export interface Betrieb {
  bereiche: Record<BereichId, BereichBetrieb>
}

/** Namen auf der Anzeigetafel: wie der Aushang der Wertungslisten, voll, Nachname gekürzt oder keine. */
export type AnzeigeNamen = 'aushang' | 'voll' | 'kurz' | 'ohne'

/**
 * Sprache der Anzeigetafel: die der Listen (Regelwerk) oder fest eine der Sprachen (SP-06). Gespeichert wird jede aus
 * SPRACH_CODES; ob sie unter dem Regelwerk gilt, entscheidet betrieb/sicht.ts anzeigeSprache (sonst die des
 * Regelwerks, A-17) – die Sicht trägt darum immer eine Locale.
 */
export type AnzeigeSprache = 'regelwerk' | SprachCode

/**
 * Wo Racecourse A und B auf der Anzeigetafel liegen (nur Parallelslalom, also nur UIM): nebeneinander (A bzw. B links)
 * oder untereinander (A bzw. B oben) – je nach Standort der Tafel, so wie die Racecourses vom Publikum aus liegen
 * (Entscheidung des Nutzers vom 16.11.2026). Vorgabe `a-links`.
 */
export type ParallelAnordnung = 'a-links' | 'b-links' | 'a-oben' | 'b-oben'

/** Einstellungen der Anzeigetafel (und ab E2/E3 der Startfolge im Betrieb). */
export interface AnzeigeEinstellungen {
  /** Kopfzeile über allen Bereichen; `null` = Name und Jahr der Veranstaltung, '' = keine. */
  kopfzeile: string | null
  /** Welche Bereiche die gemeinsame Anzeigetafel zeigt, in dieser Reihenfolge; [] = alle in der Folge der Verzahnung. */
  bereiche: BereichId[]
  /** Den vorigen Start mit anzeigen. */
  davor: boolean
  /** Den Namen des Parcours anzeigen. */
  parcoursName: boolean
  /** Herkunft wie auf den Wertungslisten: eine Darstellung oder `aus`; bei `originMode` 'none' ohnehin keine. */
  herkunft: ErgebnisHerkunft
  namen: AnzeigeNamen
  /** Feinjustage der Schriftgröße, 0,7 bis 1,3. */
  skala: number
  sprache: AnzeigeSprache
  /** Die Logos der Listen auf der Anzeigetafel zeigen – nur auf der Tafel am Bedienrechner. */
  logos: boolean
  /** Lage von Racecourse A und B auf der Anzeigetafel (Parallelslalom, nur UIM); Start-Freigabe bleibt bei A vor B. */
  parallelAnordnung: ParallelAnordnung
  /** E3: so viele Starts „am Steg“ bzw. „vor Steg“ (Zuschauerliste, Prognose). */
  amSteg: number
  vorSteg: number
  /** E2: Beim Verschieben die Verzahnung halten (die Spur rutscht mit). */
  verzahnungHalten: boolean
  /** E3: eigene Startabstände je Klasse in Sekunden; nur Abweichungen, die Vorgabe wird beim Lesen aufgelöst. */
  abstaende: Partial<Record<ClassId, number>>
  /**
   * W2 (F4, 21.11.2026): Rückstand einer digital erfassten Liste, ab dem die Start-Freigabe warnt – seit dem Feldtest
   * 21.11.2026 (Befund 8, WKR_ANNAHMEN N8) AB so vielen offenen gezeigten Starts, vorher „mehr als“ (1–20, Vorgabe
   * WKR_ANNAHMEN.rueckstandVorgabe = 1; wkr/lage.ts).
   */
  wkrRueckstand: number
  /**
   * W2 (F4): bei Rückstand nur warnen (Zeile über „Nächster Start“) oder vor jedem Zeigen nachfragen – gesperrt wird
   * nie. Vorgabe seit dem Feldtest 21.11.2026 „nachfragen“ (WKR_ANNAHMEN.warnungVorgabe).
   */
  wkrWarnung: WkrWarnung
  /**
   * Fassung der WKR-Vorgaben (Prüfbefund 21.11.2026): 2 = seit dem Feldtest (N8, R = 1/„nachfragen“). Ein Stand ohne
   * sie stammt aus W2; migrate() hebt dort genau die alte Vorgabe 2/„warnen“ einmal auf die neue (WKR_VORGABE_FASSUNG).
   */
  wkrFassung: number
  /**
   * Auto-Modus der Start-Freigabe (Nutzer 21.11.2026, P-03: „Es kann auch einen Auto-Modus geben, der automatisch
   * weiterschaltet, wenn alle WKR ihre Eintragung abgeschickt haben“): Vorgabe aus. Wirkt nur, wenn jede Parcours-Liste
   * des Bereichs digital, aktiv und mit Gerät ist (wkr/ampel.ts, WKR_ANNAHMEN.autoModus, AM6).
   */
  wkrAuto: boolean
}

/** Wie die Start-Freigabe auf Rückstand der WKR-Erfassung reagiert (F4): nie sperren. */
export type WkrWarnung = 'warnen' | 'nachfragen'

// --- Sicht ---------------------------------------------------------------------------------------

/** Die Herkunft eines Starters, wie sie die Anzeigetafel zeigt (Teil von lib/origin.ts `HerkunftAnzeige`). */
export interface SichtHerkunft {
  text: string
  klartext: string
  /** Nur bei „nur Flagge“: das Kürzel daneben. */
  druck: string
  /** Textalternative der Flagge; leer, wenn der Name daneben steht. */
  alt: string
  flagge?: Flagge
}

/** Ein Starter in der öffentlichen Sicht: nie Geburtsdatum, Gewicht, Geschlecht. */
export interface SichtStarter {
  startNr: string
  /** Vorname und Nachname nach der Einstellung `namen`; '' bei „ohne“. */
  name: string
  klasse: ClassId
  /** `null`: keine Herkunft (aus, Clubmeisterschaft, leer). */
  herkunft: SichtHerkunft | null
}

/** Eine Klasse, wie die Anzeigetafel sie nennt – in deren Sprache (unter UIM heißt E „Dolphin“). */
export interface SichtKlasse {
  /** Nur der Name: „1“, „Dolphin“. */
  name: string
  /** Mit Wort: „Klasse 1“, „Class Dolphin“. */
  titel: string
  farbe: string
}

/** Ein Punkt in der Sicht: Kennung, Überschrift in der Sprache der Tafel, die Läufe darin. */
export interface SichtPunkt {
  id: PunktId
  titel: string
  /** Die Läufe des Punkts: [n], mit „Versuche nacheinander“ [1 … n]. */
  laeufe: number[]
}

/**
 * Ein Paar des Parallelslaloms in der Sicht (ab sv 4, E4): wer auf Racecourse A und B fährt. `null` heißt „leer“ –
 * ein Dummy, ein gelöschter Starter oder ein X „nicht gestartet“ in diesem Attempt; das Paar sagt nicht, welches
 * davon (Abmeldungen gehören nicht in die Sicht). Die Anzeigetafel zeigt die Seite leer
 * (BETRIEB_ANNAHMEN.parallelLeereSeite). Die Kennung (`SichtStart.key`) der öffentlichen Sicht trägt dagegen die IDs
 * laut Plan – auch die einer leeren Seite; die Zuschauersicht bildet ihre Kennung nur aus `a` und `b`.
 */
export interface SichtPaar {
  /** 1. oder 2. Attempt (Regel 960, Pkt. 4.4: im 2. sind Boote und Racecourses getauscht). */
  attempt: 1 | 2
  a: string | null
  b: string | null
}

/**
 * Ein Start in der Sicht. Manövrieren: ein Starter und sein Lauf. Parallelslalom (ab sv 4): ein Paar (`paar`) –
 * `starter` ist dann der Starter der ersten Seite, die fährt (A vor B; '' wenn keine), nur damit Klasse und Suche
 * auch dort etwas finden, wo ein Start als ein Starter gelesen wird; `lauf` ist der Attempt.
 */
export interface SichtStart {
  /**
   * Kennung des Starts (`refKey`) – für ZEIGEN, ZURUECK. Im Parallelslalom mit den IDs laut Plan, auch einer leeren
   * Seite (sie darf sich nicht ändern, Kritik K8). In der Zuschauersicht nur eindeutig, aus dem Gezeigten gebildet
   * (betrieb/sicht.ts `sichtZuschauer`) – dort verrät sie keine leere Seite.
   */
  key: string
  starter: string
  lauf: number
  punkt: PunktId
  /** Der Lauf in der Sprache der Tafel: „2. Lauf“, „Attempt 2“; im Parallelslalom Runde und Attempt („Preliminary heat · Attempt 1“). */
  titel: string
  /** Nur im Parallelslalom: die beiden Seiten. */
  paar?: SichtPaar
  /**
   * Ab sv 7 (Nutzer 26.11.2026, R11-11): Der Start wird wiederholt – ein früherer Versuch wurde nach einem Ausfall
   * abgebrochen. Ohne Grund und ohne Werte; `titel` trägt dazu „Wiederholung“ in der Sprache der Tafel. Fehlt = nein.
   * Seit 27.11.2026 (R13-02) auch an einem Paar; wiederholt nur ein Boot, ist die andere Seite in `paar` `null` (die Form
   * blieb, `sv` 7).
   */
  wiederholung?: true
  /**
   * Ab sv 8, nur mit `wiederholung` (Prüfbefund 27.11.2026): wie oft ein Versuch dieses Starts bisher abgebrochen wurde
   * (≥ 1; fehlt = 0). Die Start-Freigabe schickt die Zahl mit „Wiederholung (Ausfall)“ und „Doch keine Wiederholung“ mit
   * (WIEDERHOLUNG_AUSFALL/_AUFHEBEN `abbrueche`) – so trifft eine verspätete Action nie einen späteren Versuch
   * (BETRIEB_ANNAHMEN.wiederholungGebunden). Nicht in der Zuschauersicht.
   */
  abbrueche?: number
  /**
   * Ab sv 7, nur an `aktuell`/`vorig`: Dieser gezeigte Versuch ist abgebrochen (Ausfall, Wiederholung entschieden) –
   * die Start-Freigabe nimmt ihn nicht mehr „zurück“. Fehlt = nein.
   */
  abgebrochen?: true
}

/** Ein Bereich in der Sicht. */
export interface SichtBereich {
  id: BereichId
  /** Name in der Sprache der Tafel („Parcours 1“ → „Course 1“). */
  name: string
  art: 'manoevrieren' | 'parallel'
  /** Betrieb möglich: Verzahnung (bzw. Runde) festgeschrieben. */
  fest: boolean
  /** Der laufende Punkt: der letzte begonnene im Programm; `null`, solange keiner begonnen ist. */
  punkt: SichtPunkt | null
  /** Der erste Punkt des Programms, der nicht begonnen ist. */
  naechsterPunkt: SichtPunkt | null
  /** „Im Boot“: der zuletzt gezeigte Start. */
  aktuell: SichtStart | null
  vorig: SichtStart | null
  /** Seit wann `aktuell` steht (Zeit des Hosts, ms); die Dauer rechnet das Gerät. */
  seit: number | null
  /** Die nächsten offenen Starts begonnener Punkte (höchstens amSteg + vorSteg + 1); der erste ist der nächste. */
  offen: SichtStart[]
  /** Zahl aller offenen Starts begonnener Punkte. */
  offenZahl: number
  /** Nicht erledigte Starts vor dem Zeiger (Nachmeldung, entferntes X, verpasster Lauf). */
  nachzuholen: SichtStart[]
  meldung: Meldung | null
  // --- ab sv 2 (E2: Steuerung an der Start-Freigabe) ---
  /** Die begonnenen Punkte; Starts anderer Punkte warten (die Start-Freigabe kennzeichnet sie). */
  begonnen: PunktId[]
  /**
   * Alle offenen Starts ALLER Punkte in ihrer Folge, auch nicht begonnener (ohne zurückgestellte, ohne
   * „Boot fehlt“): „Anderen Starter wählen“ – die nächsten und die Suche nach Startnummer (B-5, S-4).
   */
  waehlbar: SichtStart[]
  /** Zurückgestellte Starts (B-3), in der Folge. */
  zurueckgestellt: SichtStart[]
  /**
   * Ab sv 7 (Nutzer 26.11.2026, R11-11): „Wiederholung offen“ – Starts, deren Versuch nach einem Ausfall abgebrochen
   * wurde und die noch nicht wieder eingereiht sind, in der Folge. Ohne Grund und ohne Werte.
   */
  wiederholung: SichtStart[]
  /**
   * Ab sv 8 (Nutzer 27.11.2026, R13-01; vorher nur am Bedienrechner): die gezeigten Starts der begonnenen Punkte, die
   * gelten (nicht abgebrochen), der jüngste zuerst – die Wahl für „Wiederholung (Ausfall)“ an der Start-Freigabe, am
   * Bedienrechner wie auf dem Freigabe-Handy (betrieb/folge.ts gefahreneStarts); seit 27.11.2026 (R13-02) auch die Paare
   * des Parallelslaloms (`paar` nur mit den Booten, die in diesem Versuch fuhren). Ohne Abmeldungen – die bekommt nur
   * das Freigabe-Handy, und nur für diese Starts (wkr/freigabe.ts `ausfallGesperrt`). Nicht in der Zuschauersicht.
   */
  gefahren: SichtStart[]
  /** Starts ausgesetzter Klassen („Boot fehlt“, V-5/L-7), in der Folge. */
  bootFehlt: SichtStart[]
  /** Der Punkt, auf den sich Aussetzen und Vorziehen der Klassen beziehen (betrieb/folge.ts `arbeitsPunkt`). */
  arbeitsPunkt: SichtPunkt | null
  /** Alle Punkte des Programms in ihrer Folge – für „vor/nach Lauf n“ (S-6) und „Einsteigen ab …“. */
  programm: SichtPunkt[]
  /** Die Klassen des Arbeitspunkts in der Folge ihres nächsten Starts, ausgesetzte dahinter (B-9, B-10). */
  klassenFolge: SichtKlassenStand[]
  /** „Andere Klassen vorziehen“, solange eine Klasse aussetzt (V-5). */
  vorziehen: boolean
  /** Die Folge weicht von der Verzahnung ab (verschoben, vorgezogen, Klasse ausgesetzt …). */
  abweichend: boolean
  /** „Einsteigen ab …“: je Punkt (und je Klasse darin) der erste noch nicht gezeigte Start – Kennung für BETRIEB_AB. */
  einstieg: SichtEinstieg[]
}

/** Eine Klasse an der Start-Freigabe (B-9, B-10). */
export interface SichtKlassenStand {
  klasse: ClassId
  /** So viele Starts der Klasse stehen im Arbeitspunkt noch aus (offen oder „Boot fehlt“). */
  offen: number
  /** Das Boot fehlt: Die Klasse setzt aus. */
  ausgesetzt: boolean
  /** Lässt sich vorziehen: Sie teilt ihre Spur mit einer anderen fahrenden Klasse und setzt nicht aus. */
  verschiebbar: boolean
}

/**
 * Ein Einstieg für „Einsteigen ab …“: der erste noch nicht gezeigte (und nicht entfallene) Start eines Punkts
 * bzw. einer Klasse darin – als Start, damit die Start-Freigabe ihn nennen kann, auch wenn er schon „ohne
 * Anzeige“ erledigt ist (sein Starter steht dafür in `starter`).
 */
export interface SichtEinstieg extends SichtStart {
  /** `null`: der erste Start des Punkts überhaupt. */
  klasse: ClassId | null
}

/**
 * Die öffentliche Sicht (betrieb/sicht.ts `sichtOeffentlich`): alles, was Anzeigetafel,
 * Zuschauer und Start-Freigabe sehen. Zeitunabhängig – „seit m:ss“ rechnet der Bildschirm.
 */
export interface OeffentlicheSicht {
  /**
   * Fassung der Sicht; steigt, wenn sich ihre Form ändert (2: Steuerung der Etappe E2; 3: Startabstände und
   * „am Steg“/„vor Steg“ für die Prognose, Etappe E3; 4: Bereich `parallel` mit Paaren, `SichtStart.paar`, E4;
   * 5: `einst.parallelAnordnung`, Lage von Racecourse A und B, 16.11.2026; 6: SichtPaar ohne `finale`, das Kleine
   * Finale ist eine eigene Runde `runde:small`, 21.11.2026; 7: Wiederholung nach Ausfall – SichtBereich.wiederholung,
   * SichtStart.wiederholung/abgebrochen, 26.11.2026; 8: SichtBereich.gefahren in jeder Sicht – die Start-Freigabe auf
   * dem Handy löst die Wiederholung aus, Nutzer 27.11.2026, R13-01; 9: Form unverändert – zählt mit der Listen-Sicht
   * `lv` 14 mit, weil nur `sv` ein Gerät mit altem Programm neu laden lässt, betrieb/sicht.ts SICHT_FASSUNG, Prüfbefund
   * 27.11.2026; 10: Form unverändert – zählt mit `lv` 15 mit, die WKR-Maske in jeder Sprache, Plan Sprachen Scheibe A7,
   * 28.11.2026; 11: Form unverändert – `sprache` hat neue Werte (cs, ar), die ein Gerät mit älterem Programm nicht kennt,
   * Plan Sprachen Scheibe B1, 28.11.2026; 12: ebenso neun weitere Sprachen, Scheibe B4, 29.11.2026; 13: Form unverändert
   * – zählt mit `lv` 16 mit, Texte der Codes aus dem Programm des Geräts, 30.11.2026). Gilt auch für die Zuschauersicht.
   */
  sv: 13
  /** Kopfzeile; '' = keine. */
  kopf: string
  /** Name der Veranstaltung (ab sv 2) – für `{veranstaltung}` in den Meldungsvorlagen (betrieb/meldungen.ts). */
  veranstaltung: string
  sprache: Locale
  skala: number
  /** Nur auf der Tafel am Bedienrechner und nur mit mindestens einem Logo. */
  logos?: { links: LogoBild | null; rechts: LogoBild | null }
  /** Darstellung; ab sv 3 auch, wie viele Starts „am Steg“ und „vor Steg“ stehen (Zuschauerliste, Zeit bis zum Vorsteg). */
  einst: SichtEinstellungen
  /** Die Bereiche der gemeinsamen Anzeigetafel (`#/anzeige`), in ihrer Reihenfolge. */
  auswahl: BereichId[]
  /** Die Klassen, die in der Sicht vorkommen. */
  klassen: Partial<Record<ClassId, SichtKlasse>>
  /**
   * Ab sv 3: der Startabstand je Klasse in ganzen Sekunden, wie die Prognose ihn nimmt – gemessen (ab drei
   * Messungen) oder die Vorgabe (betrieb/prognose.ts `startabstandImBetrieb`). Für jede Klasse in `klassen`.
   * Zeitunabhängig: ändert sich nur mit einem neuen gezeigten Start oder einer Einstellung (Kritik K28).
   */
  abstaende: Partial<Record<ClassId, number>>
  /** Nur die Starter, die in der Sicht vorkommen. */
  starter: Record<string, SichtStarter>
  /** Alle Bereiche in der Folge der Verzahnung. */
  bereiche: SichtBereich[]
}

/** Darstellung in der Sicht. */
export interface SichtEinstellungen {
  davor: boolean
  parcoursName: boolean
  /** So viele Starts stehen „am Steg“ (nach dem im Boot), danach `vorSteg` „vor Steg“ (`anzeige.amSteg/vorSteg`). */
  amSteg: number
  vorSteg: number
  /**
   * Ab sv 5: Lage von Racecourse A und B auf der Anzeigetafel (`anzeige.parallelAnordnung`) – in der Sicht, damit
   * auch entfernte Anzeigetafeln (ab E6) sie bekommen. Nur, wenn die Sicht den Bereich Parallelslalom hat (unter DM
   * gibt es ihn nicht, auch nicht dem Namen nach). Nicht in der Zuschauersicht: Deren Karten nennen A und B.
   */
  parallelAnordnung?: ParallelAnordnung
}

// --- Zuschauersicht ------------------------------------------------------------------------------

/**
 * Ein Bereich der Zuschauersicht (betrieb/sicht.ts `sichtZuschauer`): nur, was die Zuschauerliste zeigt – kein
 * Bedienfeld der Start-Freigabe (BETRIEB_ANNAHMEN.zuschauerSchmal).
 */
export interface ZuschauerBereich {
  id: BereichId
  name: string
  art: 'manoevrieren' | 'parallel'
  /** Der laufende Punkt; `null`, solange keiner begonnen ist. */
  punkt: SichtPunkt | null
  /** Der erste Punkt des Programms, der nicht begonnen ist („Lauf 2 beginnt …“). */
  naechsterPunkt: SichtPunkt | null
  /** „Im Boot“. */
  aktuell: SichtStart | null
  /** Seit wann `aktuell` steht (Zeit des Hosts, ms) – Grundlage der Restzeit in der Prognose. */
  seit: number | null
  /**
   * Die offene Folge der begonnenen Punkte, ganz: der erste ist der Nächste. Die ersten `einst.amSteg` stehen
   * „am Steg“, die nächsten `einst.vorSteg` „vor Steg“, danach die übrigen – jeder mit Wartezeit.
   */
  frei: SichtStart[]
  /** Starts begonnener Punkte, deren Boot fehlt (ohne Wartezeit, L-7), in der Folge. */
  bootFehlt: SichtStart[]
  meldung: Meldung | null
}

/**
 * Die Zuschauersicht: was die Zuschauerliste (`#/zuschauer`, später der Zuschauer-Link) sieht – eine Teilmenge der
 * öffentlichen Sicht, aus ihr abgeleitet. Nie Geburtsdatum, Gewicht, Geschlecht, Werte, Abmeldungen; nur Starter,
 * die hier vorkommen; keine Bedienangaben, keine Logos.
 */
export interface ZuschauerSicht {
  sv: OeffentlicheSicht['sv']
  kopf: string
  sprache: Locale
  einst: Pick<SichtEinstellungen, 'parcoursName' | 'amSteg' | 'vorSteg'>
  /** Die Klassen der Starter hier (Klassenfilter, Farbe, Name in der Sprache der Liste). */
  klassen: Partial<Record<ClassId, SichtKlasse>>
  /** Startabstand je Klasse (wie {@link OeffentlicheSicht.abstaende}) für die Wartezeit. */
  abstaende: Partial<Record<ClassId, number>>
  starter: Record<string, SichtStarter>
  bereiche: ZuschauerBereich[]
}
