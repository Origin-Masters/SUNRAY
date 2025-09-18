<template>
  <aside class="controls-panel">
    <label for="panel-toggle" class="panel-handle">
      <span class="handle-bar"></span>
    </label>
    <label for="panel-toggle" class="btn-close-panel">&times;</label>
    <div class="panel-content">
      <slot />
    </div>
  </aside>
</template>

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

.panel-handle,
.btn-close-panel {
  display: none;
}

.panel-content {
  display: flex;
  flex-direction: column;
  gap: clamp(18px, 2vw, 24px);
  overflow-y: auto;
  height: 100%;
}

@media (max-width: 992px) {
  .controls-panel {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    width: 100%;
    max-height: 80vh;
    height: auto;
    z-index: 10;
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
    padding: 0;
    gap: 0;
    overflow-y: hidden;
    transform: translateY(calc(100% - 75px));
    transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .panel-handle {
    display: block;
    padding: 12px var(--main-padding) 20px;
    cursor: grab;
    text-align: center;
    flex-shrink: 0;
  }

  .handle-bar {
    display: block;
    width: 40px;
    height: 4px;
    background-color: var(--border-color);
    border-radius: 2px;
    margin: 0 auto 10px;
  }

  .btn-close-panel {
    display: flex;
    position: absolute;
    top: 10px;
    right: 10px;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 1px solid var(--border-color);
    background: var(--surface-2);
    color: var(--text-secondary);
    font-size: 24px;
    line-height: 1;
    cursor: pointer;
    align-items: center;
    justify-content: center;
    z-index: 12;
    transition: all var(--transition-fast);
  }

  .btn-close-panel:hover {
    color: var(--text-accent);
    border-color: var(--accent-primary);
    transform: scale(1.1);
  }

  .panel-content {
    overflow-y: auto;
    padding: 0 var(--main-padding) var(--main-padding);
    -webkit-overflow-scrolling: touch;
    height: auto;
  }
}
</style>
