import { expect, test } from 'vitest'
import {consumeResponse, DEFAULT_COORDINATE, makeRequestParameter} from "./sun-nasa-jpl.js";
import {parseCoordinate} from "./coordinate.js";




test('parse line', () => {
    const line = '2025-May-13 18:05,*, , 266.907694,    27.511234,  1.01044750443933,  0.6516951,    0.0000,/?,    0.0000,';
    const c= parseCoordinate(line);
    expect(c.azimuth).toBe("266,907694");
    expect(c.altitude).toBe("27,511234");
});

