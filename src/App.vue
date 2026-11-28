<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, watch, watchEffect } from 'vue'
import { useStore } from './state/store'
import { adresse, navigate, useRoute, VIEWS } from './lib/router'
import { hoereAufScanner } from './lib/scanner'
import { meldeScan } from './lib/scan'
import { anleitungUrl, BUILD_COMMIT, BUILD_COMMIT_TIME, BUILD_TIME } from './lib/build'
import { formatDateTime, locale, t, tn, type MessageKey } from './i18n'
import { neuLaden, offline, pruefeDauerhaft } from './lib/offline'
import { fassungsText, useUpdate } from './lib/update'
import AppLogo from './components/AppLogo.vue'
import LocaleSelect from './components/LocaleSelect.vue'
import ThemeToggle from './components/ThemeToggle.vue'
import ToTop from './components/ToTop.vue'
import EventView from './views/EventView.vue'
import StartersView from './views/StartersView.vue'
import VerzahnungView from './views/VerzahnungView.vue'
import WeighingView from './views/WeighingView.vue'
import ListsView from './views/ListsView.vue'
import BetriebView from './views/BetriebView.vue'
import ErfassungView from './views/ErfassungView.vue'
import SettingsView from './views/SettingsView.vue'

const { state, saved, stelleHer, zweit } = useStore()

// Der Fenstertitel folgt der Sprache – er ist auch der vorgeschlagene Name beim Speichern als PDF.
watchEffect(() => {
  document.title = [state.value.eventName, 'Alcatraz', t('app.subtitle')].filter(Boolean).join(' – ')
})
const view = useRoute()

// Wie weit man in einer Ansicht gerollt war, gilt beim Zurückkommen wieder – zusammen mit der
// Auswahl, die sich die Ansichten selbst merken (lib/merken.ts). Die Position wird laufend
// notiert, weil beim Wechsel schon die neue Ansicht im Fenster steht.
const rollStand = new Map<string, number>()
window.addEventListener('scroll', () => rollStand.set(view.value, window.scrollY), { passive: true })
watch(view, async (neu) => {
  const ziel = rollStand.get(neu) ?? 0
  await nextTick()
  // Ein Verweis mit Sprungziel (`#/einstellungen?wertung`) rollt selbst dorthin.
  if (!location.hash.includes('?')) window.scrollTo({ top: ziel })
})

// Handscanner: Er tippt den QR-Code eines Bogens oder Laufzettels wie eine Tastatur – in
// jeder Ansicht, auch ohne Klick in ein Feld. Der Code führt in die Erfassung, die ihn
// auswertet (views/ErfassungView.vue); nur ihr Scan-Feld liest selbst.
let scannerAb: (() => void) | undefined
onMounted(() => {
  scannerAb = hoereAufScanner(
    (code) => {
      meldeScan(code)
      if (view.value !== 'erfassung') navigate('erfassung')
    },
    (el) => el instanceof HTMLElement && el.hasAttribute('data-scan-feld'),
    undefined,
    // Die ersten Zeichen eines Scans treffen das Feld, in dem der Cursor steht (eine Zelle
    // der Erfassung, die Auswahlliste des Aufbaus …): Der Stand von davor gilt wieder.
    { merke: () => state.value, stelleHer },
  )
})
onBeforeUnmount(() => scannerAb?.())

// Ohne Internet (lib/offline.ts): Die Fußzeile sagt in einem Wort, ob das Programm auf dem Gerät
// liegt; das Nähere steht unter „Einstellungen“. Liegt eine neue Fassung vollständig bereit,
// steht in der Kopfzeile vor „Einstellungen“ der Knopf „Update“ – sonst gibt es ihn nicht. Ein
// Wettkampf geht über mehrere Tage und Neustarts: Gewechselt wird nur auf diesen Knopfdruck.
const update = useUpdate()
const updateTitel = computed(() => t('offline.update.title', { fassung: fassungsText(offline.neuFassung, offline.neuCommitZeit, offline.neuZeit) }))
const offlineZeile = computed<MessageKey>(() => {
  if (offline.neu || offline.ersetzt) return 'offline.state.neu'
  if (offline.lage === 'bereit') return 'offline.state.bereit'
  if (offline.lage === 'vorbereiten') return 'offline.state.vorbereiten'
  return offline.grund === 'datei' ? 'offline.state.datei' : 'offline.state.nicht'
})
const offlineGut = computed(() => !offline.neu && !offline.ersetzt && (offline.lage === 'bereit' || offline.grund === 'datei'))

// Den Browser bitten, die Daten zu behalten – erst, wenn es etwas zu verlieren gibt.
watch(
  () => state.value.starters.length > 0,
  (hatStarter) => void pruefeDauerhaft(hatStarter),
  { immediate: true },
)

function commitLabel(): string {
  if (!BUILD_COMMIT) return t('app.unknown')
  const time = formatDateTime(BUILD_COMMIT_TIME)
  return time ? `${BUILD_COMMIT} (${time})` : BUILD_COMMIT
}
</script>

