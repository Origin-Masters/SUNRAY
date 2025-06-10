import { expect, test } from 'vitest'
import { parseCoordinate, makeTimeInstant, getCoordinates} from './jplService';

test('test parseCoordinate', () => {
    const line = ' 2025-May-12 00:00, ,m, 337.645535,   -19.190260,  1.01009096642570,  0.4968318,    0.0000,/?,    0.0000, ';
    const result= parseCoordinate(line);
    expect(result.azimuth).toBe("337.645535");
    expect(result.altitude).toBe("-19.190260");
    expect(result.date).toBe("2025-May-12");
    expect(result.time).toBe("00:00");
});

test('test makeTimeInstant', () => {
    const datum = new Date("2024-05-24T15:30");
    expect(makeTimeInstant(datum)).toBe("2024-05-24 15:30");
});

test('test getCoordinates', async () => {
    const longitude = 6.972762;
    const latitude=49.235178;
    const time_from =new Date("2025-May-12T00:00");
    const time_to = new Date("2025-May-13T00:00");
    const step = "1 H";
    const coordinates=await getCoordinates(time_from, time_to, step, longitude,latitude);
    expect(coordinates.length).toBe(25);

});


