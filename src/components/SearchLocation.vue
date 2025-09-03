<template>
  <section class="input-section location-section">
    <div class="input-group">
      <h2 class="section-title">Location</h2>
      <input v-model="address" type="text" placeholder="Enter address or city"/>
      <div class="button-group">
        <button class="btn" @click="onSearch">Search</button>
        <button class="btn" @click="onDetect">Use my location</button>
      </div>
      <div class="coordinates-display">
        Lat: <span>{{ lat }}</span>, Lon: <span>{{ lon }}</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useLocation } from '../logic/useLocation.js'

const { address, lat, lon, onDetect, onSearch } = useLocation()
</script>
