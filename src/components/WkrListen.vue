<script setup lang="ts">
import { computed, ref, useId, watchEffect } from 'vue'
import { merke } from '../lib/merken'
import { useStore } from '../state/store'
import { useAuswahlKonfig, useBogenKonfig, useKonfig } from '../lib/konfig'
import { useEvent } from '../lib/event'
import { useBogenZoom } from '../lib/bogenZoom'
import { gemeinsameBoegen, waehleBoegen, wkrBoegenZumStand, type WkrAuswahl, type WkrBogen } from '../lib/wkrListen'
import { bogenMitBild } from '../lib/bogen'
import { t, tn } from '../i18n'
import { adresse } from '../lib/router'
import type { ClassId } from '../types'
import BogenBlatt from './bogen/BogenBlatt.vue'
import ParcoursNachweis from './ParcoursNachweis.vue'
import { veranstaltungsListen } from '../lib/listen'
import { useSchrittweise } from '../lib/aufbau'
import AufbauBalken from './AufbauBalken.vue'
import WkrDigitalHinweis from './WkrDigitalHinweis.vue'
import { useWkrDruck } from './wkrDruck'

/**
 * Die Wettkampfrichter-Listen der Veranstaltung unter „Listen“: je Parcours, Klasse, Lauf
 * und Liste des Aufbaus ein Bogen mit den Startnummern in der Startreihenfolge der
 * Verzahnung (lib/wkrListen.ts). Die Bildschirmansicht ist die Druckansicht; gedruckt wird,
 * was die Auswahl zeigt.
 *
 * `gesperrt`: Startnummern fehlen oder sind doppelt (ListsView.vue zeigt den Hinweis) –
 * dann entsteht kein Bogen, auch nicht über Strg+P: Ein Bogen mit leerer oder doppelter
 * Nummer wäre am Steg nicht zu gebrauchen.
 *
 * `druckGesperrt`: Die Verzahnung ist noch nicht festgeschrieben (Entscheidung des Nutzers vom
 * 15.11.2026) – die Bögen stehen am Bildschirm, gedruckt werden sie nicht, auch nicht über Strg+P.
 */
const props = defineProps<{ gesperrt?: boolean; druckGesperrt?: boolean }>()
const emit = defineEmits<{
  /**
   * Wie viele Bögen die Auswahl zeigt und wie sie heißt (für Fenstertitel und Dateiname);
   * `fertig`: alle Bögen stehen (schrittweiser Aufbau, lib/aufbau.ts) – vorher druckt ListsView nicht.
   */
  stand: [stand: { anzahl: number; auswahl: string; fertig: boolean }]
}>()

const { state } = useStore()
// Welche Bögen es gibt, folgt aus Stand und Aufbau – in jeder Sprache dasselbe. Gezeichnet
// wird jeder Bogen in der Sprache seiner Liste auf seinem Parcours (`bogenKonfig`,
// lib/listensprache.ts); auch sein Titel in der Auswahl steht so da, wie er auf dem Blatt steht –
// haben die Parcours verschiedene Sprachen, in der des Regelwerks (`auswahlKonfig`).
const konfig = useKonfig()
const bogenKonfig = useBogenKonfig()
const auswahlKonfig = useAuswahlKonfig()
const { classLabel } = useEvent()
const id = useId()

const listen = computed(() => wkrBoegenZumStand(state.value, konfig.value, (typeId, parcoursId) => bogenKonfig(typeId, parcoursId).getSheetDef(typeId).title))
const alle = computed(() => listen.value.boegen)

