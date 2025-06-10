import {DEFAULT_COORDINATE, fetchSunPosition} from "../sunposition/sun-nasa-jpl.js";
import {makeTimeInstant, parseCoordinate} from "../sunposition/coordinate.js";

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
    const time = makeTimeRequestOfOneDay(makeTimeInstant());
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

function makeTimeRequestOfOneDay(makeTime, beginDay) {

    const start = makeTime(beginDay);
    const tomorrow = new Date(beginDay);
    tomorrow.setDate(beginDay.getDate() + 1);

    const stop = makeTime(tomorrow);
    return {
        start,
        stop,
        step: '1 m',
        timezone : -(beginDay.getTimezoneOffset()/60) | 0
    }
}

