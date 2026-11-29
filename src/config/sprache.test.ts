import { describe, expect, it } from 'vitest'
import { bietetSprache, bogenText, bogenTexte, hauptSprache, isSprache, parcoursName, parcoursNameIn, SPRACHEN, sprachenFuer, teileSprache, uebersetzt, uebersetztBlock, wertAnhaengen } from './sprache'
import { nachweisZeile } from '../lib/parcoursNachweis'
import { PARCOURS_HERKUNFT } from '../lib/parcoursQuelle'
import { baue, configFor, ROH_QUELLE, ROH_REGELWERKE } from './konfig'
import { aufloesen } from './kurzform'
import type { RawPositionen, RawUebersetzung } from './schema'
import { SPRACH_CODES } from '../i18n/sprachen'
import type { Sprache } from '../types'

// Listensprache für N Sprachen (Plan Sprachen 28.11.2026, Scheibe A5): Einzelsprachen und Paare „X+en“ (A-9),
// Zusammensetzen je Teil mit der Kette A-6, Texte aus config/i18n/<id>.yaml (A-10). Tschechisch hat noch keine Datei
// und keinen Katalog – die Proben unten bauen sich eine, nur um zu prüfen, dass der Weg trägt.

describe('Sprachen der Listen (A-9)', () => {
  it('dreizehn Sprachen und je Landessprache ein Paar mit Englisch – nie zwei Landessprachen, nie „en+en“', () => {
    const ids = SPRACHEN.map((s) => s.id)
    expect(ids).toHaveLength(SPRACH_CODES.length * 2 - 1)
    // Folge wie bisher Deutsch, English, Deutsch + English vor den neuen.
    expect(ids.slice(0, 2)).toEqual(['de', 'en'])
    expect(ids.filter((id) => id.includes('+'))[0]).toBe('de+en')
    expect(ids).toContain('ga+en')
    expect(ids).not.toContain('en+en')
    expect(ids.every((id) => !id.includes('+') || id.endsWith('+en'))).toBe(true)
    expect(SPRACHEN.find((s) => s.id === 'cs+en')).toEqual({ id: 'cs+en', name: 'Čeština + English', kurz: 'CS+EN' })
    expect(SPRACHEN.find((s) => s.id === 'de+en')).toEqual({ id: 'de+en', name: 'Deutsch + English', kurz: 'DE+EN' })
  })

  it('isSprache, teileSprache', () => {
    for (const ok of ['de', 'ga', 'de+en', 'lv+en']) expect(isSprache(ok), ok).toBe(true)
    for (const nein of ['fr', 'en+de', 'cs+de', 'en+en', 'de+en+cs', '', null]) expect(isSprache(nein), String(nein)).toBe(false)
    expect(teileSprache('cs+en')).toEqual(['cs', 'en'])
    expect(teileSprache('hu')).toEqual(['hu'])
    // Eine Sprache je Knopf auf dem WKR-Gerät (Scheibe A7, SG2): aus „X+en“ X.
    expect([hauptSprache('cs+en'), hauptSprache('de+en'), hauptSprache('en')]).toEqual(['cs', 'de', 'en'])
  })

  it('parcoursNameIn (Scheibe A7, SG4): nur ein Vorgabename „Parcours n“ wechselt die Sprache, ein Eigenname bleibt', () => {
    const en = parcoursName('Parcours 2', 'en')
    expect(en).not.toBe('Parcours 2')
    expect(parcoursNameIn(en, 'en', 'de')).toBe('Parcours 2')
    expect(parcoursNameIn('Parcours 2', 'de', 'en')).toBe(en)
    expect(parcoursNameIn(parcoursName('Parcours 12', 'de+en'), 'de+en', 'en')).toBe(parcoursName('Parcours 12', 'en'))
    // Eigenname mit Zahl, und ein Name, der nur in einer anderen Sprache wie der Vorgabename aussähe: bleiben.
    expect(parcoursNameIn('Hafenbecken 2', 'en', 'de')).toBe('Hafenbecken 2')
    expect(parcoursNameIn('Parcours 2', 'en', 'de')).toBe('Parcours 2')
  })

  it('angeboten ist ein Paar nur, wenn das Regelwerk beide Teile hat', () => {
    expect(sprachenFuer(['de', 'en']).map((s) => s.id)).toEqual(['de', 'en', 'de+en'])
    expect(sprachenFuer(['de']).map((s) => s.id)).toEqual(['de'])
    expect(sprachenFuer(['de', 'en', 'cs']).map((s) => s.id)).toEqual(['de', 'en', 'cs', 'de+en', 'cs+en'])
    expect(bietetSprache(['de', 'cs'], 'cs+en')).toBe(false)
  })
})

