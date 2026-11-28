import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import LocaleSelect from './LocaleSelect.vue'
import LocaleFlag from './LocaleFlag.vue'
import { locale, LOCALES, setLocale, SPRACH_CODES, SPRACHDATEN } from '../i18n'
import { flaggenBild } from '../flaggen/bilder'

// Sprachwahl im Kopf und auf Geräten (Plan Sprachen §1.5, Scheibe A3, 28.11.2026; A-20, SP-10): Eigennamen aus
// SPRACHDATEN, Flaggen aus flaggen/bilder.ts, Folge wie LOCALES.

beforeEach(() => setLocale('de'))
afterEach(() => setLocale('de'))

describe('LocaleSelect', () => {
  it('zeigt die gewählte Sprache mit Eigenname und Flagge; die Liste nennt jede Sprache mit Katalog in ihrer Folge', async () => {
    const w = mount(LocaleSelect, { attachTo: document.body })
    const knopf = w.find('.lang-button')
    expect(knopf.text()).toContain('Deutsch')
    expect(knopf.attributes('aria-label')).toBe('Sprache: Deutsch')
    expect(knopf.find('img.flag').attributes('data-flagge')).toBe('DE')
    expect(knopf.find('[lang="de"]').text()).toBe('Deutsch')
    expect(w.find('.lang-list').exists()).toBe(false)

    await knopf.trigger('click')
    const eintraege = w.findAll('.lang-list [role="option"]')
    expect(eintraege.map((e) => e.attributes('data-sprache'))).toEqual(LOCALES.map((l) => l.id))
    // Eigennamen, nie übersetzt; jede Zeile spricht ihre Sprache (Vorlesen).
    expect(eintraege.map((e) => e.text())).toEqual(LOCALES.map((l) => SPRACHDATEN[l.id].endonym))
    expect(eintraege.map((e) => e.attributes('lang'))).toEqual(LOCALES.map((l) => l.id))
    expect(eintraege.map((e) => e.find('img.flag').attributes('data-flagge'))).toEqual(LOCALES.map((l) => SPRACHDATEN[l.id].staat))
    expect(eintraege.find((e) => e.attributes('aria-selected') === 'true')?.attributes('data-sprache')).toBe('de')

    await w.find('.lang-list [data-sprache="en"]').trigger('click')
    expect(locale.value).toBe('en')
    expect(w.find('.lang-list').exists()).toBe(false)
    expect(w.find('.lang-button').attributes('aria-label')).toBe('Language: English')
    expect(w.find('.lang-button img.flag').attributes('data-flagge')).toBe('GB')
    w.unmount()
  })

  it('Tastatur: ↓ öffnet auf der gewählten Sprache, Enter wählt, Esc schließt ohne Wechsel', async () => {
    const w = mount(LocaleSelect, { attachTo: document.body })
    await w.find('.lang-button').trigger('keydown', { key: 'ArrowDown' })
    await nextTick()
    expect(document.activeElement?.getAttribute('data-sprache')).toBe('de')
    await w.find('.lang-list').trigger('keydown', { key: 'Escape' })
    expect(w.find('.lang-list').exists()).toBe(false)
    expect(locale.value).toBe('de')
    await w.find('.lang-button').trigger('click')
    await w.find('.lang-list [data-sprache="en"]').trigger('keydown', { key: 'Enter' })
    expect(locale.value).toBe('en')
    w.unmount()
  })

  it('kleine Fassung für Geräte (SP-10): eigene Farben, in der Leiste unten öffnet die Liste nach oben', async () => {
    const kopf = mount(LocaleSelect)
    expect(kopf.classes()).not.toContain('lang-select--geraet')
    await kopf.find('.lang-button').trigger('click')
    expect(kopf.find('.lang-list').classes()).not.toContain('lang-list--oben')
    kopf.unmount()

    const leiste = mount(LocaleSelect, { props: { geraet: true, oben: true } })
    expect(leiste.classes()).toContain('lang-select--geraet')
    await leiste.find('.lang-button').trigger('click')
    expect(leiste.find('.lang-list').classes()).toContain('lang-list--oben')
    leiste.unmount()
  })
})

describe('LocaleFlag', () => {
  it('für jede Sprache aus SPRACHDATEN ein Bild – auch für die ohne Katalog; keine gezeichneten Sonderfälle mehr', () => {
    for (const id of SPRACH_CODES) {
      const staat = SPRACHDATEN[id].staat
      expect(flaggenBild({ art: 'staat', code: staat }), `${id} → ${staat}`).toBeDefined()
      const w = mount(LocaleFlag, { props: { locale: id } })
      const bild = w.find('img.flag')
      expect(bild.attributes('data-flagge'), id).toBe(staat)
      expect(bild.attributes('src')).toMatch(/^data:image\/svg\+xml,/)
      // Schmuck: Der Name steht immer daneben.
      expect(bild.attributes('alt')).toBe('')
      expect(w.find('svg').exists()).toBe(false)
      w.unmount()
    }
  })
})
