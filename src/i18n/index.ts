import { ref, watch } from 'vue'
import { richtungVon, SPRACH_ANNAHMEN } from './sprachen'
import { formatDateIn, formatDateTimeIn, isLocale, tIn, tnIn, type Locale, type MessageKey, type Params } from './kern'

/**
 * Mehrsprachigkeit der Bedienoberfläche – nur das Reaktive (A-1): die Sprache der Oberfläche, t()/tn() und das
 * Speichern der Wahl. Alles Reine (Kataloge, tIn/tnIn, Datum, Dezimalzeichen, texteIn) steht in kern.ts, die Daten der
 * Sprachen in sprachen.ts; beides wird hier weitergereicht, damit Komponenten weiter nur `../i18n` kennen.
 *
 * Die Sprache gehört zum **Gerät**, nicht zur Veranstaltung: Wer am Tablet auf Englisch umstellt, ändert nichts am
 * Bedienrechner. Der Wechsel wirkt sofort, weil `t()` die reaktive `locale` liest.
 */
export * from './sprachen'
export * from './kern'

const LOCALE_KEY = 'alcatraz:ui-locale'

/**
 * Gespeicherte Wahl, sonst die erste Browsersprache mit Katalog, sonst Englisch (SPRACH_ANNAHMEN.browserRueckfall,
 * SP-09 – bis 28.11.2026 Deutsch).
 */
export function initialLocale(): Locale {
  try {
    const stored = localStorage.getItem(LOCALE_KEY)
    if (isLocale(stored)) return stored
  } catch {
    // Speicher nicht verfügbar – mit der Browsersprache weiter.
  }
  const languages = typeof navigator !== 'undefined' ? (navigator.languages ?? [navigator.language]) : []
  for (const lang of languages) {
    // Der ganze Sprach-Subtag vor „-“/„_“, nicht die ersten zwei Buchstaben: Sprachen mit drei Buchstaben wie „gag-MD“
    // (Gagausisch), „fil-PH“ (Filipino) oder „del“ (Delaware) gehören nicht zu ga, fi bzw. de (SP-09, Prüfbefund 28.11.2026).
    const sprache = String(lang).toLowerCase().split(/[-_]/)[0]
    if (isLocale(sprache)) return sprache
  }
  return SPRACH_ANNAHMEN.browserRueckfall
}

export const locale = ref<Locale>(initialLocale())

/**
 * Sprache UND Schreibrichtung der Seite (`<html lang dir>`) – die EINE Stelle dafür (Scheibe A9, 28.11.2026, RTL1):
 * hier für die Oberfläche, in AnzeigeApp/ZuschauerApp nach der Tafel-Sprache, in GeraetApp nach der Sicht. `dir` folgt
 * i18n/sprachen.ts richtungVon – eine Sprache, die von rechts nach links schreibt, spiegelt die ganze Seite; was am
 * Parcours hängt, trägt selbst `dir="ltr"` (RTL2). Für jede Sprache von links nach rechts steht `ltr` da wie vorher
 * der Vorgabewert.
 */
export function spracheDerSeite(sprache: string): void {
  if (typeof document === 'undefined') return
  document.documentElement.lang = sprache
  document.documentElement.dir = richtungVon(sprache)
}

export function setLocale(next: Locale): void {
  locale.value = next
}

watch(
  locale,
  (value) => {
    try {
      localStorage.setItem(LOCALE_KEY, value)
    } catch {
      // nicht speicherbar – die Wahl gilt dann nur für diese Sitzung
    }
    spracheDerSeite(value)
  },
  { immediate: true },
)

/** Übersetzter Text in der Sprache der Oberfläche. */
export function t(key: MessageKey, params?: Params): string {
  return tIn(locale.value, key, params)
}

/** Übersetzter Text mit Zahlform in der Sprache der Oberfläche. */
export function tn(key: MessageKey, n: number, params?: Params): string {
  return tnIn(locale.value, key, n, params)
}

/** Datum in der Schreibweise der Oberfläche. */
export function formatDate(iso: string): string {
  return formatDateIn(locale.value, iso)
}

/** Zeitpunkt in der Schreibweise der Oberfläche. */
export function formatDateTime(iso: string | number, sekunden = false): string {
  return formatDateTimeIn(locale.value, iso, sekunden)
}
