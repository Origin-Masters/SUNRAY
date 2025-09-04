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

<style>
/* ==========================================================================
   Main Content Area (Wrapper for Controls + Graph)
   ========================================================================== */

.main-content-area {
  display: flex;
  flex-direction: row;
  flex-grow: 1;
  padding: 0 var(--main-padding) var(--main-padding) var(--main-padding);
  padding-top: 90px !important; /* Increase value and force override */
  justify-content: center;
  width: 100%;
  overflow: hidden;
  gap: 16px;
}

/* ==========================================================================
   Responsive Adjustments
   ========================================================================== */

@media (max-width: 768px) {
  .main-content-area {
    flex-direction: column;
    padding: 0;
    padding-top: 90px !important; /* Increase mobile value */
    position: relative;
    overflow: hidden;
  }
}
</style>