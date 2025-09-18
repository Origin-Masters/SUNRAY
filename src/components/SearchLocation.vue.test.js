import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { ref } from 'vue'
import SearchLocation from './SearchLocation.vue'

// --- Mock dependencies ---
vi.mock('../shared/useLocation.js', () => {
    const mockAddress = ref('')
    const mockLat = ref(null)
    const mockLon = ref(null)
    const mockIsLoading = ref(false)

    return {
        useLocation: () => ({
            address: mockAddress,
            lat: mockLat,
            lon: mockLon,
            isLoading: mockIsLoading,
            onSearch: vi.fn(async () => true),
            onDetect: vi.fn(async () => true),
        }),
    }
})

vi.mock('../shared/useToasts.js', () => {
    return {
        useToasts: () => ({
            success: vi.fn(),
        }),
    }
})

describe('SearchLocation.vue', () => {
    let wrapper
    let useLocation, useToasts

    beforeEach(async () => {
        // fresh import for mocks each time
        vi.resetModules()
        useLocation = (await import('../shared/useLocation.js')).useLocation()
        useToasts = (await import('../shared/useToasts.js')).useToasts()

        wrapper = mount(SearchLocation)
    })

    afterEach(() => {
        if (wrapper) {
            wrapper.unmount()
        }
    })

    it('renders correctly', () => {
        expect(wrapper.find('input[type="text"]').exists()).toBe(true)
        expect(wrapper.findAll('button')).toHaveLength(2)
    })

    it('emits location-updated on search success', async () => {
        // Set fake values
        useLocation.lat.value = 52.52
        useLocation.lon.value = 13.405

        await wrapper.find('button').trigger('click') // first button = search
        await flushPromises()

        expect(wrapper.emitted('location-updated')).toBeTruthy()
        expect(wrapper.emitted('location-updated')[0][0]).toEqual({
            latitude: 52.52,
            longitude: 13.405,
        })

    })

    it('emits location-updated on detect success', async () => {
        useLocation.lat.value = 48.8566
        useLocation.lon.value = 2.3522

        await wrapper.findAll('button')[1].trigger('click') // second button = detect
        await flushPromises()

        expect(wrapper.emitted('location-updated')).toBeTruthy()
        expect(wrapper.emitted('location-updated')[0][0]).toEqual({
            latitude: 48.8566,
            longitude: 2.3522,
        })

    })
})