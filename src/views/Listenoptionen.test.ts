import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import { nextTick } from 'vue'
import ListsView from './ListsView.vue'
import SettingsView from './SettingsView.vue'
import EventView from './EventView.vue'
import { createStore, storeKey, type Store } from '../state/store'
import { emptyState } from '../state/reducer'
import { laufSchluessel } from '../lib/eingaben'
import { vergissAlles } from '../lib/merken'
import { setLocale } from '../i18n'
import { angeboteneSprachen } from '../lib/listensprache'
import { SPRACH_CODES } from '../i18n/sprachen'
import { isSprache } from '../config/sprache'
import { configFor } from '../config/konfig'
import type { AppState, ClassId, Sprache, Starter } from '../types'

// Listenoptionen aus dem Fehlerpunkte-Prototyp: Seitenaufteilung, Bezeichnung der
// Bojen-Seiten, Sprache der Listen, Aushang der Codes, beide Wertungslisten in einem Druck.
// Alle Starter sind erfunden.

function starter(klassen: ClassId[], n = 3): Starter[] {
  return klassen.flatMap((klasse) =>
    Array.from({ length: n }, (_, i) => ({
      id: `id-${klasse}-${i + 1}`,
      startNr: `${klasse}${String(i + 1).padStart(2, '0')}`,
      vorname: `Vor${klasse}${i + 1}`,
      nachname: `Nach${klasse}${i + 1}`,
      verein: 'Musterclub',
      bundesland: 'Musterland',
      geburtsdatum: '2014-05-0' + (i + 1),
      groesse: '',
      klasse,
    })),
  )
}

const listen = (store: Store) => mount(ListsView, { global: { provide: { [storeKey as symbol]: store } }, attachTo: document.body })
const einstellungen = (store: Store) => mount(SettingsView, { global: { provide: { [storeKey as symbol]: store } }, attachTo: document.body })
// Die WKR-Einteilung steht bei der Veranstaltung (Block „Besetzung“).
const veranstaltung = (store: Store) => mount(EventView, { global: { provide: { [storeKey as symbol]: store } }, attachTo: document.body })
async function art(wrapper: VueWrapper, kind: string) {
  await wrapper.find(`.list-kinds button[data-kind="${kind}"]`).trigger('click')
  await nextTick()
  await nextTick()
}
const lade = (store: Store, mehr: Partial<AppState> = {}) =>
  store.dispatch({ type: 'LOAD_STATE', state: { ...emptyState(), kennung: 'K7Q4', eventName: 'Hafenpokal', starters: starter(['1', '4']), ...mehr } })
const zeit = (store: Store, lauf: number, id: string, wert: string) =>
  store.dispatch({ type: 'SET_EINGABEN', zellen: [{ lauf: laufSchluessel('manoevrieren', lauf), starter: id, feld: 'zeit1', wert }] })

let store: Store
beforeEach(() => {
  localStorage.clear()
  sessionStorage.clear()
  vergissAlles()
  setLocale('de')
  store = createStore()
})
afterEach(() => {
  setLocale('de')
  document.body.innerHTML = ''
})

describe('Listen: Aushang der Codes', () => {
  it('steht zwischen Laufzetteln und Wertungslisten und braucht weder Starter noch Startnummern', async () => {
    const wrapper = listen(store)
    await art(wrapper, 'codes')
    expect(wrapper.find('.list-kinds button[data-kind="codes"]').text()).toBe('Aushang der Codes')
    // Ohne Starter: kein „noch keine Starter“, das Blatt ist da und lässt sich drucken.
    expect(wrapper.find('.panel.empty').exists()).toBe(false)
    expect(wrapper.find('.lg-blatt').exists()).toBe(true)
    expect(wrapper.find('button.btn.primary').attributes('disabled')).toBeUndefined()
    // Fehlende Startnummern sperren die anderen Listen, diese nicht.
    lade(store, { starters: starter(['4']).map((p) => ({ ...p, startNr: '' })) })
    await nextTick()
    expect(wrapper.find('.boat-banner.warn').exists()).toBe(false)
    expect(wrapper.find('button.btn.primary').attributes('disabled')).toBeUndefined()
    await art(wrapper, 'wkr')
    expect(wrapper.find('.boat-banner.warn').exists()).toBe(true)
    wrapper.unmount()
  })

  it('nennt Veranstaltung und Quelle des Regelwerks und führt alle Codes auf', async () => {
    lade(store)
    const wrapper = listen(store)
    await art(wrapper, 'codes')
    const blatt = wrapper.find('.lg-blatt')
    expect(blatt.attributes('data-regelwerk')).toBe('dm-2026')
    expect(blatt.find('.sheet-title-box .list').text()).toBe('Legende: Fehlerpunkte und Disqualifikationen')
    expect(blatt.find('.sheet-title-box .event').text()).toBe('Hafenpokal 2026')
    expect(blatt.find('.lg-quelle').text()).toContain('Reglement zur Deutschen Jugendmeisterschaft 2026')
    // Fehlercodes mit Punkten, je Katalog eine Tabelle; darunter alle Disqualifikationen.
    expect(blatt.findAll('.lg-raster .lg-tabelle').length).toBeGreaterThan(1)
    expect(blatt.findAll('.lg-raster .lg-punkte').every((p) => /^\d+$/.test(p.text()))).toBe(true)
    const disq = blatt.findAll('[data-tabelle="disq"] .lg-code').map((c) => c.text())
    expect(disq.length).toBeGreaterThan(5)
    expect(disq).toContain('X')
    wrapper.unmount()
  })

  it('steht in der Sprache des Regelwerks – einsprachig, auch wenn Bögen zweisprachig sind', async () => {
    lade(store, { regelwerk: 'uim-2026' })
    const wrapper = listen(store)
    await art(wrapper, 'codes')
    const titel = () => wrapper.find('.lg-blatt .sheet-title-box .list').text()
    expect(titel()).toBe('Legend: penalties and disqualifications')
    expect(wrapper.find('.lg-quelle').text()).toContain('rule 960 Formula Future')
    store.dispatch({ type: 'SET_WKR_SPRACHE', zellen: ['steg', 'zeit', 'gate135'].map((typeId) => ({ parcoursId: 'par_1', typeId })), sprache: 'de+en' })
    await nextTick()
    expect(titel()).toBe('Legend: penalties and disqualifications')
    // Die Sprache der Oberfläche spielt keine Rolle; unter der DM ist der Aushang deutsch.
    setLocale('en')
    store.dispatch({ type: 'SET_REGELWERK', regelwerk: 'dm-2026' })
    await nextTick()
    expect(titel()).toBe('Legende: Fehlerpunkte und Disqualifikationen')
    wrapper.unmount()
  })
})

