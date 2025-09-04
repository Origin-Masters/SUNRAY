<template>
  <main class="main-content-area">
    <ControlsPanel>
      <SearchLocation @location-updated="onLocationUpdate" />
      <TimeRange @time-updated="onTimeUpdate" />
      <Modes @mode-changed="onModeChange" />
    </ControlsPanel>

    <GraphPanel chart-type="sunenergy" :chart-data="chartData" />
  </main>
</template>

<script setup>
import { ref, watch } from 'vue'
import ControlsPanel from '../components/ControlsPanel.vue'
import SearchLocation from '../components/SearchLocation.vue'
import TimeRange from '../components/TimeRange.vue'
import GraphPanel from '../components/GraphPanel.vue'
import Modes from '../components/Mode.vue'

import { getDailyRadiation, getMonthlyRadiation, getYearlyRadiation } from '../sunenergy/pvgisService.js'

const lat = ref(null)
const lon = ref(null)
const from = ref('06:00')
const to = ref('20:00')
const mode = ref('Day')

const chartData = ref([])

function onLocationUpdate({ latitude, longitude }) {
  lat.value = latitude
  lon.value = longitude
  fetchData()
}

function onTimeUpdate({ fromTime, toTime }) {
  from.value = fromTime
  to.value = toTime
  fetchData()
}

function onModeChange(newMode) {
  mode.value = newMode
  fetchData()
}

async function fetchData() {
  if (!lat.value || !lon.value) {
    console.warn('Location not set yet')
    return
  }

  const today = new Date()
  let data = []

  try {
    switch (mode.value.toLowerCase()) {
      case 'day':
        data = await getDailyRadiation(
            lat.value,
            lon.value,
            today.getMonth() + 1,
            from.value.split(':')[0],
            to.value.split(':')[0]
        )
        break

      case 'month':
        data = await getMonthlyRadiation(
            lat.value,
            lon.value,
            today.getMonth() + 1,
            today.getFullYear()
        )
        break

      case 'year':
        data = await getYearlyRadiation(lat.value, lon.value)
        break
    }

    chartData.value = data
  } catch (err) {
    console.error('Fehler beim Laden der Daten:', err)
    chartData.value = []
  }
}
</script>

<style>
/* ==========================================================================
   Main Content Area (Wrapper for Controls + Graph)
   ========================================================================== */

.main-content-area {
  display: flex;
  flex-direction: row;
  flex-grow: 1;
  padding: 0 var(--main-padding) var(--main-padding) var(--main-padding);
  justify-content: center;
  width: 100%;
  overflow: hidden;
  gap: 16px;
}

/* ==========================================================================
   Responsive Adjustments
   ========================================================================== */

@media (max-width: 768px) {
  .main-content-area {
    flex-direction: column;
    padding: 0;
    position: relative;
    overflow: hidden;
  }
}
</style>