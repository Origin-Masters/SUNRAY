import { ref } from 'vue'

/**
 * @typedef {object} Toast
 * @property {number} id - The unique identifier for the toast.
 * @property {string} message - The message content of the toast.
 * @property {string} type - The type of the toast (e.g., 'info', 'success', 'warning', 'error').
 * @property {boolean} persistent - If true, the toast will not automatically dismiss.
 */

const toasts = ref([])
let idCounter = 0

/**
 * @description A composable for managing toast notifications.
 * @returns {{
 *   toasts: import('vue').Ref<Toast[]>,
 *   show: (message: string, options?: { type?: string, duration?: number, persistent?: boolean }) => number,
 *   remove: (id: number) => void,
 *   clear: () => void,
 *   error: (msg: string, duration?: number) => number,
 *   success: (msg: string, duration?: number) => number,
 *   warning: (msg: string, duration?: number) => number,
 *   info: (msg: string, duration?: number) => number
 * }}
 */
export function useToasts() {
    /**
     * @description Displays a toast message.
     * @param {string} message The message to display.
     * @param {object} [options={}] Optional configuration for the toast.
     * @param {string} [options.type='info'] The type of the toast ('info', 'success', 'warning', 'error').
     * @param {number} [options.duration=3000] The duration in ms before the toast auto-dismisses.
     * @param {boolean} [options.persistent=false] If true, the toast will not auto-dismiss.
     * @returns {number} The ID of the created toast, which can be used for manual control.
     */
    function show(message, options = {}) {
        const {
            type = 'info',
            duration = 3000,
            persistent = false
        } = options

        const id = ++idCounter // Simple, robust counter
        toasts.value.push({ id, message, type, persistent })

        if (duration && !persistent) {
            setTimeout(() => remove(id), duration)
        }

        return id // Return ID for manual control
    }

    /**
     * @description Removes a toast by its ID.
     * @param {number} id The ID of the toast to remove.
     */
    function remove(id) {
        toasts.value = toasts.value.filter(t => t.id !== id)
    }

    /**
     * @description Clears all currently displayed toasts.
     */
    function clear() {
        toasts.value = []
    }

    /**
     * @description Displays an error toast.
     * @param {string} msg The message to display.
     * @param {number} [duration] Optional duration for the toast.
     * @returns {number} The ID of the created toast.
     */
    const error = (msg, duration) => show(msg, { type: 'error', duration })

    /**
     * @description Displays a success toast.
     * @param {string} msg The message to display.
     * @param {number} [duration] Optional duration for the toast.
     * @returns {number} The ID of the created toast.
     */
    const success = (msg, duration) => show(msg, { type: 'success', duration })

    /**
     * @description Displays a warning toast.
     * @param {string} msg The message to display.
     * @param {number} [duration] Optional duration for the toast.
     * @returns {number} The ID of the created toast.
     */
    const warning = (msg, duration) => show(msg, { type: 'warning', duration })

    /**
     * @description Displays an info toast.
     * @param {string} msg The message to display.
     * @param {number} [duration] Optional duration for the toast.
     * @returns {number} The ID of the created toast.
     */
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