describe('Listen: Aushang der Codes in einer Landessprache (SP-01, Nutzer 28.11.2026)', () => {
  // „Der Code Aushang sollte möglichst auch in anderen Sprachen verfügbar sein. Also Englisch + Landesprache und nur in
  // Landesprachen.“ – geprüft mit den echten Texten von Tschechisch und Arabisch (eingetragen seit Scheibe B1).
  const UNSICHTBAR = /[\u200E\u200F\u2066-\u2069]/
  const ohneMarken = (t: string) => t.replace(/[\u200E\u200F\u2066-\u2069]/g, '')
  const legende = (regelwerk: string, sprache: Sprache) => configFor({ regelwerk, sprache }).getLegende()
  /** Was das Blatt zeigt, in derselben Form wie die Konfiguration. */
  function gezeigt(wrapper: VueWrapper) {
    const b = wrapper.find('.lg-blatt')
    return {
      titel: b.find('.sheet-title-box .list').text(),
      quelle: b.find('.lg-quelle').text(),
      ueberschriften: b.findAll('h3').map((h) => h.text()),
      gruppen: b.findAll('.lg-raster .lg-tabelle').map((tab) => ({
        title: tab.find('caption').text(),
        rows: tab.findAll('tr').map((tr) => tr.findAll('td').map((td) => td.text())),
      })),
      disq: b.findAll('[data-tabelle="disq"] tr').map((tr) => tr.findAll('td').map((td) => td.text())),
      hinweis: (b.find('.lg-hinweis').element as HTMLElement | undefined)?.textContent ?? '',
      hinweise: b.findAll('.lg-hinweise li').map((li) => li.element.textContent ?? ''),
    }
  }
  /** Was die Konfiguration in dieser Sprache sagt – das Blatt zeigt genau das (Texte ohne Rand-Leerzeichen). */
  function erwartet(regelwerk: string, sprache: Sprache) {
    const l = legende(regelwerk, sprache)
    return {
      titel: l.texte.titel,
      quelle: l.quelle ?? '',
      ueberschriften: [l.texte.fehlercodes, ...(l.direkt.length > 0 ? [l.texte.ohneCode] : []), l.texte.disq],
      gruppen: l.gruppen.map((g) => ({ title: g.title, rows: g.rows.map((r) => [r.code, r.text, String(r.punkte)]) })),
      disq: l.disq.map((d) => [d.code, d.text]),
      hinweis: l.fehlerHinweis ?? '',
      hinweise: l.hinweise,
    }
  }
  async function codes(mehr: Partial<AppState>) {
    lade(store, mehr)
    const wrapper = listen(store)
    await art(wrapper, 'codes')
    return wrapper
  }
  const blatt = (wrapper: VueWrapper) => wrapper.find('.lg-blatt')

  it('ohne Wahl wie bisher: DM deutsch, UIM englisch – von links nach rechts, ohne unsichtbare Zeichen', async () => {
    for (const [regelwerk, sprache] of [
      ['dm-2026', 'de'],
      ['uim-2026', 'en'],
    ] as const) {
      const wrapper = await codes({ regelwerk })
      expect(blatt(wrapper).attributes('data-sprache'), regelwerk).toBe(sprache)
      expect(blatt(wrapper).attributes('dir'), regelwerk).toBe('ltr')
      expect(blatt(wrapper).find('.lg-quelle').attributes('dir'), regelwerk).toBe('ltr')
      expect(gezeigt(wrapper), regelwerk).toEqual(erwartet(regelwerk, sprache))
      expect(blatt(wrapper).text(), regelwerk).not.toMatch(UNSICHTBAR)
      wrapper.unmount()
    }
  })

  // Die Sprache lässt sich auch gleich über der Liste wählen (29.11.2026) – derselbe Wert wie unter Einstellungen.
  it('Auswahl der Sprache direkt über dem Aushang: nur unter UIM, setzt den Aushang um', async () => {
    const dm = await codes({ regelwerk: 'dm-2026' })
    expect(dm.find('select[data-feld="codes-sprache"]').exists()).toBe(false)
    const wrapper = await codes({ regelwerk: 'uim-2026' })
    const wahl = wrapper.find('select[data-feld="codes-sprache"]')
    expect(wahl.exists()).toBe(true)
    await wahl.setValue('cs+en')
    expect(store.state.value.codesSprache).toBe('cs+en')
    expect(blatt(wrapper).attributes('data-sprache')).toBe('cs+en')
  })

  it('Tschechisch allein: Überschriften, Codes, Disq. und Hinweise tschechisch – die übrigen Listen bleiben englisch', async () => {
    const wrapper = await codes({ regelwerk: 'uim-2026', codesSprache: 'cs' })
    expect(blatt(wrapper).attributes('data-sprache')).toBe('cs')
    expect(blatt(wrapper).attributes('dir')).toBe('ltr')
    const g = gezeigt(wrapper)
    expect(g).toEqual(erwartet('uim-2026', 'cs'))
    expect(g.titel).toBe('Legenda: penalizace a diskvalifikace')
    expect(g.ueberschriften[0]).toBe('Kódy penalizace (sekundy)')
    expect(g.disq).toContainEqual(['X', 'Nestartoval'])
    expect(g.hinweise).toContain('Trestné sekundy se přičítají k ujetému času.')
    // Kein Englisch auf dem einsprachigen Blatt (außer Namen wie „UIM Circuit Rulebook“ in der Quelle).
    expect([g.titel, ...g.ueberschriften, ...g.gruppen.flatMap((x) => x.rows.map((r) => r[1])), ...g.disq.map((d) => d[1])].join(' ')).not.toMatch(/penalties|Did not start|Penalty/)
    // Der Aushang hat seine eigene Sprache: Starter- und Wertungslisten bleiben in der des Regelwerks, die Laufzettel in
    // ihrer eigenen (R15-01: ohne Wahl die der Oberfläche, hier Deutsch) – nie in der des Aushangs.
    await art(wrapper, 'starter')
    expect(wrapper.find('.sheet-cols th').text()).toBe('No.')
    await art(wrapper, 'laufzettel')
    expect(wrapper.find('.laufzettel .lz-lauf').text()).toBe('1. Lauf')
    wrapper.unmount()
  })

  it('Tschechisch + English: je Code beide Texte, die Landessprache zuerst; Sätze untereinander', async () => {
    const wrapper = await codes({ regelwerk: 'uim-2026', codesSprache: 'cs+en' })
    expect(blatt(wrapper).attributes('data-sprache')).toBe('cs+en')
    const g = gezeigt(wrapper)
    expect(g).toEqual(erwartet('uim-2026', 'cs+en'))
    expect(g.titel).toBe('Legenda: penalizace a diskvalifikace / Legend: penalties and disqualifications')
    expect(g.disq).toContainEqual(['X', 'Nestartoval / Did not start'])
    // Jeder Code trägt den tschechischen und den englischen Text, in dieser Folge.
    const cs = legende('uim-2026', 'cs').gruppen.flatMap((x) => x.rows.map((r) => r.text))
    const en = legende('uim-2026', 'en').gruppen.flatMap((x) => x.rows.map((r) => r.text))
    expect(g.gruppen.flatMap((x) => x.rows.map((r) => r[1]))).toEqual(cs.map((t, i) => (t === en[i] ? t : `${t} / ${en[i]}`)))
    // Hinweise: erst tschechisch, darunter englisch; die Quelle einmal, englisch (wie bisher „de+en“).
    expect(g.hinweis.split('\n')).toEqual([legende('uim-2026', 'cs').fehlerHinweis, legende('uim-2026', 'en').fehlerHinweis])
    expect(g.quelle).toBe(legende('uim-2026', 'en').quelle)
    // Ein Paar von links nach rechts bleibt Zeichen für Zeichen ohne unsichtbare Zeichen.
    expect(blatt(wrapper).text()).not.toMatch(UNSICHTBAR)
    wrapper.unmount()
  })

  it('Arabisch allein: von rechts nach links, die Codes von links nach rechts', async () => {
    const wrapper = await codes({ regelwerk: 'uim-2026', codesSprache: 'ar' })
    expect(blatt(wrapper).attributes('dir')).toBe('rtl')
    expect(blatt(wrapper).find('.lg-quelle').attributes('dir')).toBe('rtl')
    const codeZellen = blatt(wrapper).findAll('.lg-code')
    expect(codeZellen.length).toBeGreaterThan(10)
    for (const c of codeZellen) expect(c.attributes('dir'), c.text()).toBe('ltr')
    const g = gezeigt(wrapper)
    expect(g.titel).toBe('مفتاح الرموز: الجزاءات وحالات الاستبعاد')
    expect({ ...g, hinweis: ohneMarken(g.hinweis), hinweise: g.hinweise.map(ohneMarken) }).toEqual({
      ...erwartet('uim-2026', 'ar'),
      hinweis: ohneMarken(legende('uim-2026', 'ar').fehlerHinweis ?? ''),
      hinweise: legende('uim-2026', 'ar').hinweise.map(ohneMarken),
    })
    // Jede Zeile der Hinweise mit der Marke ihrer Richtung (RTL10) – hier alle arabisch.
    for (const h of [g.hinweis, ...g.hinweise]) expect(h.startsWith('\u200F'), h).toBe(true)
    wrapper.unmount()
  })

  it('Arabisch + English: Seite rtl, je Code beide Teile isoliert; englische Zeilen und die Quelle ltr', async () => {
    const wrapper = await codes({ regelwerk: 'uim-2026', codesSprache: 'ar+en' })
    expect(blatt(wrapper).attributes('data-sprache')).toBe('ar+en')
    expect(blatt(wrapper).attributes('dir')).toBe('rtl')
    for (const c of blatt(wrapper).findAll('.lg-code')) expect(c.attributes('dir')).toBe('ltr')
    const g = gezeigt(wrapper)
    expect(g).toEqual(erwartet('uim-2026', 'ar+en'))
    const ar = legende('uim-2026', 'ar').disq.find((d) => d.code === 'X')!.text
    expect(g.disq).toContainEqual(['X', `\u2068${ar}\u2069 / \u2068Did not start\u2069`])
    // Hinweise untereinander: die arabische Zeile mit RLM, die englische mit LRM – so steht sie links bündig ltr.
    const [arabisch, englisch] = g.hinweis.split('\n')
    expect(arabisch).toBe(`\u200F${legende('uim-2026', 'ar').fehlerHinweis!.replace(/^\u200F/, '')}`)
    expect(englisch).toBe(`\u200E${legende('uim-2026', 'en').fehlerHinweis}`)
    // Die Quelle nennt das Rulebook englisch und steht von links nach rechts.
    expect(g.quelle).toBe(legende('uim-2026', 'en').quelle)
    expect(blatt(wrapper).find('.lg-quelle').attributes('dir')).toBe('ltr')
    wrapper.unmount()
  })

  it('unter der DM gilt die Wahl nicht: deutsch, wie bisher; zurück unter UIM gilt sie wieder', async () => {
    const wrapper = await codes({ regelwerk: 'dm-2026', codesSprache: 'cs+en' })
    expect(blatt(wrapper).attributes('data-sprache')).toBe('de')
    expect(gezeigt(wrapper)).toEqual(erwartet('dm-2026', 'de'))
    store.dispatch({ type: 'SET_REGELWERK', regelwerk: 'uim-2026' })
    await nextTick()
    expect(blatt(wrapper).attributes('data-sprache')).toBe('cs+en')
    wrapper.unmount()
  })
})

