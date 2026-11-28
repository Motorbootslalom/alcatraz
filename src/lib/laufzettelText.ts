import { t, type Locale, type MessageKey } from '../i18n'
import { INLINE_SPRACHE, uebersetzt } from '../config/sprache'
import type { SprachCode } from '../i18n/sprachen'

// Die Arbeitsschritte der Auswertung auf dem Laufzettel stehen in config/einstellungen.yaml –
// deutsch, wie alles dort. In einer anderen Sprache der Oberfläche werden die mitgelieferten
// Schritte übersetzt (wie die Spaltenkürzel in lib/ergebnisText.ts); eigene bleiben, wie sie sind.
// Der Laufzettel ist eine Liste: Er reicht die Übersetzung der Listensprache herein
// (lib/listensprache.ts); ohne sie gilt die Oberfläche.
const SCHRITTE: Record<string, MessageKey> = {
  Auswertung: 'runsheet.steps',
  'Wertungsliste sortiert nach Startnummer drucken (geheftet mit den WKR-Listen)': 'runsheet.step.byNumber',
  'Wertungsliste sortiert nach Platz': 'runsheet.step.byPlace',
  Kontrolliert: 'runsheet.step.checked',
  Unterschrieben: 'runsheet.step.signed',
  Ausgehangen: 'runsheet.step.posted',
  'An die ML geschickt': 'runsheet.step.sent',
  // Nur auf dem Zettel des letzten Laufs:
  'Einsicht der Mannschaftsleiter (kein Aushang)': 'runsheet.step.review',
  'Gesamtergebnis gedruckt': 'runsheet.step.overallPrinted',
  'Gesamtergebnis kontrolliert': 'runsheet.step.overallChecked',
}

/** Ein Arbeitsschritt (oder die Überschrift darüber), übersetzt mit `uebersetze`. */
export const schrittText = (text: string, uebersetze: (key: MessageKey) => string = t) => (SCHRITTE[text] ? uebersetze(SCHRITTE[text]) : text)

/**
 * Ein Arbeitsschritt in der Sprache der Liste: Nennt das Regelwerk den Wortlaut selbst (`en`, nach dem Regelbuch
 * formuliert – inline, A-10), gilt er in seiner Sprache; sonst die Übersetzung der mitgelieferten Schritte; einen
 * eigenen Schritt des Regelwerks ohne sie trägt die Kette A-6 (Englisch, wenn es ihn nennt, sonst Deutsch). Für
 * Deutsch und Englisch wie bisher (Scheibe A5, 28.11.2026: vorher nur `'de' | 'en'`).
 */
export function schrittIn(schritt: { text: string; en?: string }, sprache: Locale, uebersetze: (key: MessageKey) => string = t): string {
  const eigen: Partial<Record<SprachCode, string>> = schritt.en ? { [INLINE_SPRACHE]: schritt.en } : {}
  const eigener = eigen[sprache]
  if (eigener) return eigener
  if (SCHRITTE[schritt.text]) return uebersetze(SCHRITTE[schritt.text])
  return uebersetzt(sprache, { ...eigen, de: schritt.text })
}
