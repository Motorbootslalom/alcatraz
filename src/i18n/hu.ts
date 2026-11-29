import type { Catalog } from './kern'
import allgemein from './hu/allgemein'
import veranstaltung from './hu/veranstaltung'
import starter from './hu/starter'
import verzahnung from './hu/verzahnung'
import parallel from './hu/parallel'
import erfassung from './hu/erfassung'
import wertung from './hu/wertung'
import listen from './hu/listen'
import listenoptionen from './hu/listenoptionen'
import aufbauten from './hu/aufbauten'
import verlauf from './hu/verlauf'
import betrieb from './hu/betrieb'
import wkrGeraet from './hu/wkrGeraet'
import bogen from './hu/bogen'

/**
 * Ungarischer Katalog (Plan Sprachen, Scheibe B4, 29.11.2026). Muss genau die Schlüssel von `de.ts` liefern.
 * Die Teile in hu/ sind wie in de/ geschnitten; jeder prüft seine Schlüssel gegen den deutschen Teil.
 */
const hu: Catalog = {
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

export default hu