describe('Listen: Sprache nach dem Regelwerk, unabhängig von der Oberfläche', () => {
  // Die Spaltenköpfe der ersten Liste (je Parcours gibt es eine).
  const koepfe = (wrapper: VueWrapper) => wrapper.find('.sheet-cols').findAll('th').map((th) => th.text())

  it('UIM, Oberfläche deutsch: Startliste, Wertungsliste und – ohne eigene Wahl – die Bögen sind englisch; der Laufzettel folgt der Oberfläche', async () => {
    lade(store, { regelwerk: 'uim-2026', showBirthdate: true })
    zeit(store, 1, 'id-4-1', '70')
    const wrapper = listen(store)
    // Die Bedienung bleibt deutsch.
    expect(wrapper.find('.list-kinds button[data-kind="starter"]').text()).toBe('Starterlisten')
    expect(koepfe(wrapper)).toEqual(['No.', 'Surname', 'First name', 'Club', 'Date of birth', 'Class'])
    // Geburtsdatum wie in Regel 960 Pkt. 3.7: „Date of birth (day/month/year)“.
    expect(wrapper.find('.sheet-table tbody td:nth-child(5)').text()).toMatch(/^0\d\/05\/2014$/)
    // Der Laufzettel bleibt bei der Auswertung: ohne Wahl in der Sprache der Oberfläche (R15-01, Nutzer 29.11.2026).
    await art(wrapper, 'laufzettel')
    expect(wrapper.find('.laufzettel .lz-titel').text()).toBe('Laufzettel · Hafenpokal 2026')
    expect(wrapper.find('.laufzettel .lz-lauf').text()).toBe('1. Lauf')
    await art(wrapper, 'ergebnis')
    expect(wrapper.find('.ergebnis-blatt .erg-spaltenkopf th').text()).toBe('Rank.')
    expect(wrapper.find('.ergebnis-blatt .erg-kopf-klasse').text()).toBe('Class 4')
    // Die Auswahl darüber ist Bedienung.
    expect(wrapper.find('select[data-feld="erg-klasse"] option:nth-child(2)').text()).toMatch(/^Klasse /)
    await art(wrapper, 'wkr')
    expect(wrapper.find('.bogen .bt-nr').text()).toBe('No.')
    wrapper.unmount()
  })

  it('Bögen je Parcours und Liste: deutsch, englisch oder zweisprachig nebeneinander; die übrigen Listen bleiben bei der Sprache des Regelwerks', async () => {
    // Klasse 1 fährt auf Parcours 1, Klasse 4 auf Parcours 2 – zwei getrennte Gruppen.
    lade(store, { regelwerk: 'uim-2026', laufCount: 1, wkrSprachen: { par_1: { steg: 'de', zeit: 'de+en' }, par_2: { steg: 'de', zeit: 'de' } } })
    const wrapper = listen(store)
    expect(koepfe(wrapper)[0]).toBe('No.')
    // Auch die Sprache der Oberfläche ändert daran nichts.
    setLocale('en')
    await nextTick()
    expect(koepfe(wrapper)[0]).toBe('No.')
    setLocale('de')
    await art(wrapper, 'wkr')
    const nr = (liste: string) => wrapper.findAll(`.wkr-listen .bogen[data-liste="${liste}"] th.bt-nr`).map((x) => x.text())
    // Je Parcours ein Bogen: erst Parcours 1, dann Parcours 2.
    expect(nr('steg')).toEqual(['Nr.', 'Nr.'])
    expect(nr('zeit')).toEqual(['Nr. / No.', 'Nr.'])
    expect(nr('gate135')).toEqual(['No.', 'No.'])
    // Die Auswahl nennt jede Liste so, wie sie auf ihren Bögen heißt – stehen die Parcours in
    // verschiedenen Sprachen, in der des Regelwerks.
    const titel = wrapper.findAll('select[data-feld="wkr-liste"] option').map((o) => o.text())
    expect(titel).toContain('Steg')
    expect(titel).toContain('Time')
    expect(titel).toContain('Gate 1 / 3 / 5')
    // Der Laufzettel nennt die Listen in SEINER Sprache (R15-01: ohne Wahl die der Oberfläche), nie „Zeit / Time“.
    await art(wrapper, 'laufzettel')
    const namen = () => wrapper.findAll('.lz-vorn .lz-je-seite .lz-text').map((x) => x.text())
    expect(namen().length).toBeGreaterThan(0)
    expect(namen()[0]).toBe('Zeit')
    expect(namen().filter((n) => /Time|Gate|Pontoon/.test(n))).toEqual([])
    store.dispatch({ type: 'SET_LAUFZETTEL_SPRACHE', sprache: 'en' })
    await nextTick()
    expect(namen()[0]).toBe('Time')
    expect(namen().filter((n) => /Zeit|Tor|Steg/.test(n))).toEqual([])
    wrapper.unmount()
  })

  it('DM: alles deutsch – auch bei englischer Oberfläche; eine Wahl für die Bögen wirkt nicht', async () => {
    lade(store, { wkrSprachen: { par_1: { steg: 'en', zeit: 'de+en' }, par_2: { steg: 'en' } } })
    setLocale('en')
    const wrapper = listen(store)
    expect(wrapper.find('.list-kinds button[data-kind="starter"]').text()).not.toMatch(/Starter/)
    expect(koepfe(wrapper)[0]).toBe('S-Nr.')
    await art(wrapper, 'wkr')
    expect(new Set(wrapper.findAll('.wkr-listen .bogen').map((b) => b.find('.bt-nr').text()))).toEqual(new Set(['Nr.']))
    wrapper.unmount()
  })
})

