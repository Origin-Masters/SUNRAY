import { expect, test } from 'vitest'
import {consumeResponse, DEFAULT_COORDINATE, makeRequestParameter} from "./sun-nasa-jpl.js";
import {parseCoordinate, parseEphmeralData} from "./coordinate.js";

test('parse line', () => {
    const line = '2025-May-13 18:05,*, , 266.907694,    27.511234,  1.01044750443933,  0.6516951,    0.0000,/?,    0.0000,';
    const c= parseCoordinate(line);
    expect(c.azimuth).toBe("266,907694");
    expect(c.altitude).toBe("27,511234");
});

function* makeEphemeralGenerator(lines) {
    let i = 0;
    const length = lines.length;
    while (i < length) {
        yield lines[i];
        ++i;
    }
}

test('test recognize SOE and EOE', async () =>{
    const testDaten = [
        "test test test",
        "test2 test2 test2",
        "$$SOE",
        "daten daten daten",
        "$$EOE"
    ];
    const generator = makeEphemeralGenerator(testDaten);
    const literalLineParser = (line) => line;
    const collectedLines = await parseEphmeralData(generator, literalLineParser);
    console.log(collectedLines);
    expect(collectedLines.length).toBe(1);
    const dataLine = collectedLines[0];
    expect(dataLine).toBe(testDaten[3]);
});


