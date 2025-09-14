import {fetchMoonPosition} from "./moon-nasa-jpl.js";

/**
 * Parses a single line of CSV data from the JPL HORIZONS API response.
 * @param {string} line - A comma-separated string containing date, time, azimuth, and altitude.
 * @returns {{date: string, time: string, azimuth: string, altitude: string}} An object with parsed coordinate data.
 */
export function parseMoonCoordinate(line) {
    const parts = line.split(",");
    const day_time = parts[0].trim().split(" ");
    return {
        date: day_time[0],
        time: day_time[1],
        azimuth: Number(parts[3]).toFixed(6),
        altitude: Number(parts[4]).toFixed(6)
    };
}

/**
 * Formats a Date object into a string 'YYYY-MM-DD HH:MM' required by the JPL API.
 * @param {Date} date - The date object to format.
 * @returns {string} The formatted date string.
 */
export function makeTimeInstant(date) {
    const year = `${date.getFullYear()}`,
        month = `${date.getMonth() + 1}`.padStart(2, '0'),
        day = `${date.getDate()}`.padStart(2, '0'),
        hours = `${date.getHours()}`.padStart(2, '0'),
        minutes = `${date.getMinutes()}`.padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
}

/**
 * Fetches and parses moon coordinates from the JPL HORIZONS API for a given time range and location.
 * @param {Date} time_from - The start time for the data query.
 * @param {Date} time_to - The end time for the data query.
 * @param {string} step - The time step between data points (e.g., '1h', '10m').
 * @param {number} longitude - The observer's longitude.
 * @param {number} latitude - The observer's latitude.
 * @returns {Promise<Array<{date: string, time: string, azimuth: string, altitude: string}>>} A promise that resolves to an array of moon coordinate objects.
 */
export async function getMoonCoordinates(time_from, time_to, step, longitude, latitude) {
    const time = {
        start: makeTimeInstant(time_from),
        stop: makeTimeInstant(time_to),
        step: step,
        timezone: -(time_from.getTimezoneOffset() / 60) | 0
    };

    const jplGenerator = await fetchMoonPosition(time, {longitude, latitude});
    const coordinates = [];

    let isInCoordinateBlock = false;
    for await (const line of jplGenerator) {
        if (line.trim() === "$$EOE") { // End of Ephemeris
            break;
        }
        if (isInCoordinateBlock) {
            coordinates.push(parseMoonCoordinate(line));
        }
        if (line.trim() === "$$SOE") { // Start of Ephemeris
            isInCoordinateBlock = true;
        }
    }
    return coordinates;
}
