<template>
  <section class="input-section azimuth-section">
    <h2 class="section-title">Sun Position</h2>
    <div class="input-group">
      <div class="field-row">
        <label for="azimuth">Azimuth:</label>
        <input id="azimuth" type="number" v-model.number="azimuth" />
      </div>
      <div class="field-row">
        <label for="altitude">Altitude:</label>
        <input id="altitude" type="number" v-model.number="altitude" />
      </div>
      <button class="btn" @click="calculate">Konvertierung</button>
      <div class="result-display">
        <span class="txt">(X,Y) = </span>
        <span>{{ result }}</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const azimuth = ref(null)
const altitude = ref(null)
const result = ref("")

function calculate() {
  // Dummy conversion logic for demonstration
  result.value = `(${azimuth.value}, ${altitude.value})`
}
</script>
