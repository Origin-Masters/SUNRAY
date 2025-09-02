<template>
  <section class="input-section timespan-section">
    <h2 class="section-title">Time Range</h2>
    <div class="input-group time-inputs">
      <input type="time" v-model="from" />
      <span class="txt">to</span>
      <input type="time" v-model="to" />
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const from = ref("06:00")
const to = ref("20:00")

</script>
