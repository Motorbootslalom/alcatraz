import type { Catalog } from './kern'
import allgemein from './ar/allgemein'
import veranstaltung from './ar/veranstaltung'
import starter from './ar/starter'
import verzahnung from './ar/verzahnung'
import parallel from './ar/parallel'
import erfassung from './ar/erfassung'
import wertung from './ar/wertung'
import listen from './ar/listen'
import listenoptionen from './ar/listenoptionen'
import aufbauten from './ar/aufbauten'
import verlauf from './ar/verlauf'
import betrieb from './ar/betrieb'
import wkrGeraet from './ar/wkrGeraet'
import bogen from './ar/bogen'

/**
 * Arabischer Katalog (Plan Sprachen, Scheibe B1, 28.11.2026; von rechts nach links, SPRACHDATEN.ar.richtung).
 * Muss genau die Schlüssel von `de.ts` liefern.
 * Die Teile in ar/ sind wie in de/ geschnitten; jeder prüft seine Schlüssel gegen den deutschen Teil.
 */
const ar: Catalog = {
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

export default ar
