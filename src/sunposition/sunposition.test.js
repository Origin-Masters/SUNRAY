import { expect, test, vi, describe, beforeEach, afterEach } from 'vitest'
import { debounce, handleOkButtonClick, refreshSunPosition } from './sunService.js';
import * as jplService from './jplService.js';
import * as circle from './circle.js';

// Mock dependencies
vi.mock('./jplService.js', () => ({
    getCoordinates: vi.fn(),
}));
vi.mock('./circle.js', () => ({
    redraw: vi.fn(),
}));
// We need to mock the non-exported functions by mocking the module itself
vi.mock('./jpl.js', () => ({
    parseSunposition: vi.fn(),
    convertCoordination: vi.fn(),
}));

describe('debounce', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    test('executes function after specified delay', () => {
        const func = vi.fn();
        const debouncedFunc = debounce(func, 500);

        debouncedFunc();
        expect(func).not.toHaveBeenCalled();

        vi.advanceTimersByTime(500);
        expect(func).toHaveBeenCalledTimes(1);
    });

    test('resets timer on subsequent calls before delay', () => {
        const func = vi.fn();
        const debouncedFunc = debounce(func, 500);

        debouncedFunc();
        vi.advanceTimersByTime(250);
        debouncedFunc(); // Called again before 500ms
        vi.advanceTimersByTime(250);

        expect(func).not.toHaveBeenCalled(); // Original timer was cleared

        vi.advanceTimersByTime(250);
        expect(func).toHaveBeenCalledTimes(1); // New timer finished
    });
});

describe('DOM interactions', () => {
    beforeEach(() => {
        // Set up a mock DOM
        document.body.innerHTML = `
            <div id="azimuth">180</div>
            <div id="altitude">45</div>
            <div id="result"></div>
            <div id="lat">52.52</div>
            <div id="lon">13.40</div>
            <input id="time-from" value="09:00">
            <input id="time-to" value="17:00">
        `;
        // Mock the internal dependencies that are not exported
        const jpl = require('./jpl.js');
        jpl.parseSunposition.mockReturnValue({ azi: 180, alt: 45 });
        jpl.convertCoordination.mockReturnValue({ x: 10, y: 20 });
    });

    afterEach(() => {
        vi.clearAllMocks();
        document.body.innerHTML = '';
    });

    describe('handleOkButtonClick', () => {
        test('updates result element with processed coordinates on OK click', () => {
            const resultEl = document.getElementById('result');
            handleOkButtonClick();
            expect(resultEl.textContent).toBe('10, 20');
        });

        test('does not update result element if coordinate processing fails', () => {
            const jpl = require('./jpl.js');
            jpl.parseSunposition.mockReturnValue(null); // Simulate failure
            const resultEl = document.getElementById('result');
            handleOkButtonClick();
            expect(resultEl.textContent).toBe('');
        });
    });

    describe('refreshSunPosition', () => {
        test('fetches sun path data and redraws the circle', async () => {
            const mockData = [{ azimuth: 180, altitude: 45, time: new Date() }];
            jplService.getCoordinates.mockResolvedValue(mockData);

            await refreshSunPosition();

            const dateFrom = new Date();
            dateFrom.setHours(9, 0, 0, 0);
            const dateTo = new Date();
            dateTo.setHours(17, 0, 0, 0);

            expect(jplService.getCoordinates).toHaveBeenCalledWith(
                expect.any(Date),
                expect.any(Date),
                '1 H',
                13.40,
                52.52
            );
            // Check if the dates are set correctly
            expect(jplService.getCoordinates.mock.calls[0][0].getHours()).toBe(9);
            expect(jplService.getCoordinates.mock.calls[0][1].getHours()).toBe(17);

            expect(circle.redraw).toHaveBeenCalledWith([
                [mockData[0].azimuth, mockData[0].altitude, mockData[0].time]
            ]);
        });

        test('does not attempt to fetch data with invalid lat/lon', async () => {
            document.getElementById('lat').textContent = 'invalid';
            await refreshSunPosition();
            expect(jplService.getCoordinates).not.toHaveBeenCalled();
            expect(circle.redraw).toHaveBeenCalledWith([]);
        });
    });
});