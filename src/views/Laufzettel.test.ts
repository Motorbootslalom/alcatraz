import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import { nextTick } from 'vue'
import LaufzettelBlatt from '../components/LaufzettelBlatt.vue'
import ListsView from './ListsView.vue'
import { createStore, storeKey, type Store } from '../state/store'
import { emptyState } from '../state/reducer'
import { leseCode } from '../lib/qr'
import { setLocale, tIn } from '../i18n'
import type { ClassId, Starter } from '../types'
import { logoFolge, setzeTestLogos } from '../testHilfen'

/** Erfundene Starter: `n` je Klasse, klassenbasierte Startnummern. */
function starter(klassen: ClassId[], n = 3): Starter[] {
  return klassen.flatMap((klasse) =>
    Array.from({ length: n }, (_, i) => ({
      id: `id-${klasse}-${i + 1}`,
      startNr: `${klasse}${String(i + 1).padStart(2, '0')}`,
      vorname: `Vor${klasse}${i + 1}`,
      nachname: `Nach${klasse}${i + 1}`,
      verein: 'Musterclub',
      bundesland: 'Musterland',
      geburtsdatum: '',
      groesse: '',
      klasse,
    })),
  )
}

const ansicht = (store: Store) => mount(ListsView, { global: { provide: { [storeKey as symbol]: store } }, attachTo: document.body })
async function laufzettel(wrapper: VueWrapper) {
  await wrapper.find('.list-kinds button[data-kind="laufzettel"]').trigger('click')
  await nextTick()
  await nextTick()
}
async function waehle(wrapper: VueWrapper, feld: string, wert: string) {
  await wrapper.find(`select[data-feld="lz-${feld}"]`).setValue(wert)
  await nextTick()
}
const zettel = (wrapper: VueWrapper) => wrapper.findAll('.laufzettel-stapel .laufzettel')
const ruecken = (wrapper: VueWrapper) => zettel(wrapper).map((z) => z.findAll('.lz-ruecken span').map((s) => s.text()).join(' | '))
const zeilen = (z: ReturnType<typeof zettel>[number]) => z.findAll('.lz-oben li').map((li) => li.text())

