<script setup lang="ts">
import { computed, useId } from 'vue'
import { useStore } from '../state/store'
import { locale, sprachName, t } from '../i18n'
import { codesSprachen, laufzettelSprachen, laufzettelSpracheFuer, regelwerkSprache, waehlbar } from '../lib/listensprache'
import type { CodesSprache, LaufzettelSprache } from '../types'

/**
 * Sprache des Aushangs der Codes bzw. der Laufzettel – EINE Auswahl für zwei Orte: Einstellungen (SettingsView) und der
 * Reiter „Listen“ direkt über der Liste (Nutzer 29.11.2026: dort erwartet man sie; Ausnahme von der Regel „Einstellungen
 * nur in SettingsView“). Beide zeigen und setzen denselben Wert im Stand (SET_CODES_SPRACHE / SET_LAUFZETTEL_SPRACHE).
 *
 * Aushang (SP-01, 28.11.2026): „wie das Regelwerk“ und je Landessprache „L + English“ und „L“ (lib/listensprache.ts
 * codesSprachen). Laufzettel (R15-01, 29.11.2026): „wie die Oberfläche“ (in Klammern, was das gerade ergibt) und jede
 * Einzelsprache des Regelwerks (laufzettelSprachen). Zu sehen nur, wo das Regelwerk mehr als eine Sprache anbietet – unter
 * der DM nie. Eine gemerkte, nicht angebotene Sprache zeigt die Auswahl als Vorgabe, der Stand behält sie.
 */
const props = defineProps<{ art: 'codes' | 'laufzettel'; mitHinweis?: boolean }>()

const { state, dispatch } = useStore()
const id = useId()
const sichtbar = computed(() => waehlbar(state.value.regelwerk))
const listenSprache = computed(() => regelwerkSprache(state.value.regelwerk))

const wahlen = computed<string[]>(() =>
  props.art === 'codes' ? ['regelwerk', ...codesSprachen(state.value.regelwerk)] : ['oberflaeche', ...laufzettelSprachen(state.value.regelwerk)],
)
const vorgabe = computed(() => (props.art === 'codes' ? 'regelwerk' : 'oberflaeche'))
const wert = computed(() => {
  const gemerkt: string = props.art === 'codes' ? state.value.codesSprache : state.value.laufzettelSprache
  return wahlen.value.includes(gemerkt) ? gemerkt : vorgabe.value
})
const oberflaeche = computed(() => laufzettelSpracheFuer({ regelwerk: state.value.regelwerk }, locale.value))

function name(s: string): string {
  if (s === 'regelwerk') return t('listopt.codes.sprache.regelwerk', { language: sprachName(listenSprache.value) })
  if (s === 'oberflaeche') return t('listopt.runsheet.sprache.oberflaeche', { language: sprachName(oberflaeche.value) })
  return sprachName(s)
}

function setze(e: Event) {
  const s = (e.target as HTMLSelectElement).value
  if (props.art === 'codes') dispatch({ type: 'SET_CODES_SPRACHE', sprache: s as CodesSprache })
  else dispatch({ type: 'SET_LAUFZETTEL_SPRACHE', sprache: s as LaufzettelSprache })
}
</script>

<template>
  <div v-if="sichtbar" class="row listen-sprache-wahl" style="align-items: flex-end; gap: 20px">
    <div class="field" style="min-width: 240px">
      <label :for="`${id}-sprache`">{{ art === 'codes' ? t('listopt.codes.sprache') : t('listopt.runsheet.sprache') }}</label>
      <select :id="`${id}-sprache`" class="input" :data-feld="art === 'codes' ? 'codes-sprache' : 'laufzettel-sprache'" :value="wert" @change="setze">
        <option v-for="s in wahlen" :key="s" :value="s">{{ name(s) }}</option>
      </select>
    </div>
    <p v-if="mitHinweis" class="note" style="flex: 1; min-width: 220px; margin: 0">
      {{ art === 'codes' ? t('listopt.codes.sprache.hint') : t('listopt.runsheet.sprache.hint') }}
    </p>
  </div>
</template>
