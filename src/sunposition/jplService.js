import {DEFAULT_COORDINATE, fetchSunPosition} from "./sun-nasa-jpl.js";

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

export function makeTimeInstant(date) {
    const year = `${date.getFullYear()}`,
        month = `${date.getMonth() + 1}`.padStart(2, '0'),
        day = `${date.getDate()}`.padStart(2, '0'),
        hours = `${date.getHours()}`.padStart(2, '0'),
        minutes = `${date.getMinutes()}`.padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
}

export async function getCoordinates(time_from,time_to,step,longitude,latitude) {
    const time = {
        start: makeTimeInstant(time_from),
        stop: makeTimeInstant(time_to),
        step: step,
        timezone: -(time_from.getTimezoneOffset() / 60) | 0
    };

    const jplGenerator = await fetchSunPosition(time, {longitude, latitude});
    const coordinates = [];

    let isInCoordinateBlock = false;
    for await (const line of jplGenerator) {
        if(line.trim() === "$$EOE") {
            break;
        }
        if(isInCoordinateBlock) {
            coordinates.push(parseCoordinate(line))
        }
        if (line.trim() === "$$SOE") {
            isInCoordinateBlock = true;
        }
    }
    return coordinates;
}
