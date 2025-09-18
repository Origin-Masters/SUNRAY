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
    validator: (value) => ['path', 'sunenergy'].includes(value),
  },
  chartData: {
    type: Array,
    default: () => [],
  },
  chartLabels: {
    type: Object,
    default: () => ({})
  }
})

function drawChart(data) {
  if (props.chartType === 'path') {
    drawSunPathChart(data)
  } else if (props.chartType === 'sunenergy') {
    drawEnergyChart(data, props.chartLabels)
  }
}

onMounted(() => {
  drawChart(props.chartData)
})

watch(
    () => [props.chartData, props.chartLabels],
    ([newData, newLabels]) => {
      drawChart(newData)
    },
    { deep: true }
)
</script>
<style scoped>
.graph-panel {
  background-color: var(--surface-1);
  backdrop-filter: var(--backdrop-blur);
  -webkit-backdrop-filter: var(--backdrop-blur);
  color: var(--text-primary);
  border-radius: var(--border-radius);
  padding: clamp(18px, 2vw, 24px);
  border: 1px solid var(--border-color);
  box-shadow: 0 8px 32px var(--shadow-color);

  /* Diese Zeilen sorgen dafür, dass es die volle Größe einnimmt */
  height: 100%;
  width: 100%;
  flex: 1; /* Nimmt den gesamten verfügbaren Platz ein */
  display: flex;
  flex-direction: column;

  /* Entferne die max-width Beschränkung */
  /* max-width: 750px; */

  gap: clamp(12px, 1.5vw, 18px);
  overflow: hidden;
  min-width: 0;
}

.graph-box {
  width: 100%;
  height: 100%; /* Wichtig: volle Höhe */
  flex-grow: 1;
  min-height: 400px; /* Mindesthöhe für kleine Bildschirme */
  background-color: #f0f4f8;
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-small);
  box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.3);
  overflow: hidden;
}

@media (max-width: 992px) {
  .graph-panel {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: 0;
    border: none;
    padding: var(--main-padding);
    padding-top: 25px;
    padding-bottom: 60px; /* 45px für das Panel + 15px Puffer */
    box-shadow: none;
    background: transparent;
  }

  .graph-box {
    min-height: 300px; /* Angepasst für mobile */
  }
}
</style>