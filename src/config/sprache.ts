import type { ParallelRunde, Sprache } from '../types'
import { rundenName } from '../planung/parallelRunden'
import { BIDI_ISOLIERT, bidiIsoliert, mitRtlTeil, SPRACH_ANNAHMEN, SPRACH_CODES, sprachName, zeileInRichtung, type SprachCode } from '../i18n/sprachen'
import { tIn, type Locale, type MessageKey, type Params } from '../i18n/kern'

// Sprachen der Listen und Fehlertexte (Plan Sprachen 28.11.2026, Scheibe A5). Ein Regelwerk nennt in `sprachen`, was es
// anbietet; zweisprachig gibt es nur „X + English“ (A-9). Texte kommen aus drei Quellen, zusammengesetzt wird hier:
// die YAML-Texte (deutsch, Englisch inline, die übrigen aus config/i18n/<id>.yaml – A-10) über `uebersetzt`, die
// festen Texte der Bögen aus den i18n-Katalogen (`bogen.*`, A-11) über `bogenText`/`bogenTexte`.
// Rein: i18n/kern.ts und i18n/sprachen.ts haben weder Vue noch Speicher.

/** Die Sprache der YAML-Texte selbst (text, titel …) – ein Regelwerk ohne `sprachen` bietet nur sie (A-10). */
export const GRUNDSPRACHE: Locale = SPRACH_ANNAHMEN.ablage.grund

/** Die Sprache, deren Texte inline im Regelwerk und in config/i18n/en.yaml stehen (`en`, `titelEn` …, A-10). */
export const INLINE_SPRACHE: Locale = SPRACH_ANNAHMEN.ablage.inline

/** Die zweite Sprache jedes Paars (A-9). */
const PAAR_MIT = SPRACH_ANNAHMEN.paareMit

/** Die Teile einer Sprache: eine allein oder die beiden eines Paars, die Landessprache zuerst. */
export function teileSprache(sprache: Sprache): [SprachCode] | [SprachCode, SprachCode] {
  const [erste, zweite] = sprache.split('+') as [SprachCode, SprachCode | undefined]
  return zweite ? [erste, zweite] : [erste]
}

/**
 * Die eine Sprache, wo nur eine Platz hat: die Sprache selbst, bei einem Paar „X+en“ die Landessprache X (Scheibe A7,
 * 28.11.2026; vorher nur „de+en“ → de, WKR_ANNAHMEN G9, jetzt SG2) – so trägt die WKR-Maske eine Sprache je Knopf.
 */
export function hauptSprache(sprache: Sprache): SprachCode {
  return teileSprache(sprache)[0]
}

/** Eine Sprache der Listen zur Wahl: Kennung, Eigenname (sprachName) und Kürzel für die Zelle („CS+EN“). */
export interface SprachEintrag {
  id: Sprache
  name: string
  kurz: string
}

/**
 * Alle Sprachen der Listen: die zwölf aus SPRACH_CODES, dahinter je Landessprache ihr Paar mit Englisch (A-9) – die
 * Folge der Sprachwahl, also wie bisher Deutsch, English, Deutsch + English vor den neuen.
 * `kurz`: für die Wahl in einer Zelle der WKR-Einteilung, neben dem Namen – dort ist kein Platz
 * für „Deutsch + English“ (Entscheidung des Nutzers vom 15.11.2026: platzsparend je Zelle).
 * `name`: der Eigenname aus i18n/sprachen.ts sprachName (A-20, seit 28.11.2026 – eine Stelle für Sprachnamen).
 * Was ein Regelwerk davon anbietet: {@link sprachenFuer}.
 */
export const SPRACHEN: ReadonlyArray<SprachEintrag> = [
  ...SPRACH_CODES,
  ...SPRACH_CODES.filter((s) => s !== PAAR_MIT).map((s) => `${s}+${PAAR_MIT}` as Sprache),
].map((id) => ({ id, name: sprachName(id), kurz: id.toUpperCase() }))

export function isSprache(x: unknown): x is Sprache {
  return SPRACHEN.some((s) => s.id === x)
}

/** Bietet ein Regelwerk mit diesen `sprachen` die Sprache an? Bei einem Paar müssen es beide Teile sein. */
export function bietetSprache(sprachen: readonly string[], sprache: Sprache): boolean {
  return teileSprache(sprache).every((teil) => sprachen.includes(teil))
}

