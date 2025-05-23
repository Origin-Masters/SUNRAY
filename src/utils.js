import {DEFAULT_COORDINATE, fetchSunPosition} from "./sun-nasa-jpl";
import {parseCoordinate} from "./coordinate";


export const makeTimeInstant = (date) => {
    const yyyy = `${date.getFullYear()}`,
        mm = `${date.getMonth() + 1}`.padStart(2, '0'),
        dd = `${date.getDate()}`.padStart(2, '0'),
        hours = `${date.getHours()}`.padStart(2, '0'),
        minutes = `${date.getMinutes()}`.padStart(2, '0');
    return `${yyyy}-${mm}-${dd} ${hours}:${minutes}`;
};


export function makeIntervalTimeRequest(date_from,date_to, step) {
    const start = makeTimeInstant(date_from);
    const stop = makeTimeInstant(date_to);
    return {start, stop, step, timezone: -(date_from.getTimezoneOffset() / 60) | 0};
}

async function getCoordinates(time, location) {
    const jplGenerator = await fetchSunPosition(time, location);
    const coordinate = [
    ];
    let isInEphemeral = false;
    for await (const line of jplGenerator) {
        if(line.trim() === "$$EOE") {
            isInEphemeral = false;
        }
        if(isInEphemeral) {
            coordinate.push(parseCoordinate(line))
        }
        if (line.trim() === "$$SOE") {
            isInEphemeral = true;
        }
    }
    return coordinate;
}