// Was sich wählen lässt, ergibt sich aus den Bögen: nur Parcours, Klassen, Läufe und Listen, die es gibt.
const parcours = computed(() => state.value.parcoursList.filter((p) => alle.value.some((b) => b.parcoursId === p.id)))
const klassen = computed(() => [...new Set(alle.value.flatMap((b) => b.klassen))])
const laeufe = computed(() => [...new Set(alle.value.map((b) => b.lauf))].sort((a, b) => a - b))
const listenArten = computed(() => {
  // Je Liste die Parcours, auf denen sie einen Bogen hat: Ihr Name in der Auswahl folgt deren Sprache.
  const jeListe = new Map<string, string[]>()
  for (const b of alle.value) jeListe.set(b.typeId, [...new Set([...(jeListe.get(b.typeId) ?? []), b.parcoursId])])
  const defVon = (typeId: string) => auswahlKonfig(typeId, jeListe.get(typeId) ?? []).getSheetDef(typeId)
  const titel = new Map([...jeListe.keys()].map((typeId) => [typeId, defVon(typeId).title]))
  // Teilen sich zwei Listen den Titel, unterscheidet sie der ausführliche Name aus dem Menü.
  const mehrfach = (text: string) => [...titel.values()].filter((x) => x === text).length > 1
  // In der Reihenfolge der Veranstaltung, nicht in der, in der die Bögen der ersten Klasse sie zufällig bringen.
  const folge = veranstaltungsListen(konfig.value, state.value)
  return [...titel]
    .sort((a, b) => folge.indexOf(a[0]) - folge.indexOf(b[0]))
    .map(([typeId, text]) => ({ typeId, titel: mehrfach(text) ? defVon(typeId).menuLabel : text }))
})

// Eine Wahl, die es nach einer Änderung (Aufbau, Verzahnung, Läufe) nicht mehr gibt, gilt als „alle“.
const wahl = merke<WkrAuswahl>('listen.wkr', {}, { ueberNeuladen: true })
const auswahl = computed<WkrAuswahl>(() => ({
  parcours: parcours.value.some((p) => p.id === wahl.value.parcours) ? wahl.value.parcours : undefined,
  klasse: wahl.value.klasse !== undefined && klassen.value.includes(wahl.value.klasse) ? wahl.value.klasse : undefined,
  lauf: wahl.value.lauf !== undefined && laeufe.value.includes(wahl.value.lauf) ? wahl.value.lauf : undefined,
  liste: listenArten.value.some((l) => l.typeId === wahl.value.liste) ? wahl.value.liste : undefined,
}))
// Druck nach Modus (Nutzer 21.11.2026, WKR_ANNAHMEN Z1–Z4): Bögen einer Liste, die nur auf dem Gerät erfasst wird,
// stehen weder am Bildschirm noch im Druck – außer mit „Trotzdem drucken“. Die übrigen teilen und zählen sich wie
// zuvor selbst (jeder Bogen für sich).
const druck = useWkrDruck()
const geteilt = computed(() => druck.teile(props.gesperrt ? [] : waehleBoegen(alle.value, auswahl.value)))
const boegen = computed(() => geteilt.value.gedruckt)
const digitalListen = computed(() => {
  const mehrere = state.value.parcoursList.length > 1
  const name = (b: WkrBogen) => listenArten.value.find((l) => l.typeId === b.typeId)?.titel ?? b.titel
  return [...new Set(geteilt.value.digital.map((b) => (mehrere ? `${name(b)} (${b.parcoursName})` : name(b))))]
})

function setze<K extends keyof WkrAuswahl>(feld: K, e: Event) {
  const wert = (e.target as HTMLSelectElement).value
  wahl.value = { ...wahl.value, [feld]: wert === '' ? undefined : feld === 'lauf' ? Number(wert) : wert }
}

