import { PARCOURS_HERKUNFT as herkunft } from './parcoursQuelle'
import type { MessageKey } from '../i18n'
import { bidiIsoliert, mitRtlTeil } from '../i18n/sprachen'
import { bogenText } from '../config/sprache'
import type { Sprache } from '../types'

/**
 * Die Namensnennung der Parcours-Zeichnungen als eine Zeile Text – für den gedruckten Bogen,
 * wo es keine Links gibt: Urheber, Hinweis auf die Bearbeitung, Quelle mit Stand und Lizenz
 * (CC BY-NC-SA 4.0 Abschnitt 3(a)). Am Bildschirm steht dasselbe mit Links in
 * components/ParcoursNachweis.vue.
 *
 * In der Sprache des Bogens (`BogenTexte.sprache`), nie in der der Oberfläche – auf gedruckten Blättern gilt die
 * Listensprache (23.11.2026: vorher t(), dann stand auf dem englischen Fahrweg-Bogen einer UIM-Veranstaltung bei
 * deutscher Oberfläche die deutsche Zeile). Zweisprachig je Teil „Landessprache / English“ wie die übrigen Bogentexte
 * (config/sprache.ts bogenText, seit 28.11.2026 für jedes Paar „X+en“); Adresse und Lizenzname stehen nur einmal.
 */
export function nachweisZeile(sprache: Sprache): string {
  // Steht ein Teil der Sprache von rechts nach links, kommt jedes Stück in Bidi-Isolierung (Scheibe A9, 28.11.2026,
  // RTL4): Adresse, Stand und Lizenzname sind lateinisch und stießen sonst mit Klammern und Punkten an die arabischen
  // Stücke – die Klammer um den Stand spränge auf die falsche Seite. Für jede Sprache von links nach rechts bleibt die
  // Zeile Zeichen für Zeichen, wie sie war.
  const stueck = mitRtlTeil(sprache) ? bidiIsoliert : (t: string) => t
  const text = (key: MessageKey, params?: object) => stueck(bogenText(sprache, key, params))
  const quelle = stueck(herkunft.repo.replace(/^https?:\/\//, ''))
  return `${text('parcours.credit', { author: herkunft.urheber })} ${text('parcours.creditSource')} ${quelle} (${text('parcours.creditRevision', { commit: herkunft.commit.slice(0, 7) })}) · ${text('parcours.creditLicense')} ${stueck(herkunft.lizenz)}`
}
