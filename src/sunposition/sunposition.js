import {convertCoordination, parseSunposition} from "./jpl.js";
import {getCoordinates} from "./jplService.js";
import {redraw} from "./circle";

const API_ENDPOINT = "https://nominatim.openstreetmap.org";
document.addEventListener("DOMContentLoaded", () => {
    const timeFrom = document.getElementById('time-from');
    timeFrom.addEventListener("change", async () => {await  refreshSunPosition()});

    const timeTo = document.getElementById('time-to');
    timeTo.addEventListener("change", async () => {await  refreshSunPosition()});


    const okBtn = document.getElementById("ok");
    okBtn.addEventListener("click", () => {
        handleOkButtonClick();
    });

    const debouncedRefreshSunPosition = debounce(refreshSunPosition, 250); // 250ms delay

    // Listen for window resize events
    window.addEventListener('resize', debouncedRefreshSunPosition);
    // Geolocation and address search buttons
    const detectLocationBtn = document.getElementById("detect-location");
    const searchLocationBtn = document.getElementById("search-location");

    // Geolocation button
    detectLocationBtn.addEventListener("click", async () => {
        await handleDetectLocation();
        await refreshSunPosition();
    });

    searchLocationBtn.addEventListener("click", async function() {
        const address = document.getElementById('address').value;
        await handleAddressSearch(address);
        await refreshSunPosition();
    });
});

function handleOkButtonClick() {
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

async function refreshSunPosition() {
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

        /* use another external API to get horizonts */
        /*
        const response2 = await fetch(
            `https://sunray.jpl-proxy.workers.dev/?https://re.jrc.ec.europa.eu/api/printhorizon?lat=${lat}&lon=${lon}`);
        const someText = await response2.text();
        console.log(someText);

         */

    }
    const circleData = coordinates.map(c => [c.azimuth, c.altitude,c.time]);
    redraw(circleData);
}

function updateLocationDisplay(lat, lon) {
    document.getElementById('lat').textContent = lat.toFixed(6);
    document.getElementById('lon').textContent = lon.toFixed(6);
    document.getElementById('address').value = `${lat.toFixed(6)}, ${lon.toFixed(6)}`;
}

async function handleDetectLocation() {
    if (navigator.geolocation) {
        try {
            const position = await new Promise((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(resolve, reject);
            });
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            updateLocationDisplay(lat, lon);
        } catch (error) {
            alert("Geolocation error: " + error.message);
        }
    } else {
        alert("Geolocation is not supported by this browser.");
    }
}

async function handleAddressSearch(address) {
    if (!address) {
        return;
    }
    try {
        const url = `${API_ENDPOINT}?format=json&q=${encodeURIComponent(address)}`;
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Nominatim API request failed with status ${response.status}`);
        }
        const data = await response.json();
        if (data && data.length > 0) {
            const lat = parseFloat(data[0].lat);
            const lon = parseFloat(data[0].lon);
            updateLocationDisplay(lat, lon);
        } else {
            alert("Location not found. Please try again.");
        }
    } catch (error) {
        console.error("Error finding location:", error);
        alert("Error finding location. Please try again.");
    }
}

function debounce(func, delay) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), delay);
    };
}

// Test function for convertCoordination
function testConvertCoordination() {
    const data = [
        {azi: 45, alt: 60},
        {azi: 0, alt: -5},
        {azi: 9900, alt: 45 - 6}
    ];
    for (const q of data) {
        try {
            const c = convertCoordination(q);
            console.log(c);
        } catch (e) {
            console.error(e);
        }
    }
}

// Test functions
function testParseSunposition() {
    const data = [
        {azi: "-90", alt: "45"},
        {azi: "0", alt: "0.0"},
        {azi: "5,78", alt: "45-6"}
    ];
    for (const p of data) {
        try {
            const c = parseSunposition(p);
            console.log(c);

        } catch (e) {
            console.error(e);
        }
    }
}
