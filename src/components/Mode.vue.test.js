import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import Mode from './Mode.vue'

describe('Mode.vue', () => {
    it('renders all modes', () => {
        const wrapper = mount(Mode)

        const buttons = wrapper.findAll('button')
        expect(buttons).toHaveLength(3)
        expect(buttons[0].text()).toBe('Day')
        expect(buttons[1].text()).toBe('Month')
        expect(buttons[2].text()).toBe('Year')
    })

    it('has "Day" active by default', () => {
        const wrapper = mount(Mode)
        const activeButton = wrapper.find('button.active')

        expect(activeButton.exists()).toBe(true)
        expect(activeButton.text()).toBe('Day')
    })

    it('updates active mode when button is clicked', async () => {
        const wrapper = mount(Mode)
        const monthButton = wrapper.findAll('button')[1] // "Month"

        await monthButton.trigger('click')

        expect(monthButton.classes()).toContain('active')
        expect(wrapper.find('button.active').text()).toBe('Month')
    })

    it('emits "mode-changed" event with correct payload', async () => {
        const wrapper = mount(Mode)
        const yearButton = wrapper.findAll('button')[2] // "Year"

        await yearButton.trigger('click')

        expect(wrapper.emitted('mode-changed')).toBeTruthy()
        expect(wrapper.emitted('mode-changed')).toEqual([['Year']])
    })
})