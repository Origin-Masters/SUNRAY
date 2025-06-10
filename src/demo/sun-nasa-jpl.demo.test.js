import { expect, test } from 'vitest'
import {consumeResponse, DEFAULT_COORDINATE, makeRequestParameter} from "../sunposition/sun-nasa-jpl.js";
import {makeTimeInstant, parseCoordinate} from "../sunposition/coordinate.js";




test('parse line', () => {
    const line = '2025-May-13 18:05,*, , 266.907694,    27.511234,  1.01044750443933,  0.6516951,    0.0000,/?,    0.0000,';
    const c= parseCoordinate(line);
    expect(c.azimuth).toBe("266,907694");
    expect(c.altitude).toBe("27,511234");
});

test('format date with single dig day and month', () => {
    const date = new Date(2023, 0, 5); // January 5, 2023
    expect(makeTimeInstant(date)).toBe('2023-01-05 00:00');
});

test('format date with double dig month and day ', () => {
    const date = new Date(2023, 10, 15); // November 15, 2023
    expect(makeTimeInstant(date)).toBe('2023-11-15 00:00');
});

test('handle leap year date', () => {
    const date = new Date(2024, 1, 29); // February 29, 2024
    expect(makeTimeInstant(date)).toBe('2024-02-29 00:00');
});

test('handle end of year', () => {
    const date = new Date(2023, 11, 31); // December 31, 2023
    expect(makeTimeInstant(date)).toBe('2023-12-31 00:00');
});

test('handle start of year', () => {
    const date = new Date(2023, 0, 1); // January 1, 2023
    expect(makeTimeInstant(date)).toBe('2023-01-01 00:00');
});



