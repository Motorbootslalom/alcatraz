<script setup lang="ts">
import { computed } from 'vue'
import KopfLogos from './KopfLogos.vue'
import { useStore } from '../state/store'
import { useCodesKonfig } from '../lib/konfig'
import { richtungVon } from '../i18n'
import { teileSprache } from '../config/sprache'

/**
 * Aushang aller Fehler- und Disqualifikations-Codes des Regelwerks als A4-Blatt: zum
 * Aufhängen am Steg und als Nachschlagewerk für die Wettkampfrichter. Vorbild:
 * LegendePage.vue im Fehlerpunkte-Prototyp.
 *
 * Alle Texte kommen aus der Konfiguration (`getLegende()`, config/build.ts) in der Sprache des
 * Aushangs (lib/konfig.ts useCodesKonfig): ohne Wahl die des Regelwerks, sonst eine Landessprache
 * allein oder als Paar „X + English“ (Nutzer 28.11.2026, SP-01, Einstellung „Sprache des
 * Code-Aushangs“). Zweisprachig trägt jede Zeile beide Texte – „Landessprache / English“, Sätze
 * untereinander – wie die Legende der zweisprachigen Bögen; die Konfiguration setzt sie so zusammen.
 * Das Blatt hängt nur am Regelwerk: Es braucht weder Starter noch Startnummern und lässt sich schon
 * vor dem Check-in drucken. Seiten zählt es nicht (es trägt keine Seitenzahl): Passt es nicht auf
 * ein A4-Blatt, bricht der Browser zwischen den Zeilen um (`break-inside: avoid`, styles/aushang.css);
 * die Druckdatei misst seine Höhe für die leere Rückseite.
 */
const { state } = useStore()
const { sprache, konfig } = useCodesKonfig()
const legende = computed(() => konfig.value.getLegende())
const eventName = computed(() => [state.value.eventName, state.value.eventJahr].filter(Boolean).join(' '))
// Ohne genannte Quelle steht wenigstens da, nach welchem Regelwerk die Codes gelten.
const quelle = computed(() => legende.value.quelle ?? konfig.value.getRegelwerk().label)
// Richtung nach der Sprache des Aushangs, nicht der Oberfläche (Scheibe A9, RTL1): Er erbte sonst die der Seite. Ein
// Paar richtet sich nach seinem ersten Teil („ar+en“ von rechts nach links, RTL4).
const richtung = computed(() => richtungVon(sprache.value))
// Die Quelle steht nur einmal, im letzten Teil der Sprache (config/build.ts buildLegende: ein Paar nennt das Rulebook
// englisch) – und in dessen Richtung: auf einem Aushang „ar+en“ von links nach rechts wie jede englische Zeile (RTL10),
// auf einem arabischen von rechts nach links, auch wenn sie mit „UIM Circuit Rulebook“ beginnt.
const quellRichtung = computed(() => richtungVon(teileSprache(sprache.value).at(-1) ?? sprache.value))
// Die Codes selbst (Zellen `.lg-code`) stehen in jeder Sprache gleich und fest von links nach rechts (RTL2: „2x6“ nie
// gespiegelt) – auch auf einem arabischen Aushang.
</script>

<template>
  <div class="sheet lg-blatt" :data-regelwerk="konfig.getRegelwerk().id" :data-sprache="sprache" :dir="richtung">
    <section class="sheet-section">
      <!-- Kopf wie auf allen Listen: links der Name der Liste, rechts die Veranstaltung. -->
      <KopfLogos>
        <div class="sheet-title-box lg-kopf">
          <span class="list">{{ legende.texte.titel }}</span>
          <span class="event">{{ eventName }}</span>
        </div>
      </KopfLogos>
      <p class="lg-quelle" :dir="quellRichtung">{{ quelle }}</p>

      <div class="lg-abschnitt">
        <h3>{{ legende.texte.fehlercodes }}</h3>
        <div class="lg-raster">
          <table v-for="g in legende.gruppen" :key="g.title" class="lg-tabelle">
            <caption>
              {{ g.title }}
            </caption>
            <tbody>
              <tr v-for="e in g.rows" :key="e.code">
                <td class="lg-code" dir="ltr">{{ e.code }}</td>
                <td>{{ e.text }}</td>
                <td class="lg-punkte">{{ e.punkte }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p v-if="legende.fehlerHinweis" class="lg-hinweis">{{ legende.fehlerHinweis }}</p>
      </div>

      <div v-if="legende.direkt.length > 0" class="lg-abschnitt">
        <h3>{{ legende.texte.ohneCode }}</h3>
        <table class="lg-tabelle">
          <tbody>
            <tr v-for="d in legende.direkt" :key="d.titel">
              <td class="lg-titel">{{ d.titel }}</td>
              <td>{{ d.text }}</td>
              <td class="lg-punkte">{{ d.punkte }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="legende.disq.length > 0" class="lg-abschnitt">
        <h3>{{ legende.texte.disq }}</h3>
        <table class="lg-tabelle" data-tabelle="disq">
          <tbody>
            <tr v-for="d in legende.disq" :key="d.code">
              <td class="lg-code" dir="ltr">{{ d.code }}</td>
              <td>{{ d.text }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul v-if="legende.hinweise.length > 0" class="lg-hinweise">
        <li v-for="h in legende.hinweise" :key="h">{{ h }}</li>
      </ul>
    </section>
  </div>
</template>
