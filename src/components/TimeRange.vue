<template>
  <section class="input-section timespan-section">
    <h2 class="section-title">Time Range</h2>
    <div class="input-group time-inputs">
      <input type="time" v-model="from" @change="emitUpdate" />
      <span class="txt">to</span>
      <input type="time" v-model="to" @change="emitUpdate" />
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['time-updated'])
const from = ref('06:00')
const to = ref('20:00')

function emitUpdate() {
  emit('time-updated', { fromTime: from.value, toTime: to.value })
}
</script>