describe('Zusammensetzen je Teil (A-6, A-11)', () => {
  const tor = { de: 'Tor 1 / 3 / 5', en: 'Gate 1 / 3 / 5' }

  it('jede Sprache aus der Tabelle, sonst Englisch, sonst Deutsch; ein Paar nur mit verschiedenen Teilen', () => {
    expect(uebersetzt('cs', { de: 'Steg', en: 'Pontoon', cs: 'Mólo' })).toBe('Mólo')
    expect(uebersetzt('cs', { de: 'Steg', en: 'Pontoon' })).toBe('Pontoon')
    expect(uebersetzt('cs', { de: 'Steg' })).toBe('Steg')
    expect(uebersetzt('cs+en', { de: 'Steg', en: 'Pontoon', cs: 'Mólo' })).toBe('Mólo / Pontoon')
    // Fehlt die Landessprache, stünde zweimal Englisch – es steht einmal.
    expect(uebersetzt('cs+en', { de: 'Steg', en: 'Pontoon' })).toBe('Pontoon')
    expect(uebersetzt('de+en', { de: 'Disq.', en: 'Disq.' })).toBe('Disq.')
    expect(uebersetzt('de+en', tor)).toBe('Tor 1 / 3 / 5 · Gate 1 / 3 / 5')
    expect(uebersetzt('en', { de: 'Bemerkung', en: '' })).toBe('Bemerkung')
    expect(uebersetztBlock('cs+en', { de: 'Satz.', en: 'Sentence.', cs: 'Věta.' })).toBe('Věta.\nSentence.')
  })

  it('feste Bogentexte aus den Katalogen: eine Sprache ohne Katalog fällt auf Englisch', () => {
    expect(bogenTexte('de+en').nr).toBe('Nr. / No.')
    expect(bogenTexte('de').seite(1, 2)).toBe('Seite 1 / 2')
    expect(bogenTexte('de+en').seite(1, 2)).toBe('Seite / Page 1 / 2')
    // 'xx' bekommt nie einen Katalog (mit 'cs' bräche der Test beim Eintragen, B1).
    expect(bogenTexte('xx' as Sprache).nr).toBe('No.')
    expect(bogenTexte('xx+en' as Sprache).klasse('E')).toBe('Class E')
    // Seit Scheibe B4 (29.11.2026) haben auch ga und lv einen Katalog – darum auch hier 'xx'.
    expect(bogenTexte('xx+en' as Sprache, { E: 'Dolphin' }).lauf(2)).toBe('Attempt 2')
    expect(parcoursName('Parcours 3', 'xx' as Sprache)).toBe('Course 3')
    expect(parcoursName('Hafenbecken', 'xx+en' as Sprache)).toBe('Hafenbecken')
    expect(bogenTexte('ga+en').lauf(2)).toBe('Iarracht 2 / Attempt 2')
    expect(parcoursName('Parcours 3', 'lv')).toBe('Maršruts 3')
  })
})

