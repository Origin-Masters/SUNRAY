import { describe, it, expect, vi, beforeEach } from 'vitest'
// Import the function to be tested
import { getSunPathData } from './sunService.js'

// Mocks for dependencies
vi.mock('./jpl.js', () => ({
    convertCoordination: vi.fn(() => ({ x: 1, y: 2 })),
    parseSunposition: vi.fn(({ azi, alt }) => {
        if (isNaN(Number(azi)) || isNaN(Number(alt))) {
            throw new RangeError('Invalid input')
        }
        return { azimuth: Number(azi), altitude: Number(alt) }
    }),
}))

vi.mock('./jplService.js', () => ({
    getCoordinates: vi.fn(),
}))

vi.mock('./circle.js', () => ({
    redraw: vi.fn(),
}))

vi.mock('../shared/uiService.js', () => ({
    showUserError: vi.fn(),
    clearUserError: vi.fn(),
}))

import { getCoordinates } from './jplService.js'

beforeEach(() => {
    vi.clearAllMocks()
})

describe('getSunPathData', () => {
    it('should fetch and format sun path data', async () => {
        const mockDate = new Date()
        const mockCoordinates = [
            { azimuth: 90, altitude: 30, time: mockDate },
            { azimuth: 100, altitude: 40, time: mockDate },
        ]
        getCoordinates.mockResolvedValue(mockCoordinates)

        const result = await getSunPathData(50, 10, '08:00', '12:00')

        expect(getCoordinates).toHaveBeenCalled()
        expect(result).toEqual([
            [90, 30, mockDate],
            [100, 40, mockDate],
        ])
    })

    it('should throw an error if the API fails', async () => {
        getCoordinates.mockRejectedValue(new Error('API Error'))

        await expect(getSunPathData(50, 10, '08:00', '12:00')).rejects.toThrow(
            'Could not retrieve sun position data.'
        )
    })

    it('should return an empty array for invalid lat/lon', async () => {
        const result = await getSunPathData(NaN, 10, '08:00', '12:00')
        expect(result).toEqual([])
        expect(getCoordinates).not.toHaveBeenCalled()
    })
})
