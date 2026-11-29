import type { Catalog } from './kern'
import allgemein from './fi/allgemein'
import veranstaltung from './fi/veranstaltung'
import starter from './fi/starter'
import verzahnung from './fi/verzahnung'
import parallel from './fi/parallel'
import erfassung from './fi/erfassung'
import wertung from './fi/wertung'
import listen from './fi/listen'
import listenoptionen from './fi/listenoptionen'
import aufbauten from './fi/aufbauten'
import verlauf from './fi/verlauf'
import betrieb from './fi/betrieb'
import wkrGeraet from './fi/wkrGeraet'
import bogen from './fi/bogen'

/**
 * Finnischer Katalog (Plan Sprachen, Scheibe B4, 29.11.2026). Muss genau die Schlüssel von `de.ts` liefern.
 * Die Teile in fi/ sind wie in de/ geschnitten; jeder prüft seine Schlüssel gegen den deutschen Teil.
 */
const fi: Catalog = {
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

export default fi
