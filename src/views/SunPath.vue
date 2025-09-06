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

<style scoped>
.main-content-area {
  display: flex;
  flex-direction: row;
  flex-grow: 1;
  padding: 0 var(--main-padding) var(--main-padding) var(--main-padding);
  justify-content: center;
  width: 100%;
  height: calc(100vh - 80px); /* Höhe minus Header */
  overflow: hidden;
  gap: 16px;
  margin-top: 80px; /* Platz für das fixe Menü */
}

@media (max-width: 768px) {
  .main-content-area {
    flex-direction: column;
    padding: 0;
    position: relative;
    overflow: hidden;
    margin-top: 70px;
    height: calc(100vh - 70px); /* Angepasst für mobiles Menü */
  }
}
</style>
