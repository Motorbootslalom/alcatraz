import type { Catalog } from './kern'
import allgemein from './hr/allgemein'
import veranstaltung from './hr/veranstaltung'
import starter from './hr/starter'
import verzahnung from './hr/verzahnung'
import parallel from './hr/parallel'
import erfassung from './hr/erfassung'
import wertung from './hr/wertung'
import listen from './hr/listen'
import listenoptionen from './hr/listenoptionen'
import aufbauten from './hr/aufbauten'
import verlauf from './hr/verlauf'
import betrieb from './hr/betrieb'
import wkrGeraet from './hr/wkrGeraet'
import bogen from './hr/bogen'

/**
 * Kroatischer Katalog (Plan Sprachen, Scheibe B4, 29.11.2026). Muss genau die Schlüssel von `de.ts` liefern.
 * Die Teile in hr/ sind wie in de/ geschnitten; jeder prüft seine Schlüssel gegen den deutschen Teil.
 */
const hr: Catalog = {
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

export default hr
