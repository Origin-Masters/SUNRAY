<template>
  <section class="input-section energy-section">
    <h2 class="section-title">Anzeigemodus</h2>
    <div class="button-group">
      <button
          v-for="mode in modes"
          :key="mode"
          class="mode-btn"
          :class="{ active: mode === activeMode }"
          @click="setMode(mode)"
      >
        {{ mode }}
      </button>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['mode-changed'])

const modes = ['Day', 'Month', 'Year']
const activeMode = ref('Day')

function setMode(mode) {
  activeMode.value = mode
  emit('mode-changed', mode)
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

.button-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 10px;
}
</style>
