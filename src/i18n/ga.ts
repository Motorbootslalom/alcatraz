import type { Catalog } from './kern'
import allgemein from './ga/allgemein'
import veranstaltung from './ga/veranstaltung'
import starter from './ga/starter'
import verzahnung from './ga/verzahnung'
import parallel from './ga/parallel'
import erfassung from './ga/erfassung'
import wertung from './ga/wertung'
import listen from './ga/listen'
import listenoptionen from './ga/listenoptionen'
import aufbauten from './ga/aufbauten'
import verlauf from './ga/verlauf'
import betrieb from './ga/betrieb'
import wkrGeraet from './ga/wkrGeraet'
import bogen from './ga/bogen'

/**
 * Irischer Katalog (Plan Sprachen, Scheibe B4, 29.11.2026). Muss genau die Schlüssel von `de.ts` liefern.
 * Die Teile in ga/ sind wie in de/ geschnitten; jeder prüft seine Schlüssel gegen den deutschen Teil.
 */
const ga: Catalog = {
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

export default ga
