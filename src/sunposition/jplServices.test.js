import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchSunPosition } from './sun-nasa-jpl.js';
import { parseCoordinate, makeTimeInstant, getCoordinates } from './jplService.js';

vi.mock('./sun-nasa-jpl.js', () => ({
    fetchSunPosition: vi.fn()
}));

describe('jplService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });


    // split a CSV line into the correct fields
    it('parseCoordinate() splits a CSV line into the correct fields', () => {
        const line = '2025-05-12 01:00,0,0,123.456789,45.123456';
        expect(parseCoordinate(line)).toEqual({
            date:     '2025-05-12',
            time:     '01:00',
            azimuth:  '123.456789',
            altitude: '45.123456'
        });
    });

    it('makeTimeInstant() formats a Date as YYYY-MM-DD HH:mm', () => {
        const dt = new Date('2025-05-12T01:02:03');
        expect(makeTimeInstant(dt)).toBe('2025-05-12 01:02');
    });

    it('getCoordinates() returns parsed coords when fetchSunPosition yields data', async () => {
        const lines = [
            'junk',
            '$$SOE',
            '2025-05-12 01:00,0,0,10,20',
            '$$EOE'
        ];
        // Mock the fetchSunPosition to return an async generator that yields lines
        fetchSunPosition.mockResolvedValue((async function*() {
            for (const l of lines) yield l;
        })());

        const from = new Date('2025-05-12T01:00');
        const to   = new Date('2025-05-12T02:00');
        const result = await getCoordinates(from, to, '1 H', 0, 0);

        expect(fetchSunPosition).toHaveBeenCalledTimes(1);
        expect(result).toEqual([{
            date:     '2025-05-12',
            time:     '01:00',
            azimuth:  '10.000000',
            altitude: '20.000000'
        }]);
    });

    // Test that getCoordinates() skips header and footer lines
    //
    it('getCoordinates() propagates fetch errors without wrapping', async () => {
        fetchSunPosition.mockRejectedValue(new Error('network down'));

        const from = new Date('2025-05-12T01:00');
        const to   = new Date('2025-05-12T02:00');
        await expect(
            getCoordinates(from, to, '1 H', 0, 0)
        ).rejects.toThrow('network down');
    });
});