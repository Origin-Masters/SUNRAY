import {DEFAULT_COORDINATE, fetchSunPosition} from "./sun-nasa-jpl.js";
import {parseCoordinate} from "./coordinate.js";

document.addEventListener("DOMContentLoaded", async () => {
    const tbody = document.querySelector("#sun-coordinate > tbody");
    await initTable(tbody);
});

async function initTable(tbody) {
    const coordinate = await getCoordinate();
    for(const c of coordinate) {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${c.azimuth}</td><td>${c.altitude}</td>`;
        tbody.appendChild(tr);
    }
}

async function getCoordinate() {
    const time = makeTimeRequestOfToday();
    const location = DEFAULT_COORDINATE;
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

function makeTimeRequestOfToday() {
    const makeTimeInstant = (date) => {
        const yyyy = `${date.getFullYear()}`,
            mm = `${date.getMonth() + 1}`.padStart(2, '0') ,
            dd = `${date.getDate()}`.padStart(2, '0') ;
        return `${yyyy}-${mm}-${dd} 00:00`;
    }
    const today = new Date();
    const start = makeTimeInstant(today);
    const tomorrow = new Date(today);
    tomorrow.setDate( today.getDate() + 1 );
    const stop = makeTimeInstant(tomorrow);
    return {
        start,
        stop,
        step: '1 m',
        timezone : -(today.getTimezoneOffset()/60) | 0
    }
}