/** Die Auswahl in Worten, für Fenstertitel und Dateiname – in der Sprache der Oberfläche. */
const auswahlText = computed(() => {
  const a = auswahl.value
  return [
    a.parcours !== undefined ? parcours.value.find((p) => p.id === a.parcours)?.name : undefined,
    a.klasse !== undefined ? classLabel(a.klasse) : undefined,
    a.lauf !== undefined ? t('lists.wkr.runN', { n: a.lauf }) : undefined,
    a.liste !== undefined ? listenArten.value.find((l) => l.typeId === a.liste)?.titel : undefined,
  ]
    .filter(Boolean)
    .join(' - ')
    // Der Titel wird zum Dateinamen des PDF: „Tor 1 / 3 / 5“ ergäbe dort „Tor 1 _ 3 _ 5“.
    .replace(/\s*[/\\:]\s*/g, '-')
})
// Viele Bögen brauchen zum Zeichnen und Messen Sekunden (Messung 21.11.2026: lib/aufbau.ts). Sie
// entstehen deshalb Schritt für Schritt mit Ladebalken; jeder Bogen teilt sich wie zuvor selbst.
const aufbau = useSchrittweise(boegen, (b) => b.id)
const aufbauZeile = computed(() => {
  const b = aufbau.naechster.value
  if (!b) return undefined
  return [
    state.value.parcoursList.length > 1 ? b.parcoursName : undefined,
    listenArten.value.find((l) => l.typeId === b.typeId)?.titel ?? b.titel,
    b.klassen.map((k) => classLabel(k)).join(', '),
    t('lists.wkr.runN', { n: b.lauf }),
  ]
    .filter(Boolean)
    .join(' · ')
})
watchEffect(() => emit('stand', { anzahl: boegen.value.length, auswahl: auswahlText.value, fertig: aufbau.fertig.value }))

const mitBild = computed(() => boegen.value.some((b) => bogenMitBild(konfig.value, b.auftrag)))
// Gemeinsame Bögen mehrerer Klassen: Clubmeisterschaft immer, Meisterschaft auf Wunsch (R11-03, 26.11.2026).
const gemeinsam = computed(() => gemeinsameBoegen(state.value))
/** Der Hinweis zu gemeinsamen Bögen; die Clubmeisterschaft behält ihre Sätze, eine Meisterschaft hat eigene. */
const gemeinsamHinweis = computed(() => {
  const g = gemeinsam.value
  if (!g.gemeinsam) return ''
  if (state.value.eventKind === 'club') return g.papierSparen ? t('lists.wkr.clubJoint') : t('lists.wkr.club')
  return g.papierSparen ? t('lists.wkr.jointPaper') : t('lists.wkr.joint')
})
const ohneListe = computed(() => listen.value.ohneListe.map((k: ClassId) => classLabel(k)).join(', '))
const stapel = ref<HTMLElement | null>(null)
const { zoom } = useBogenZoom(stapel)
</script>

