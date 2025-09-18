import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import ToastContainer from './ToastContainer.vue'

// Mock the useToasts composable
const mockRemove = vi.fn()
vi.mock('../shared/useToasts.js', () => ({
    useToasts: () => ({
        toasts: [
            { id: 1, message: 'Error toast', type: 'error', persistent: false },
            { id: 2, message: 'Persistent success', type: 'success', persistent: true },
        ],
        remove: mockRemove,
    }),
}))

describe('ToastContainer.vue', () => {
    beforeEach(() => {
        mockRemove.mockClear()
    })

    it('renders toasts correctly', () => {
        const wrapper = mount(ToastContainer)
        const toastItems = wrapper.findAll('.toast-item')

        expect(toastItems.length).toBe(2)
        expect(toastItems[0].text()).toContain('Error toast')
        expect(toastItems[0].classes()).toContain('toast-error')

        expect(toastItems[1].text()).toContain('Persistent success')
        expect(toastItems[1].classes()).toContain('toast-success')
    })

    it('renders close button for persistent toasts', () => {
        const wrapper = mount(ToastContainer)
        const closeButtons = wrapper.findAll('.toast-close')

        expect(closeButtons.length).toBe(1)
        expect(closeButtons[0].exists()).toBe(true)
    })

    it('calls remove when close button is clicked', async () => {
        const wrapper = mount(ToastContainer)
        const closeButton = wrapper.find('.toast-close')

        await closeButton.trigger('click')
        expect(mockRemove).toHaveBeenCalledWith(2)
    })

})