import { dezimalzeichen, locale, tIn, type Locale, type MessageKey } from '../i18n'
import type { AbstandArt } from './ergebnis'
import { formatClock, formatSeconds, formatTimeDisplay } from './time'

// Texte der Wertungslisten und der Erfassung: Zahlen mit Komma oder Punkt, „disq.“, und die
// wenigen Spaltenkürzel des Fahrwegs, die ein deutsches Wort sind. Reaktiv, weil die Sprache
// bei jedem Aufruf gefragt wird. Komma oder Punkt sagt i18n `dezimalzeichen` (SPRACHDATEN,
// A-5, Scheibe A2 vom 28.11.2026) – vorher hieß es hier „Deutsch Komma, sonst Punkt“; die
// neuen Sprachen schreiben außer Irisch ein Komma.
//
// Die Erfassung ist Bedienung und nimmt die Sprache der Oberfläche (die Funktionen unten);
// die Wertungslisten sind Listen und binden dieselben Funktionen mit {@link ergebnisTexte}
// an die Listensprache (lib/listensprache.ts).

// Die Kürzel kommen aus dem Fahrweg (config/kurzform.ts) und sind deutsch; übersetzt wird nur, was ein Wort ist.
const SPALTEN: Record<string, MessageKey> = {
  'Steg AB': 'results.col.stegAb',
  'Steg AN': 'results.col.stegAn',
  Ziel: 'results.col.ziel',
  Boje: 'results.col.boje',
  MüB: 'results.col.mueb',
}

/** Die Texte in einer Sprache; `sprache` wird bei jedem Aufruf gefragt. */
export function ergebnisTexte(sprache: () => Locale) {
  const zeichen = () => dezimalzeichen(sprache())
  /** Die Zeit-Funktionen (lib/time.ts) schreiben ein Komma; in Sprachen mit Dezimalpunkt wird es ein Punkt. */
  const dezimal = (text: string) => (zeichen() === ',' ? text : text.replaceAll(',', '.'))
  /** Punkte (Sekunden) als „ss,00“. */
  const sekundenText = (centis: number | null) => (centis === null ? '' : dezimal(formatSeconds(centis)))
  return {
    /** Das Dezimalzeichen der Sprache – so erscheinen Zeiten auch beim Tippen. */
    dezimalZeichen: zeichen,
    /** Eine Zeit in der Erfassung nach dem Verlassen des Feldes: „mm:ss,00 (ss,00)“. */
    zeitAnzeige: (centis: number) => dezimal(formatTimeDisplay(centis)),
    /** Eine Roh-Eingabe („1,2345“) mit dem Dezimalzeichen der Sprache, zum Weitertippen. */
    zeitRoh: (roh: string) => (zeichen() === ',' ? roh : roh.replace(',', '.')),
    /** Gefahrene Zeit als „mm:ss,00“. */
    zeitText: (centis: number | null) => (centis === null ? '' : dezimal(formatClock(centis))),
    sekundenText,
    /** Eine Punkte-Zelle: „disq.“ statt einer Zahl, leer solange das Ergebnis offen ist. */
    punkteZelle: (disq: boolean, centis: number | null) => (disq ? tIn(sprache(), 'results.dsq') : sekundenText(centis)),
    /** Ein Abstand als Zelle: „+12,34“, leer ohne Abstand. */
    abstandZelle: (centis: number | null | undefined) => (centis === null || centis === undefined ? '' : `+${sekundenText(centis)}`),
    abstandTitel: (art: AbstandArt) => tIn(sprache(), `results.gap.${art}`),
    /** Kopf einer Fahrweg-Spalte. */
    spaltenText: (label: string) => (SPALTEN[label] ? tIn(sprache(), SPALTEN[label]) : label),
  }
}

/** In der Sprache der Oberfläche. */
export const { dezimalZeichen, zeitAnzeige, zeitRoh, zeitText, sekundenText, punkteZelle, abstandZelle, abstandTitel, spaltenText } = ergebnisTexte(() => locale.value)
