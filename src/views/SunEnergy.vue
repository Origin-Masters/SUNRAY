<template>
  <main class="main-content-area">
    <ControlsPanel>
      <SearchBar @search="onSearch" @detect="onDetect" />
      <TimeRange />
      <EnergyMode />
    </ControlsPanel>

    <GraphPanel />
  </main>
</template>

<script setup>
import ControlsPanel from '../components/ControlsPanel.vue'
import SearchBar from '../components/SearchBar.vue'
import TimeRange from '../components/TimeRange.vue'
import EnergyMode from '../components/Mode.vue'
import GraphPanel from '../components/GraphPanel.vue'

function onSearch(address) {
  console.log('Searching in SunEnergy:', address)
}

function onDetect() {
  console.log('Detect location clicked in SunEnergy')
}
</script>

