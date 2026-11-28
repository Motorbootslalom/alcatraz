import type { Catalog } from './kern'
import allgemein from './cs/allgemein'
import veranstaltung from './cs/veranstaltung'
import starter from './cs/starter'
import verzahnung from './cs/verzahnung'
import parallel from './cs/parallel'
import erfassung from './cs/erfassung'
import wertung from './cs/wertung'
import listen from './cs/listen'
import listenoptionen from './cs/listenoptionen'
import aufbauten from './cs/aufbauten'
import verlauf from './cs/verlauf'
import betrieb from './cs/betrieb'
import wkrGeraet from './cs/wkrGeraet'
import bogen from './cs/bogen'

/**
 * Tschechischer Katalog (Plan Sprachen, Scheibe B1, 28.11.2026). Muss genau die Schlüssel von `de.ts` liefern.
 * Die Teile in cs/ sind wie in de/ geschnitten; jeder prüft seine Schlüssel gegen den deutschen Teil.
 */
const cs: Catalog = {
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

export default cs