/** Die Einträge von {@link SPRACHEN}, die ein Regelwerk mit diesen `sprachen` anbietet – in derselben Folge. */
export function sprachenFuer(sprachen: readonly string[]): ReadonlyArray<SprachEintrag> {
  return SPRACHEN.filter((s) => bietetSprache(sprachen, s.id))
}

/**
 * Ein Text je Sprache: deutsch immer (der Wortlaut der YAML-Dateien), die übrigen, soweit es sie gibt – Englisch
 * inline, jede weitere aus ihrer Datei (A-10).
 */
export type TextTabelle = { de: string } & Partial<Record<SprachCode, string>>

/**
 * Der Text einer Sprache aus der Tabelle. Fehlt er oder ist er leer, gilt die Kette SPRACH_ANNAHMEN.rueckfall (A-6:
 * Englisch, dann Deutsch) – ein Loch auf einem tschechischen Bogen zeigt Englisch, die Sprache des Regelwerks.
 */
function textIn(teil: SprachCode, texte: TextTabelle): string {
  return quelleIn(teil, texte).text
}

/** Wie {@link textIn}, mit der Sprache, aus der der Text kommt (nach der Kette A-6 – auch Englisch als Rückfall). */
function quelleIn(teil: SprachCode, texte: TextTabelle): { quelle: SprachCode; text: string } {
  for (const s of [teil, ...SPRACH_ANNAHMEN.rueckfall]) {
    if (s === GRUNDSPRACHE) return { quelle: s, text: texte.de }
    const text = texte[s]
    if (text) return { quelle: s, text }
  }
  return { quelle: GRUNDSPRACHE, text: texte.de }
}

/**
 * Jeder Teil der Sprache für sich, dann verbunden; `trenner` steht dazwischen und darf auf den ersten Teil sehen. Stehen
 * beide Teile gleich da (Übersetzung fehlt, oder sie schreibt sich gleich: Start, Disq., Σ), steht der Text nur einmal.
 *
 * Schreibt ein Teil von rechts nach links („ar+en“), steht jeder Teil in Bidi-Isolierung (Scheibe A9, 28.11.2026, RTL4):
 * Sonst nähme der Algorithmus der Schreibrichtung Zahlen und Zeichen an der Grenze zur anderen Schrift mit – die „1“
 * aus „Gate 1“ rutschte neben den arabischen Teil. Die Zeichen sind unsichtbar und haben keine Breite; der Trenner sieht
 * den Text ohne sie. Für jedes Paar von links nach rechts („de+en“, „cs+en“) bleibt die Ausgabe Zeichen für Zeichen, wie
 * sie war.
 */
function paar(sprache: Sprache, text: (teil: SprachCode) => string, trenner: (erster: string) => string): string {
  const [erste, zweite] = teileSprache(sprache)
  const erster = text(erste)
  if (!zweite) return erster
  const zweiter = text(zweite)
  if (zweiter === erster) return erster
  const teil = mitRtlTeil(sprache) ? bidiIsoliert : (t: string) => t
  return `${teil(erster)}${trenner(erster)}${teil(zweiter)}`
}

/**
 * Ein Wert hinter einem Text des Blatts – „Klasse / Class Dolphin“, „Seite / Page 1 / 2“, „WKR / Race official:“. Steht
 * der letzte Teil in Bidi-Isolierung (ein Paar mit einem Teil von rechts nach links, RTL4), kommt der Wert mit hinein
 * (Scheibe A9, RTL9, Sichtprüfung 28.11.2026): Sonst stünde er von rechts nach links am anderen Ende der Zeile, und der
 * englische Teil läse sich „1 Class“. `wert` bringt seinen Trenner mit (` Dolphin`, `:`). Ohne Isolierung – jedes Paar
 * von links nach rechts, jede einzelne Sprache – einfach angehängt, Zeichen für Zeichen wie vorher.
 */
export function wertAnhaengen(text: string, wert: string): string {
  const { ende } = BIDI_ISOLIERT
  return text.endsWith(ende) ? `${text.slice(0, -ende.length)}${wert}${ende}` : `${text}${wert}`
}

/** Auf einer Zeile: „Tor 1 / Gate 1“; enthält der erste Teil selbst „ / “ (Tor 1 / 3 / 5), trennt „ · “ die Sprachen. */
const aufEinerZeile = (erster: string) => (erster.includes(' / ') ? ' · ' : ' / ')

