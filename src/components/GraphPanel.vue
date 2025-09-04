<template>
  <section class="graph-panel">
    <div id="box" class="graph-box"></div>
  </section>
</template>

<script setup>
import { onMounted, watch } from 'vue'
import { redraw as drawSunPathChart } from '../sunposition/circle.js'
import { drawEnergyDiagram as drawEnergyChart } from '../sunenergy/energyChart.js'

const props = defineProps({
  chartType: {
    type: String,
    required: true,
    validator: (value) => ['sunpath', 'sunenergy'].includes(value),
  },
  chartData: {
    type: Array,
    default: () => [],
  },
})

function drawChart(data) {
  if (props.chartType === 'sunpath') {
    drawSunPathChart(data)
  } else if (props.chartType === 'sunenergy') {
    drawEnergyChart(data)
  }
}

onMounted(() => {
  drawChart(props.chartData)
})

watch(
    () => props.chartData,
    (newData) => {
      drawChart(newData)
    },
    { deep: true }
)
</script>

<style>
/* ==========================================================================
   Graph Panel (Desktop & Mobile)
   ========================================================================== */

.graph-panel {
  background-color: var(--surface-1);
  backdrop-filter: var(--backdrop-blur);
  -webkit-backdrop-filter: var(--backdrop-blur);
  color: var(--text-primary);
  border-radius: var(--border-radius);
  border: 1px solid var(--border-color);
  box-shadow: 0 8px 32px var(--shadow-color);
  height: 100%;
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 400px;
  max-width: 750px;
  gap: clamp(12px, 1.5vw, 18px);
  overflow: hidden;
  min-width: 0;
}

/* Graph container */
#box {
  width: 100%;
  min-height: 400px;
  background-color: #f0f4f8;
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-small);
  box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.3);
  overflow: hidden;
  flex: 1 1 auto;
}

/* ==========================================================================
   Responsive Adjustments for Graph Panel
   ========================================================================== */

@media (max-width: 768px) {
  .graph-panel {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: 0;
    border: none;
    padding: var(--main-padding);
    box-shadow: none;
    background: transparent;
  }
}

</style>