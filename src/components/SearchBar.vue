<template>
  <section class="input-section location-section">
    <div class="input-group">
      <h2 class="section-title">Location</h2>
      <input v-model="address" type="text" placeholder="Enter address or city"/>
      <div class="button-group">
        <button class="btn" @click="$emit('search', address)">Search</button>
        <button class="btn" @click="$emit('detect')">Use my location</button>
      </div>
      <div class="coordinates-display">
        Lat: <span>{{ lat }}</span>, Lon: <span>{{ lon }}</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const address = ref('')
const lat = ref('')
const lon = ref('')
</script>
