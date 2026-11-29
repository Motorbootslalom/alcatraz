import type { Catalog } from './kern'
import allgemein from './et/allgemein'
import veranstaltung from './et/veranstaltung'
import starter from './et/starter'
import verzahnung from './et/verzahnung'
import parallel from './et/parallel'
import erfassung from './et/erfassung'
import wertung from './et/wertung'
import listen from './et/listen'
import listenoptionen from './et/listenoptionen'
import aufbauten from './et/aufbauten'
import verlauf from './et/verlauf'
import betrieb from './et/betrieb'
import wkrGeraet from './et/wkrGeraet'
import bogen from './et/bogen'

/**
 * Estnischer Katalog (Plan Sprachen, Scheibe B4, 29.11.2026). Muss genau die Schlüssel von `de.ts` liefern.
 * Die Teile in et/ sind wie in de/ geschnitten; jeder prüft seine Schlüssel gegen den deutschen Teil.
 */
const et: Catalog = {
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

export default et
