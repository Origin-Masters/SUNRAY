import { describe, it, expect, vi, beforeEach } from 'vitest'
import { handleOkButtonClick, refreshSunPosition, debounce } from './sunService.js'


// Mocks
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

import { convertCoordination, parseSunposition } from './jpl.js'
import { getCoordinates } from './jplService.js'
import { redraw } from './circle.js'
import { showUserError, clearUserError } from '../shared/uiService.js'

// Helpers
function setupDOM() {
    document.body.innerHTML = `
    <input id="azimuth" value="90">
    <input id="altitude" value="45">
    <div id="result"></div>
    <span id="lat">50</span>
    <span id="lon">10</span>
    <input id="time-from" value="08:00">
    <input id="time-to" value="12:00">
  `
}

beforeEach(() => {
    vi.clearAllMocks()
    setupDOM()
})

describe('processCoordinates (via handleOkButtonClick)', () => {
    it('sets result text on valid input', () => {
        handleOkButtonClick()
        expect(clearUserError).toHaveBeenCalled()
        expect(convertCoordination).toHaveBeenCalledWith({ azimuth: 90, altitude: 45 })
        expect(document.getElementById('result').textContent).toBe('1, 2')
        expect(showUserError).not.toHaveBeenCalled()
    })

    it('shows error on invalid input', () => {
        document.getElementById('azimuth').value = 'foo'
        handleOkButtonClick()
        expect(showUserError).toHaveBeenCalledWith(
            'Invalid azimuth or altitude. Please enter valid numbers.'
        )
    })
})

describe('getSunPathData (via refreshSunPosition)', () => {
    it('fetches coordinates and calls redraw', async () => {
        const fakeData = [
            { azimuth: 1, altitude: 2, time: new Date('2025-01-01T08:00:00Z') },
        ]
        getCoordinates.mockResolvedValue(fakeData)

        await refreshSunPosition()

        expect(clearUserError).toHaveBeenCalled()
        expect(getCoordinates).toHaveBeenCalled()
        expect(redraw).toHaveBeenCalledWith([[1, 2, fakeData[0].time]])
    })

    it('handles API errors gracefully', async () => {
        getCoordinates.mockRejectedValue(new Error('API fail'))

        await refreshSunPosition()

        expect(showUserError).toHaveBeenCalledWith('Could not retrieve sun position data.')
        expect(redraw).toHaveBeenCalledWith([])
    })

    it('returns empty data when lat/lon invalid', async () => {
        document.getElementById('lat').textContent = 'NaN'
        document.getElementById('lon').textContent = '10'

        await refreshSunPosition()

        // Should call redraw([]) because getCoordinates not called
        expect(getCoordinates).not.toHaveBeenCalled()
        expect(redraw).toHaveBeenCalledWith([])
    })
})

describe('debounce', () => {
    it('delays function execution', async () => {
        vi.useFakeTimers()
        const fn = vi.fn()
        const debounced = debounce(fn, 200)

        debounced('a')
        debounced('b')
        // only last call should fire
        vi.advanceTimersByTime(199)
        expect(fn).not.toHaveBeenCalled()
        vi.advanceTimersByTime(1)
        expect(fn).toHaveBeenCalledWith('b')
        vi.useRealTimers()
    })
})