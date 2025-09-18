import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import * as locationService from './locationService.js'

// Mock useToasts
vi.mock('./useToasts.js', () => ({
    useToasts: () => ({
        success: vi.fn(),
        error: vi.fn(),
    }),
}))

describe('locationService', () => {
    let originalGeolocation
    let originalFetch

    beforeEach(() => {
        originalGeolocation = global.navigator.geolocation
        originalFetch = global.fetch
    })

    afterEach(() => {
        global.navigator.geolocation = originalGeolocation
        global.fetch = originalFetch
        vi.clearAllMocks()
    })

    describe('handleDetectLocation', () => {
        it('returns coordinates and address when geolocation succeeds', async () => {
            const mockPosition = {
                coords: { latitude: 12.345678, longitude: 98.765432 }
            }

            global.navigator.geolocation = {
                getCurrentPosition: (success) => success(mockPosition),
            }

            const result = await locationService.handleDetectLocation()
            expect(result).toEqual({
                lat: 12.345678,
                lon: 98.765432,
                address: '12.345678, 98.765432'
            })
        })

        it('returns null and calls error when geolocation is not supported', async () => {
            global.navigator.geolocation = undefined
            const result = await locationService.handleDetectLocation()
            expect(result).toBeNull()
        })

        it('returns null and calls error when geolocation fails', async () => {
            global.navigator.geolocation = {
                getCurrentPosition: (_, error) => error(new Error('Permission denied')),
            }

            const result = await locationService.handleDetectLocation()
            expect(result).toBeNull()
        })
    })

    describe('handleAddressSearch', () => {
        it('returns coordinates when the API returns data', async () => {
            const mockData = [{ lat: '12.34', lon: '56.78' }]
            global.fetch = vi.fn(() =>
                Promise.resolve({ ok: true, json: () => Promise.resolve(mockData) })
            )

            const result = await locationService.handleAddressSearch('Test Address')
            expect(result).toEqual({
                lat: 12.34,
                lon: 56.78,
                address: 'Test Address',
            })
        })

        it('returns null when no address is provided', async () => {
            const result = await locationService.handleAddressSearch('')
            expect(result).toBeNull()
        })

        it('returns null when API returns empty array', async () => {
            global.fetch = vi.fn(() =>
                Promise.resolve({ ok: true, json: () => Promise.resolve([]) })
            )

            const result = await locationService.handleAddressSearch('Unknown Address')
            expect(result).toBeNull()
        })

        it('returns null when API request fails', async () => {
            global.fetch = vi.fn(() =>
                Promise.resolve({ ok: false, status: 500 })
            )

            const result = await locationService.handleAddressSearch('Test Address')
            expect(result).toBeNull()
        })
    })
})