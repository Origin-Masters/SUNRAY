/* Photovoltaic Geographical Information System (PVGIS) Service */

const API_URL_PREFIX = 'https://re.jrc.ec.europa.eu/api/';
import {consumeResponse} from "../sunposition/sun-nasa-jpl.js";


const CORS_ANYWHERE = 'https://sunray.jpl-proxy.workers.dev';

/* Use an API: NASA POWER API
NASA’s POWER (Prediction Of Worldwide Energy Resources) API provides monthly average solar radiation data based on coordinates.
 */
<<<<<<< HEAD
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

// src/sunenergy/pvgisService.js

export async function getYearlyRadiation(lat, lon) {
    const url = `https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=ALLSKY_SFC_SW_DWN&community=RE&longitude=${lon}&latitude=${lat}&format=JSON`;
    const CORS_ANYWHERE = 'https://sunray.jpl-proxy.workers.dev';
=======
export async function getMonthlyRadiation(lat, lon) {
    const url = `https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=ALLSKY_SFC_SW_DWN&community=RE&longitude=${lon}&latitude=${lat}&format=JSON`;
>>>>>>> master

    try {
        const response = await fetch(`${CORS_ANYWHERE}/?${url}`);
        const data = await response.json();

        const radiation = data.properties.parameter.ALLSKY_SFC_SW_DWN;
<<<<<<< HEAD
        // Format: {JAN: 0.85, FEB: 1.59, ...}
        const months = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
        const result = [];
        months.forEach((m, i) => {
            if (radiation[m] !== undefined) {
                result.push([i + 1, radiation[m], m]);
            }
        });
        return result; // [[1, 0.85, 'JAN'], ...]
=======
        console.log("Monthly Solar Radiation (kWh/m²/day):", radiation);

        return radiation;
>>>>>>> master
    } catch (error) {
        console.error("Failed to fetch solar radiation data:", error);
        return null;
    }
}
<<<<<<< HEAD
=======

export async function getYearlyRadiation(lat, lon) {
    const daysInMonth = {
        JAN: 31, FEB: 28, MAR: 31, APR: 30, MAY: 31, JUN: 30,
        JUL: 31, AUG: 31, SEP: 30, OCT: 31, NOV: 30, DEC: 31
    };

    try {
        const monthly = await getMonthlyRadiation(lat, lon);
        let yearlyTotal = 0;

        for (const month in monthly) {
            if (month==='ANN') continue;
            yearlyTotal += monthly[month] * daysInMonth[month];
        }

        console.log("Estimated Yearly Solar Radiation (kWh/m²/year):", yearlyTotal.toFixed(2));
        return yearlyTotal;
    } catch (err) {
        console.error("Error fetching or calculating solar radiation:", err);
        return null;
    }
}
>>>>>>> master
// Holt von PVGIS CSV-Strahlungsdaten für gegebene Koordinaten und Tag
// Gibt ein Objekt mit durchschnittlicher Sonnenstrahlung (kW/m²) pro Stunde zurück
export async function getDailyRadiation(longitude, latitude,month,hour_start, hours_end) {
    const urlParam = {
        lat: latitude,
        lon: longitude,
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

export async function getHourlyRadiation(longitude, latitude, date, hour_start, hours_end) {
    const urlParam = {
        lat: latitude,
        lon: longitude,
        outputformat: 'csv'
    };

    //Baut die vollständige URL für den API-Request
    const request = `${CORS_ANYWHERE}/?${API_URL_PREFIX}/seriescalc?${new URLSearchParams(urlParam)}`;
    //Anfrage an API
    const response = await fetch(request);

    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
    }

    const generator = consumeResponse(response.body);//Verarbeiten Antwort-Stream
    const month = `${date.getMonth() + 1}`.padStart(2, '0');
    const day = `${date.getDate()}`.padStart(2, '0');

    let isInDataBlock = false;

    //Erstellt eine Map, die zu jeder Stunde die gesammelten Strahlungswerte und Zähler für Mittelwertberechnung speichert
    let radiationPerHours = new Map(); //Key = Time, Value={acumulated value, count}

    //Durchläuft asynchron jede Zeile der Antwort aus consumeResponse.
    for await (const line of generator) {
        if (isInDataBlock) { //falls bereits in datenblock
            // end of data
            if (line.trim().length === 0) { //Ende des datenblocks
                break;
            }
            /* following format
              time,G(i),H_sun,T2m,WS10m,Int
             20150101:0010,0.0,0.0,-1.0,0.34,0.0 */
            const parts = line.split(","); //zerlegung--> ["20150101:0800", "45.6", "0.0", "-1.0", "0.34", "0.0"]
            if (parts[0].substring(4, 6) === month && parts[0].substring(6, 8) === day) { // filtern month und day
                const hours = parts[0].split(':')[1].substring(0, 2);// extrahieren stunde
                if (hours >= hour_start && hours <= hours_end) { //stunde im gewünschten intervall
                    if (!radiationPerHours.get(hours)) { //Falls stunde nicht im map objekt enthalten neu anlegen
                        radiationPerHours.set(hours, {value: Number(parts[1]), count: 1});
                    } else {
                        radiationPerHours.get(hours).value += Number(parts[1]);// falls doch value ackumulieren und count +1(für Durchschnitt)
                        radiationPerHours.get(hours).count++;
                    }
                }
            }
        }

        // beginn der datenverarbeitung
        if (line.trim() === "time,G(i),H_sun,T2m,WS10m,Int") {
            isInDataBlock = true;
        }
    }

    // erstellung eines objektes mit stunde und durchschnittswerten von sonnenstrahlung in kW/m^2
    let result = {};
    radiationPerHours.forEach((value, key) => result[key] = 0.001 * value.value / value.count);
    console.log(result);
    return result;
}

//ausgabe beispiel:{
//   "08": 0.14,
//   "09": 0.28,
//   "10": 0.42,
//   ...
// }
