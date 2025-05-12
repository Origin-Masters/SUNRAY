import {convertCoordination, parseSunposition} from "./jpl.js";
import {DEFAULT_COORDINATE, fetchSunPosition} from "./sun-nasa-jpl.js";

const API_VERSION = "API VERSION: 1.2";

function makeTimeRequestOfNow() {
    const makeTimeInstant = (date) => {
        const yyyy = `${date.getFullYear()}`,
            mm = `${date.getMonth() + 1}`.padStart(2, '0'),
            dd = `${date.getDate()}`.padStart(2, '0'),
            hours = `${date.getHours()}`.padStart(2, '0'),
            minutes = `${date.getMinutes()}`.padStart(2, '0');
        return `${yyyy}-${mm}-${dd} ${hours}:${minutes}`;
    }
    const today = new Date();
    const start = makeTimeInstant(today);
    const oneMinuteLater = new Date(today.getTime() + 60 * 1000); // Add 60,000 milliseconds (1 minute)
    const stop = makeTimeInstant(oneMinuteLater);
    return {
        start,
        stop,
        step: '1 m',
        timezone: -(today.getTimezoneOffset() / 60) | 0
    }
}

function makeRequestParameter({start, stop, step, timezone}, {longitude, latitude}) {
    const sign = (timezone < 0) ? '-' : '+';
    const tz = (timezone < 0 ? `${-timezone}` : `${timezone}`).padStart(2, '0');
    const normalizedTimezone = `${sign}${tz}:00`;
    const request = Object.entries(Object.assign(STD_REQUEST_PARAMETER, {
        SITE_COORD: `${longitude},${latitude},0`,
        START_TIME: `${start} UT${normalizedTimezone}`,
        STOP_TIME: stop,
        STEP_SIZE: step,
        TIME_ZONE: normalizedTimezone,
    })).reduce((acc, current) => {
        acc[current[0]] = `'${current[1]}'`;
        return acc;
    }, {});
    return new URLSearchParams(request);
}

async function collectData(jplDataGenerator) {
    const firstLine = await jplDataGenerator.next();
    const apiVersion = firstLine.value;
    if (apiVersion === API_VERSION) {
        for await (const line of jplDataGenerator) {
            if (line === '$$SOE') {
                const theDataLine = await jplDataGenerator.next();
                console.log(theDataLine.value);
                const parts = theDataLine.value.trim().split(/\s+/);
                return [parts[3], parts[4]];
            }

        }
    } else {
        throw new Error(`API mismatch, expected ${API_VERSION} but got ${apiVersion}`);
    }
}




document.addEventListener("DOMContentLoaded", () => {
    // Existing button handler
    const okBtn = document.getElementById("ok");
    okBtn.addEventListener("click", () => {
        const azimuth = document.getElementById("azimuth").value;
        const altitude = document.getElementById("altitude").value;
        const coordinate = parseSunposition({azi: azimuth, alt: altitude});
        console.log(coordinate);

        const {x, y} = convertCoordination(coordinate);
        console.log({x, y});
        const el = document.getElementById("result");
        el.textContent = `${x}, ${y}`;
    });

    // Geolocation and address search buttons
    const detectLocationBtn = document.getElementById("detect-location");
    const searchLocationBtn = document.getElementById("search-location");

    // Geolocation button
    detectLocationBtn.addEventListener("click", function () {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                // Success
                function (position) {
                    const lat = position.coords.latitude;
                    const lon = position.coords.longitude;

                    document.getElementById('lat').textContent = lat.toFixed(6);
                    document.getElementById('lon').textContent = lon.toFixed(6);
                    document.getElementById('address').value = `${lat.toFixed(6)}, ${lon.toFixed(6)}`;

                },
                // Error
                function (error) {
                    alert("Geolocation error: " + error.message);
                }
            );
        } else {
            alert("Geolocation is not supported by this browser.");
        }
    });

    // Address search button
    searchLocationBtn.addEventListener("click", function () {
        const address = document.getElementById('address').value;
        if (!address) return;

        fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`)
            .then(response => response.json())
            .then(async data => {                // lambda function was changed to async to use await
                if (data && data.length > 0) {
                    const lat = parseFloat(data[0].lat);
                    const lon = parseFloat(data[0].lon);

                    document.getElementById('lat').textContent = lat.toFixed(6);
                    document.getElementById('lon').textContent = lon.toFixed(6);


                    //Prepare and call NASA API
                    // make the now time inverval with 1 second duration
                    const timeInput = makeTimeRequestOfNow();
                    const result = await fetchSunPosition(timeInput,
                        {
                            longitude: lon,
                            latitude: lat
                        });

                    // collectData returns [azimuth,altitude]
                    const parts = await collectData(result);

                    const azimuth = parseFloat(parts[0]);
                    const altitude = parseFloat(parts[1]);
                    console.log(`Azimuth: ${azimuth}, Altitude:${altitude}`);
                    document.getElementById('azimuth').value = azimuth.toFixed(10);
                    document.getElementById('altitude').value = altitude.toFixed(10);


                    /* use another external API to get horizonts */
                    const response2 = await fetch(
                        `https://sunray.jpl-proxy.workers.dev/?https://re.jrc.ec.europa.eu/api/printhorizon?lat=${lat}&lon=${lon}`);
                    const someText = await response2.text();
                    console.log(someText);

                } else {
                    alert("Location not found. Please try again.");
                }
            })
            .catch(error => {
                console.error("Error finding location:", error);
                alert("Error finding location. Please try again.");
            });
    });
});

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