describe('Listen: Bezeichnung der Bojen-Seiten', () => {
  it('die Bögen tragen das gewählte Schema, die Wertungslisten bleiben bei R und L', async () => {
    lade(store, { beschriftung: 'ls' })
    zeit(store, 1, 'id-4-1', '70')
    const wrapper = listen(store)
    await art(wrapper, 'wkr')
    await wrapper.find('select[data-feld="wkr-liste"]').setValue('gate135')
    await nextTick()
    const sub = wrapper.findAll('.bogen .bt-sub').map((th) => th.text())
    expect(sub.length).toBeGreaterThan(0)
    expect(sub.every((s) => /[LS]$/.test(s))).toBe(true)
    await art(wrapper, 'ergebnis')
    const unter = wrapper.findAll('.ergebnis-blatt .erg-unterkopf th').map((th) => th.text())
    expect(unter).toContain('R')
    expect(unter).not.toContain('S')
    wrapper.unmount()
  })
})

describe('Wertungslisten: beide Reihenfolgen in einem Druck', () => {
  it('je Liste erst nach Startnummer, dann nach Platz; die Gesamtliste hat ihre eigene Wahl', async () => {
    lade(store)
    // Der spätere Starter ist schneller: Platz und Startnummer ergeben verschiedene Reihenfolgen.
    zeit(store, 1, 'id-4-1', '80')
    zeit(store, 1, 'id-4-2', '70')
    zeit(store, 1, 'id-4-3', '75')
    const wrapper = listen(store)
    await art(wrapper, 'ergebnis')
    await wrapper.find('select[data-feld="erg-klasse"]').setValue('4')
    const blaetter = () => wrapper.findAll('.ergebnis-blatt').map((b) => `${b.attributes('data-art')}/${b.attributes('data-ordnung')}`)
    const nummern = (i: number) => wrapper.findAll('.ergebnis-blatt')[i].findAll('tbody tr').map((r) => r.findAll('td')[1].text())
    expect(blaetter()).toEqual(['lauf/platz', 'gesamt/platz'])
    await wrapper.find('select[data-feld="erg-ordnung"]').setValue('beide')
    await nextTick()
    expect(wrapper.find('select[data-feld="erg-ordnung"] option[value="beide"]').text()).toBe('beide (erst Startnummer, dann Platz)')
    // Die Gesamtliste folgt nicht mehr der Wahl für die Läufe: Vorgabe bleibt „nach Platz“.
    expect(blaetter()).toEqual(['lauf/nummer', 'lauf/platz', 'gesamt/platz'])
    expect(nummern(0)).toEqual(['401', '402', '403'])
    expect(nummern(1)).toEqual(['402', '403', '401'])
    const gesamt = wrapper.find('select[data-feld="erg-ordnung-gesamt"]')
    expect((gesamt.element as HTMLSelectElement).value).toBe('platz')
    expect(gesamt.findAll('option').map((o) => o.attributes('value'))).toEqual(['platz', 'nummer', 'beide'])
    await gesamt.setValue('beide')
    await nextTick()
    expect(blaetter()).toEqual(['lauf/nummer', 'lauf/platz', 'gesamt/nummer', 'gesamt/platz'])
    expect(nummern(2)).toEqual(['401', '402', '403'])
    expect(nummern(3)).toEqual(['402', '403', '401'])
    expect(wrapper.find('.ergebnis-zahl').text()).toBe('4 Listen')
    await wrapper.find('select[data-feld="erg-ordnung"]').setValue('platz')
    await gesamt.setValue('nummer')
    await nextTick()
    expect(blaetter()).toEqual(['lauf/platz', 'gesamt/nummer'])
    // Jedes Feld steht nur da, wenn es etwas zu ordnen gibt.
    await wrapper.find('select[data-feld="erg-umfang"]').setValue('laeufe')
    await nextTick()
    expect(wrapper.find('select[data-feld="erg-ordnung-gesamt"]').exists()).toBe(false)
    expect(wrapper.find('select[data-feld="erg-ordnung"]').exists()).toBe(true)
    await wrapper.find('select[data-feld="erg-umfang"]').setValue('gesamt')
    await nextTick()
    expect(wrapper.find('select[data-feld="erg-ordnung"]').exists()).toBe(false)
    expect(blaetter()).toEqual(['gesamt/nummer'])
    wrapper.unmount()
  })

  it('eine gemerkte Auswahl aus der Zeit vor dem eigenen Feld: Die Gesamtliste steht nach Platz', async () => {
    sessionStorage.setItem('alcatraz.merke.listen.ergebnis', JSON.stringify({ fassung: 'aushang', umfang: 'alles', ordnung: 'beide', abstand: '' }))
    lade(store)
    zeit(store, 1, 'id-4-1', '80')
    const wrapper = listen(store)
    await art(wrapper, 'ergebnis')
    expect((wrapper.find('select[data-feld="erg-ordnung-gesamt"]').element as HTMLSelectElement).value).toBe('platz')
    expect(wrapper.findAll('.ergebnis-blatt').map((b) => `${b.attributes('data-art')}/${b.attributes('data-ordnung')}`)).toEqual(['lauf/nummer', 'lauf/platz', 'gesamt/platz'])
    wrapper.unmount()
  })
})

