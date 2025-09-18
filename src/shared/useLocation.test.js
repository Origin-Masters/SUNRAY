// tests/useLocation.test.js
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useLocation } from './useLocation.js'
import { handleDetectLocation, handleAddressSearch } from './locationService.js'

vi.mock('./locationService.js', () => ({
    handleDetectLocation: vi.fn(),
    handleAddressSearch: vi.fn(),
}))

describe('useLocation composable', () => {
    let location

    beforeEach(() => {
        vi.clearAllMocks()
        location = useLocation()
    })

    it('initializes with empty refs', () => {
        expect(location.address.value).toBe('')
        expect(location.lat.value).toBe('')
        expect(location.lon.value).toBe('')
    })

    it('onDetect updates lat, lon, and address when result is returned', async () => {
        handleDetectLocation.mockResolvedValue({ lat: 37.1234567, lon: -122.9876543 })

        await location.onDetect()

        expect(location.lat.value).toBe('37.123457')
        expect(location.lon.value).toBe('-122.987654')
        expect(location.address.value).toBe('37.123457, -122.987654')
    })

    it('onDetect does nothing if result is null', async () => {
        handleDetectLocation.mockResolvedValue(null)

        await location.onDetect()

        expect(location.lat.value).toBe('')
        expect(location.lon.value).toBe('')
        expect(location.address.value).toBe('')
    })

    it('onSearch updates lat and lon when result is returned', async () => {
        location.address.value = 'Test Address'
        handleAddressSearch.mockResolvedValue({ lat: 48.8566, lon: 2.3522 })

        await location.onSearch()

        expect(location.lat.value).toBe('48.856600')
        expect(location.lon.value).toBe('2.352200')
    })

    it('onSearch does nothing if result is null', async () => {
        location.address.value = 'Nowhere'
        handleAddressSearch.mockResolvedValue(null)

        await location.onSearch()

        expect(location.lat.value).toBe('')
        expect(location.lon.value).toBe('')
    })
})