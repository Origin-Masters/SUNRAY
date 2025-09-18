import {convertCoordination, parseSunposition} from "./jpl.js";
import {getCoordinates} from "./jplService.js";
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
        // Return null for invalid, but parsable, input
        return null;
    } catch (e) {
        console.error("Error processing coordinate:", e);
        return null;
    }
}

/**
 * Fetches and processes the sun position data for a given time period and location.
 * @param {number} lat - Latitude.
 * @param {number} lon - Longitude.
 * @param {string} timeFrom - Start time (HH:mm).
 * @param {string} timeTo - End time (HH:mm).
 * @returns {Promise<Array<[number, number, Date]>>} A promise that resolves with the data.
 */
export async function getSunPathData(lat, lon, timeFrom, timeTo) {
    if (isNaN(lat) || isNaN(lon)) {
        return [];
    }

    const date_from = new Date();
    date_from.setHours(timeFrom.split(':')[0], timeFrom.split(':')[1], 0, 0);

    const date_to = new Date();
    date_to.setHours(timeTo.split(':')[0], timeTo.split(':')[1], 0, 0);

    try {
        const coordinates = await getCoordinates(date_from, date_to, '1 H', lon, lat);
        console.log("Fetched coordinates:", coordinates);
        return coordinates.map(c => [c.azimuth, c.altitude, c.time]);
    } catch (error) {
        console.error("Failed to fetch sun path data from API:", error);
        // Re-throw the error to be caught by the caller
        throw new Error("Could not retrieve sun position data.");
    }
}