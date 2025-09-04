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
  import { ref } from 'vue';
  import { parseSunposition, convertCoordination } from '../sunposition/jpl.js';

  const azimuth = ref(null);
  const altitude = ref(null);
  const result = ref("");
  const errorMsg = ref("");

  function calculate() {
  errorMsg.value = "";

  try {
  const coords = parseSunposition({ azi: azimuth.value, alt: altitude.value });
  const xy = convertCoordination(coords);
  result.value = `(${xy.x.toFixed(3)}, ${xy.y.toFixed(3)})`;
} catch (e) {
  errorMsg.value = e.message || "Ungültige Eingabe!";
  result.value = "";
}
}
</script>

