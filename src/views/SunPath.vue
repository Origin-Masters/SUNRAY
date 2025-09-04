<template>
  <main class="main-content-area">
    <ControlsPanel>
      <SearchLocation @location-updated="onLocationUpdate" />
      <TimeRange @time-updated="onTimeUpdate" />
      <SunPositionForm />
    </ControlsPanel>

    <GraphPanel chart-type="sunpath" :chart-data="chartData" />
  </main>
</template>

<script setup>
import {ref} from 'vue'
import ControlsPanel from '../components/ControlsPanel.vue'
import SearchLocation from '../components/SearchLocation.vue'
import TimeRange from '../components/TimeRange.vue'
import SunPositionForm from '../components/SunPositionCalc.vue'
import GraphPanel from '../components/GraphPanel.vue'

import {getSunPathData} from '../sunposition/sunService.js'

// --- State ---
const lat = ref(null)
const lon = ref(null)
const from = ref('06:00')
const to = ref('20:00')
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

async function fetchData() {
  if (!lat.value || !lon.value) {
    console.warn('Location not set yet')
    return
  }

  try {
    chartData.value = await getSunPathData(lat.value, lon.value, from.value, to.value)
  } catch (err) {
    console.error('Fehler beim Laden der SunPath-Daten:', err)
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
  padding-top: 90px !important; /* Increase value and force override */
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
    padding-top: 90px !important; /* Increase mobile value */
    position: relative;
    overflow: hidden;
  }
}
</style>