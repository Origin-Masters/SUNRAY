import { mount } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import GraphPanel from './GraphPanel.vue'

// Mock chart functions
vi.mock('../sunposition/circle.js', () => ({
    redraw: vi.fn(),
}))
vi.mock('../sunenergy/energyChart.js', () => ({
    drawEnergyDiagram: vi.fn(),
}))

// Import mocked modules to inspect them later
import { redraw as drawSunPathChart } from '../sunposition/circle.js'
import { drawEnergyDiagram as drawEnergyChart } from '../sunenergy/energyChart.js'

describe('GraphPanel.vue', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('renders the container', () => {
        const wrapper = mount(GraphPanel, {
            props: { chartType: 'path', chartData: [] },
        })

        expect(wrapper.find('.graph-panel').exists()).toBe(true)
        expect(wrapper.find('#box').exists()).toBe(true)
    })

    it('calls drawSunPathChart on mount when chartType is "path"', () => {
        mount(GraphPanel, {
            props: { chartType: 'path', chartData: [{ foo: 'bar' }] },
        })

        expect(drawSunPathChart).toHaveBeenCalledTimes(1)
        expect(drawSunPathChart).toHaveBeenCalledWith([{ foo: 'bar' }])
    })

    it('calls drawEnergyChart on mount when chartType is "sunenergy"', () => {
        mount(GraphPanel, {
            props: { chartType: 'sunenergy', chartData: [1, 2, 3], chartOptions: {} },
        })

        expect(drawEnergyChart).toHaveBeenCalledTimes(1)
        expect(drawEnergyChart).toHaveBeenCalledWith([1, 2, 3], {})
    })

    it('reacts to chartData changes', async () => {
        const wrapper = mount(GraphPanel, {
            props: { chartType: 'path', chartData: [1] },
        })

        expect(drawSunPathChart).toHaveBeenCalledTimes(1)

        // Update props
        await wrapper.setProps({ chartData: [1, 2, 3] })

        expect(drawSunPathChart).toHaveBeenCalledTimes(2)
        expect(drawSunPathChart).toHaveBeenLastCalledWith([1, 2, 3])
    })
})
