import { describe, expect, it } from 'vitest'
import de from './de'
import en from './en'
import { SPRACHDATEN } from './sprachen'
import {
  fremdeZeichen,
  glossarLuecken,
  istKurz,
  istNfc,
  KOPIEN_HOECHSTENS,
  kopien,
  laengenGrenze,
  platzhalter,
  pruefeKatalog,
  uneinheitlich,
  zuLang,
  zuUebersetzen,
} from './pruefung'

// Die Prüfwerkzeuge der Übersetzungen (Plan Sprachen 28.11.2026, §5.4, Scheibe A8) an gebauten Katalogen: In Phase A
// gibt es nur de/ und en/, die Fallen der neuen Sprachen (drei Zahlformen, Diakritika, Kopien) stehen darum hier.

describe('Pflichtprüfung je Katalog (pruefeKatalog)', () => {
  const quelle = { 'a.titel': 'Titel', 'a.zahl': '{n} Starter | {n} Starter', 'a.name': 'Start {nr} – {name}' }

  it('eine angenommene tschechische Übersetzung mit drei Zahlformen ist in Ordnung', () => {
    const cs = { 'a.titel': 'Název', 'a.zahl': '{n} startující | {n} startující | {n} startujících', 'a.name': 'Start {nr} – {name}' }
    expect(pruefeKatalog(cs, quelle, SPRACHDATEN.cs.plural)).toEqual([])
  })

  it('meldet fehlende, leere und überzählige Schlüssel, falsche Platzhalter und Formen, NFC und fremde Zeichen', () => {
    const kaputt = {
      'a.titel': '  ',
      'a.zahl': '{n} startující | {anzahl} startujících',
      'a.extra': 'zu viel',
    }
    const befunde = pruefeKatalog(kaputt, quelle, SPRACHDATEN.cs.plural)
    expect(befunde.map((b) => [b.key, b.art])).toEqual([
      ['a.titel', 'leer'],
      ['a.zahl', 'platzhalter'],
      ['a.zahl', 'formen'],
      ['a.name', 'fehlt'],
      ['a.extra', 'fremd'],
    ])
    // „č“ zerlegt (c + Haken) sieht gleich aus, ist aber ein anderer Text; ein kyrillisches „с“ ebenso.
    const zerlegt = 'Název č'
    expect(istNfc(zerlegt)).toBe(false)
    expect(istNfc(zerlegt.normalize('NFC'))).toBe(true)
    const tarnung = { 'a.titel': zerlegt, 'a.zahl': '{n} с | {n} c | {n} c', 'a.name': '{nr} {name}' }
    expect(pruefeKatalog(tarnung, quelle, SPRACHDATEN.cs.plural).map((b) => [b.key, b.art])).toEqual([
      ['a.titel', 'nfc'],
      ['a.zahl', 'zeichen'],
    ])
  })

  it('lateinisch mit allen Erweiterungen, Ziffern, Satzzeichen und Zeichen wie → ✓ Σ – nichts davon fremd', () => {
    for (const text of ['Čeština', 'Łódź', 'Gaeilge: Éire', 'Ľubovoľný ŕ', 'Ő ű', 'Ā ē ū ķ ļ ņ', 'Ą ę', 'õ ä ö ü š ž', '„Ő“ – «x» → ✓ ✕ ◆ ⏸ Σ 1,5 kg'])
      expect(fremdeZeichen(text), text).toEqual([])
    expect(fremdeZeichen('Сtart α')).toEqual(['С', 'α'])
  })

  it('Platzhalter je einmal und sortiert – die Folge darf in jeder Sprache anders sein', () => {
    expect(platzhalter('{b} und {a}, wieder {b}')).toEqual(['a', 'b'])
    expect(platzhalter('ohne')).toEqual([])
  })
})