<template>
  <div v-if="!gesperrt" class="panel no-print wkr-listen-wahl">
    <p class="hint">{{ t('lists.wkr.hint') }}</p>
    <p v-if="gemeinsamHinweis" class="note" data-hinweis="wkr-gemeinsam">{{ gemeinsamHinweis }}</p>
    <!-- Klassen eines gemeinsamen Bogens in der Startfolge statt in Blöcken (Einstellung, Nutzer 24.11.2026). Der Satz
         darüber sagt deshalb „zusammen“, nicht „untereinander“ – er gilt für beide Folgen (Prüfbefund 24.11.2026). -->
    <p v-if="gemeinsam.inStartfolge" class="note" data-hinweis="wkr-club-folge">{{ t('lists.wkr.clubFolge') }}</p>
    <div class="row wkr-listen-leiste">
      <div v-if="state.parcoursList.length > 1" class="field">
        <label :for="`${id}-parcours`">{{ t('lists.wkr.parcours') }}</label>
        <select :id="`${id}-parcours`" class="input" data-feld="wkr-parcours" :value="auswahl.parcours ?? ''" @change="setze('parcours', $event)">
          <option value="">{{ t('lists.wkr.all') }}</option>
          <option v-for="p in parcours" :key="p.id" :value="p.id">{{ p.name }}</option>
        </select>
      </div>
      <div class="field">
        <label :for="`${id}-klasse`">{{ t('lists.class') }}</label>
        <select :id="`${id}-klasse`" class="input" data-feld="wkr-klasse" :value="auswahl.klasse ?? ''" @change="setze('klasse', $event)">
          <option value="">{{ t('lists.wkr.all') }}</option>
          <option v-for="k in klassen" :key="k" :value="k">{{ classLabel(k) }}</option>
        </select>
      </div>
      <div class="field">
        <label :for="`${id}-lauf`">{{ t('lists.wkr.run') }}</label>
        <select :id="`${id}-lauf`" class="input" data-feld="wkr-lauf" :value="auswahl.lauf ?? ''" @change="setze('lauf', $event)">
          <option value="">{{ t('lists.wkr.all') }}</option>
          <option v-for="l in laeufe" :key="l" :value="l">{{ t('lists.wkr.runN', { n: l }) }}</option>
        </select>
      </div>
      <div class="field">
        <label :for="`${id}-liste`">{{ t('lists.wkr.list') }}</label>
        <select :id="`${id}-liste`" class="input" data-feld="wkr-liste" :value="auswahl.liste ?? ''" @change="setze('liste', $event)">
          <option value="">{{ t('lists.wkr.all') }}</option>
          <option v-for="l in listenArten" :key="l.typeId" :value="l.typeId">{{ l.titel }}</option>
        </select>
      </div>
      <p class="note wkr-listen-stand" role="status">{{ tn('lists.wkr.count', boegen.length) }}</p>
    </div>
    <p v-if="ohneListe" class="boat-banner warn" role="status">
      {{ t('lists.wkr.without', { classes: ohneListe }) }} <a :href="adresse('verzahnung')">{{ t('nav.verzahnung') }}</a>
    </p>
    <p v-if="state.wkrRueckseite" class="boat-banner ok" role="status">{{ t('lists.wkr.duplex') }}</p>
    <p class="note">
      {{ t('lists.wkr.settings') }} <a :href="adresse('einstellungen')">{{ t('nav.einstellungen') }}</a
      >. {{ t('lists.wkr.names') }} <a :href="adresse('veranstaltung', { ziel: 'wkr' })">{{ t('nav.veranstaltung') }} <span class="pfeil-richtung">→</span> {{ t('crew.title') }}</a
      >.
    </p>
  </div>

  <WkrDigitalHinweis v-if="!gesperrt" v-model:trotzdem="druck.trotzdem.value" :anzahl="geteilt.digital.length" :listen="digitalListen" />
  <div v-if="!gesperrt && alle.length > 0 && boegen.length === 0 && geteilt.digital.length === 0" class="panel empty no-print">{{ t('lists.wkr.noSheets') }}</div>

  <AufbauBalken v-if="!aufbau.fertig.value || aufbau.zeigen.value" :fertig="aufbau.fertigAnzahl.value" :gesamt="aufbau.gesamt.value" :zeigen="aufbau.zeigen.value" :zeile="aufbauZeile" :ohne-druckhinweis="druckGesperrt || aufbau.fertig.value" />
  <!-- Immer da, auch leer: Der Stapel misst seine Breite ab dem Einhängen (lib/bogenZoom.ts). Solange
       er noch entsteht, druckt er nicht (Strg+P bringt nur den Hinweis aus AufbauBalken). -->
  <div
    ref="stapel"
    :class="['bogen-stapel', 'wkr-listen', druckGesperrt || !aufbau.fertig.value ? 'no-print' : '']"
    :data-druck-gesperrt="druckGesperrt || undefined"
    :data-aufbau="aufbau.fertig.value ? undefined : 'laeuft'"
    :aria-busy="!aufbau.fertig.value"
    :style="zoom"
  >
    <BogenBlatt v-for="b in aufbau.sichtbar.value" :key="b.id" :konfig="bogenKonfig(b.typeId, b.parcoursId)" :auftrag="b.auftrag" :optionen="b.optionen" :rueckseite="state.wkrRueckseite" />
  </div>
  <div v-if="mitBild" class="no-print"><ParcoursNachweis /></div>
</template>
