/**
 * @file This file contains functions to interact with the NASA JPL HORIZONS API
 * for fetching lunar ephemeris data. It handles building the request,
 * sending it through a CORS proxy, and processing the streaming response.
 */

/**
 * Default coordinates (Saarland, Germany) used as a fallback.
 * @type {{longitude: number, latitude: number}}
 */
export const DEFAULT_COORDINATE = {
    longitude: 6.972762,
    latitude: 49.235178
};

/**
 * Standard request parameters for the JPL HORIZONS API.
 * These are the base settings for querying observer data for the Moon.
 * @property {string} COMMAND - '301' specifies the Moon as the target body.
 * @property {string} EPHEM_TYPE - 'OBSERVER' for topocentric (observer-based) coordinates.
 * @property {string} QUANTITIES - '4,20,23,24' requests Azimuth/Elevation and related visual magnitudes.
 * @property {string} CSV_FORMAT - 'YES' to get the output in comma-separated values format.
 */
const STD_REQUEST_PARAMETER = {
    MAKE_EPHEM: 'YES',
    COMMAND: '301',  // 301 = Moon (instead of '10' for Sun)
    EPHEM_TYPE: 'OBSERVER',
    CENTER:'coord@399',
    COORD_TYPE:'GEODETIC',
    SITE_COORD: `${DEFAULT_COORDINATE.longitude},${DEFAULT_COORDINATE.latitude},0`,
    START_TIME:'2024-10-09 00:00',
    STOP_TIME:'2024-10-10 00:00',
    STEP_SIZE:'1 m',
    TIME_ZONE:'+02:00',
    QUANTITIES:'4,20,23,24',
    REF_SYSTEM:'ICRF',
    CAL_FORMAT:'CAL',
    CAL_TYPE:'M',
    TIME_DIGITS:'MINUTES',
    ANG_FORMAT:'HMS',
    APPARENT: 'REFRACTED',
    RANGE_UNITS:'AU',
    SUPPRESS_RANGE_RATE:'NO',
    SKIP_DAYLT:'NO',
    SOLAR_ELONG:'0,180',
    EXTRA_PREC:'NO',
    R_T_S_ONLY:'NO',
    CSV_FORMAT:'YES',
    OBJ_DATA: 'NO'
}

/**
 * The base URL for the NASA JPL HORIZONS API.
 * @type {string}
 */
const NASA_API = 'https://ssd.jpl.nasa.gov/api/horizons.api';

/**
 * Fetches the moon's position data from the JPL HORIZONS API.
 * @param {{start: string, stop: string, step: string, timezone: number}} time - Time parameters for the query.
 * @param {{longitude: number, latitude: number}} location - Geographic coordinates of the observer.
 * @returns {Promise<AsyncGenerator<string, void, undefined>>} A promise that resolves to an async generator yielding each line of the API response.
 * @throws {Error} If the network response is not ok.
 */
export async function fetchMoonPosition({start, stop, step, timezone}, {longitude, latitude}) {
    const urlParam = makeMoonRequestParameter({start, stop, step, timezone}, {longitude, latitude});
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
 * Creates URL search parameters for a JPL HORIZONS API request.
 * @param {{start: string, stop: string, step: string, timezone: number}} time - Time parameters for the query.
 * @param {{longitude: number, latitude: number}} location - Geographic coordinates of the observer.
 * @returns {URLSearchParams} The fully constructed URL search parameters for the API request.
 */
export function makeMoonRequestParameter({start, stop, step, timezone}, {longitude, latitude}) {
    const sign = (timezone < 0) ? '-' : '+';
    const tz = (timezone < 0 ? `${-timezone}` : `${timezone}`).padStart(2, '0');
    const normalizedTimezone = `${sign}${tz}:00`;
    const request = Object.entries(Object.assign(STD_REQUEST_PARAMETER, {
        SITE_COORD: `${longitude},${latitude},0`,
        START_TIME: `${start} UT${normalizedTimezone}`,
        STOP_TIME: stop,
        STEP_SIZE: step,
        TIME_ZONE: normalizedTimezone,
    })).reduce( (acc, current) => {
        acc[current[0]] = `'${current[1]}'`;
        return acc;
    }, {});
    return new URLSearchParams(request);
}

/**
 * Consumes a response body stream and yields lines of text.
 * This is an async generator function that handles chunked data.
 * @param {ReadableStream<Uint8Array>} body - The response body stream from a fetch request.
 * @yields {string} The next line of text from the stream.
 */
export async function* consumeResponse(body){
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
        yield chunk.substring(startIndex);
    }
}
