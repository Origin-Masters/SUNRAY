import {convertCoordination, parseSunposition} from "./jpl.js";
import {getCoordinates} from "./jplService.js";
import {redraw} from "./circle.js";

/**
 * Processes the manual input of azimuth and altitude.
 * @param {string} azimuth - The azimuth value.
 * @param {string} altitude - The altitude value.
 * @returns {{x: number, y: number}|null} The converted coordinates or null on error.
 */
function processCoordinates(azimuth, altitude) {
    try {
        const coordinate = parseSunposition({ azi: azimuth, alt: altitude });
        if (coordinate) {
            return convertCoordination(coordinate);
        }
    } catch (e) {
        console.error("Error processing coordinate:", e);
    }
    return null;
}

/**
 * Fetches and processes the sun position data for a given time period and location.
 * @param {number} lat - Latitude.
 * @param {number} lon - Longitude.
 * @param {string} timeFrom - Start time (HH:mm).
 * @param {string} timeTo - End time (HH:mm).
 * @returns {Promise<Array<[number, number, Date]>>} A promise that resolves with the data formatted for visualization.
 */
async function getSunPathData(lat, lon, timeFrom, timeTo) {
    if (isNaN(lat) || isNaN(lon)) {
        return [];
    }

    const date_from = new Date();
    date_from.setHours(timeFrom.split(':')[0], timeFrom.split(':')[1], 0, 0);

    const date_to = new Date();
    date_to.setHours(timeTo.split(':')[0], timeTo.split(':')[1], 0, 0);

    const coordinates = await getCoordinates(date_from, date_to, '1 H', lon, lat);
    console.log("Fetched coordinates:", coordinates);

    return coordinates.map(c => [c.azimuth, c.altitude, c.time]);
}


// --- DOM Interaction and Event Handlers ---

/**
 * Event handler for the "OK" button. Reads manual inputs, processes them,
 * and updates the result in the DOM.
 */
export function handleOkButtonClick() {
    // 1. Read values from the DOM
    const azimuth = document.getElementById("azimuth").value;
    const altitude = document.getElementById("altitude").value;

    // 2. Process data
    const resultCoords = processCoordinates(azimuth, altitude);

    // 3. Update DOM
    if (resultCoords) {
        const el = document.getElementById("result");
        el.textContent = `${resultCoords.x}, ${resultCoords.y}`;
    }
}

/**
 * Reads the current form values, fetches the corresponding sun position data,
 * and triggers the redrawing of the visualization.
 */
export async function refreshSunPosition() {
    // 1. Read values from the DOM
    const lat = Number.parseFloat(document.getElementById('lat').textContent);
    const lon = Number.parseFloat(document.getElementById('lon').textContent);
    const timeFrom = document.getElementById('time-from').value;
    const timeTo = document.getElementById('time-to').value;

    // 2. Fetch and process data
    const circleData = await getSunPathData(lat, lon, timeFrom, timeTo);

    // 3. Call visualization
    redraw(circleData);
}

/**
 * Debounce function to delay the execution of a function.
 */
export function debounce(func, delay) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), delay);
    };
}
