const API_URL_PREFIX = 'https://re.jrc.ec.europa.eu/api/';
import {consumeResponse} from "../sunposition/sun-nasa-jpl.js";

const CORS_ANYWHERE = 'https://sunray.jpl-proxy.workers.dev';

/**
 * Fetches all daily radiation values for a given month and year from the NASA POWER API.
 * @param {number} lat The latitude for the location.
 * @param {number} lon The longitude for the location.
 * @param {number} month The month of the year (1-12).
 * @param {number} year The year.
 * @returns {Promise<Array<[number, number, string]>>} A promise that resolves to an array of tuples,
 * where each tuple contains the day of the month, the daily average radiation in kWh/m²/day, and the formatted date label.
 * Returns an empty array if an error occurs.
 */
export async function getMonthlyRadiation(lat, lon, month, year) {
    const mm = String(month).padStart(2, '0');
    const daysInMonth = new Date(year, month, 0).getDate();
    const startDate = `${year}${mm}01`;
    const endDate = `${year}${mm}${daysInMonth}`;

    const url = `https://power.larc.nasa.gov/api/temporal/daily/point?parameters=ALLSKY_SFC_SW_DWN&start=${startDate}&end=${endDate}&latitude=${lat}&longitude=${lon}&community=RE&format=JSON`;

    try {
        const res = await fetch(url);
        const json = await res.json();

        const dailyValues = json.properties.parameter.ALLSKY_SFC_SW_DWN;
        const result = Object.entries(dailyValues)
            .filter(([, value]) => value !== -999)
            .map(([date, value]) => {
                const day = parseInt(date.slice(-2), 10);
                // ✅ Hier das dritte Label hinzufügen: DD.MM Format
                const dayLabel = `${String(day).padStart(2, '0')}.${mm}`;  // "01.09", "02.09", etc.
                return [day, value, dayLabel]; // ✅ Jetzt 3 Werte: [Tag, Wert, "01.09"]
            });
        console.log(result);
        return result;
    } catch (err) {
        console.error(`Error fetching monthly radiation:`, err);
        return [];
    }
}

/**
 * Fetches the monthly climatology (long-term average) of solar radiation for a given location from the NASA POWER API.
 * @param {number} lat The latitude for the location.
 * @param {number} lon The longitude for the location.
 * @returns {Promise<Array<[number, number, string]>|null>} A promise that resolves to an array of tuples,
 * where each tuple contains the month number (1-12), the average radiation value in kWh/m²/day, and the month's abbreviation.
 * Returns null if an error occurs.
 */
export async function getYearlyRadiation(lat, lon) {
    const url = `https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=ALLSKY_SFC_SW_DWn&community=RE&longitude=${lon}&latitude=${lat}&format=JSON`;
    const CORS_ANYWHERE = 'https://sunray.jpl-proxy.workers.dev';

    try {
        const response = await fetch(`${CORS_ANYWHERE}/?${url}`);
        const data = await response.json();

        const radiation = data.properties.parameter.ALLSKY_SFC_SW_DWN;
        // Format: {JAN: 0.85, FEB: 1.59, ...}
        const months = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
        const result = [];
        months.forEach((m, i) => {
            if (radiation[m] !== undefined) {
                result.push([i + 1, radiation[m], m]);
            }
        });
        console.log(result);
        return result; // [[1, 0.85, 'JAN'], ...]
    } catch (error) {
        console.error("Failed to fetch solar radiation data:", error);
        return null;
    }
}

/**
 * Fetches typical hourly radiation data for a specific month from the PVGIS API.
 * @param {number} lat The latitude for the location.
 * @param {number} lon The longitude for the location.
 * @param {number} month The month for which to fetch the data (1-12).
 * @param {number} hour_start The starting hour of the day to include in the results (0-23).
 * @param {number} hours_end The ending hour of the day to include in the results (0-23).
 * @returns {Promise<Array<[number, number, string]>>} A promise that resolves to an array of tuples,
 * where each tuple contains the hour as a number, the global irradiance on a fixed plane in W/m², and the hour as a string.
 */
export async function getDailyRadiation(lat, lon,month,hour_start, hours_end) {
    const urlParam = {
        lat: lat,
        lon: lon,
        outputformat: 'csv',
        month: month,
        localtime: 1,
        global:1
    };

    const request = `${CORS_ANYWHERE}/?${API_URL_PREFIX}/DRcalc?${new URLSearchParams(urlParam)}`;
    const response = await fetch(request);
    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
    }

    const generator = consumeResponse(response.body);

    let isInDataBlock = false;
    let result = []; //results: hours, Global irradiance on a fixed plane (W/m2) and hours as string

    for await (const line of generator) {
        if (isInDataBlock) { //falls bereits in datenblock
            // end of data
            if (line.trim().length === 0) { //Ende des datenblocks
                break;
            }

            const parts = line.split(/\s+/);
            const hours = parts[0].substring(0,2);

            if (hours < hour_start) {
                continue;
            } else if (hours > hours_end) {
                break;
            } else {
                result.push([Number.parseInt(hours),Number.parseFloat(parts[1]),hours]);
            }
        }

        if (line.trim().startsWith("time")) {
            isInDataBlock = true;
        }
    }
    console.log(result);
    return result;
}