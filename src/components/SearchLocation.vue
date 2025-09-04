<template>
  <section class="input-section location-section">
    <div class="input-group">
      <h2 class="section-title">Location</h2>
      <input v-model="address" type="text" placeholder="Enter address or city" />
      <div class="button-group">
        <button class="btn" @click="onSearchClicked">Search</button>
        <button class="btn" @click="onDetectClicked">Use my location</button>
      </div>
      <div class="coordinates-display">
        Lat: <span>{{ lat }}</span>, Lon: <span>{{ lon }}</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useLocation } from '../shared/useLocation.js'

const emit = defineEmits(['location-updated'])

const { address, lat, lon, onDetect, onSearch } = useLocation()

async function onSearchClicked() {
  await onSearch()
  if (lat.value && lon.value) {
    emit('location-updated', { latitude: parseFloat(lat.value), longitude: parseFloat(lon.value) })
  }
}

async function onDetectClicked() {
  await onDetect()
  if (lat.value && lon.value) {
    emit('location-updated', { latitude: parseFloat(lat.value), longitude: parseFloat(lon.value) })
  }
}
</script>

