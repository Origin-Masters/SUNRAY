<template>
  <div class="toast-container">
    <TransitionGroup name="toast" tag="div">
      <div
          v-for="toast in toasts"
          :key="toast.id"
          :class="getToastClass(toast)"
          class="toast"
      >
        <span class="toast-message">{{ toast.message }}</span>
        <button
            v-if="toast.persistent"
            @click="remove(toast.id)"
            class="toast-close"
        >
          ✕
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup>
import { useToasts } from '../shared/useToasts.js'

const { toasts, remove } = useToasts()

function getToastClass(toast) {
  const baseClass = 'toast-item'
  const typeClasses = {
    error: 'toast-error',
    success: 'toast-success',
    warning: 'toast-warning',
    info: 'toast-info'
  }
  return `${baseClass} ${typeClasses[toast.type] || typeClasses.info}`
}
</script>

<style scoped>
.toast-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.toast-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-width: 300px;
  padding: 12px 16px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  color: white;
  font-weight: 500;
}

.toast-error { background-color: #ef4444; }
.toast-success { background-color: #22c55e; }
.toast-warning { background-color: #f59e0b; }
.toast-info { background-color: #3b82f6; }

.toast-close {
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  cursor: pointer;
  margin-left: 10px;
}

/* Animationen */
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(100%);
}
</style>
