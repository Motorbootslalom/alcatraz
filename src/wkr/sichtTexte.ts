// Texte der Fehlercodes und Disq.-Buchstaben: nicht auf der Leitung, sondern aus dem Programm des Geräts (Nutzer
// 30.11.2026, WKR_ANNAHMEN TX1/TX2). Die Regelwerke sind eingebaut und lassen sich nicht selbst ändern – dieselben
// Texte stehen im Programm des Bedienrechners und des Geräts. Über ntfy gingen sie je Klasse und Feld mit und machten
// bei der DM fast die Hälfte der Sicht aus (gate135, alle Klassen: 4071 → 2221 Byte versiegelt, Messung 30.11.2026).
//
// Der Host schickt die Sicht ohne `text` an den Katalog-Einträgen und Disq.-Buchstaben, dafür mit seiner
// Programmfassung `pf` (Commit, lib/build.ts BUILD_COMMIT). Das Gerät füllt die Texte beim Empfang nach Code aus seinem
// Regelwerk – in der Sprache der Masken (aus „X+en“ X, SG2), wie der Host sie baut – und vergleicht `pf` mit seiner
// eigenen Fassung (GeraetFreigabe warnt, wenn sie nicht zusammenpassen). Nach Code reicht: Codes und Buchstaben sind
// je Regelwerk eindeutig über alle Kataloge (config/regelwerke.test.ts hält das fest), auch eigene Aufbauten
// verweisen nur auf Kataloge des Regelwerks. Struktur, Codes, Punkte, `max`, `danach`, `aus` kommen weiter vom Host;
// Spalten- und Bojenköpfe ebenso (eigene Aufbauten kennt nur der Host).
//
// Rein, ohne Vue und ohne Speicher.

import { configFor, resolveRegelwerkId } from '../config/konfig'
import { hauptSprache } from '../config/sprache'
import type { ListenSicht, MaskenFeld } from './sicht'

type Klassen = ListenSicht['klassen']

/** Die Masken je Klasse mit umgebauten Feldern – jede Klasse, jedes Feld ein neues Objekt (nie die des Eingangs). */
function jeFeld(klassen: Klassen, feld: (f: MaskenFeld) => MaskenFeld): Klassen {
  const out: Klassen = {}
  for (const [k, v] of Object.entries(klassen) as [keyof Klassen, Klassen[keyof Klassen]][]) {
    if (!v) continue
    out[k] = { ...v, felder: v.felder ? v.felder.map(feld) : null }
  }
  return out
}

/**
 * Die Sicht, wie sie auf die Leitung geht (Host, geraete/host.ts): ohne die Texte der Katalog-Einträge und
 * Disq.-Buchstaben, mit der Programmfassung `programm` ('' = unbekannt, dann ohne `pf`). Die Form ist die einer
 * ListenSicht, deren `text` fehlt – nur für JSON gedacht.
 */
export function sichtOhneTexte(sicht: ListenSicht, programm: string): unknown {
  const ohne = <T extends { text: string }>({ text: _, ...rest }: T): Omit<T, 'text'> => rest
  const klassen = jeFeld(sicht.klassen, (f) => {
    const out = { ...f } as Record<string, unknown>
    if (f.katalog) out.katalog = f.katalog.map(ohne)
    if (f.disq) out.disq = f.disq.map(ohne)
    return out as unknown as MaskenFeld
  })
  return { ...sicht, klassen, ...(programm ? { pf: programm } : {}) }
}

/**
 * Die Sicht mit Texten (Gerät, geraete/erfassen.ts beim Empfang): jeder Katalog-Eintrag und Disq.-Buchstabe ohne
 * `text` bekommt den Text seines Codes aus dem Regelwerk `rw` dieses Programms, in der Sprache der Masken und nach der
 * Beschriftung `bs` wie am Host. Ein mitgeschickter Text bleibt. Kennt dieses Programm das Regelwerk oder den Code
 * nicht (Bedienrechner neuer), bleibt der Text leer – die Maske zeigt dann den Code allein, und die Warnung zur
 * Programmfassung sagt, warum. Immer ein neues Objekt; der Eingang bleibt unberührt (Grundlage der Differenzen).
 */
export function sichtMitTexten(roh: ListenSicht): ListenSicht {
  const bekannt = typeof roh.rw === 'string' && resolveRegelwerkId(roh.rw) === roh.rw
  const k = bekannt ? configFor({ regelwerk: roh.rw, sprache: hauptSprache(roh.sprache), ...(typeof roh.bs === 'string' ? { beschriftung: roh.bs } : {}) }) : null
  const katalog = new Map(k ? k.getLegende().gruppen.flatMap((g) => g.rows.map((r) => [r.code, r.text] as const)) : [])
  const disq = new Map(k ? k.getAllDisqs().map((d) => [d.code, d.text] as const) : [])
  const text = (e: { code: string; text?: unknown }, aus: ReadonlyMap<string, string>): string => (typeof e.text === 'string' ? e.text : (aus.get(e.code) ?? ''))
  const klassen = jeFeld(roh.klassen, (f) => {
    const out: MaskenFeld = { ...f }
    if (f.katalog) out.katalog = f.katalog.map((e) => ({ ...e, text: text(e, katalog) }))
    if (f.disq) out.disq = f.disq.map((d) => ({ ...d, text: text(d, disq) }))
    return out
  })
  return { ...roh, klassen }
}