<template>
  <div class="app">
    <header class="topbar no-print">
      <div class="topbar-inner">
        <div class="brand">
          <AppLogo />
          <h1>Alcatraz</h1>
          <span class="sub">{{ t('app.subtitle') }}</span>
        </div>
        <div class="topbar-spacer" />
        <div class="event-line">
          <!-- Name in <bdi> (Scheibe B1, Probebild 28.11.2026): Ein lateinischer Name in arabischer Oberfläche zog sonst
               Jahr und Starterzahl in seinen Lauf von links nach rechts – „40“ stand am anderen Ende als „متسابقًا“. -->
          <template v-if="state.eventName"><bdi>{{ state.eventName }}</bdi> · {{ state.eventJahr }} · </template>
          {{ tn('app.starters', state.starters.length) }}
        </div>
        <ThemeToggle />
        <LocaleSelect />
      </div>
      <nav class="tabs">
        <template v-for="v in VIEWS" :key="v">
          <button
            v-if="v === 'einstellungen' && offline.neu && !offline.ersetzt"
            type="button"
            class="update-knopf"
            data-action="update"
            :title="updateTitel"
            :disabled="offline.uebernimmt"
            @click="update()"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14" /></svg>
            {{ t(offline.uebernimmt ? 'offline.update.busy' : 'offline.update.button') }}
          </button>
          <a
            :href="adresse(v)"
            :class="['tab', view === v ? 'active' : '', v === 'einstellungen' ? 'settings' : '']"
            :aria-current="view === v ? 'page' : undefined"
          >
            <svg v-if="v === 'einstellungen'" class="gear" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M19.4 13a7.5 7.5 0 0 0 0-2l2.1-1.6a.5.5 0 0 0 .1-.6l-2-3.5a.5.5 0 0 0-.6-.2l-2.5 1a7.3 7.3 0 0 0-1.7-1l-.4-2.6a.5.5 0 0 0-.5-.4h-4a.5.5 0 0 0-.5.4l-.4 2.6a7.3 7.3 0 0 0-1.7 1l-2.5-1a.5.5 0 0 0-.6.2l-2 3.5a.5.5 0 0 0 .1.6L4.600 11a7.500 7.500 0 0 0 0 2l-2.100 1.600a.5.5 0 0 0-.1.6l2 3.5c.1.2.4.3.6.2l2.500-1c.5.4 1.100.7 1.700 1l.4 2.600c0 .200.200.400.500.400h4c.3 0 .5-.2.5-.4l.4-2.600a7.300 7.300 0 0 0 1.700-1l2.500 1c.2.100.500 0 .600-.200l2-3.500a.5.5 0 0 0-.1-.6L19.400 13ZM12 15.500a3.500 3.500 0 1 1 0-7 3.500 3.500 0 0 1 0 7Z"
              />
            </svg>
            {{ t(`nav.${v}`) }}
          </a>
        </template>
      </nav>
    </header>

    <p v-if="!saved" class="boat-banner warn no-print" role="alert">{{ t('app.notSaved') }}</p>

    <!-- Beim Start war der zweite Speicher neuer (state/zweit.ts): bleibt stehen, bis jemand es gelesen hat. -->
    <p v-if="zweit.wiederhergestellt.value" class="boat-banner warn no-print" role="alert" data-hinweis="wiederhergestellt">
      {{ t('app.recovered', { time: formatDateTime(zweit.wiederhergestellt.value.zeit, true) }) }}
      <span class="banner-knoepfe">
        <button class="btn sm" data-action="wiederhergestellt-ok" @click="zweit.wiederhergestellt.value = null">{{ t('app.recovered.ok') }}</button>
      </span>
    </p>

    <p v-if="offline.ersetzt" class="boat-banner warn no-print" role="status" data-hinweis="fassung-ersetzt">
      {{ t('offline.replaced.text') }}
      <button class="btn sm" @click="neuLaden()">{{ t('offline.replaced.reload') }}</button>
    </p>

    <main>
      <EventView v-if="view === 'veranstaltung'" />
      <StartersView v-else-if="view === 'starter'" />
      <WeighingView v-else-if="view === 'verwiegung'" />
      <VerzahnungView v-else-if="view === 'verzahnung'" />
      <ListsView v-else-if="view === 'listen'" />
      <BetriebView v-else-if="view === 'betrieb'" />
      <ErfassungView v-else-if="view === 'erfassung'" />
      <SettingsView v-else-if="view === 'einstellungen'" />
    </main>

    <ToTop />

    <footer class="version-footer no-print">
      <!-- Bauzeit mit Sekunden wie unter „Läuft“ und „Liegt bereit“: zwei Builds derselben Minute sind sonst nicht zu unterscheiden. -->
      {{ t('app.footer', { commit: commitLabel(), time: formatDateTime(BUILD_TIME, true) || t('app.unknown') }) }}
      ·
      <a class="offline-stand" :href="adresse('einstellungen', { ziel: 'offline' })" data-offline-stand>
        <span :class="['offline-punkt', offlineGut ? 'gut' : offline.lage === 'vorbereiten' || offline.neu ? 'wartet' : 'aus']" aria-hidden="true" />{{ t(offlineZeile) }}
      </a>
      ·
      <!-- Anleitung auf GitHub (Wunsch 24.11.2026): nur ein Link, Netz erst auf Klick; englische Oberfläche → englische README. -->
      <a class="anleitung-link" :href="anleitungUrl(locale)" target="_blank" rel="noopener" :title="t('app.guide.title')" data-anleitung>{{ t('app.guide') }}</a>
    </footer>
  </div>
</template>
