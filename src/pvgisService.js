/* Photovoltaic Geographical Information System (PVGIS) Service */

const API_URL_PREFIX = 'https://re.jrc.ec.europa.eu/api/';
import {consumeResponse} from "./sun-nasa-jpl.js";

export async function getHourlyRadiation(longitude, latitude, date, hour_start, hours_end) {
    const CORS_ANYWHERE = 'https://sunray.jpl-proxy.workers.dev';
    const urlParam = {
        lat: latitude,
        lon: longitude,
        outputformat: 'csv'
    };

    const request = `${CORS_ANYWHERE}/?${API_URL_PREFIX}/seriescalc?${new URLSearchParams(urlParam)}`;
    const response = await fetch(request);

    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
    }

    const generator = consumeResponse(response.body);
    const month = `${date.getMonth() + 1}`.padStart(2, '0');
    const day = `${date.getDate()}`.padStart(2, '0');

    let isInDataBlock = false;
    let radiationPerHours = new Map(); //Key = Time, Value={acumulated value, count}

    for await (const line of generator) {
        if (isInDataBlock) {
            // end of data
            if (line.trim().length === 0) {
                break;
            }
            /* following format
              time,G(i),H_sun,T2m,WS10m,Int
             20150101:0010,0.0,0.0,-1.0,0.34,0.0 */
            const parts = line.split(",");
            if (parts[0].substring(4, 6) === month && parts[0].substring(6, 8) === day) {
                const hours = parts[0].split(':')[1].substring(0, 2);
                if (hours >= hour_start && hours <= hours_end) {
                    if (!radiationPerHours.get(hours)) {
                        radiationPerHours.set(hours, {value: Number(parts[1]), count: 1});
                    } else {
                        radiationPerHours.get(hours).value += Number(parts[1]);
                        radiationPerHours.get(hours).count++;
                    }
                }
            }
        }

        // begin of data
        if (line.trim() === "time,G(i),H_sun,T2m,WS10m,Int") {
            isInDataBlock = true;
        }
    }

    // remap it to a map with average values KW/m^2
    let result = {};
    radiationPerHours.forEach((value, key) => result[key] = 0.001 * value.value / value.count);
    console.log(result);
    return result;
}