describe('Kopien (Plan §5.4: höchstens 5 % wie Deutsch oder Englisch)', () => {
  it('nichts zu übersetzen: Platzhalter, Einheiten, Codes und was überall gleich heißt', () => {
    for (const text of ['{n} min', '(+{kg} kg)', '{h} h {min} min', '—', '…', 'Start {nr}', 'Dummy', 'O.O.D.', '{n} X: {nrs}', 'iPhone'])
      expect(zuUebersetzen(text), text).toBe(false)
    for (const text of ['Name', 'Racecourse {rc}', 'Disq.', 'Team', 'Top {n}']) expect(zuUebersetzen(text), text).toBe(true)
  })

  it('drei von 40 Texten kopiert liegt über der Grenze, zwei genau darauf, ein übersetzter Katalog darunter', () => {
    const vorlage = Object.fromEntries(Array.from({ length: 40 }, (_, i) => [`k.${i}`, `Text Nummer ${i}`]))
    const uebersetzt = Object.fromEntries(Object.keys(vorlage).map((k, i) => [k, `Text číslo ${i}`]))
    expect(kopien(uebersetzt, [vorlage])).toEqual({ zaehlbar: 40, kopiert: [], anteil: 0 })
    const zwei = { ...uebersetzt, 'k.1': vorlage['k.1'], 'k.2': vorlage['k.2'] }
    expect(kopien(zwei, [vorlage]).kopiert).toEqual(['k.1', 'k.2'])
    expect(kopien(zwei, [vorlage]).anteil).toBe(KOPIEN_HOECHSTENS)
    expect(kopien({ ...zwei, 'k.3': vorlage['k.3'] }, [vorlage]).anteil).toBeGreaterThan(KOPIEN_HOECHSTENS)
    // Was nichts zu übersetzen hat, zählt weder mit noch als Kopie.
    expect(kopien({ ...uebersetzt, 'k.min': '{n} min' }, [{ ...vorlage, 'k.min': '{n} min' }]).zaehlbar).toBe(40)
  })

  it('heute: Englisch gleicht dem Deutschen nur bei wenigen Texten (Name, Team, Server …)', () => {
    const { kopiert, anteil } = kopien(en, [de])
    expect(anteil).toBeLessThanOrEqual(KOPIEN_HOECHSTENS)
    expect(kopiert).toContain('event.name')
    expect(kopiert).not.toContain('bogen.start')
  })
})

describe('Bericht: Länge, Uneinheitliches, Glossar (warnt nur)', () => {
  it('Kurzschlüssel: Reiter, Spaltenköpfe, Kürzel, Bogentexte und kurze Knöpfe der WKR-Maske', () => {
    expect(['nav.listen', 'betrieb.reiter.start', 'results.col.ziel', 'individual.col.time', 'short.name', 'bogen.nr'].every((k) => istKurz(k, 'x'))).toBe(true)
    expect(istKurz('wkr.geraet.disqKnopf', 'DISQ')).toBe(true)
    expect(istKurz('wkr.geraet.erklaerung', 'A whole sentence that explains a lot')).toBe(false)
    expect(istKurz('app.notSaved', 'x')).toBe(false)
  })

  it('Grenze max(1,5 × englisch, englisch + 6); Zahlformen nach der längsten', () => {
    expect(laengenGrenze('Lists')).toBe(11)
    expect(laengenGrenze('Interleaving')).toBe(18)
    expect(laengenGrenze('{n} driver | {n} drivers')).toBe(17)
    const vorlage = { 'nav.listen': 'Lists', 'nav.betrieb': 'Operation', 'app.lang': 'kurz' }
    const texte = { 'nav.listen': 'Seznamy', 'nav.betrieb': 'Provoz na místě závodu', 'app.lang': 'ein sehr langer Satz ohne Grenze' }
    expect(zuLang(texte, vorlage).map((z) => [z.key, z.grenze])).toEqual([['nav.betrieb', 15]])
  })

  it('derselbe englische Text verschieden übersetzt', () => {
    const vorlage = { a: 'Gate', b: 'Gate', c: 'Pontoon', d: '{n} min', e: '{n} min' }
    const texte = { a: 'Brána', b: 'Branka', c: 'Molo', d: '{n} min', e: '{n} minut' }
    const funde = uneinheitlich(texte, vorlage)
    expect(funde.map((f) => [f.vorlage, [...f.fassungen]])).toEqual([['Gate', [['Brána', ['a']], ['Branka', ['b']]]]])
  })

  it('Glossar: englischer Begriff im Text, Stamm der Übersetzung fehlt (Groß/klein egal, ganze Wörter)', () => {
    const vorlage = { a: 'Race official at gate 1', b: 'Race officials', c: 'Unofficial', d: 'Gate 2' }
    const texte = { a: 'Rozhodčí u brány 1', b: 'Rozhodčích', c: 'Neoficiální', d: 'Sudí 2' }
    const begriffe = [{ en: 'race official', stamm: 'rozhod' }, { en: 'gate', stamm: 'brán' }]
    expect(glossarLuecken(texte, vorlage, begriffe, 'cs').map((l) => [l.key, l.begriff.en])).toEqual([['d', 'gate']])
  })
})
