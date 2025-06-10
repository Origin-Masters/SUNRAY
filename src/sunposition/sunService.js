import {convertCoordination, parseSunposition} from "./jpl.js";
import {getCoordinates} from "./jplService.js";
import {redraw} from "./circle.js";

export function handleOkButtonClick() {
    const azimuth = document.getElementById("azimuth").value;
    const altitude = document.getElementById("altitude").value;
    try {
        const coordinate = parseSunposition({ azi: azimuth, alt: altitude });
        console.log(coordinate);
        if (coordinate) {
            const { x, y } = convertCoordination(coordinate);
            console.log({ x, y });
            const el = document.getElementById("result");
            el.textContent = `${x}, ${y}`;
        }
    } catch (e) {
        console.error("Error processing coordinate:", e);
    }
}

export async function refreshSunPosition() {
    const lat= Number.parseFloat(document.getElementById('lat').textContent);
    const lon= Number.parseFloat(document.getElementById('lon').textContent);

    let coordinates = [];

    if (!isNaN(lat) && !isNaN(lon)) {
        const date_from = new Date();
        const time_from = document.getElementById('time-from').value;
        date_from.setHours(time_from.split(':')[0], time_from.split(':')[1], 0, 0);

        const date_to = new Date();
        const time_to = document.getElementById('time-to').value;
        date_to.setHours(time_to.split(':')[0], time_to.split(':')[1], 0, 0);

        coordinates = await getCoordinates(date_from, date_to, '1 H', lon, lat);
        console.log(coordinates);
    }
    const circleData = coordinates.map(c => [c.azimuth, c.altitude,c.time]);
    redraw(circleData);
}

export function debounce(func, delay) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), delay);
    };
}
