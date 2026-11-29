// Glossar als Seite je Sprache und Hinweis oben in jeder README.<id>.md (Nutzer 29.11.2026: „in Landessprache und in
// Englisch. Deutsch sollte in den anderen Sprachen nicht auftauchen“).
//
//   npm run glossar:seiten            schreibt src/i18n/glossar/<id>.md und den Hinweis in README.<id>.md
//   npm run glossar:seiten -- --pruefe  schreibt nichts, endet mit 1, wenn eine Datei nicht dem Stand entspricht
//
// Quelle: src/i18n/glossar/begriffe.yaml (Begriffe, `erklaerungEn`) und glossar/<id>.yaml (Übersetzung, Block
// `seite` mit den Texten der Landessprache). Aufbau der Seite und des Hinweises: src/i18n/glossarSeite.ts. Dieselbe
// Prüfung macht glossar.test.ts – nach jeder Änderung am Glossar dieses Skript laufen lassen.
//
// Läuft mit Node ohne Bundler wie scripts/sprachen-bericht.ts (die Module unter src/i18n/ haben dafür keine Importe
// außer Typen).

import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { load as yamlLoad } from 'js-yaml'
import { istSprachCode, SPRACHDATEN, type SprachCode } from '../src/i18n/sprachen.ts'
import {
  glossarSeite,
  glossarSeitePfad,
  mitReadmeHinweis,
  readmeHinweis,
  readmePfad,
  type GlossarSeitenEintrag,
  type GlossarSeitenSprache,
  type GlossarSeitenTexte,
} from '../src/i18n/glossarSeite.ts'
import type { GlossarUebersetzung } from '../src/i18n/pruefung.ts'

const WURZEL = resolve(dirname(fileURLToPath(import.meta.url)), '..')

/** Englischer Name einer Sprache für die Einleitung („the Czech translation“) – vom Intl der Umgebung, nicht übersetzt. */
const englischerName = (id: string): string => new Intl.DisplayNames(['en'], { type: 'language' }).of(id) ?? id

export interface GlossarDatei {
  pfad: string
  inhalt: string
}

/** Alle Dateien, die das Glossar erzeugt, mit ihrem Soll-Inhalt (glossar.test.ts nimmt dieselbe Rechnung). */
export function glossarDateien(wurzel: string = WURZEL): GlossarDatei[] {
  const ordner = join(wurzel, 'src', 'i18n', 'glossar')
  const lies = (datei: string): unknown => yamlLoad(readFileSync(join(ordner, datei), 'utf8'))
  const eintraege = ((lies('begriffe.yaml') as { begriffe: GlossarSeitenEintrag[] }).begriffe ?? []) as GlossarSeitenEintrag[]
  const ids = readdirSync(ordner)
    .filter((n) => n.endsWith('.yaml') && n !== 'begriffe.yaml')
    .map((n) => n.replace(/\.yaml$/, ''))
    .filter((id): id is SprachCode => istSprachCode(id))
  const dateien: GlossarDatei[] = []
  for (const id of ids) {
    const sprache = lies(`${id}.yaml`) as { seite: GlossarSeitenTexte; begriffe: Record<string, GlossarUebersetzung> }
    const daten: GlossarSeitenSprache = { id, endonym: SPRACHDATEN[id].endonym, englisch: englischerName(id), richtung: SPRACHDATEN[id].richtung }
    dateien.push({ pfad: glossarSeitePfad(id), inhalt: glossarSeite(daten, sprache.seite, eintraege, sprache.begriffe) })
    const readme = readFileSync(join(wurzel, readmePfad(id)), 'utf8')
    dateien.push({ pfad: readmePfad(id), inhalt: mitReadmeHinweis(readme, readmeHinweis(daten, sprache.seite)) })
  }
  return dateien
}

function main(): void {
  const nurPruefen = process.argv.includes('--pruefe')
  const abweichend: string[] = []
  for (const { pfad, inhalt } of glossarDateien()) {
    const ziel = join(WURZEL, pfad)
    let jetzt = ''
    try {
      jetzt = readFileSync(ziel, 'utf8')
    } catch {
      // neue Seite
    }
    if (jetzt === inhalt) continue
    abweichend.push(pfad)
    if (!nurPruefen) writeFileSync(ziel, inhalt)
  }
  if (nurPruefen) {
    if (abweichend.length > 0) {
      console.log(`Nicht auf dem Stand (npm run glossar:seiten):\n  ${abweichend.join('\n  ')}`)
      process.exitCode = 1
    } else console.log('Glossar-Seiten und README-Hinweise sind auf dem Stand.')
  } else console.log(abweichend.length > 0 ? `Geschrieben:\n  ${abweichend.join('\n  ')}` : 'Nichts zu tun.')
}

if (import.meta.url === `file://${process.argv[1]}`) main()