/**
 * Text in der Sprache; zweisprachig auf einer Zeile: „Landessprache / English“. Enthält
 * der Text selbst „ / “ (Tor 1 / 3 / 5), trennt „ · “ die beiden Sprachen.
 */
export function uebersetzt(sprache: Sprache, texte: TextTabelle): string {
  return paar(sprache, (teil) => textIn(teil, texte), aufEinerZeile)
}

/**
 * Wie {@link uebersetzt}, für ganze Sätze: zweisprachig untereinander.
 *
 * Hat die Sprache einen Teil von rechts nach links („ar“, „ar+en“), trägt jede Zeile vorn die Marke der Richtung IHRER
 * Quelle (i18n zeileInRichtung, RTL10 – seit 28.11.2026 auch für den Aushang der Codes, SP-01) statt der
 * Bidi-Isolierung je Teil: Die Hinweise des Aushangs lesen sie mit `unicode-bidi: plaintext` (styles/aushang.css), eine
 * englische Zeile – Übersetzung oder Rückfall A-6 – steht dann von links nach rechts und links bündig, wie auf den
 * Bögen (config/build.ts, Hinweise der Legende). Jede Sprache von links nach rechts bleibt Zeichen für Zeichen.
 */
export function uebersetztBlock(sprache: Sprache, texte: TextTabelle): string {
  if (!mitRtlTeil(sprache)) return paar(sprache, (teil) => textIn(teil, texte), () => '\n')
  const [erste, zweite] = teileSprache(sprache).map((teil) => quelleIn(teil, texte))
  // Gleicher Text in beiden Teilen (Übersetzung fehlt): nur einmal, wie in `paar`.
  const teile = zweite && zweite.text !== erste.text ? [erste, zweite] : [erste]
  return teile.flatMap(({ quelle, text }) => text.split('\n').map((zeile) => zeileInRichtung(quelle, zeile))).join('\n')
}

/**
 * Ein Text der i18n-Kataloge auf dem Blatt (A-11): in der Sprache des Bogens, zweisprachig je Teil wie
 * {@link uebersetzt}. Hat eine Sprache noch keinen Katalog, gilt die Kette von tIn (A-6).
 */
export function bogenText(sprache: Sprache, key: MessageKey, params?: Params): string {
  return paar(sprache, (teil) => tIn(teil, key, params), aufEinerZeile)
}

/** Der Vorgabename eines Parcours (state/reducer/verzahnung.ts: „Parcours n“) – nur er wird übersetzt. */
const VORGABE_PARCOURS = /^Parcours (\d+)$/

/** Siehe {@link BogenTexte.parcoursName}. */
export function parcoursName(name: string, sprache: Sprache): string {
  const n = VORGABE_PARCOURS.exec(name.trim())
  return n ? bogenText(sprache, 'bogen.parcours', { n: n[1] }) : name
}

/**
 * Ein Parcours-Name, wie er auf dem Blatt steht, in einer anderen Sprache (Scheibe A7, 28.11.2026, WKR_ANNAHMEN SG4):
 * Nur wenn `text` genau so aus einem Vorgabenamen „Parcours n“ in `von` entstand, steht er in `nach`; ein Eigenname
 * (von Hand vergeben) und alles Unbekannte bleibt, wie es ist. Für das WKR-Gerät, das den Namen im Stand nicht kennt.
 */
export function parcoursNameIn(text: string, von: Sprache, nach: Sprache): string {
  for (const [n] of text.matchAll(/\d+/g)) {
    const vorgabe = `Parcours ${n}`
    if (parcoursName(vorgabe, von) === text) return parcoursName(vorgabe, nach)
  }
  return text
}

