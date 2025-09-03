<template>
  <main class="main-content-area">
    <ControlsPanel>
      <SearchBar @search="onSearch" @detect="onDetect"/>
      <TimeRange />
      <SunPositionForm />
    </ControlsPanel>

    <GraphPanel />
  </main>
</template>

<script setup>
import ControlsPanel from '../components/ControlsPanel.vue'
import SearchBar from '../components/SearchBar.vue'
import TimeRange from '../components/TimeRange.vue'
import SunPositionForm from '../components/SunPositionCalc.vue'
import GraphPanel from '../components/GraphPanel.vue'

function onSearch(address) {
  console.log('Searching for:', address)
}

function onDetect() {
  console.log('Detect location clicked')
}
</script>
