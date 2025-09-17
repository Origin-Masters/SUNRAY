<template>
  <input type="checkbox" id="panel-toggle" class="panel-toggle-checkbox">
  <main class="main-content-area">
    <ControlsPanel>
      <SearchLocation @location-updated="onLocationUpdate" />
      <TimeRange @time-updated="onTimeUpdate" />
      <SunPositionForm @form-updated="onFormUpdate" />
    </ControlsPanel>

    <GraphPanel chart-type="path" :chart-data="chartData" />
  </main>
</template>

<script setup>
import { ref } from 'vue'
import ControlsPanel from '../components/ControlsPanel.vue'
import SearchLocation from '../components/SearchLocation.vue'
import TimeRange from '../components/TimeRange.vue'
import SunPositionForm from '../components/SunPositionCalc.vue'
import GraphPanel from '../components/GraphPanel.vue'
import { useToasts } from '../shared/useToasts.js'
import { getMoonPathData } from "../moonpath/moonService.js"

const { success, error, warning } = useToasts()

const lat = ref(null)
const lon = ref(null)
const from = ref('06:00')
const to = ref('20:00')
const chartData = ref([])
const isLoading = ref(false)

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

function onFormUpdate({ elevation, azimuth }) {
  fetchData(elevation, azimuth)
}

async function fetchData(elevation, azimuth) {
  if (!lat.value || !lon.value) {
    warning('Please set a location first before calculating moon path')
    return
  }
  if (from.value >= to.value) {
    warning('Start time must be before end time')
    return
  }

  isLoading.value = true
  try {
    const data = await getMoonPathData(
        lat.value,
        lon.value,
        from.value,
        to.value,
        elevation,
        azimuth
    )
    chartData.value = data

    if (data && data.length > 0) {
      success(`Moon path data loaded (${data.length} points)`)
    } else {
      warning('No moon path points available for this range')
    }
  } catch (err) {
    console.error('Error loading moon path data:', err)
    chartData.value = []
    error(`Failed to load moon path: ${err.message || 'Unknown error'}`)
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.panel-toggle-checkbox {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  border: 0;
}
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
