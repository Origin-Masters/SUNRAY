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

</style>
