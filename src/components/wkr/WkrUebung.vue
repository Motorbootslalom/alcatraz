<script setup lang="ts">
import { computed, onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import { locale, t, type MessageKey } from '../../i18n'
import { hasParallel } from '../../config/catalog'
import { liesAnsicht, mitMaskenWahl, schreibeAnsicht, type Ablage } from '../../geraete/ablage'
import type { ErfassungsQuelle } from '../../geraete/erfassen'
import { oeffneUebung } from '../../geraete/uebung'
import { GERAET } from '../../geraete/paket'
import type { ListenTeil } from '../../wkr/liste'
import { WKR_ANNAHMEN } from '../../wkr/annahmen'
import { uebungsRegelwerk } from '../../wkr/uebung'
import type { MaskenWahl } from '../../wkr/maskenWahl'
import { useWirksamerModus } from './systemModus'
import WkrGeraet from './WkrGeraet.vue'
import LocaleSelect from '../LocaleSelect.vue'
import '../../styles/wkr-geraet.css'

/**
 * Übungsmodus der WKR-Maske (W3.4, Plan docs/plan-wkr-w3.md §5.9, G13, 21.11.2026; `#/uebung` in GeraetApp, ohne
 * Store): erst die Wahl Regelwerk (DM/UIM) × Liste (Steg, Steg nur Ablegen/Anlegen, Tor 5, Mann-über-Bord, Vorsteg),
 * dann DIESELBE Maske (WkrGeraet) mit dem Übungs-Kern geraete/uebung.ts oeffneUebung – erfundene Starts ohne Namen,
 * kein Transport, keine Ablage, kein Netz. Gemerkt wird nur die Ansicht (WkrGeraet; der WKR-Name des Abschlusses
 * nicht). Der Kopf sagt dauerhaft „ÜBUNG“: hier oben als Band, in der Maske im Kopf (WkrKopf, eigene Farbe + Wort).
 *
 * Die Wahl spricht die Sprache der Geräte-Oberfläche (t). Über der Wahl die kleine Sprachwahl des Geräts (SP-10,
 * 28.11.2026). Seit Scheibe A7 (28.11.2026, WKR_ANNAHMEN SG5, A-21, ersetzt H5) folgt ihr die Übung: Vorgabe-Regelwerk
 * nach der Gerätesprache (wkr/uebung.ts uebungsRegelwerk – Deutsch → DM, sonst UIM), bis der WKR selbst eines wählt,
 * und die Liste beginnt in ihr, wenn das Regelwerk sie anbietet (sonst in seiner). „Mehr → Sprache“ wirkt danach wie
 * bei jeder Liste sofort (WkrGeraet übersetzt).
 *
 * Bojen-Listen (W4.2, Plan docs/plan-wkr-w4.md §5.3, P12, 21.11.2026): „Tor 1/3/5“ (gate135), „Tor 2/4/5“ (gate245),
 * „Parcours mit Start/Ziel“ (parcoursms), nur unter UIM „Parallelslalom, Racecourse A“ (parallelparcours) – dort nur
 * die Maske: Starts wie in jeder Übung (ohne Paar, ohne Attempt-Wechsel). Unter DM fehlt der Parallelslalom auch hier
 * (config/catalog.ts hasParallel); wer von UIM auf DM wechselt, landet wieder bei Tor 5.
 *
 * Maskenwahl (W5.2, Plan docs/plan-wkr-w5.md §5.2, 22.11.2026): Bei Bojen-Listen wählt der WKR hier „Knöpfe“ oder
 * „Bild“ (Vorgabe wie MW1: Bild auf einem Pad-großen Fenster, sonst Knöpfe). Die Wahl geht als Wahl des WKR in die
 * Ansicht (geraete/ablage.ts mitMaskenWahl, eigener Raum „uebung“) – dieselbe Stelle wie „Mehr → Maske“.
 */
const props = defineProps<{
  /** Ablage der Ansicht (Tests: eigener Speicher); Vorgabe localStorage. */
  ablage?: Ablage | null
  /** Nur Tests: Takt neuer Starts. */
  taktMs?: number
  /** Der Bildschirm lässt sich nicht wach halten (GeraetApp) – die Maske sagt es oben (N7, 21.11.2026). */
  bildschirmKannAus?: boolean
}>()

/** Zurück zum Koppeln: die Adresse eines Geräts ohne Paket (geraete/paket.ts GERAET), nie fest im Text. */
const ZUM_KOPPELN = `#/${GERAET}`

/** Bojen-Listen der Übung – nur dort gibt es „Bild“ (wkr/maskenWahl.ts erlaubteMasken). */
const BOJEN_WAHL = new Set(['gate135', 'gate245', 'parcoursms', 'parallel'])
type Wahl = 'steg' | 'steg-ab' | 'steg-an' | 'tor5' | 'mueb' | 'vorsteg' | 'gate135' | 'gate245' | 'parcoursms' | 'parallel' | 'knoten' | 'zeit'
const LISTEN: { wahl: Wahl; typeId: string; teil?: ListenTeil; text: MessageKey; nurParallel?: true }[] = [
  { wahl: 'steg', typeId: 'steg', text: 'wkr.geraet.uebung.steg' },
  { wahl: 'steg-ab', typeId: 'steg', teil: 'ab', text: 'wkr.geraet.uebung.stegAb' },
  { wahl: 'steg-an', typeId: 'steg', teil: 'an', text: 'wkr.geraet.uebung.stegAn' },
  { wahl: 'tor5', typeId: 'tor5', text: 'wkr.geraet.uebung.tor5' },
  { wahl: 'mueb', typeId: 'mueb', text: 'wkr.geraet.uebung.mueb' },
  { wahl: 'vorsteg', typeId: 'vorsteg', text: 'wkr.geraet.uebung.vorsteg' },
  { wahl: 'gate135', typeId: 'gate135', text: 'wkr.geraet.uebung.liste.gate135' },
  { wahl: 'gate245', typeId: 'gate245', text: 'wkr.geraet.uebung.liste.gate245' },
  { wahl: 'parcoursms', typeId: 'parcoursms', text: 'wkr.geraet.uebung.liste.parcoursms' },
  { wahl: 'parallel', typeId: 'parallelparcours', text: 'wkr.geraet.uebung.liste.parallel', nurParallel: true },
  // W5.3 (22.11.2026, KN8): Knoten am Tisch – 20 erfundene Starter, Nummer eintippen, ohne Takt.
  { wahl: 'knoten', typeId: 'knoten', text: 'wkr.geraet.uebung.liste.knoten' },
  // W5.4 (22.11.2026, Plan docs/plan-wkr-w5.md §7.2): Zeitnahme – Ziffernblock je Zeitfeld, „Keine Zeit“ mit Grund.
  { wahl: 'zeit', typeId: 'zeit', text: 'wkr.geraet.uebung.liste.zeit' },
]
// Je Regelwerk nur die geltende Fassung (seit 29.11.2026 DM 2027; für die Übung gleich bis auf den Text eines MüB-Codes).
const REGELWERKE = [
  { id: 'dm-2027', text: 'dm' },
  { id: 'uim-2026', text: 'uim' },
] as const

/** Die Wahl in der Ansicht des Geräts – gelesen beim Öffnen; „Wie Gerät“ folgt dem System live (GF1, 21.11.2026). */
const wahlModus = liesAnsicht(props.ablage === undefined ? undefined : props.ablage).modus
const modus = useWirksamerModus(() => wahlModus)
type RegelwerkId = (typeof REGELWERKE)[number]['id']
/** Vom WKR gewählt; bis dahin folgt das Regelwerk der Gerätesprache (A-21) – auch nach einem Wechsel der Sprachwahl. */
const regelwerkGewaehlt = ref<RegelwerkId | null>(null)
const regelwerk = computed<RegelwerkId>(() => regelwerkGewaehlt.value ?? (uebungsRegelwerk(REGELWERKE.map((r) => r.id), locale.value) as RegelwerkId))
const wahl = ref<Wahl>('tor5')
const quelle = shallowRef<ErfassungsQuelle | null>(null)
const listen = computed(() => LISTEN.filter((l) => !l.nurParallel || hasParallel(regelwerk.value)))
const gewaehlt = computed(() => listen.value.find((l) => l.wahl === wahl.value) ?? LISTEN.find((l) => l.wahl === 'tor5')!)
function waehleRegelwerk(id: RegelwerkId): void {
  regelwerkGewaehlt.value = id
}
// Gilt für JEDEN Wechsel des Regelwerks – auch den stillen über die Sprachwahl darüber (A-21): Gibt es die gewählte
// Liste dort nicht (Parallelslalom unter DM), zeigt die Wahl „Tor 5“ gedrückt, statt keine Liste zu drücken und beim
// Start still eine andere zu üben (Prüfbefund 28.11.2026). `pre`: vor dem Zeichnen, die Knöpfe stimmen sofort.
watch(regelwerk, () => {
  if (!listen.value.some((l) => l.wahl === wahl.value)) wahl.value = 'tor5'
})

const padGross = typeof window !== 'undefined' && Math.min(window.innerWidth, window.innerHeight) >= WKR_ANNAHMEN.padAbKurzeSeite
const maske = ref<MaskenWahl>(WKR_ANNAHMEN.maskeVorgabePadBild && padGross ? 'bild' : 'knoepfe')
const OHNE_WAHL = new Set<Wahl>(['knoten', 'zeit'])
// W5.5 (22.11.2026, TB1): „Tabelle“ übt nur ein Pad (kürzere Seite ≥ padAbKurzeSeite) – auf allen Listen außer Knoten
// und Zeit (die haben ihre feste Art); „Bild“ weiter nur auf Bojen-Listen.
const MASKEN = computed<MaskenWahl[]>(() => [
  'knoepfe',
  ...(BOJEN_WAHL.has(gewaehlt.value.wahl) ? (['bild'] as const) : []),
  ...((padGross || !WKR_ANNAHMEN.tabelleNurPad) && !OHNE_WAHL.has(gewaehlt.value.wahl) ? (['text'] as const) : []),
])
const mitMaske = computed(() => MASKEN.value.length > 1)

function starte(): void {
  quelle.value?.stop()
  const l = gewaehlt.value
  // Die Liste in der Gerätesprache, wenn das Regelwerk sie hat (SG5) – sonst in seiner (uebungsStand prüft das).
  const q = oeffneUebung({ regelwerk: regelwerk.value, typeId: l.typeId, sprache: locale.value, ...(l.teil ? { teil: l.teil } : {}), ...(props.taktMs ? { taktMs: props.taktMs } : {}) })
  const ablage = props.ablage === undefined ? undefined : props.ablage
  const m = MASKEN.value.includes(maske.value) ? maske.value : 'knoepfe'
  if (mitMaske.value) for (const a of q.listen.value) schreibeAnsicht(mitMaskenWahl(liesAnsicht(ablage), null, a.liste, m), ablage)
  quelle.value = q
}
function ende(): void {
  quelle.value?.stop()
  quelle.value = null
}
onBeforeUnmount(ende)
</script>

<template>
  <WkrGeraet v-if="quelle" :quelle="quelle" :ablage="ablage" :bildschirm-kann-aus="bildschirmKannAus" @uebung-ende="ende" />
  <div v-else class="wkr-geraet wkr-uebung-wahl" data-teil="uebung-wahl" :data-modus="modus" data-uebung="true">
    <p class="wkr-uebung wkr-uebung--band" data-teil="uebung">{{ t('wkr.geraet.uebung') }}</p>
    <div class="wkr-uebung-sprache"><LocaleSelect geraet /></div>
    <h1>{{ t('wkr.geraet.uebung.titel') }}</h1>
    <p class="wkr-hinweis">{{ t('wkr.geraet.uebung.hint') }}</p>
    <fieldset class="wkr-feldgruppe">
      <legend>{{ t('wkr.geraet.uebung.regelwerk') }}</legend>
      <div class="wkr-reihe">
        <button
          v-for="r in REGELWERKE"
          :key="r.id"
          type="button"
          class="wkr-knopf"
          data-ziel="klein"
          data-action="uebung-regelwerk"
          :data-regelwerk="r.id"
          :aria-pressed="regelwerk === r.id"
          @click="waehleRegelwerk(r.id)"
        >
          {{ t(`wkr.geraet.uebung.${r.text}`) }}
        </button>
      </div>
    </fieldset>
    <fieldset class="wkr-feldgruppe">
      <legend>{{ t('wkr.geraet.uebung.liste') }}</legend>
      <div class="wkr-uebung-listen">
        <button
          v-for="l in listen"
          :key="l.wahl"
          type="button"
          class="wkr-knopf"
          data-ziel="klein"
          data-action="uebung-liste"
          :data-liste="l.wahl"
          :aria-pressed="wahl === l.wahl"
          @click="wahl = l.wahl"
        >
          {{ t(l.text) }}
        </button>
      </div>
    </fieldset>
    <fieldset v-if="mitMaske" class="wkr-feldgruppe" data-teil="uebung-maske">
      <legend>{{ t('wkr.geraet.uebung.maske') }}</legend>
      <div class="wkr-reihe">
        <button
          v-for="m in MASKEN"
          :key="m"
          type="button"
          class="wkr-knopf"
          data-ziel="klein"
          data-action="uebung-maske"
          :data-maske="m"
          :aria-pressed="maske === m"
          @click="maske = m"
        >
          {{ t(`wkr.geraet.maske.${m}`) }}
        </button>
      </div>
    </fieldset>
    <button type="button" class="wkr-knopf wkr-knopf--haupt" data-ziel="gross" data-action="uebung-start" @click="starte">{{ t('wkr.geraet.uebung.start') }}</button>
    <!-- Ein Verweis ist auch eine Tippfläche: wie ein Knopf ≥ 48 px (Prüfbefund W3, styles/wkr-geraet.test.ts). -->
    <a class="wkr-knopf" data-ziel="klein" :href="ZUM_KOPPELN" data-action="zum-koppeln">{{ t('wkr.geraet.uebung.koppeln') }}</a>
  </div>
</template>
