<template>
  <main class="main-content-area">
    <ControlsPanel>
      <SearchLocation />
      <TimeRange />
      <SunPositionForm />
    </ControlsPanel>
    <GraphPanel chart-type="sunpath" />
  </main>
</template>

<script setup>
import ControlsPanel from '../components/ControlsPanel.vue'
import SearchLocation from '../components/SearchLocation.vue'
import TimeRange from '../components/TimeRange.vue'
import SunPositionForm from '../components/SunPositionCalc.vue'
import GraphPanel from '../components/GraphPanel.vue'
</script>
