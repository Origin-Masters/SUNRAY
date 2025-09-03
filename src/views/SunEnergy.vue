<template>
  <main class="main-content-area">
    <ControlsPanel>
      <SearchLocation @search="onSearch" @detect="onDetect" />
      <TimeRange />
      <EnergyMode />
    </ControlsPanel>
    <GraphPanel chart-type="energy" />
  </main>
</template>

<script setup>
import ControlsPanel from '../components/ControlsPanel.vue'
import SearchLocation from '../components/SearchLocation.vue'
import TimeRange from '../components/TimeRange.vue'
import SunPositionForm from '../components/SunPositionCalc.vue'
import GraphPanel from '../components/GraphPanel.vue'
import EnergyMode from '../components/Mode.vue'
import { ref } from 'vue'

</script>