describe('Listen: Laufzettel', () => {
  let store: Store

  beforeEach(() => {
    localStorage.clear()
    setLocale('de')
    store = createStore()
    store.dispatch({ type: 'LOAD_STATE', state: { ...emptyState(), kennung: 'K7Q4', eventName: 'Hafenpokal', starters: starter(['1', '3', '4', '7']) } })
  })
  afterEach(() => {
    setLocale('de')
    document.body.innerHTML = ''
  })

  it('die Reihenfolge der Listenarten: Laufzettel hinter den Wettkampfrichter-Listen', () => {
    const wrapper = ansicht(store)
    expect(wrapper.findAll('.list-kinds button').map((b) => b.attributes('data-kind'))).toEqual(['starter', 'gewicht', 'vorsteg', 'wkr', 'laufzettel', 'codes', 'ergebnis', 'pokal', 'druckdatei'])
    expect(wrapper.find('.list-kinds button[data-kind="laufzettel"]').text()).toBe('Laufzettel')
    wrapper.unmount()
  })

  it('je Parcours, Klasse und Lauf ein Zettel mit einem Kästchen je Liste, Arbeitsschritten und QR-Code', async () => {
    const wrapper = ansicht(store)
    await laufzettel(wrapper)
    expect(zettel(wrapper)).toHaveLength(4 * 3)
    expect(wrapper.find('.wkr-listen-stand').text()).toBe('12 Laufzettel')
    expect(ruecken(wrapper)[0]).toMatch(/^Klasse [13] \| 1\. Lauf \| Parcours 1$/)
    expect(ruecken(wrapper).at(-1)).toMatch(/^Klasse [47] \| 3\. Lauf \| Parcours 2$/)
    const erster = zettel(wrapper)[0]
    expect(erster.find('.lz-titel').text()).toBe('Laufzettel · Hafenpokal 2026')
    // Ohne Layout (Test-DOM) hat jeder Bogen eine Seite: eine Zeile je Liste, das Kästchen vorn, ohne Seitenangabe.
    expect(erster.attributes('data-layout')).toBe('seite')
    expect(zeilen(erster)).toEqual(['Zeit', 'Vorsteg', 'Steg', 'Tor 1 / 3 / 5', 'Tor 2 / 4 / 5', 'Tor 5', 'Parcours'])
    expect(erster.findAll('.lz-oben li').every((li) => li.element.firstElementChild?.classList.contains('lz-kasten'))).toBe(true)
    expect(erster.findAll('.lz-oben .lz-kasten')).toHaveLength(7)
    expect(erster.find('.lz-schritte-titel').text()).toBe('Auswertung')
    expect(erster.findAll('.lz-schritte li').map((li) => li.text()).at(-1)).toBe('An die ML geschickt')
    // Die Knoten (ohne Lauf) zählen erst zum Gesamtergebnis: Sie liegen im Stapel des letzten Laufs.
    expect(zeilen(zettel(wrapper)[1])).not.toContain('Knoten')
    expect(zeilen(zettel(wrapper)[2])).toEqual([...zeilen(erster), 'Knoten'])
    // Die Klassen ab 4 haben zusätzlich Mann-über-Bord.
    expect(zeilen(zettel(wrapper).at(-1)!)).toContain('Mann-über-Bord')
    // Die anderen Listen stehen nicht daneben; die Bögen zum Messen sind unsichtbar und werden nie gedruckt.
    expect(wrapper.find('.sheet').exists()).toBe(false)
    expect(wrapper.find('.wkr-listen').exists()).toBe(false)
    expect(wrapper.find('.lz-messung').classes()).toContain('no-print')
    expect(wrapper.find('.lz-messung').attributes('aria-hidden')).toBe('true')
    wrapper.unmount()
  })

  const schritte = (z: ReturnType<typeof zettel>[number]) => z.findAll('.lz-schritte li').map((li) => li.text())
  const LETZTER = [
    'Wertungsliste sortiert nach Startnummer drucken (geheftet mit den WKR-Listen)',
    'Wertungsliste sortiert nach Platz',
    'Kontrolliert',
    'Unterschrieben',
    'Einsicht der Mannschaftsleiter (kein Aushang)',
    'Gesamtergebnis gedruckt',
    'Gesamtergebnis kontrolliert',
  ]

  it('mit Logos (16.11.2026): ein Streifen über Titel und QR-Code auf jedem Zettel; Kästchen und QR-Code bleiben', async () => {
    store.dispatch({ type: 'SET_VERZAHNUNG_LOCK', locked: true })
    const vorher = ansicht(store)
    await laufzettel(vorher)
    const ohne = zettel(vorher).map((z) => ({ zeilen: zeilen(z), qr: z.find('.lz-oben .lz-qr').attributes('data-qr') }))
    expect(vorher.find('.kopf-logos').exists()).toBe(false)
    vorher.unmount()
    setzeTestLogos(store)
    const wrapper = ansicht(store)
    await laufzettel(wrapper)
    const alle = zettel(wrapper)
    expect(alle).toHaveLength(12)
    for (const z of alle) {
      const inhalt = z.find('.lz-inhalt').element
      // Der Streifen steht vorn, vor Titel, Liste und QR-Code.
      expect(inhalt.firstElementChild?.matches('.kopf-logos.kopf-logos--streifen')).toBe(true)
      expect(z.find('.lz-inhalt > .kopf-logos--streifen ~ .lz-oben').exists()).toBe(true)
      expect(logoFolge(inhalt.firstElementChild!)).toEqual(['links', 'rechts'])
      // Nur dort: kein zweites Logo im Rest des Zettels.
      expect(logoFolge(z.element)).toEqual(['links', 'rechts'])
    }
    expect(alle.map((z) => ({ zeilen: zeilen(z), qr: z.find('.lz-oben .lz-qr').attributes('data-qr') }))).toEqual(ohne)
    wrapper.unmount()
  })

  it('der Zettel des letzten Laufs hat eigene Arbeitsschritte: kein Aushang, dafür Einsicht und Gesamtergebnis', async () => {
    const wrapper = ansicht(store)
    await laufzettel(wrapper)
    await waehle(wrapper, 'klasse', '3')
    const [erster, zweiter, dritter] = zettel(wrapper)
    expect(schritte(erster)).toEqual(schritte(zweiter))
    expect(schritte(erster)).toContain('Ausgehangen')
    expect(schritte(dritter)).toEqual(LETZTER)
    expect(schritte(dritter).some((s) => s === 'Ausgehangen' || s === 'An die ML geschickt')).toBe(false)
    expect(zettel(wrapper).map((z) => z.attributes('data-letzter-lauf'))).toEqual([undefined, undefined, 'true'])
    wrapper.unmount()
  })

  it('bei nur einem Lauf ist dieser der letzte: Knoten und die Schritte des letzten Laufs', async () => {
    store.dispatch({ type: 'SET_EVENT', patch: { laufCount: 1 } })
    const wrapper = ansicht(store)
    await laufzettel(wrapper)
    expect(zettel(wrapper)).toHaveLength(4)
    for (const z of zettel(wrapper)) {
      expect(zeilen(z)).toContain('Knoten')
      expect(schritte(z)).toEqual(LETZTER)
    }
    wrapper.unmount()
  })

  it('UIM: zwei Versuche – Knoten und die Schritte des letzten Laufs auf dem Zettel des zweiten, englisch', async () => {
    store.dispatch({ type: 'LOAD_STATE', state: { ...store.state.value, regelwerk: 'uim-2026', laufCount: 2, starters: starter(['1', '3', '4', '5']) } })
    // Englische Oberfläche: Die Vorgabe „wie die Oberfläche“ (R15-01, 29.11.2026) gibt den englischen Zettel wie bisher.
    setLocale('en')
    const wrapper = ansicht(store)
    await laufzettel(wrapper)
    await waehle(wrapper, 'klasse', '3')
    const [erster, zweiter] = zettel(wrapper)
    expect(zettel(wrapper)).toHaveLength(2)
    expect(zeilen(erster)).not.toContain('Knots')
    expect(zeilen(zweiter)).toContain('Knots')
    expect(schritte(erster).at(-2)).toBe('Posted')
    // UIM 960, Pkt. 5.2: Die Ergebnisse hängen binnen einer Stunde aus, vom O.O.D. unterschrieben, mit Uhrzeit –
    // statt der Einsicht der Mannschaftsleiter der DM (C6). Der Wortlaut steht englisch im Regelwerk.
    expect(schritte(zweiter)).toEqual([
      "Print results sorted by race number (stapled to the race officials' sheets)",
      'Results sorted by ranking',
      'Checked',
      'Results signed by the O.O.D. and posted – not more than 1 (one) hour after the last driver of the class has finished, showing the time of posting (rule 960, pt. 5.2)',
      'Overall results printed',
      'Overall results checked',
    ])
    // Der Wortlaut des Regelwerks gilt nur in seiner Sprache; ein deutscher Zettel hätte den deutschen Text.
    expect(schritte(erster)).not.toContain(schritte(zweiter)[3])
    wrapper.unmount()
  })

  it('Sprache der Laufzettel (R15-01, Nutzer 29.11.2026): englische Oberfläche wie bisher; gewählt Tschechisch oder Arabisch (rtl)', async () => {
    store.dispatch({ type: 'LOAD_STATE', state: { ...store.state.value, regelwerk: 'uim-2026', laufCount: 2 } })
    setLocale('en')
    const wrapper = ansicht(store)
    await laufzettel(wrapper)
    await waehle(wrapper, 'klasse', '4')
    await waehle(wrapper, 'lauf', '1')
    const blatt = () => zettel(wrapper)[0]
    const schritte = () => blatt().findAll('.lz-schritte li').map((li) => li.text())
    const bild = () => ({ ruecken: ruecken(wrapper), titel: blatt().find('.lz-titel').text(), zeilen: zeilen(blatt()), schritte: schritte(), dir: blatt().attributes('dir') })
    // Ohne Wahl, englische Oberfläche: der Zettel wie bisher.
    expect(store.state.value.laufzettelSprache).toBe('oberflaeche')
    const englisch = bild()
    expect(englisch).toMatchObject({ ruecken: ['Class 4 | Attempt 1 | Course 2'], titel: 'Checklist · Hafenpokal 2026', dir: 'ltr' })
    expect(englisch.schritte[0]).toBe("Print results sorted by race number (stapled to the race officials' sheets)")
    for (const sprache of ['cs', 'ar'] as const) {
      store.dispatch({ type: 'SET_LAUFZETTEL_SPRACHE', sprache })
      await nextTick()
      const b = bild()
      // Titel, Rücken, Listen und Schritte in der gewählten Sprache; Arabisch von rechts nach links.
      expect(b.titel).toBe(`${tIn(sprache, 'runsheet.title')} · Hafenpokal 2026`)
      expect(b.ruecken[0].split(' | ').slice(0, 2)).toEqual([tIn(sprache, 'common.class', { id: '4' }), tIn(sprache, 'lists.wkr.runN', { n: 1 })])
      expect(b.schritte[0]).toBe(tIn(sprache, 'runsheet.step.byNumber'))
      expect(b.dir).toBe(sprache === 'ar' ? 'rtl' : 'ltr')
      // Dieselben Kästchen, andere Namen der Listen.
      expect(b.zeilen).toHaveLength(englisch.zeilen.length)
      expect(b.zeilen).not.toEqual(englisch.zeilen)
      // Die Bedienung bleibt in der Sprache der Oberfläche.
      expect(wrapper.find('.list-kinds button[data-kind="laufzettel"]').text()).toBe('Checklists')
    }
    // Zurück auf „wie die Oberfläche“: wieder genau der englische Zettel.
    store.dispatch({ type: 'SET_LAUFZETTEL_SPRACHE', sprache: 'oberflaeche' })
    await nextTick()
    expect(bild()).toEqual(englisch)
    wrapper.unmount()
  })

  it('der QR-Code nennt Veranstaltung, Regelwerk, Aufbau, Parcours, Klasse und Lauf – eindeutig je Zettel', async () => {
    const wrapper = ansicht(store)
    await laufzettel(wrapper)
    const codes = zettel(wrapper).map((z) => z.find('svg.qr-code').attributes('data-qr')!)
    expect(new Set(codes).size).toBe(12)
    expect(codes.every((c) => /^ALC1\.K7Q4\.DM2026\.ALCATRAZ\.PAR[12]\.[1347]\.[123]$/.test(c))).toBe(true)
    const s = store.state.value
    const lesung = leseCode(codes.at(-1)!, { kennung: s.kennung, regelwerk: s.regelwerk, aufbau: s.aufbau, regelwerke: [], aufbauten: [], parcours: ['par_1', 'par_2'], listen: [], laufCount: 3 })
    expect(lesung).toMatchObject({ ok: true, ziel: { parcoursId: 'par_2', lauf: 3 } })
    // Schwarz auf weiß, als Vektor – unabhängig vom Farbschema.
    const svg = zettel(wrapper)[0].find('svg.qr-code')
    expect(svg.find('rect').attributes('fill')).toBe('#fff')
    expect(svg.find('path').attributes('fill')).toBe('#000')
    expect(svg.find('title').text()).toBe(codes[0])
    wrapper.unmount()
  })

  it('die Auswahl grenzt ein, was gezeigt und gedruckt wird, und bleibt beim Wechsel der Listenart', async () => {
    const wrapper = ansicht(store)
    await laufzettel(wrapper)
    await waehle(wrapper, 'parcours', 'par_2')
    expect(zettel(wrapper)).toHaveLength(6)
    await waehle(wrapper, 'klasse', '7')
    await waehle(wrapper, 'lauf', '2')
    expect(ruecken(wrapper)).toEqual(['Klasse 7 | 2. Lauf | Parcours 2'])
    await wrapper.find('.list-kinds button[data-kind="vorsteg"]').trigger('click')
    await laufzettel(wrapper)
    expect(ruecken(wrapper)).toEqual(['Klasse 7 | 2. Lauf | Parcours 2'])
    wrapper.unmount()
  })

  it('Fenstertitel beim Drucken: Listenart, Auswahl und Veranstaltung in der Sprache der Oberfläche; der Zettel in seiner eigenen', async () => {
    vi.stubGlobal('print', vi.fn())
    // Gedruckt wird erst mit festgeschriebener Verzahnung (ListsView.test.ts).
    store.dispatch({ type: 'SET_VERZAHNUNG_LOCK', locked: true })
    const wrapper = ansicht(store)
    await laufzettel(wrapper)
    await waehle(wrapper, 'klasse', '4')
    await waehle(wrapper, 'lauf', '1')
    const vorher = document.title
    await wrapper.find('button.primary').trigger('click')
    expect(document.title).toMatch(/^Laufzettel - Klasse 4 - 1\. Lauf - Hafenpokal 2026 - \d{4}-\d\d-\d\d_\d{4}$/)
    window.dispatchEvent(new Event('afterprint'))
    expect(document.title).toBe(vorher)

    setLocale('en')
    await nextTick()
    expect(wrapper.find('.list-kinds button[data-kind="laufzettel"]').text()).toBe('Checklists')
    // DM: Der Zettel bleibt deutsch, nur Bedienung und Fenstertitel folgen der Oberfläche.
    expect(ruecken(wrapper)).toEqual(['Klasse 4 | 1. Lauf | Parcours 2'])
    expect(zettel(wrapper)[0].find('.lz-titel').text()).toBe('Laufzettel · Hafenpokal 2026')
    await wrapper.find('button.primary').trigger('click')
    expect(document.title).toMatch(/^Checklists - Class 4 - Attempt 1 - Hafenpokal 2026 - /)
    window.dispatchEvent(new Event('afterprint'))
    // UIM: ohne Wahl folgt der Zettel der Oberfläche (R15-01, Nutzer 29.11.2026), hier also deutsch …
    setLocale('de')
    store.dispatch({ type: 'SET_REGELWERK', regelwerk: 'uim-2026' })
    await nextTick()
    await waehle(wrapper, 'lauf', '1')
    expect(zettel(wrapper)[0].find('.lz-titel').text()).toBe('Laufzettel · Hafenpokal 2026')
    // … mit der Wahl „English“ ist er englisch – auch bei deutscher Oberfläche.
    store.dispatch({ type: 'SET_LAUFZETTEL_SPRACHE', sprache: 'en' })
    await nextTick()
    // „Versuche direkt nacheinander“ ist unter UIM eine Option und nicht vorgewählt.
    expect(store.state.value.versucheNacheinander).toBe(false)
    expect(wrapper.find('.list-kinds button[data-kind="laufzettel"]').text()).toBe('Laufzettel')
    expect(ruecken(wrapper)).toEqual(['Class 4 | Attempt 1 | Course 2'])
    expect(zettel(wrapper)[0].find('.lz-titel').text()).toBe('Checklist · Hafenpokal 2026')
    expect(zettel(wrapper)[0].find('.lz-schritte-titel').text()).toBe('Scoring')
    // Ohne die Option wird zwischen den Versuchen ausgehängt: je Versuch ein Zettel.
    const schritte = () => zettel(wrapper)[0].findAll('.lz-schritte li').map((li) => li.text())
    expect(schritte().slice(-2)).toEqual(['Posted', 'Sent to the team managers'])
    // Mit der Option (Regel 960, Pkt. 4.3.2) stehen beide Versuche auf einem Klassenzettel: ein
    // Laufzettel je Klasse für beide Versuche – der letzte, mit Aushang der Gesamtliste.
    store.dispatch({ type: 'SET_VERSUCHE_NACHEINANDER', on: true })
    await nextTick()
    await nextTick()
    expect(ruecken(wrapper)).toEqual(['Class 4 | Attempts 1 to 2 | Course 2'])
    expect(zettel(wrapper)).toHaveLength(1)
    expect(zettel(wrapper)[0].attributes('data-letzter-lauf')).toBeDefined()
    vi.unstubAllGlobals()
    wrapper.unmount()
  })

  it('Clubmeisterschaft, Papier sparen: ein Zettel je Parcours und Lauf – der Stapel der gemeinsamen Bögen', async () => {
    store.dispatch({ type: 'SET_EVENT_KIND', eventKind: 'club' })
    const wrapper = ansicht(store)
    await laufzettel(wrapper)
    // Zwei Parcours mit je zwei Klassen, drei Läufe.
    expect(zettel(wrapper)).toHaveLength(2 * 3)
    expect(ruecken(wrapper)[0]).toMatch(/^Klassen [13], [13] \| 1\. Lauf \| Parcours 1$/)
    expect(zettel(wrapper)[0].find('svg.qr-code').attributes('data-qr')).toBe('ALC1.K7Q4.DM2026.ALCATRAZ.PAR1.13.1')
    // Mit der Auswahl einer Klasse erscheint der Zettel, auf dem sie steht.
    await waehle(wrapper, 'klasse', '7')
    expect(zettel(wrapper)).toHaveLength(3)
    wrapper.unmount()
  })

  it('Meisterschaft mit gemeinsamen Bögen (R11-03, 26.11.2026): wie bei der Clubmeisterschaft ein Zettel je Parcours und Lauf', async () => {
    const wrapper = ansicht(store)
    await laufzettel(wrapper)
    // Vorgabe: je Klasse.
    expect(zettel(wrapper)).toHaveLength(4 * 3)
    for (const art of ['gleich', 'alle'] as const) {
      store.dispatch({ type: 'SET_WKR_MEISTERSCHAFT_GEMEINSAM', art })
      await nextTick()
      await nextTick()
      expect(zettel(wrapper), art).toHaveLength(2 * 3)
      expect(ruecken(wrapper)[0], art).toMatch(/^Klassen [13], [13] \| 1\. Lauf \| Parcours 1$/)
      expect(zettel(wrapper)[0].find('svg.qr-code').attributes('data-qr'), art).toBe('ALC1.K7Q4.DM2026.ALCATRAZ.PAR1.13.1')
    }
    wrapper.unmount()
  })

  const BLATT = {
    klassenText: 'Klassen E, 1, 4',
    laufText: '1. Lauf',
    titel: 'Laufzettel',
    qr: 'ALC1.K7Q4.DM2026.ALCATRAZ.PAR1.E14.1',
    schritte: ['Kontrolliert'],
    zeilen: [
      { key: 'zeit', label: 'Zeit', gruppen: [{ key: 'a', seiten: 1 }] },
      { key: 'steg', label: 'Steg', gruppen: [{ key: 'b', seiten: 3 }] },
      { key: 'mueb', label: 'Mann-über-Bord', gruppen: [{ key: 'c', label: 'Kl. E, 1', seiten: 2 }, { key: 'd', label: 'Kl. 4', seiten: 1 }] },
    ],
  }
  const text = (el: { text(): string }) => el.text().replace(/\s+/g, ' ')

  it('eine Zeile je Seite (Vorgabe, wie im Prototyp): das Kästchen vorn, dahinter Liste und Seite', () => {
    const wrapper = mount(LaufzettelBlatt, { props: BLATT })
    expect(wrapper.find('.laufzettel').attributes('data-layout')).toBe('seite')
    const li = wrapper.findAll('.lz-je-seite li')
    // Ein einseitiger Bogen nennt keine Seite; Bögen nur eines Teils der Klassen nennen sie.
    expect(li.map(text)).toEqual(['Zeit', 'Steg – Seite 1', 'Steg – Seite 2', 'Steg – Seite 3', 'Mann-über-Bord · Kl. E, 1 – Seite 1', 'Mann-über-Bord · Kl. E, 1 – Seite 2', 'Mann-über-Bord · Kl. 4'])
    // Nur die Nummer der Seite, nie „Seite 1 von 3“: Die Zeilen stehen ohnehin untereinander.
    expect(li.some((x) => /\bvon\b|\bof\b|\//.test(text(x).replace(/^.* – /, '')))).toBe(false)
    expect(li.filter((x) => text(x).includes(' – ')).every((x) => /– Seite \d+$/.test(text(x)))).toBe(true)
    // Jede Zeile beginnt mit genau einem leeren Kästchen.
    expect(li.every((x) => x.findAll('.lz-kasten').length === 1 && x.element.firstElementChild?.classList.contains('lz-kasten') && x.find('.lz-kasten').text() === '')).toBe(true)
    expect(wrapper.find('.lz-seiten').exists()).toBe(false)
    wrapper.unmount()
  })

  it('eine Zeile je Liste: Kästchen nebeneinander, die Seitenzahl daneben – nicht darin; Teil-Klassen stehen davor', () => {
    const wrapper = mount(LaufzettelBlatt, { props: { ...BLATT, layout: 'liste' as const } })
    expect(wrapper.find('.laufzettel').attributes('data-layout')).toBe('liste')
    const li = wrapper.findAll('.lz-seiten li')
    expect(li.map((x) => x.find('.lz-name').text())).toEqual(['Zeit', 'Steg', 'Mann-über-Bord'])
    // Kein Kästchen enthält Text: Der Haken soll nicht auf der Zahl sitzen.
    expect(wrapper.findAll('.lz-oben .lz-kasten').every((k) => k.text() === '')).toBe(true)
    expect(li.map((x) => x.findAll('.lz-kasten').length)).toEqual([1, 3, 3])
    // Eine Seite: keine Zahl; mehrere: 1, 2, 3 jeweils hinter ihrem Kästchen.
    expect(li.map((x) => x.findAll('.lz-seite').map((k) => k.text()))).toEqual([[''], ['1', '2', '3'], ['1', '2', '']])
    expect(li[1].findAll('.lz-seite').every((x) => x.element.firstElementChild?.classList.contains('lz-kasten') && x.element.lastElementChild?.classList.contains('lz-nr'))).toBe(true)
    expect(li[2].findAll('.lz-gruppe').map((g) => g.find('.lz-gruppe-name').text())).toEqual(['Kl. E, 1', 'Kl. 4'])
    expect(li[0].find('.lz-gruppe-name').exists()).toBe(false)
    wrapper.unmount()
  })

  it('die Form wird in den Einstellungen gewählt und gilt für alle Zettel; englisch heißt die Seite „page“', async () => {
    store.dispatch({ type: 'SET_LAUFZETTEL_LAYOUT', layout: 'liste' })
    const wrapper = ansicht(store)
    await laufzettel(wrapper)
    expect(zettel(wrapper).every((z) => z.attributes('data-layout') === 'liste')).toBe(true)
    expect(wrapper.find('[data-hinweis="lz-layout"]').text()).toContain('eine Zeile je Liste')
    store.dispatch({ type: 'SET_LAUFZETTEL_LAYOUT', layout: 'seite' })
    await nextTick()
    expect(zettel(wrapper).every((z) => z.attributes('data-layout') === 'seite')).toBe(true)
    const en = mount(LaufzettelBlatt, { props: { ...BLATT, sprache: 'en' as const } })
    expect(text(en.findAll('.lz-je-seite li')[1])).toBe('Steg – page 1')
    expect(en.findAll('.lz-je-seite li').map(text).filter((x) => x.includes(' – ')).every((x) => /– page \d+$/.test(x))).toBe(true)
    en.unmount()
    wrapper.unmount()
  })

  it('zusammengelegt und mit zusätzlichen Listen: Der Zettel zählt, was gedruckt wird', async () => {
    store.dispatch({ type: 'SET_TOR5_MIT_PARCOURS', on: true })
    store.dispatch({ type: 'SET_ZUSATZ_LISTE', liste: 'knoten', an: false })
    store.dispatch({ type: 'SET_ZUSATZ_LISTE', liste: 'parcoursms', an: true })
    const wrapper = ansicht(store)
    await laufzettel(wrapper)
    // „Tor 5 + Parcours“ statt Tor 5 und Parcours; die zusätzliche Parcoursliste am Ende, mit dem Namen aus dem Menü.
    expect(zeilen(zettel(wrapper)[0])).toEqual(['Zeit', 'Vorsteg', 'Steg', 'Tor 1 / 3 / 5', 'Tor 2 / 4 / 5', 'Tor 5 + Parcours', 'Parcours'])
    wrapper.unmount()
  })

  it('gesperrt, solange Startnummern fehlen: Hinweis, kein Zettel, kein Druck', async () => {
    store.dispatch({ type: 'UPDATE_STARTER', id: 'id-4-2', patch: { startNr: '' } })
    const wrapper = ansicht(store)
    await laufzettel(wrapper)
    expect(wrapper.find('.boat-banner.warn').text()).toContain('1 Starter hat noch keine Startnummer.')
    expect(zettel(wrapper)).toHaveLength(0)
    expect(wrapper.findAll('.lz-messung .bogen')).toHaveLength(0)
    expect(wrapper.find('button.primary').attributes('disabled')).toBeDefined()
    wrapper.unmount()
  })
})