/** Feste Texte auf den Listen (außer den Spaltennamen, siehe i18n/en.yaml); Wortlaut in i18n/<id>/bogen.ts. */
export interface BogenTexte {
  /**
   * Die Sprache, in der diese Texte stehen – für Texte, die aus i18n kommen und auf demselben Blatt stehen
   * (23.11.2026: die Namensnennung der Parcours-Zeichnung, lib/parcoursNachweis.ts nachweisZeile; vorher in der
   * Sprache der Oberfläche, also auf englischen UIM-Bögen bei deutscher Oberfläche deutsch).
   */
  sprache: Sprache
  nr: string
  /** Kopf der Klassen-Spalte, wenn mehrere Klassen auf einer Liste stehen (Clubmeisterschaft). */
  klasseKurz: string
  wkr: string
  wkrPlatzhalter: string
  unterschrift: string
  rueckseite: string
  klasse(id: string): string
  /** Mehrere Klassen im Kopf einer gemeinsamen Liste: „Klassen 1, 2, 3“. */
  klassen(ids: readonly string[]): string
  /** Zusatz der Zwischenüberschrift, wenn eine Klasse auf der nächsten Seite weitergeht. */
  fortsetzung: string
  /** Zwischenüberschrift der Leerzeilen, die sich die Klassen einer Seite teilen (Clubmeisterschaft). */
  nachmeldungen: string
  /** Nur der Name der Klasse („7“, „Dolphin“) – für die Klassen-Spalte. */
  klasseName(id: string): string
  lauf(n: number): string
  /**
   * Der Name eines Parcours auf dem Blatt. Der Vorgabename „Parcours n“
   * (state/reducer/veranstaltung.ts, verzahnung.ts) steht englisch als „Course n“ (Regel 960
   * Pkt. 4.3.2 „course“); ein von Hand vergebener Name ist ein Eigenname und bleibt, wie er ist.
   */
  parcoursName(name: string): string
  seite(n: number, von: number): string
  /**
   * Listen des Parallelslaloms (lib/parallelBogen.ts). Englisch nach Regel 960: „racecourse“, „attempt“, die Runden
   * nach Pkt. 5.2.2 und 5.2.6 (Belege in i18n/en/bogen.ts und planung/parallelRunden.ts). Den Dummy kennt die
   * Regel nicht – er ist Organisation.
   */
  start: string
  attempt: string
  dummy: string
  /** Ein Start ohne Starter (beide eines Paares entfernt): Die Zeile bleibt, die Positionen auch. */
  entfaellt: string
  racecourse(kennung: string): string
  runde(runde: string): string
  /**
   * Listen ohne Lauf (Knoten) in der digitalen WKR-Erfassung (W5.3, 22.11.2026): der „Bereich“ am Tisch und der
   * „Punkt“ der ganzen Liste (wkr/sicht.ts) – in der Sprache der Liste wie die übrigen Kopfzeilen des Geräts.
   */
  tisch: string
  alleStarter: string
}

export function bogenTexte(sprache: Sprache, klassenNamen: Record<string, string> = {}): BogenTexte {
  const t = (key: MessageKey, params?: Params) => bogenText(sprache, key, params)
  const name = (id: string) => klassenNamen[id] ?? id
  return {
    sprache,
    nr: t('bogen.nr'),
    klasseKurz: t('bogen.klasseKurz'),
    wkr: wertAnhaengen(t('bogen.wkr'), ':'),
    wkrPlatzhalter: t('bogen.wkrPlatzhalter'),
    unterschrift: t('bogen.unterschrift'),
    rueckseite: t('bogen.rueckseite'),
    // Nur das Wort ist übersetzt, der Name der Klasse steht einmal dahinter: „Klasse / Class Dolphin“.
    klasse: (id) => wertAnhaengen(t('bogen.klasse'), ` ${name(id)}`),
    klassen: (ids) => wertAnhaengen(t('bogen.klassen'), ` ${ids.map(name).join(', ')}`),
    fortsetzung: t('bogen.fortsetzung'),
    nachmeldungen: t('bogen.nachmeldungen'),
    klasseName: name,
    lauf: (n) => t('bogen.lauf', { n }),
    parcoursName: (n) => parcoursName(n, sprache),
    seite: (n, von) => wertAnhaengen(t('bogen.seite'), ` ${n} / ${von}`),
    start: t('bogen.start'),
    attempt: t('bogen.attempt'),
    dummy: t('bogen.dummy'),
    entfaellt: t('bogen.entfaellt'),
    racecourse: (kennung) => t('bogen.racecourse', { kennung }),
    tisch: t('bogen.tisch'),
    alleStarter: t('bogen.alleStarter'),
    // Dieselben Schlüssel wie die Oberfläche (parallel.round.*, rundenName – A-11): Eine Wiederholung nennt ihre
    // Runde und ab der zweiten ihre Nummer, damit sich auf dem Papier die Wiederholung zum Vorlauf von der zum
    // Halbfinale und die erste von der zweiten unterscheidet. Zweisprachig je Sprache für sich: „Vorlauf –
    // Wiederholung / Preliminary heat – Re-run“.
    runde: (runde) => paar(sprache, (teil) => rundenName(runde as ParallelRunde, (key, params) => tIn(teil, key, params)), aufEinerZeile),
  }
}
