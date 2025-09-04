<template>
  <aside class="controls-panel">
    <slot />
  </aside>
</template>

<script setup>

</script>

<style>
/* ==========================================================================
   Controls Panel (Desktop & Mobile Bottom Sheet)
   ========================================================================== */

.controls-panel {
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
  flex: 0 0 360px;
  overflow-y: auto;
  gap: clamp(18px, 2vw, 24px);
  padding: 0; /* Padding is now on child elements */
}

/* Input sections inside the panel */
.controls-panel .input-section {
  background-color: var(--surface-2);
  padding: clamp(14px, 1.8vw, 20px);
  border-radius: var(--border-radius);
  border: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
}

.section-title {
  color: var(--text-accent);
  font-size: clamp(1.1rem, 2vw, 1.25rem);
  margin-bottom: 16px;
  text-align: left;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 10px;
  font-weight: 600;
}

/* Panel content wrapper */
.panel-content {
  padding: clamp(18px, 2vw, 24px);
  display: flex;
  flex-direction: column;
  gap: clamp(18px, 2vw, 24px);
  overflow-y: auto;
  height: 100%;
}

/* Hide toggle checkbox (mobile trigger) */
.panel-toggle-checkbox {
  display: none;
}

/* Hide mobile-only elements by default */
.handle-bar,
.btn-close-panel,
.panel-handle {
  display: none;
}

/* ==========================================================================
   Form Elements inside the panel
   ========================================================================== */

.input-group { display: flex; flex-direction: column; gap: 10px; }
.field-row { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
.field-row label { flex-basis: 80px; flex-shrink: 0; text-align: right; margin-bottom: 0; }
.field-row input { flex: 1; }
.button-group { display: flex; flex-direction: column; gap: 10px; margin-top: 10px; }
.time-inputs { display: flex; align-items: center; gap: 10px; }
.time-inputs .txt { color: var(--text-secondary); }

/* Inputs */
input[type="text"],
input[type="time"] {
  background-color: var(--background-light);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-small);
  padding: 10px 14px;
  width: 100%;
  font-size: clamp(0.85rem, 2vw, 0.95rem);
  font-family: var(--font-mono);
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}

input[type="text"]:focus,
input[type="time"]:focus {
  outline: none;
  border-color: var(--accent-primary);
  box-shadow: 0 0 0 3px var(--accent-primary-glow);
}

/* Coordinates Display */
.coordinates-display {
  margin-top: 12px;
  color: var(--text-secondary);
  font-size: clamp(0.8rem, 2vw, 0.9rem);
  font-family: var(--font-mono);
  background: var(--background-light);
  padding: 8px 12px;
  border-radius: var(--border-radius-small);
  border: 1px solid var(--border-color);
}

.coordinates-display span {
  color: var(--text-accent);
  font-weight: 600;
}

/* ==========================================================================
   Buttons
   ========================================================================== */

.mode-btn,
.btn {
  background: transparent;
  color: var(--accent-primary);
  border: 1px solid var(--accent-primary);
  padding: 12px 18px;
  border-radius: var(--border-radius-small);
  font-weight: 600;
  font-size: clamp(0.85rem, 2.1vw, 0.95rem);
  transition: all var(--transition-fast);
  cursor: pointer;
  width: 100%;
  text-align: center;
}

.mode-btn:hover, .mode-btn:focus,
.btn:hover, .btn:focus {
  transform: translateY(-2px);
  box-shadow: 0 0 20px var(--accent-primary-glow);
  background-color: var(--accent-primary);
  color: var(--background-dark);
  outline: none;
}

.mode-btn-aktiv,
.mode-btn-aktiv:hover,
.mode-btn-aktiv:focus {
  transform: translateY(-2px);
  box-shadow: 0 0 20px var(--accent-primary-glow);
  background-color: var(--accent-primary);
  color: var(--background-dark);
  outline: none;
  cursor: default;
}

/* ==========================================================================
   Responsive: Mobile Bottom Sheet
   ========================================================================== */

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
    display: flex;
    flex-direction: column;
    padding: 0;
    gap: 0;
    overflow-y: hidden;
  }

  .panel-toggle-checkbox:checked ~ .main-content-area .controls-panel {
    transform: translateY(0);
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

@media (max-width: 480px) {
  .field-row { flex-direction: column; align-items: stretch; }
  .field-row label { text-align: left; flex-basis: auto; margin-bottom: 4px; }
  .button-group, .time-inputs { flex-direction: column; }
}

</style>