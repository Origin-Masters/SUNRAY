import {convertCoordination, parseSunposition} from "./jpl.js";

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
    detectLocationBtn.addEventListener("click", function() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                // Success
                function(position) {
                    const lat = position.coords.latitude;
                    const lon = position.coords.longitude;

                    document.getElementById('lat').textContent = lat.toFixed(6);
                    document.getElementById('lon').textContent = lon.toFixed(6);
                    document.getElementById('address').value = `${lat.toFixed(6)}, ${lon.toFixed(6)}`;

                },
                // Error
                function(error) {
                    alert("Geolocation error: " + error.message);
                }
            );
        } else {
            alert("Geolocation is not supported by this browser.");
        }
    });

    // Address search button
    searchLocationBtn.addEventListener("click", function() {
        const address = document.getElementById('address').value;
        if (!address) return;

        fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`)
            .then(response => response.json())
            .then(data => {
                if (data && data.length > 0) {
                    const lat = parseFloat(data[0].lat);
                    const lon = parseFloat(data[0].lon);

                    document.getElementById('lat').textContent = lat.toFixed(6);
                    document.getElementById('lon').textContent = lon.toFixed(6);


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
