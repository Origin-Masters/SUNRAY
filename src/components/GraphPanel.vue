<template>
  <section class="graph-panel">
    <div id="jxgbox" ref="box" class="graph-box"></div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { redraw } from '../sunposition/circle.js'

const box = ref(null)

onMounted(() => {
  console.log("GraphPanel mounted")
})
</script>

<style>
</style>