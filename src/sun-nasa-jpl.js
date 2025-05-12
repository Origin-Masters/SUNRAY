//49Â°14'06.6"N 6Â°58'21.9"E HTW Platz vor Bibliothek
export const DEFAULT_COORDINATE = {
    longitude: 6.972762,
    latitude: 49.235178
};
const STD_REQUEST_PARAMETER = {
    MAKE_EPHEM: 'YES',
    COMMAND: '10',
    EPHEM_TYPE: 'OBSERVER',
    CENTER: 'coord@399',
    COORD_TYPE: 'GEODETIC',
    SITE_COORD: `${DEFAULT_COORDINATE.longitude},${DEFAULT_COORDINATE.latitude},0`,
    START_TIME: '2024-10-09 00:00',
    STOP_TIME: '2024-10-10 00:00',
    STEP_SIZE: '1 m',
    TIME_ZONE: '+02:00',
    QUANTITIES: '4,20,23,24',
    REF_SYSTEM: 'ICRF',
    CAL_FORMAT: 'CAL',
    CAL_TYPE: 'M',
    TIME_DIGITS: 'MINUTES',
    ANG_FORMAT: 'HMS',
    APPARENT: 'REFRACTED', //'AIRLESS', //'REFRACTED'
    RANGE_UNITS: 'AU',
    SUPPRESS_RANGE_RATE: 'NO',
    SKIP_DAYLT: 'NO',
    SOLAR_ELONG: '0,180',
    EXTRA_PREC: 'NO',
    R_T_S_ONLY: 'NO',
    CSV_FORMAT: 'YES',
    OBJ_DATA: 'NO'
}
const NASA_API = 'https://ssd.jpl.nasa.gov/api/horizons.api';

/**
 *
 * fetches sun position in a given time interval, by a geo-position on the earth.
 * This function is the entry-point to the API of NASA-JPL to receive sun position data.
 *
 * An example of NASA JPL API:
 * https://ssd.jpl.nasa.gov/api/horizons.api?format=text&CSV_FORMAT=YES&COMMAND=10&EPHEM_TYPE=OBSERVER&CENTER=%27coord@399%27&COORD_TYPE=GEODETIC&SITE_COORD=%277.08696060614826,49.31948268643996,0%27&APPARENT=%27AIRLESS%27&QUANTITIES=%274,20,23,24%27&TIME_ZONE=+2&START_TIME=%272024-10-09%27&STOP_TIME=%272024-10-10%27&STEP_SIZE=%271%20m%27
 *
 * @param start {string} start time instant (local-time in Format YYYY-MM-DD)
 * @param stop {string} stop time (localtime in Format YYYY-MM-DD)
 * @param step {string} time interval in format `${quantity} ${unit}`, `quantity' ist eine positive Zahl, `unit' ist eine von "H" = hours, "m" = Minuten
 * @param timezone {number} the timezone offset in hours of the local time. This affects also the time output of API
 *
 * @param longitude {number} LÃ¤nggrad
 * @param latitude {number} Breitgrad
 *
 * @return a generator which yields one line for each call `.next()`
 * */
export async function fetchSunPosition({ start, stop, step, timezone }, { longitude, latitude }) {
    const urlParam = makeRequestParameter({ start, stop, step, timezone }, { longitude, latitude });
    const CORS_ANYWHERE = 'https://sunray.jpl-proxy.workers.dev';
    const request = `${CORS_ANYWHERE}/?${NASA_API}?format=text&${urlParam}`;
    const response = await fetch(request, {
        mode: 'cors'
    });
    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
    }
    return consumeResponse(response.body);
}


/**
 *
 * internal function to make a HTTP-Request parameter which comfortable to the NASA API for an input.
 *
 * Time input:
 * @param start {string} start time instant (local-time in Format YYYY-MM-DD)
 * @param stop {string} stop time (localtime in Format YYYY-MM-DD)
 * @param step {string} time interval in format `${quantity} ${unit}`, `quantity' ist eine positive Zahl, `unit' ist eine von "H" = hours, "m" = Minuten
 * @param timezone {number} the timezone offset in hours of the local time. This affects also the time output of API
 *
 * Location input:
 * @param longitude {number} LÃ¤nggrad
 * @param latitude {number} Breitgrad
 *
 * @return {URLSearchParams}
 * */
function makeRequestParameter({ start, stop, step, timezone }, { longitude, latitude }) {
    const sign = (timezone < 0) ? '-' : '+';
    const tz = (timezone < 0 ? `${-timezone}` : `${timezone}`).padStart(2, '0');
    const normalizedTimezone = `${sign}${tz}:00`;
    const request = Object.entries(Object.assign(STD_REQUEST_PARAMETER, {
        SITE_COORD: `${longitude},${latitude},0`,
        START_TIME: `${start} UT${normalizedTimezone}`,
        STOP_TIME: stop,
        STEP_SIZE: step,
        TIME_ZONE: normalizedTimezone,
    })).reduce((acc, current) => {
        acc[current[0]] = `'${current[1]}'`;
        return acc;
    }, {});
    return new URLSearchParams(request);
}

/**
 * read body of response as a stream of characters line by line ,
 * credit: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch#processing_a_text_file_line_by_line
 *
 * Usage:
 * ```
 * const response = await fetch('api');
 * for(const line of consumeResponse(response.body))
 * {
 *      console.log(line);
 * }
 * ```
 *
 * @param {ReadableStream} body
 * @return {Generator<String>} a generator, which generates text from a response body line-by-line.
 * */
async function* consumeResponse(body) {
    const reader = body.pipeThrough(new TextDecoderStream()).getReader();
    let { value: chunk, done: readerDone } = await reader.read();
    chunk = chunk || "";

    const newline = /\r?\n/gm;
    let startIndex = 0;

    while (true) {
        const result = newline.exec(chunk);
        if (!result) {
            if (readerDone) break;
            const remainder = chunk.substring(startIndex);
            ({ value: chunk, done: readerDone } = await reader.read());
            chunk = remainder + (chunk || "");
            startIndex = newline.lastIndex = 0;
            continue;
        }
        yield chunk.substring(startIndex, result.index);
        startIndex = newline.lastIndex;
    }

    if (startIndex < chunk.length) {
        // Last line didn't end in a newline char
        yield chunk.substring(startIndex);
    }
}

