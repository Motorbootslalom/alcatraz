/**
 * Ein Datum aus einem Textfeld lesen (Entscheidung des Nutzers vom 15.11.2026): Die Datumswahl
 * des Browsers (`<input type="date">`) zeigt je nach Systemsprache mm/dd/yyyy – „das darf es nie
 * geben“. Die Felder sind deshalb Textfelder mit festem Muster (components/DatumFeld.vue):
 * deutsche Oberfläche TT.MM.JJJJ, englische JJJJ-MM-TT (Entscheidung vom 13.11.2026).
 *
 * Gelesen wird jede dieser Schreibweisen, gleich in welcher Oberfläche – getippt oder eingefügt:
 * - 2019-12-01, auch 2019-12-1
 * - 01.12.2019, 1.12.2019, auch mit Leerzeichen nach dem Punkt (1. 12. 2019, tschechisch und
 *   slowakisch) und mit einem Punkt am Ende (01.12.2019., kroatisch und lettisch)
 * - 2019. 12. 01., auch 2019.12.01 – das Jahr zuerst mit Punkten (ungarisch); steht das Jahr vorn,
 *   ist die Folge Jahr, Monat, Tag nie mehrdeutig
 * - 01/12/2019, 1/12/2019 – mit Schrägstrich IMMER Tag zuerst, nie Monat/Tag (auch 2019/12/01
 *   bleibt unbekannt)
 * Die Schreibweisen der neuen Sprachen (Plan Sprachen 28.11.2026, A-4, bestätigt 29.11.2026 R15-02) gelten
 * unabhängig von der Sprache der Oberfläche, wie die übrigen: Wer ein Datum aus einer
 * ungarischen Meldeliste einfügt, soll es nicht erst umschreiben müssen.
 * Ein Datum, das es nicht gibt (31.02.2019, Monat 13), heißt `ungueltig`, alles andere, was
 * keinem Muster folgt, `unbekannt`. Gespeichert wird JJJJ-MM-TT wie bisher.
 *
 * Rein: kein Date-Objekt, keine Zeitzone – ein Geburtsdatum ist ein Kalendertag.
 */
export type DatumGelesen = { art: 'leer' } | { art: 'ok'; iso: string } | { art: 'ungueltig' } | { art: 'unbekannt' }

const ISO = /^(\d{4})-(\d{1,2})-(\d{1,2})$/
// Tag zuerst mit Punkten; ein Punkt am Ende ist erlaubt (hr, lv: „01.12.2019.“).
const TAG_ZUERST_PUNKT = /^(\d{1,2})\s*\.\s*(\d{1,2})\s*\.\s*(\d{4})(?:\s*\.)?$/
// Tag zuerst mit Schrägstrichen – ohne Punkt am Ende, der gehört zu keiner Schreibweise mit Schrägstrich.
const TAG_ZUERST_STRICH = /^(\d{1,2})\s*\/\s*(\d{1,2})\s*\/\s*(\d{4})$/
// Jahr zuerst mit Punkten (hu: „2019. 12. 01.“), Punkt am Ende erlaubt. Mit Schrägstrich nie (Tag zuerst, oben).
const JAHR_ZUERST_PUNKT = /^(\d{4})\s*\.\s*(\d{1,2})\s*\.\s*(\d{1,2})(?:\s*\.)?$/

const zwei = (n: number) => String(n).padStart(2, '0')

/** Tage im Monat nach dem gregorianischen Kalender (Schaltjahr: durch 4, nicht durch 100, außer durch 400). */
export function tageImMonat(jahr: number, monat: number): number {
  if (monat === 2) return (jahr % 4 === 0 && jahr % 100 !== 0) || jahr % 400 === 0 ? 29 : 28
  return [4, 6, 9, 11].includes(monat) ? 30 : 31
}

/**
 * Ein Tag JJJJ-MM-TT um `jahre` Jahre verschoben – derselbe Tag im anderen Jahr; den 29. Februar gibt es dort nicht
 * immer, dann der 28. Kein Tag (leer, unlesbar) bleibt, wie er ist. Für die Beispielstarter, die mit dem Jahr der
 * Veranstaltung wandern (Nutzer 30.11.2026).
 */
export function verschiebeJahre(iso: string, jahre: number): string {
  if (!istTag(iso) || jahre === 0) return iso
  const jahr = Number(iso.slice(0, 4)) + jahre
  const monat = Number(iso.slice(5, 7))
  const tag = Math.min(Number(iso.slice(8, 10)), tageImMonat(jahr, monat))
  return `${String(jahr).padStart(4, '0')}-${iso.slice(5, 7)}-${String(tag).padStart(2, '0')}`
}

/** Gibt es diesen Tag? Dann JJJJ-MM-TT, sonst `null`. */
export function isoDatum(jahr: string, monat: number, tag: number): string | null {
  const j = Number(jahr)
  if (monat < 1 || monat > 12 || tag < 1 || tag > tageImMonat(j, monat)) return null
  return `${jahr}-${zwei(monat)}-${zwei(tag)}`
}

/**
 * Ist das ein gespeichertes Datum, also ein Tag, den es gibt, genau als JJJJ-MM-TT? Für das Datum
 * der Veranstaltung (Reducer, migrate, Warnung zum Geburtstag; 24.11.2026).
 */
export function istTag(iso: unknown): iso is string {
  if (typeof iso !== 'string') return false
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  return m !== null && isoDatum(m[1], Number(m[2]), Number(m[3])) === iso
}

/** Die Teile eines Datums nach einer der Schreibweisen oben, sonst `null`. */
function teileVon(s: string): { jahr: string; monat: string; tag: string } | null {
  const jahrZuerst = s.match(ISO) ?? s.match(JAHR_ZUERST_PUNKT)
  if (jahrZuerst) return { jahr: jahrZuerst[1], monat: jahrZuerst[2], tag: jahrZuerst[3] }
  const tagZuerst = s.match(TAG_ZUERST_PUNKT) ?? s.match(TAG_ZUERST_STRICH)
  return tagZuerst ? { jahr: tagZuerst[3], monat: tagZuerst[2], tag: tagZuerst[1] } : null
}

export function liesDatum(text: string): DatumGelesen {
  const s = text.trim()
  if (s === '') return { art: 'leer' }
  const teile = teileVon(s)
  if (!teile) return { art: 'unbekannt' }
  const ergebnis = isoDatum(teile.jahr, Number(teile.monat), Number(teile.tag))
  return ergebnis ? { art: 'ok', iso: ergebnis } : { art: 'ungueltig' }
}

/**
 * Excel zählt Tage seit dem 31.12.1899 (1 = 1.1.1900) und hält den 29.2.1900 für einen Tag, den
 * es nicht gab – ab Tag 61 (1.3.1900) ist deshalb der 30.12.1899 der Nullpunkt. Für eine
 * Seriennummer aus einer kopierten Zelle, die als Zahl statt als Datum formatiert ist.
 */
export function excelSeriennummer(n: number): string | null {
  if (!Number.isInteger(n) || n < 61 || n > 2958465) return null
  // Rechnen in UTC: ohne Sommerzeit und Ortszeit ist ein Tag immer 86 400 000 ms.
  return new Date(Date.UTC(1899, 11, 30) + n * 86_400_000).toISOString().slice(0, 10)
}