describe('Einstellungen: Listenoptionen', () => {
  const feld = (wrapper: VueWrapper, name: string) => wrapper.find(`[data-feld="${name}"]`)

  it('Starter je Seite und „Teilen ab“ stehen bei den Wettkampfrichter-Listen', async () => {
    const wrapper = einstellungen(store)
    expect(wrapper.find('#wkr-listen').find('[data-feld="wkr-zeilen-je-seite"]').exists()).toBe(true)
    // „Teilen ab“ wirkt nur mit fester Zahl.
    expect(feld(wrapper, 'wkr-teilen-ab').attributes('disabled')).toBeDefined()
    await feld(wrapper, 'wkr-zeilen-je-seite').setValue('3')
    expect(store.state.value.wkrZeilenJeSeite).toBe(5)
    // Das Feld zeigt, was gilt.
    expect((feld(wrapper, 'wkr-zeilen-je-seite').element as HTMLInputElement).value).toBe('5')
    expect(feld(wrapper, 'wkr-teilen-ab').attributes('disabled')).toBeUndefined()
    await feld(wrapper, 'wkr-teilen-ab').setValue('25')
    expect(store.state.value.wkrTeilenAb).toBe(25)
    await feld(wrapper, 'wkr-zeilen-je-seite').setValue('')
    expect(store.state.value.wkrZeilenJeSeite).toBe(0)
    // Was für gemeinsame Bögen gilt, steht nur bei der Clubmeisterschaft da.
    expect(wrapper.find('[data-hinweis="wkr-seiten-club"]').exists()).toBe(false)
    store.dispatch({ type: 'SET_EVENT_KIND', eventKind: 'club' })
    await nextTick()
    expect(wrapper.find('[data-hinweis="wkr-seiten-club"]').text()).toContain('immer automatisch geteilt')
    wrapper.unmount()
  })

  it('Bezeichnung der Bojen-Seiten: die Namen kommen aus der Konfiguration', async () => {
    const wrapper = einstellungen(store)
    const wahl = feld(wrapper, 'wkr-beschriftung')
    expect(wahl.findAll('option').map((o) => o.text())).toEqual([
      'Rechts / Links (R/L)',
      'Land / See (L/S)',
      'See / Land (S/L)',
      'Kai / Hafen (K/H)',
      'Pfeile (→ / ←)',
      'Innen / Außen (I/A)',
    ])
    expect((wahl.element as HTMLSelectElement).value).toBe('rl')
    await wahl.setValue('kh')
    expect(store.state.value.beschriftung).toBe('kh')
    wrapper.unmount()
  })

  it('Sprache der Listen: keine Einstellung mehr – sie folgt dem Regelwerk und steht nur zur Auskunft da', async () => {
    const wrapper = einstellungen(store)
    const hinweis = () => wrapper.find('[data-hinweis="listen-sprache"]')
    expect(feld(wrapper, 'listen-sprache').exists()).toBe(false)
    expect(hinweis().attributes('data-sprache')).toBe('de')
    expect(hinweis().text()).toContain('DM 2026: Deutsch')
    // Ohne Aufzählung genau zweier Sprachen (Plan Sprachen §1.5, 28.11.2026).
    expect(hinweis().text()).toContain('Das Regelwerk hat seine Texte nur in ihr.')
    store.dispatch({ type: 'SET_REGELWERK', regelwerk: 'uim-2026' })
    await nextTick()
    expect(hinweis().attributes('data-sprache')).toBe('en')
    expect(hinweis().text()).toContain('UIM 2026: English')
    expect(hinweis().text()).toContain('jede Sprache des Regelwerks, auch zweisprachig mit Englisch')
    // Für die Bögen führt ein Verweis zur WKR-Einteilung – sie steht bei der Veranstaltung.
    expect(hinweis().find('a').attributes('href')).toBe('#/veranstaltung?wkr')
    expect(hinweis().find('a').text()).toBe('Veranstaltung → WKR-Einteilung')
    wrapper.unmount()
  })

  it('Sprache der Bögen: in der WKR-Einteilung je Liste und Parcours wählbar, neben dem Namen, mit „Alle auf …“ – nur was das Regelwerk anbietet', async () => {
    lade(store)
    const wrapper = veranstaltung(store)
    const wahl = (parcours: string, liste: string) => wrapper.find(`#wkr-einteilung select[data-feld="wkr-sprache|${parcours}|${liste}"]`)
    const alleWahl = () => wrapper.find('#wkr-einteilung select[data-feld="wkr-sprache-alle"]')
    const alleKnopf = () => wrapper.find('#wkr-einteilung button[data-knopf="wkr-sprache-alle"]')
    const gleich = () => wrapper.find('#wkr-einteilung [data-hinweis="wkr-sprache-alle-gleich"]')
    const alle = async (sprache: string) => {
      await alleWahl().setValue(sprache)
      await alleKnopf().trigger('click')
    }
    // DM: keine Wahl – das Regelwerk hat seine Texte nur deutsch.
    expect(wrapper.findAll('#wkr-einteilung select').length).toBe(0)
    expect(alleKnopf().exists()).toBe(false)
    store.dispatch({ type: 'SET_REGELWERK', regelwerk: 'uim-2026' })
    await nextTick()
    // Keine eigene Spalte mehr: Jede Zelle mit Namensfeld hat ihre Wahl, gleich daneben.
    expect(wrapper.find('#wkr-einteilung thead').text()).not.toContain('Sprache')
    const zellen = wrapper.findAll('#wkr-einteilung .wkr-zelle')
    expect(zellen.length).toBeGreaterThan(10)
    expect(zellen.every((z) => z.find('input.cell-input').exists() && z.find('select.wkr-sprache-wahl').exists())).toBe(true)
    // Vorgabe ist die Sprache des Regelwerks; kurz beschriftet, der volle Name steht im Titel. Zur Wahl steht, was das
    // Regelwerk anbietet (Plan Sprachen §2.6, Scheibe A6) – heute unter UIM Deutsch, English und das Paar.
    const angeboten = angeboteneSprachen('uim-2026')
    expect((wahl('par_1', 'steg').element as HTMLSelectElement).value).toBe('en')
    expect(wahl('par_1', 'steg').findAll('option').map((o) => o.attributes('value'))).toEqual(angeboten.map((s) => s.id))
    expect(wahl('par_1', 'steg').findAll('option').map((o) => o.text())).toEqual(angeboten.map((s) => s.kurz))
    expect(wahl('par_1', 'steg').findAll('option').map((o) => o.text())).toEqual(expect.arrayContaining(['DE', 'EN', 'DE+EN']))
    expect(wahl('par_1', 'steg').attributes('title')).toBe('English')
    expect(wahl('par_1', 'steg').attributes('aria-label')).toBe('Sprache des Bogens Pontoon, Parcours 1')
    // „Alle auf …“ ist eine Auswahl mit Eigennamen und einem Knopf; sie steht auf der gemeinsamen Sprache, der Knopf
    // ist aus, solange schon alle Bögen auf ihr stehen.
    expect(alleWahl().findAll('option').map((o) => o.text())).toEqual(angeboten.map((s) => s.name))
    expect(alleWahl().findAll('option').map((o) => o.text())).toEqual(expect.arrayContaining(['Deutsch', 'English', 'Deutsch + English']))
    expect((alleWahl().element as HTMLSelectElement).value).toBe('en')
    expect(alleKnopf().attributes('disabled')).toBeDefined()
    expect(alleKnopf().text()).toBe('Umstellen')
    expect(gleich().text()).toBe('Alle Bögen stehen auf English.')
    expect(wrapper.find(`#wkr-einteilung label[for="${alleWahl().attributes('id')}"]`).text()).toBe('Alle auf')
    // „Alle auf …“ steht unter BEIDEN Tabellen – es stellt auch die Racecourses um – und sagt das.
    const leiste = wrapper.find('#wkr-einteilung .wkr-sprache-alle').element
    const parallelTabelle = wrapper.find('#wkr-einteilung [data-tabelle="wkr-parallel"]').element
    expect(parallelTabelle.compareDocumentPosition(leiste) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(wrapper.find('#wkr-einteilung [data-hinweis="wkr-sprache"]').text()).toContain('auch für Racecourse A und B')
    // Name der Vorgabe aus SPRACHDATEN, die Kürzel ohne Aufzählung genau zweier Sprachen (28.11.2026).
    expect(wrapper.find('#wkr-einteilung [data-hinweis="wkr-sprache"]').text()).toContain('Vorgabe ist die Sprache des Regelwerks (English)')
    expect(wrapper.find('#wkr-einteilung [data-hinweis="wkr-sprache"]').text()).toContain('zweisprachig mit „+EN“')
    // Seit der eigenen Sprache des Code-Aushangs (SP-01, Nutzer 28.11.2026) stehen nicht mehr ALLE übrigen Listen in
    // der Sprache des Regelwerks – der Hinweis nennt die Ausnahme und wo sie gewählt wird.
    expect(wrapper.find('#wkr-einteilung [data-hinweis="wkr-sprache"]').text()).toContain('außer den Laufzetteln und dem Aushang der Codes')
    expect(wrapper.find('#wkr-einteilung [data-hinweis="wkr-sprache"]').text()).toContain('Einstellungen → Listen')
    expect(wrapper.find('#wkr-einteilung [data-hinweis="wkr-sprache"]').text()).not.toContain('immer in ihr')
    const zeile =(parcours: string, liste: string) => wahl(parcours, liste).element.closest('tr')!.querySelector('th[scope="row"]')!.textContent
    expect(zeile('par_1', 'steg')).toBe('Pontoon')
    await wahl('par_1', 'steg').setValue('de+en')
    // Nur dieser Parcours: Auf Parcours 2 sitzt eine andere Gruppe.
    expect(store.state.value.wkrSprachen).toEqual({ par_1: { steg: 'de+en' } })
    expect((wahl('par_2', 'steg').element as HTMLSelectElement).value).toBe('en')
    expect(wahl('par_1', 'steg').attributes('title')).toBe('Deutsch + English')
    // Die Zeile nennt die Liste in der Sprache des Regelwerks – je Parcours kann der Bogen anders heißen.
    expect(zeile('par_1', 'steg')).toBe('Pontoon')
    // Nicht mehr alle gleich: Die Auswahl steht auf der Vorgabe, der Knopf ist an, der Hinweis weg.
    expect((alleWahl().element as HTMLSelectElement).value).toBe('en')
    expect(alleKnopf().attributes('disabled')).toBeUndefined()
    expect(gleich().exists()).toBe(false)
    // Was der Vorgabe entspricht, steht nicht im Stand – es folgt weiter dem Regelwerk.
    await wahl('par_1', 'steg').setValue('en')
    expect(store.state.value.wkrSprachen).toEqual({})
    // Erst der Knopf stellt um – die Auswahl allein ändert nichts.
    await alleWahl().setValue('de')
    expect(store.state.value.wkrSprachen).toEqual({})
    expect(alleKnopf().attributes('disabled')).toBeUndefined()
    await alleKnopf().trigger('click')
    // „Alle“ sind alle Zellen beider Disziplinen: je Parcours die Listen des Manövrierens, je
    // Racecourse die des Parallelslaloms (dessen Fahrweg nur dort).
    const felder = wrapper.findAll('#wkr-einteilung select.wkr-sprache-wahl').map((x) => x.attributes('data-feld')!.split('|'))
    expect(felder.some(([, p, l]) => p === 'racecourse-a' && l === 'parallelparcours')).toBe(true)
    const eingetragen = Object.entries(store.state.value.wkrSprachen).flatMap(([p, l]) => Object.entries(l).map(([typeId, s]) => [p, typeId, s]))
    expect(eingetragen.length).toBe(felder.length)
    expect(new Set(eingetragen.map(([, , s]) => s))).toEqual(new Set(['de']))
    expect((alleWahl().element as HTMLSelectElement).value).toBe('de')
    expect(alleKnopf().attributes('disabled')).toBeDefined()
    expect(gleich().text()).toBe('Alle Bögen stehen auf Deutsch.')
    expect((wahl('racecourse-b', 'zeit').element as HTMLSelectElement).value).toBe('de')
    await alle('de+en')
    expect(new Set(Object.values(store.state.value.wkrSprachen).flatMap((l) => Object.values(l)))).toEqual(new Set(['de+en']))
    await alle('en')
    expect(store.state.value.wkrSprachen).toEqual({})
    wrapper.unmount()
  })

  it('Sprache der Bögen: eine gemerkte Wahl, die das Regelwerk nicht anbietet, zeigt die Zelle als Vorgabe und bleibt im Stand', async () => {
    lade(store)
    store.dispatch({ type: 'SET_REGELWERK', regelwerk: 'uim-2026' })
    // Seit Scheibe B1 bietet die UIM Tschechisch an (vorher stand hier genau dieser Fall für 'cs'). Nicht angeboten ist
    // bis B4 z. B. „sk+en“ – aus SPRACH_CODES gesucht, nicht fest, damit der Test das Eintragen weiterer Sprachen
    // übersteht. Eine Sicherung kann jede Kennung tragen.
    const angeboten = (id: string) => angeboteneSprachen('uim-2026').some((s) => s.id === id)
    expect(angeboten('cs')).toBe(true)
    const nicht = SPRACH_CODES.map((c) => `${c}+en`).find((id) => isSprache(id) && !angeboten(id)) as Sprache | undefined
    store.dispatch({ type: 'SET_WKR_SPRACHE', zellen: [{ parcoursId: 'par_1', typeId: 'steg' }], sprache: 'cs' })
    if (nicht) store.dispatch({ type: 'SET_WKR_SPRACHE', zellen: [{ parcoursId: 'par_1', typeId: 'zeit' }], sprache: nicht })
    const wrapper = veranstaltung(store)
    const wahl = (liste: string) => wrapper.find(`#wkr-einteilung select[data-feld="wkr-sprache|par_1|${liste}"]`)
    expect((wahl('steg').element as HTMLSelectElement).value).toBe('cs')
    expect(wahl('steg').classes()).toContain('wkr-sprache-eigen')
    if (nicht) {
      expect((wahl('zeit').element as HTMLSelectElement).value).toBe('en')
      expect(wahl('zeit').classes()).not.toContain('wkr-sprache-eigen')
    }
    expect(store.state.value.wkrSprachen).toEqual({ par_1: { steg: 'cs', ...(nicht ? { zeit: nicht } : {}) } })
    wrapper.unmount()
  })

  it('Leerzeilen: bei gemeinsamen Bögen der Clubmeisterschaft „je Seite“, sonst „je Klasse“', async () => {
    const wrapper = einstellungen(store)
    const label = (name: string) => wrapper.find(`label[for="${name}"]`)
    expect(feld(wrapper, 'wkr-leerzeilen-seite').exists()).toBe(false)
    expect(label('wkr-leerzeilen').text()).toBe('Leerzeilen je Klasse')
    store.dispatch({ type: 'SET_EVENT_KIND', eventKind: 'club' })
    await nextTick()
    expect(label('wkr-leerzeilen-seite').text()).toBe('Leerzeilen je Seite')
    expect((feld(wrapper, 'wkr-leerzeilen-seite').element as HTMLInputElement).value).toBe('3')
    // Die Zahl je Klasse bleibt für Bögen, auf denen nur eine Klasse steht.
    expect(label('wkr-leerzeilen').text()).toContain('Bögen mit nur einer Klasse')
    await feld(wrapper, 'wkr-leerzeilen-seite').setValue('5')
    expect(store.state.value.wkrLeerzeilenSeite).toBe(5)
    await feld(wrapper, 'wkr-leerzeilen-seite').setValue('')
    expect(store.state.value.wkrLeerzeilenSeite).toBe(3)
    // Ohne „Papier sparen“ gibt es wieder nur die Zahl je Klasse.
    store.dispatch({ type: 'SET_WKR_CLUB_GEMEINSAM', gemeinsam: false })
    await nextTick()
    expect(feld(wrapper, 'wkr-leerzeilen-seite').exists()).toBe(false)
    expect(label('wkr-leerzeilen').text()).toBe('Leerzeilen je Klasse')
    wrapper.unmount()
  })

  it('Klassen auf gemeinsamen Bögen: getrennt oder nach der Verzahnung – nur bei der Clubmeisterschaft (24.11.2026)', async () => {
    const wrapper = einstellungen(store)
    const wahl = (wert: string) => wrapper.find(`[data-feld="wkr-gemeinsam-folge"] input[data-wert="${wert}"]`)
    expect(feld(wrapper, 'wkr-gemeinsam-folge').exists()).toBe(false)
    store.dispatch({ type: 'SET_EVENT_KIND', eventKind: 'club' })
    await nextTick()
    expect(wrapper.find('[data-feld="wkr-gemeinsam-folge"] legend').text()).toBe('Klassen auf gemeinsamen Bögen')
    expect((wahl('getrennt').element as HTMLInputElement).checked).toBe(true)
    await wahl('verzahnung').setValue(true)
    expect(store.state.value.wkrGemeinsamFolge).toBe('verzahnung')
    // In der Startfolge gibt es kein Ende einer Klasse: Die Leerzeilen stehen je Seite – auch ohne „Papier sparen“.
    store.dispatch({ type: 'SET_WKR_CLUB_GEMEINSAM', gemeinsam: false })
    await nextTick()
    expect(feld(wrapper, 'wkr-leerzeilen-seite').exists()).toBe(true)
    expect(wrapper.find('#wkr-listen').text()).toContain('mit leerer Klassenzelle')
    await wahl('getrennt').setValue(true)
    expect(store.state.value.wkrGemeinsamFolge).toBe('getrennt')
    expect(feld(wrapper, 'wkr-leerzeilen-seite').exists()).toBe(false)
    wrapper.unmount()
  })

  it('Meisterschaft: gemeinsame Bögen auf Wunsch, Vorgabe aus – mit „Papier sparen“ und der Folge wie bei der Clubmeisterschaft (R11-03)', async () => {
    const wrapper = einstellungen(store)
    const haken = (name: string) => feld(wrapper, name).element as HTMLInputElement
    // Vorgabe: je Klasse ein Bogen; weder „Papier sparen“ noch die Folge stehen zur Wahl.
    expect(store.state.value.wkrMeisterschaftGemeinsam).toBe('aus')
    expect(haken('wkr-meisterschaft-gemeinsam').checked).toBe(false)
    expect(feld(wrapper, 'wkr-meisterschaft-papier').exists()).toBe(false)
    expect(feld(wrapper, 'wkr-gemeinsam-folge').exists()).toBe(false)
    expect(wrapper.find('[data-hinweis="wkr-seiten-gemeinsam"]').exists()).toBe(false)
    // Einschalten: gleich aufgebaute Bögen zusammen, mit Bild; die feste Seitenzahl gilt dort nicht.
    await feld(wrapper, 'wkr-meisterschaft-gemeinsam').setValue(true)
    expect(store.state.value.wkrMeisterschaftGemeinsam).toBe('gleich')
    expect(haken('wkr-meisterschaft-papier').checked).toBe(false)
    expect(feld(wrapper, 'wkr-gemeinsam-folge').exists()).toBe(true)
    expect(wrapper.find('[data-hinweis="wkr-seiten-gemeinsam"]').exists()).toBe(true)
    expect(feld(wrapper, 'wkr-leerzeilen-seite').exists()).toBe(false)
    // Papier sparen: alle Klassen einer Liste, ohne Bild – die Leerzeilen stehen je Seite.
    await feld(wrapper, 'wkr-meisterschaft-papier').setValue(true)
    expect(store.state.value.wkrMeisterschaftGemeinsam).toBe('alle')
    expect(feld(wrapper, 'wkr-leerzeilen-seite').exists()).toBe(true)
    await feld(wrapper, 'wkr-meisterschaft-papier').setValue(false)
    expect(store.state.value.wkrMeisterschaftGemeinsam).toBe('gleich')
    // Die Folge ist dieselbe Angabe wie bei der Clubmeisterschaft.
    await wrapper.find('[data-feld="wkr-gemeinsam-folge"] input[data-wert="verzahnung"]').setValue(true)
    expect(store.state.value.wkrGemeinsamFolge).toBe('verzahnung')
    expect(feld(wrapper, 'wkr-leerzeilen-seite').exists()).toBe(true)
    // Ausschalten: wieder je Klasse; die gewählte Folge bleibt stehen, wirkt aber nicht.
    await feld(wrapper, 'wkr-meisterschaft-gemeinsam').setValue(false)
    expect(store.state.value.wkrMeisterschaftGemeinsam).toBe('aus')
    expect(feld(wrapper, 'wkr-gemeinsam-folge').exists()).toBe(false)
    expect(feld(wrapper, 'wkr-leerzeilen-seite').exists()).toBe(false)
    // Die Clubmeisterschaft hat ihre eigene Angabe: kein Schalter für Meisterschaften, „Papier sparen“ wie bisher.
    store.dispatch({ type: 'SET_EVENT_KIND', eventKind: 'club' })
    await nextTick()
    expect(feld(wrapper, 'wkr-meisterschaft-gemeinsam').exists()).toBe(false)
    expect(haken('wkr-club-gemeinsam').checked).toBe(true)
    await feld(wrapper, 'wkr-club-gemeinsam').setValue(false)
    expect(store.state.value.wkrClubGemeinsam).toBe(false)
    expect(store.state.value.wkrMeisterschaftGemeinsam).toBe('aus')
    wrapper.unmount()
  })
})

describe('Einstellungen: Listen der Veranstaltung und Form der Laufzettel', () => {
  const feld = (wrapper: VueWrapper, name: string) => wrapper.find(`[data-feld="${name}"]`)
  const zusatz = (wrapper: VueWrapper) => wrapper.findAll('[data-feld="wkr-zusatzlisten"] input[data-liste]')
  const haken = (wrapper: VueWrapper, liste: string) => wrapper.find(`[data-feld="wkr-zusatzlisten"] input[data-liste="${liste}"]`)

  it('zusätzliche Listen: die des Aufbaus zur Wahl, die Knoten als Vorgabe des Regelwerks vorgewählt und abwählbar', async () => {
    lade(store)
    const wrapper = einstellungen(store)
    expect(wrapper.find('[data-feld="wkr-zusatzlisten"] legend').text()).toBe('Zusätzliche Listen')
    // Alcatraz hat den Vorsteg selbst; zur Wahl steht, was der Aufbau nicht nennt.
    expect(zusatz(wrapper).map((i) => i.attributes('data-liste')).sort()).toEqual(['gate135os', 'gate245os', 'knoten', 'parcoursms'])
    expect((haken(wrapper, 'knoten').element as HTMLInputElement).checked).toBe(true)
    expect(haken(wrapper, 'knoten').element.parentElement!.textContent).toContain('(Vorgabe DM 2026)')
    expect((haken(wrapper, 'parcoursms').element as HTMLInputElement).checked).toBe(false)
    await haken(wrapper, 'knoten').setValue(false)
    await haken(wrapper, 'parcoursms').setValue(true)
    expect(store.state.value.zusatzListen).toEqual({ knoten: false, parcoursms: true })
    // Die WKR-Einteilung (bei der Veranstaltung) führt die gewählte Liste, die abgewählte nicht mehr.
    const besetzung = veranstaltung(store)
    const zeilen = () => besetzung.findAll('#wkr-einteilung tbody th[scope="row"]').map((th) => th.text())
    expect(zeilen()).toContain('Parcours einfach mit Start und Ziel')
    expect(zeilen()).not.toContain('Knoten')
    await haken(wrapper, 'knoten').setValue(true)
    expect(store.state.value.zusatzListen).toEqual({ parcoursms: true })
    expect(zeilen()).toContain('Knoten')
    besetzung.unmount()
    wrapper.unmount()
  })

  it('nennt der Aufbau die Knoten selbst, stehen sie nicht zur Wahl', async () => {
    lade(store, { aufbau: 'bawue' })
    const wrapper = einstellungen(store)
    expect(zusatz(wrapper).map((i) => i.attributes('data-liste'))).not.toContain('knoten')
    expect(zusatz(wrapper).map((i) => i.attributes('data-liste'))).toContain('vorsteg')
    wrapper.unmount()
  })

  it('„Tor 5 übernimmt die Parcoursüberwachung“ nur, wenn der Aufbau beide Listen hat', async () => {
    lade(store, { aufbau: 'bawue' })
    const wrapper = einstellungen(store)
    expect(feld(wrapper, 'wkr-tor5-mit-parcours').exists()).toBe(false)
    store.dispatch({ type: 'SET_AUFBAU', aufbau: 'alcatraz' })
    await nextTick()
    await feld(wrapper, 'wkr-tor5-mit-parcours').setValue(true)
    expect(store.state.value.tor5MitParcours).toBe(true)
    const besetzung = veranstaltung(store)
    const zeilen = besetzung.findAll('#wkr-einteilung tbody th[scope="row"]').map((th) => th.text())
    expect(zeilen).toContain('Tor 5 + Parcours')
    expect(zeilen).not.toContain('Parcours')
    besetzung.unmount()
    wrapper.unmount()
  })

  it('zusammengelegt: gedruckt wird „Tor 5 + Parcours“, die Parcoursliste entfällt', async () => {
    lade(store, { tor5MitParcours: true, laufCount: 1 })
    const wrapper = listen(store)
    await art(wrapper, 'wkr')
    const typen = [...new Set(wrapper.findAll('.wkr-listen .bogen').map((b) => b.attributes('data-liste')))]
    expect(typen).toContain('tor5pue')
    expect(typen).toContain('knoten')
    expect(typen).not.toContain('tor5')
    expect(typen).not.toContain('parcours')
    wrapper.unmount()
  })

  it('Form der Laufzettel: Vorgabe „eine Zeile je Seite“, wählbar „eine Zeile je Liste“', async () => {
    const wrapper = einstellungen(store)
    const wahl = feld(wrapper, 'laufzettel-layout')
    expect((wahl.element as HTMLSelectElement).value).toBe('seite')
    expect(wahl.findAll('option').map((o) => o.text())).toEqual(['eine Zeile je Seite (Kästchen vorn)', 'eine Zeile je Liste (Kästchen nebeneinander)'])
    await wahl.setValue('liste')
    expect(store.state.value.laufzettelLayout).toBe('liste')
    wrapper.unmount()
  })
})
