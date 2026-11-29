import type { Catalog } from './kern'
import allgemein from './pl/allgemein'
import veranstaltung from './pl/veranstaltung'
import starter from './pl/starter'
import verzahnung from './pl/verzahnung'
import parallel from './pl/parallel'
import erfassung from './pl/erfassung'
import wertung from './pl/wertung'
import listen from './pl/listen'
import listenoptionen from './pl/listenoptionen'
import aufbauten from './pl/aufbauten'
import verlauf from './pl/verlauf'
import betrieb from './pl/betrieb'
import wkrGeraet from './pl/wkrGeraet'
import bogen from './pl/bogen'

/**
 * Polnischer Katalog (Plan Sprachen, Scheibe B4, 29.11.2026). Muss genau die Schlüssel von `de.ts` liefern.
 * Die Teile in pl/ sind wie in de/ geschnitten; jeder prüft seine Schlüssel gegen den deutschen Teil.
 */
const pl: Catalog = {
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

export default pl
