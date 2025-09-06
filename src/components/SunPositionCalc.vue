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

.field-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.field-row label {
  flex-basis: 80px;
  flex-shrink: 0;
  text-align: right;
  margin-bottom: 0;
}

.field-row input {
  flex: 1;
}

.result-display {
  margin-top: 12px;
  color: var(--text-secondary);
  font-size: clamp(0.8rem, 2vw, 0.9rem);
  font-family: var(--font-mono);
  background: var(--background-light);
  padding: 8px 12px;
  border-radius: var(--border-radius-small);
  border: 1px solid var(--border-color);
}

.result-display span:last-child {
  color: var(--text-accent);
  font-weight: 600;
  font-size: clamp(0.9rem, 2.3vw, 1rem);
}

.result-display .txt {
  color: var(--text-secondary);
}

@media (max-width: 480px) {
  .field-row {
    flex-direction: column;
    align-items: stretch;
  }

  .field-row label {
    text-align: left;
    flex-basis: auto;
    margin-bottom: 4px;
  }
}
</style>

