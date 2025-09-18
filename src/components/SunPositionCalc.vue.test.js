import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import SunPositionCalc from './SunPositionCalc.vue'

// Mock dependencies
const mockParseSunposition = vi.fn()
const mockConvertCoordination = vi.fn()

vi.mock('../sunposition/jpl.js', () => ({
    parseSunposition: (...args) => mockParseSunposition(...args),
    convertCoordination: (...args) => mockConvertCoordination(...args),
}))

describe('SunPositionCalc.vue', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('renders inputs and button', () => {
        const wrapper = mount(SunPositionCalc)
        expect(wrapper.find('input#azimuth').exists()).toBe(true)
        expect(wrapper.find('input#altitude').exists()).toBe(true)
        expect(wrapper.find('button.btn').exists()).toBe(true)
        expect(wrapper.find('.result-display').exists()).toBe(true)
    })

    it('calculates and displays result on valid input', async () => {
        const wrapper = mount(SunPositionCalc)

        // Arrange mocks
        mockParseSunposition.mockReturnValue({ azi: 45, alt: 30 })
        mockConvertCoordination.mockReturnValue({ x: 0.5, y: 0.866 })

        // Fill inputs
        await wrapper.find('#azimuth').setValue(45)
        await wrapper.find('#altitude').setValue(30)

        // Trigger calculation
        await wrapper.find('button.btn').trigger('click')

        expect(mockParseSunposition).toHaveBeenCalledWith({ azi: 45, alt: 30 })
        expect(mockConvertCoordination).toHaveBeenCalledWith({ azi: 45, alt: 30 })

        // Check result formatting
        expect(wrapper.text()).toContain('(0.500, 0.866)')
    })

    it('handles errors gracefully', async () => {
        const wrapper = mount(SunPositionCalc)

        // Mock throwing
        mockParseSunposition.mockImplementation(() => {
            throw new Error('Invalid input!')
        })

        await wrapper.find('#azimuth').setValue('abc') // invalid
        await wrapper.find('#altitude').setValue(20)

        await wrapper.find('button.btn').trigger('click')

        expect(mockParseSunposition).toHaveBeenCalled()
        expect(wrapper.vm.errorMsg).toBe('Invalid input!')
        expect(wrapper.vm.result).toBe('')
    })
})