/* Photovoltaic Geographical Information System (PVGIS) Service */

const API_URL_PREFIX = 'https://re.jrc.ec.europa.eu/api/';
import {consumeResponse} from "../sunposition/sun-nasa-jpl.js";


const CORS_ANYWHERE = 'https://sunray.jpl-proxy.workers.dev';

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
