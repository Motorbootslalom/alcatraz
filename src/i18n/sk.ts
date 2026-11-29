import type { Catalog } from './kern'
import allgemein from './sk/allgemein'
import veranstaltung from './sk/veranstaltung'
import starter from './sk/starter'
import verzahnung from './sk/verzahnung'
import parallel from './sk/parallel'
import erfassung from './sk/erfassung'
import wertung from './sk/wertung'
import listen from './sk/listen'
import listenoptionen from './sk/listenoptionen'
import aufbauten from './sk/aufbauten'
import verlauf from './sk/verlauf'
import betrieb from './sk/betrieb'
import wkrGeraet from './sk/wkrGeraet'
import bogen from './sk/bogen'

/**
 * Slowakischer Katalog (Plan Sprachen, Scheibe B4, 29.11.2026). Muss genau die Schlüssel von `de.ts` liefern.
 * Die Teile in sk/ sind wie in de/ geschnitten; jeder prüft seine Schlüssel gegen den deutschen Teil.
 */
const sk: Catalog = {
  ...allgemein,
  ...veranstaltung,
  ...starter,
  ...verzahnung,
  ...parallel,
  ...erfassung,
  ...wertung,
  ...listen,
  ...listenoptionen,
  ...aufbauten,
  ...verlauf,
  ...betrieb,
  ...wkrGeraet,
  ...bogen,
}

export default sk
