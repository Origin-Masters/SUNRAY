<template>
  <main class="main-content-area">
    <ControlsPanel>
      <SearchLocation />
      <TimeRange />
      <Modes />
    </ControlsPanel>
    <GraphPanel chart-type="sunenergy" />
  </main>
</template>

<script setup>
import ControlsPanel from '../components/ControlsPanel.vue'
import SearchLocation from '../components/SearchLocation.vue'
import TimeRange from '../components/TimeRange.vue'
import GraphPanel from '../components/GraphPanel.vue'
import Modes from '../components/Mode.vue'
</script>
