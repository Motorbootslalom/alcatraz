import type { Catalog } from './kern'
import allgemein from './lv/allgemein'
import veranstaltung from './lv/veranstaltung'
import starter from './lv/starter'
import verzahnung from './lv/verzahnung'
import parallel from './lv/parallel'
import erfassung from './lv/erfassung'
import wertung from './lv/wertung'
import listen from './lv/listen'
import listenoptionen from './lv/listenoptionen'
import aufbauten from './lv/aufbauten'
import verlauf from './lv/verlauf'
import betrieb from './lv/betrieb'
import wkrGeraet from './lv/wkrGeraet'
import bogen from './lv/bogen'

/**
 * Lettischer Katalog (Plan Sprachen, Scheibe B4, 29.11.2026). Muss genau die Schlüssel von `de.ts` liefern.
 * Die Teile in lv/ sind wie in de/ geschnitten; jeder prüft seine Schlüssel gegen den deutschen Teil.
 */
const lv: Catalog = {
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

export default lv
