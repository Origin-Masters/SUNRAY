

const API_URL_PREFIX = 'https://re.jrc.ec.europa.eu/api/';
import {consumeResponse} from "../sunposition/sun-nasa-jpl.js";


const CORS_ANYWHERE = 'https://sunray.jpl-proxy.workers.dev';


// Fetch all daily radiation values for a given month in one call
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

        // Convert API object into your [day, average] format and filter out invalid data
        return Object.entries(dailyValues)
            .filter(([, value]) => value !== -999)
            .map(([date, value]) => {
                const day = parseInt(date.slice(-2), 10);
                return [day, value]; // value is already daily average in kWh/m²/day
            });
    } catch (err) {
        console.error(`Error fetching monthly radiation:`, err);
        return [];
    }
}



export async function getYearlyRadiation(lat, lon) {
    const url = `https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=ALLSKY_SFC_SW_DWN&community=RE&longitude=${lon}&latitude=${lat}&format=JSON`;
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
        return result; // [[1, 0.85, 'JAN'], ...]
    } catch (error) {
        console.error("Failed to fetch solar radiation data:", error);
        return null;
    }
}
// Holt von PVGIS CSV-Strahlungsdaten für gegebene Koordinaten und Tag
// Gibt ein Objekt mit durchschnittlicher Sonnenstrahlung (kW/m²) pro Stunde zurück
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
    return result;
}



//ausgabe beispiel:{
//   "08": 0.14,
//   "09": 0.28,
//   "10": 0.42,
//   ...
// }
