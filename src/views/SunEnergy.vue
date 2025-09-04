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

<style>
/* ==========================================================================
   Main Content Area (Wrapper for Controls + Graph)
   ========================================================================== */

.main-content-area {
  display: flex;
  flex-direction: row;
  flex-grow: 1;
  padding: 0 var(--main-padding) var(--main-padding) var(--main-padding);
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
    position: relative;
    overflow: hidden;
  }
}
</style>