import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import TimeRange from './TimeRange.vue'

// Mock useToasts
const mockSuccess = vi.fn()
const mockWarning = vi.fn()

vi.mock('../shared/useToasts.js', () => ({
    useToasts: () => ({
        success: mockSuccess,
        warning: mockWarning,
    }),
}))

describe('TimeRange.vue', () => {
    beforeEach(() => {
        mockSuccess.mockClear()
        mockWarning.mockClear()
    })

    it('renders initial time values', () => {
        const wrapper = mount(TimeRange)
        const inputs = wrapper.findAll('input[type="time"]')

        expect(inputs[0].element.value).toBe('06:00')
        expect(inputs[1].element.value).toBe('20:00')
    })

    it('emits event and calls success when valid time range is entered', async () => {
        const wrapper = mount(TimeRange)
        const inputs = wrapper.findAll('input[type="time"]')

        // Change both from and to values
        await inputs[0].setValue('07:00')
        await inputs[0].trigger('change')
        await inputs[1].setValue('20:00')
        await inputs[1].trigger('change')

        expect(wrapper.emitted()['time-updated']).toBeTruthy()
        expect(wrapper.emitted()['time-updated'][0][0]).toEqual({
            fromTime: '07:00',
            toTime: '20:00',
        })
        expect(mockSuccess).toHaveBeenCalledWith('Time range updated: 07:00 – 20:00')
        expect(mockWarning).not.toHaveBeenCalled()
    })

    it('calls warning and does not emit when from >= to', async () => {
        const wrapper = mount(TimeRange)
        const inputs = wrapper.findAll('input[type="time"]')

        await inputs[0].setValue('20:00')
        await inputs[0].trigger('change')
        await inputs[1].setValue('20:00')
        await inputs[1].trigger('change')

        expect(wrapper.emitted()['time-updated']).toBeFalsy()
        expect(mockWarning).toHaveBeenCalledWith('Start time must be before end time')
        expect(mockSuccess).not.toHaveBeenCalled()
    })

    it('handles edge case where from > to', async () => {
        const wrapper = mount(TimeRange)
        const inputs = wrapper.findAll('input[type="time"]')

        await inputs[0].setValue('21:00')
        await inputs[0].trigger('change')
        await inputs[1].setValue('20:00')
        await inputs[1].trigger('change')

        expect(wrapper.emitted()['time-updated']).toBeFalsy()
        expect(mockWarning).toHaveBeenCalledWith('Start time must be before end time')
        expect(mockSuccess).not.toHaveBeenCalled()
    })

    it('updates only the from input and uses default to value', async () => {
        const wrapper = mount(TimeRange)
        const inputs = wrapper.findAll('input[type="time"]')

        await inputs[0].setValue('07:30')
        await inputs[0].trigger('change')

        // Default to = 20:00, should still emit
        expect(wrapper.emitted()['time-updated'][0][0]).toEqual({
            fromTime: '07:30',
            toTime: '20:00',
        })
        expect(mockSuccess).toHaveBeenCalledWith('Time range updated: 07:30 – 20:00')
    })
})