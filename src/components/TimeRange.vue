<template>
  <section class="input-section timespan-section">
    <h2 class="section-title">Time Range</h2>
    <div class="input-group time-inputs">
      <input type="time" v-model="from" @change="onTimeChanged" />
      <span class="txt">to</span>
      <input type="time" v-model="to" @change="onTimeChanged" />
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useToasts } from '../shared/useToasts.js'

const emit = defineEmits(['time-updated'])
const { success, warning } = useToasts()

const from = ref('06:00')
const to   = ref('20:00')

function onTimeChanged() {
  if (from.value >= to.value) {
    warning('Start time must be before end time')
    return
  }

  emit('time-updated', { fromTime: from.value, toTime: to.value })
  success(`Time range updated: ${from.value} – ${to.value}`)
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

.time-inputs {
  display: flex;
  align-items: center;
  gap: 10px;
}

.time-inputs .txt {
  color: var(--text-secondary);
}

@media (max-width: 480px) {
  .time-inputs {
    flex-direction: column;
  }
}
</style>