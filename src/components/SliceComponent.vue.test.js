import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SliceComponent from './SliceComponent.vue'
import { RouterLinkStub } from '@vue/test-utils'

describe('SliceComponent.vue', () => {
    const defaultProps = {
        route: '/test-path',
        title: 'Sample Title',
        description: 'Sample description for the slice.',
        backgroundImage: 'https://example.com/image.jpg'
    }

    it('should render the title and description from props', () => {
        const wrapper = mount(SliceComponent, {
            props: defaultProps,
            global: {
                stubs: {
                    RouterLink: RouterLinkStub
                }
            }
        })

        expect(wrapper.find('h2').text()).toBe(defaultProps.title)
        expect(wrapper.find('p').text()).toBe(defaultProps.description)
    })

    it('should apply the background image style from props', () => {
        const wrapper = mount(SliceComponent, {
            props: defaultProps,
            global: {
                stubs: {
                    RouterLink: RouterLinkStub
                }
            }
        })

        const sliceElement = wrapper.find('.slice')
        expect(sliceElement.attributes('style')).toContain(`background-image: url("${defaultProps.backgroundImage}")`)
    })

    it('should bind the route prop to the router-link component', () => {
        const wrapper = mount(SliceComponent, {
            props: defaultProps,
            global: {
                stubs: {
                    RouterLink: RouterLinkStub
                }
            }
        })

        const routerLink = wrapper.findComponent(RouterLinkStub)
        expect(routerLink.props().to).toBe(defaultProps.route)
    })

    it('should render correctly with different props', () => {
        const newProps = {
            route: '/another-path',
            title: 'Another Title',
            description: 'Another description.',
            backgroundImage: 'https://example.com/another-image.png'
        }
        const wrapper = mount(SliceComponent, {
            props: newProps,
            global: {
                stubs: {
                    RouterLink: RouterLinkStub
                }
            }
        })

        expect(wrapper.find('h2').text()).toBe(newProps.title)
        expect(wrapper.find('p').text()).toBe(newProps.description)
        expect(wrapper.find('.slice').attributes('style')).toContain(`background-image: url("${newProps.backgroundImage}")`)
        expect(wrapper.findComponent(RouterLinkStub).props().to).toBe(newProps.route)
    })
})
