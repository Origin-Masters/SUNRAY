<template>
  <section class="input-section location-section">
    <div class="input-group">
      <h2 class="section-title">Location</h2>
      <input
          v-model="address"
          type="text"
          placeholder="Enter address or city"
          :disabled="isLoading"
      />
      <div class="button-group">
        <button
            class="btn"
            @click="onSearchClicked"
            :disabled="isLoading"
        >
          {{ isLoading ? 'Searching...' : 'Search' }}
        </button>
        <button
            class="btn"
            @click="onDetectClicked"
            :disabled="isLoading"
        >
          {{ isLoading ? 'Detecting...' : 'Use my location' }}
        </button>
      </div>
      <div class="coordinates-display">
        Lat: <span>{{ lat }}</span>, Lon: <span>{{ lon }}</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useLocation } from '../shared/useLocation.js'
import { useToasts } from '../shared/useToasts.js'

const emit = defineEmits(['location-updated'])
const { success } = useToasts()

const { address, lat, lon, isLoading, onDetect, onSearch } = useLocation()

async function onSearchClicked() {
  const searchSuccess = await onSearch()

  if (searchSuccess) {
    emit('location-updated', {
      latitude: parseFloat(lat.value),
      longitude: parseFloat(lon.value)
    })
    success('Location updated successfully!')
  }
}

async function onDetectClicked() {
  const detectSuccess = await onDetect()

  if (detectSuccess) {
    emit('location-updated', {
      latitude: parseFloat(lat.value),
      longitude: parseFloat(lon.value)
    })
    success('Location detected successfully!')
  }
}
</script>

<style scoped>
.input-section {
  background-color: var(--surface-2);
  padding: clamp(14px, 1.8vw, 20px);
  border-radius: var(--border-radius);
  border: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
}

.section-title {
  color: var(--text-accent);
  font-size: clamp(1.1rem, 2vw, 1.25rem);
  margin-bottom: 16px;
  text-align: left;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 10px;
  font-weight: 600;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.button-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 10px;
}

.coordinates-display {
  margin-top: 12px;
  color: var(--text-secondary);
  font-size: clamp(0.8rem, 2vw, 0.9rem);
  font-family: var(--font-mono);
  background: var(--background-light);
  padding: 8px 12px;
  border-radius: var(--border-radius-small);
  border: 1px solid var(--border-color);
}

.coordinates-display span {
  color: var(--text-accent);
  font-weight: 600;
}
</style>

