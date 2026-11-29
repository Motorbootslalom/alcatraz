import type { Catalog } from './kern'
import allgemein from './lt/allgemein'
import veranstaltung from './lt/veranstaltung'
import starter from './lt/starter'
import verzahnung from './lt/verzahnung'
import parallel from './lt/parallel'
import erfassung from './lt/erfassung'
import wertung from './lt/wertung'
import listen from './lt/listen'
import listenoptionen from './lt/listenoptionen'
import aufbauten from './lt/aufbauten'
import verlauf from './lt/verlauf'
import betrieb from './lt/betrieb'
import wkrGeraet from './lt/wkrGeraet'
import bogen from './lt/bogen'

/**
 * Litauischer Katalog (Plan Sprachen, Scheibe B4, 29.11.2026). Muss genau die Schlüssel von `de.ts` liefern.
 * Die Teile in lt/ sind wie in de/ geschnitten; jeder prüft seine Schlüssel gegen den deutschen Teil.
 */
const lt: Catalog = {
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

export default lt
