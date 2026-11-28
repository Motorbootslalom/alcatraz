<script setup lang="ts">
import { computed } from 'vue'
import { sprachDatenVon, type SprachCode } from '../i18n'
import { flaggenBild } from '../flaggen/bilder'

/**
 * Flagge zu einer Sprache in der Sprachwahl: das Bild des Staats aus SPRACHDATEN (i18n/sprachen.ts `staat`, A-20) aus
 * denselben Zeichnungen wie die Herkunft auf den Listen (flaggen/bilder.ts, country-flag-icons) – für jede Sprache
 * gleich, auch für eine ohne Katalog. Als Bild statt Flaggen-Emoji, weil Windows diese nur als Buchstaben („DE“, „GB“)
 * zeigt. Bis 28.11.2026 standen hier zwei gezeichnete Flaggen (de, en); ohne Bild steht jetzt nur der Name daneben
 * (SPRACH_ANNAHMEN.folgeDerSprachwahl). Schmuck: Der Name steht immer daneben, darum ohne Textalternative.
 */
const props = defineProps<{ locale: SprachCode }>()
const bild = computed(() => flaggenBild({ art: 'staat', code: sprachDatenVon(props.locale).staat }))
</script>

<template>
  <img v-if="bild" class="flag" :src="bild.src" :width="bild.breite" :height="bild.hoehe" alt="" aria-hidden="true" decoding="sync" :data-flagge="sprachDatenVon(locale).staat" />
</template>
