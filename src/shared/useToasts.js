// composables/useToasts.js - Optimierte Version
import { ref } from 'vue'

const toasts = ref([])
let idCounter = 0

export function useToasts() {
    function show(message, options = {}) {
        const {
            type = 'info',
            duration = 3000,
            persistent = false
        } = options

        const id = ++idCounter // Einfacher, robuster Counter
        toasts.value.push({ id, message, type, persistent })

        if (duration && !persistent) {
            setTimeout(() => remove(id), duration)
        }

        return id // ID zurückgeben für manuelle Kontrolle
    }

    function remove(id) {
        toasts.value = toasts.value.filter(t => t.id !== id)
    }

    function clear() {
        toasts.value = []
    }

    const error = (msg, duration) => show(msg, { type: 'error', duration })
    const success = (msg, duration) => show(msg, { type: 'success', duration })
    const warning = (msg, duration) => show(msg, { type: 'warning', duration })
    const info = (msg, duration) => show(msg, { type: 'info', duration })

    return {
        toasts,
        show,
        remove,
        clear,
        error,
        success,
        warning,
        info
    }
}