describe('Bidi-Isolierung in Paaren mit einer Sprache von rechts nach links (Scheibe A9, RTL4)', () => {
  const FSI = '\u2068'
  const PDI = '\u2069'
  const LRM = '\u200E'
  const RLM = '\u200F'
  const tor = { de: 'Tor 1', en: 'Gate 1', ar: 'بوابة 1' }

  it('„ar+en“: jeder Teil für sich isoliert, Trenner dazwischen offen; einsprachig nichts', () => {
    expect(uebersetzt('ar+en', tor)).toBe(`${FSI}بوابة 1${PDI} / ${FSI}Gate 1${PDI}`)
    // Sätze untereinander: jede Zeile mit der Marke der Richtung ihrer Quelle statt isoliert (RTL10, seit dem Aushang der
    // Codes in der Landessprache, SP-01, 28.11.2026) – die Hinweise lesen sie mit `unicode-bidi: plaintext`.
    expect(uebersetztBlock('ar+en', { de: 'Satz.', en: 'Sentence.', ar: 'جملة.' })).toBe(`${RLM}جملة.\n${LRM}Sentence.`)
    expect(uebersetztBlock('ar', { de: 'Satz.', en: 'Sentence.', ar: 'جملة.' })).toBe(`${RLM}جملة.`)
    // Fehlt der arabische Text, steht die englische Zeile einmal – von links nach rechts, auch auf einem arabischen Aushang.
    expect(uebersetztBlock('ar+en', { de: 'Satz.', en: 'Sentence.' })).toBe(`${LRM}Sentence.`)
    expect(uebersetztBlock('ar', { de: 'Satz.', en: 'Zeile 1.\nZeile 2.' })).toBe(`${LRM}Zeile 1.\n${LRM}Zeile 2.`)
    // Der Trenner sieht den Text ohne die Zeichen: „ / “ im ersten Teil ergibt „ · “ wie bisher.
    expect(uebersetzt('ar+en', { de: 'Tor 1 / 3', en: 'Gate 1 / 3', ar: 'بوابة 1 / 3' })).toBe(`${FSI}بوابة 1 / 3${PDI} · ${FSI}Gate 1 / 3${PDI}`)
    // Allein steht eine Sprache in der Richtung ihrer Liste (dir am Bogen) – ohne Zeichen.
    expect(uebersetzt('ar', tor)).toBe('بوابة 1')
    // Fehlt der arabische Text, steht Englisch einmal – nichts zu trennen, nichts zu isolieren.
    expect(uebersetzt('ar+en', { de: 'Steg', en: 'Pontoon' })).toBe('Pontoon')
  })

  it('Gleichstand: kein Paar von links nach rechts bekommt ein unsichtbares Zeichen – Ausgabe Zeichen für Zeichen wie vorher', () => {
    const ohne = (text: string) => expect(text, JSON.stringify(text)).not.toMatch(/[\u2066-\u2069]/)
    expect(uebersetzt('de+en', tor)).toBe('Tor 1 / Gate 1')
    expect(uebersetzt('de+en', { de: 'Tor 1 / 3 / 5', en: 'Gate 1 / 3 / 5' })).toBe('Tor 1 / 3 / 5 · Gate 1 / 3 / 5')
    expect(uebersetztBlock('de+en', { de: 'Satz.', en: 'Sentence.' })).toBe('Satz.\nSentence.')
    for (const sprache of SPRACHEN.map((x) => x.id).filter((id) => !id.startsWith('ar'))) {
      const texte = bogenTexte(sprache)
      for (const text of [texte.nr, texte.wkr, texte.klasse('E'), texte.lauf(2), texte.seite(1, 2), texte.racecourse('A'), texte.runde('pre'), uebersetzt(sprache, tor)]) ohne(text)
      ohne(nachweisZeile(sprache))
    }
    // Die Namensnennung wie vor Scheibe A9 zusammengesetzt (lib/parcoursNachweis.ts).
    const quelle = PARCOURS_HERKUNFT.repo.replace(/^https?:\/\//, '')
    const alt = (sprache: Sprache) =>
      `${bogenText(sprache, 'parcours.credit', { author: PARCOURS_HERKUNFT.urheber })} ${bogenText(sprache, 'parcours.creditSource')} ${quelle} (${bogenText(sprache, 'parcours.creditRevision', { commit: PARCOURS_HERKUNFT.commit.slice(0, 7) })}) · ${bogenText(sprache, 'parcours.creditLicense')} ${PARCOURS_HERKUNFT.lizenz}`
    for (const sprache of ['de', 'en', 'de+en'] as const) expect(nachweisZeile(sprache)).toBe(alt(sprache))
  })

  it('Ein Wert hinter einem Paar gehört in dessen letzten Teil (RTL9): „Class 1“ bleibt von rechts nach links beisammen', () => {
    expect(wertAnhaengen(`${FSI}صنف${PDI} / ${FSI}Class${PDI}`, ' 1')).toBe(`${FSI}صنف${PDI} / ${FSI}Class 1${PDI}`)
    expect(wertAnhaengen(`${FSI}مسؤول${PDI} / ${FSI}Race official${PDI}`, ':')).toBe(`${FSI}مسؤول${PDI} / ${FSI}Race official:${PDI}`)
    // Ohne Isolierung schlicht angehängt – so wie vorher.
    expect(wertAnhaengen('Klasse / Class', ' Dolphin')).toBe('Klasse / Class Dolphin')
    expect(bogenTexte('de+en', { E: 'Dolphin' }).klasse('E')).toBe('Klasse / Class Dolphin')
    expect(bogenTexte('de+en').seite(1, 2)).toBe('Seite / Page 1 / 2')
    expect(bogenTexte('de+en').wkr).toBe('WKR / Race official:')
  })

  it('Namensnennung auf einem arabischen Bogen: Adresse und Lizenz lateinisch, jedes Stück isoliert', () => {
    for (const sprache of ['ar', 'ar+en'] as const) {
      const zeile = nachweisZeile(sprache)
      expect(zeile).toContain(`${FSI}${PARCOURS_HERKUNFT.repo.replace(/^https?:\/\//, '')}${PDI}`)
      expect(zeile).toContain(`${FSI}${PARCOURS_HERKUNFT.lizenz}${PDI}`)
      // Ohne die Zeichen bleibt die Zeile, wie sie in der Sprache stünde.
      expect(zeile.replace(/[\u2068\u2069]/g, '')).toBe(
        `${bogenText(sprache, 'parcours.credit', { author: PARCOURS_HERKUNFT.urheber })} ${bogenText(sprache, 'parcours.creditSource')} ${PARCOURS_HERKUNFT.repo.replace(/^https?:\/\//, '')} (${bogenText(sprache, 'parcours.creditRevision', { commit: PARCOURS_HERKUNFT.commit.slice(0, 7) })}) · ${bogenText(sprache, 'parcours.creditLicense')} ${PARCOURS_HERKUNFT.lizenz}`.replace(/[\u2068\u2069]/g, ''),
      )
    }
  })
})

describe('Konfiguration in einer weiteren Sprache (A-10, A-17)', () => {
  const uim = ROH_REGELWERKE.find((r) => r.id === 'uim-2026')!
  const quelle = aufloesen(ROH_QUELLE)
  // Eine Probe-Datei config/i18n/cs.yaml – unvollständig mit Absicht: Was fehlt, steht englisch da.
  const cs: RawUebersetzung = {
    texte: { Steg: 'cs Steg', 'Tor 1 / 3 / 5': 'cs Tor 1 / 3 / 5' },
    hinweise: { blickrichtung: 'cs Bezeichnung seiteAlang' },
    bezeichnungen: { rl: { seiteAlang: 'cs Rechts' } },
    regelwerke: {
      'uim-2026': {
        quelle: 'cs Quelle',
        disqualifikationen: { X: 'cs nicht gestartet' },
        kataloge: { stegAblegen: { titel: 'cs Ablegen (AB)', fehler: { 3: 'cs erneute Stegberührung' } } },
      },
    },
  }
  const mitCs = (sprache: Sprache, ablage: RawUebersetzung = cs) => {
    const positionen: RawPositionen = { ...quelle, uebersetzungen: { ...quelle.uebersetzungen, cs: ablage } } as RawPositionen
    const k = baue({ ...uim, sprachen: [...(uim.sprachen ?? []), 'cs'] }, positionen, { sprache })
    return { k, def: (id: string) => k.positions.find((p) => p.typeId === id)! }
  }

  it('Titel, Spalten, Kataloge und Disq. aus der Datei der Sprache, Lücken englisch', () => {
    const { def, k } = mitCs('cs')
    expect(def('steg').title).toBe('cs Steg')
    expect(def('steg').columns.map((c) => c.label)).toContain('Remarks')
    expect(def('steg').errorGroups?.[0]).toMatchObject({ title: 'cs Ablegen (AB)', rows: [{ code: '3', text: 'cs erneute Stegberührung' }, { code: '6', text: '2nd and 3rd attempt each element of the race course (each attempt)' }] })
    expect(k.allDisqs.find((d) => d.code === 'X')?.text).toBe('cs nicht gestartet')
    expect(k.legende.quelle).toBe('cs Quelle')
    // Feste Texte aus dem Katalog der Sprache, ohne ihn Englisch (A-6) – dieselben wie bogenTexte (gilt vor und nach B1).
    expect(k.bogenTexte.nr).toBe(bogenTexte('cs').nr)
    // Menünamen (SP-08): ohne eigenen Block `menue` die Kette wie jeder Text (A-6) – seit Scheibe B1 hat Englisch den
    // Block (config/i18n/en.yaml), vorher stand hier Deutsch. Mit dem Block der Sprache ihr eigener Name.
    expect(def('steg').menuLabel).toBe('Pontoon (leaving / mooring)')
    expect(mitCs('cs', { ...cs, menue: { 'Steg (Ablegen / Anlegen)': 'cs Menü' } }).def('steg').menuLabel).toBe('cs Menü')
    // Deutsch bleibt Deutsch: Die DM hat keine weitere Sprache, ihre Menüs stehen wie in der YAML.
    expect(configFor({ regelwerk: 'dm-2026', sprache: 'de' }).getSheetDef('steg').menuLabel).toBe('Steg (Ablegen / Anlegen)')
  })

  it('Paar „cs+en“: je Teil, die Quelle einmal englisch, die Hinweise in zwei Spalten mit den Langnamen der Sprache', () => {
    const { def, k } = mitCs('cs+en')
    expect(def('steg').title).toBe('cs Steg / Pontoon')
    expect(def('gate135').title).toBe('cs Tor 1 / 3 / 5 · Gate 1 / 3 / 5')
    expect(def('steg').columns.find((c) => c.label.includes('Remarks'))?.label).toBe('Remarks')
    expect(k.legende.quelle).toBe(configFor({ regelwerk: 'uim-2026', sprache: 'en' }).legende.quelle)
    const [links, rechts] = def('gate135').legendNoteSpalten!
    expect(links).toContain('cs Bezeichnung cs Rechts')
    expect(rechts).toContain('Buoy designation')
    expect(rechts).not.toContain('cs ')
  })

  it('Arabisch (RTL10): jede Zeile der Hinweise trägt vorn die Marke der Richtung ihrer Quelle – Paare von links nach rechts keine', () => {
    // Probe ohne Katalog und ohne Datei: ein erfundener arabischer Hinweis, der Rest fällt auf Englisch zurück (A-6).
    const ar: RawUebersetzung = { hinweise: { blickrichtung: 'تسمية العوامات:\nH = ذهاب، R = إياب' } }
    const positionen = { ...quelle, uebersetzungen: { ...quelle.uebersetzungen, ar } } as RawPositionen
    const k = baue({ ...uim, sprachen: [...(uim.sprachen ?? []), 'ar'] }, positionen, { sprache: 'ar+en' })
    const [links, rechts] = k.positions.find((p) => p.typeId === 'gate135')!.legendNoteSpalten!
    const LRM = '\u200E'
    const RLM = '\u200F'
    // Der arabische Hinweis von rechts nach links – auch die Zeile, die mit dem lateinischen „H“ beginnt.
    expect(links.split('\n').slice(0, 2)).toEqual([`${RLM}تسمية العوامات:`, `${RLM}H = ذهاب، R = إياب`])
    // Englisch (der zweite Teil) von links nach rechts, der Doppelpunkt bleibt am Ende.
    expect(rechts.split('\n')[0]).toBe(`${LRM}Buoy designation (unique):`)
    for (const zeile of [...links.split('\n'), ...rechts.split('\n')]) expect(zeile, JSON.stringify(zeile)).toMatch(/^[\u200E\u200F]/)
    // Einsprachig „ar“ ohne arabischen Hinweis: der englische Rückfall von links nach rechts. Seit Scheibe B1 hat die
    // echte Quelle eine arabische Datei (config/i18n/ar.yaml) – für die Probe ohne sie.
    const ohneAr = { ...quelle, uebersetzungen: { ...quelle.uebersetzungen, ar: {} } } as RawPositionen
    const nurAr = baue({ ...uim, sprachen: [...(uim.sprachen ?? []), 'ar'] }, ohneAr, { sprache: 'ar' })
    const note = nurAr.positions.find((p) => p.typeId === 'gate135')!.legendNote!
    expect(note.split('\n')[0]).toBe(`${LRM}Buoy designation (unique):`)
    // Mit der echten Datei: jede Zeile von rechts nach links, ihre Quelle ist arabisch (Scheibe B1).
    const echt = configFor({ regelwerk: 'uim-2026', sprache: 'ar' }).getSheetDef('gate135').legendNote!
    expect(echt.split('\n')[0]).toMatch(new RegExp(`^${RLM}\\p{Script=Arabic}`, 'u'))
    // Gleichstand: kein Blatt von links nach rechts bekommt eine Marke.
    const ohneMarke = (defs: { legendNote?: string; legendNoteSpalten?: [string, string]; ohneCodes?: { legendNote?: string; legendNoteSpalten?: [string, string] } }[]) =>
      defs.flatMap((d) => [d.legendNote, ...(d.legendNoteSpalten ?? []), d.ohneCodes?.legendNote, ...(d.ohneCodes?.legendNoteSpalten ?? [])]).filter((t) => t && /[\u200E\u200F]/.test(t))
    expect(ohneMarke(mitCs('cs+en').k.positions)).toEqual([])
    for (const [regelwerk, sprache] of [['uim-2026', 'en'], ['dm-2026', 'de'], ['dm-2026', 'de+en']] as const) {
      const c = configFor({ regelwerk, sprache })
      expect(ohneMarke(c.getAufbauten()[0].order.map((id) => c.getSheetDef(id))), `${regelwerk} ${sprache}`).toEqual([])
    }
  })

  it('A-17: eine Sprache, die das Regelwerk nicht anbietet, ergibt seine Sprache – nicht Deutsch', () => {
    // 'xx': eine Sprache, die die UIM nie anbietet (nach B4 bietet sie jede aus SPRACH_CODES an).
    expect(configFor({ regelwerk: 'uim-2026', sprache: 'xx' as Sprache }).getSheetDef('steg').title).toBe('Pontoon')
    expect(configFor({ regelwerk: 'uim-2026', sprache: 'xx+en' as Sprache }).getBogenTexte().sprache).toBe('en')
    expect(configFor({ regelwerk: 'dm-2026', sprache: 'cs+en' }).getBogenTexte().sprache).toBe('de')
    expect(configFor({ regelwerk: 'dm-2026', sprache: 'en' }).getSheetDef('steg').title).toBe('Steg')
  })
})
