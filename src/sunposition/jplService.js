import {fetchSunPosition} from "./sun-nasa-jpl.js";

/**
 * Parses a single line of CSV data from the JPL service into a coordinate object.
 * @param {string} line - A comma-separated string representing a data point.
 * @returns {{date: string, time: string, azimuth: string, altitude: string}} The parsed coordinate object.
 */
export function parseCoordinate(line) {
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
 * Formats a Date object into a string required by the JPL API (YYYY-MM-DD HH:mm).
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
 * Fetches and parses sun position data from the NASA JPL Horizons service.
 * It processes the stream of data and returns a clean array of coordinate objects.
 * @param {Date} time_from - The start time for the data query.
 * @param {Date} time_to - The end time for the data query.
 * @param {string} step - The time step for the data (e.g., '1 H' for 1 hour).
 * @param {number} longitude - The longitude of the observer.
 * @param {number} latitude - The latitude of the observer.
 * @returns {Promise<Array<object>>} A promise that resolves to an array of coordinate objects.
 */
export async function getCoordinates(time_from, time_to, step, longitude, latitude) {
    // Prepare the time parameters for the API call.
    const time = {
        start: makeTimeInstant(time_from),
        stop: makeTimeInstant(time_to),
        step: step,
        timezone: -(time_from.getTimezoneOffset() / 60) | 0
    };

    // Fetch the raw data stream from the JPL service.
    const jplGenerator = await fetchSunPosition(time, {longitude, latitude});
    const coordinates = [];

    // The JPL data stream has a header and footer. We only want the data in between.
    let isInCoordinateBlock = false;
    for await (const line of jplGenerator) {
        // The "$$EOE" marker indicates the end of the entire data block.
        if (line.trim() === "$$EOE") {
            break;
        }
        // If we are inside the coordinate block, parse the line.
        if (isInCoordinateBlock) {
            coordinates.push(parseCoordinate(line));
        }
        // The "$$SOE" marker indicates the start of the coordinate data.
        if (line.trim() === "$$SOE") {
            isInCoordinateBlock = true;
        }
    }
    return coordinates;
}
