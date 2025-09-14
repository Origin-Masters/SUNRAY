import { getMoonCoordinates } from "./jplMoonService.js";

/**
 * Fetches and processes moon path data for a given location and time range for the current day.
 * @param {number} lat - The observer's latitude.
 * @param {number} lon - The observer's longitude.
 * @param {string} timeFrom - The start time in 'HH:MM' format.
 * @param {string} timeTo - The end time in 'HH:MM' format.
 * @returns {Promise<Array<[string, string, string]>>} A promise that resolves to an array of [azimuth, altitude, time] tuples.
 * @throws {Error} If the data could not be retrieved from the API.
 */
export async function getMoonPathData(lat, lon, timeFrom, timeTo) {
    if (isNaN(lat) || isNaN(lon)) {
        return [];
    }

    const date_from = new Date();
    date_from.setHours(Number(timeFrom.split(':')[0]), Number(timeFrom.split(':')[1]), 0, 0);

    const date_to = new Date();
    date_to.setHours(Number(timeTo.split(':')[0]), Number(timeTo.split(':')[1]), 0, 0);

    try {
        const coordinates = await getMoonCoordinates(date_from, date_to, '1 H', lon, lat);
        console.log("Fetched moon coordinates:", coordinates);
        return coordinates.map(c => [c.azimuth, c.altitude, c.time]);
    } catch (error) {
        console.error("Failed to fetch moon path data from API:", error);
        throw new Error("Could not retrieve moon position data.");
    }
}