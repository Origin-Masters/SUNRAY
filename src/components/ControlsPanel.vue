<template>
  <aside class="controls-panel">
    <slot />
  </aside>
</template>

<script setup>

</script>

<style scoped>
.controls-panel {
  background-color: var(--surface-1);
  backdrop-filter: var(--backdrop-blur);
  -webkit-backdrop-filter: var(--backdrop-blur);
  color: var(--text-primary);
  border-radius: var(--border-radius);
  padding: clamp(18px, 2vw, 24px);
  border: 1px solid var(--border-color);
  box-shadow: 0 8px 32px var(--shadow-color);
  height: 100%;
  display: flex;
  flex-direction: column;
  flex: 0 0 360px;
  overflow-y: auto;
  gap: clamp(18px, 2vw, 24px);
}

@media (max-width: 768px) {
  .controls-panel {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    width: 100%;
    max-height: 80vh;
    height: auto;
    flex: 0 0 auto;
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
    transform: translateY(calc(100% - 75px));
    transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    z-index: 10;
    padding: 0;
    gap: 0;
    overflow-y: hidden;
  }
}
</style>