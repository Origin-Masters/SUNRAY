const API_ENDPOINT = "https://nominatim.openstreetmap.org";

/**
 * Updates the DOM elements to display the given latitude and longitude.
 * @param {number} lat - The latitude.
 * @param {number} lon - The longitude.
 */
export function updateLocationDisplay(lat, lon) {
    document.getElementById('lat').textContent = lat.toFixed(6);
    document.getElementById('lon').textContent = lon.toFixed(6);
    document.getElementById('address').value = `${lat.toFixed(6)}, ${lon.toFixed(6)}`;
}

/**
 * Uses the browser's Geolocation API to detect the user's current position
 * and updates the display.
 */
export async function handleDetectLocation() {
    if (navigator.geolocation) {
        try {
            // 1. Fetch data
            const position = await new Promise((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(resolve, reject);
            });
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            // 2. Update display
            updateLocationDisplay(lat, lon);
        } catch (error) {
            alert("Geolocation error: " + error.message);
        }
    } else {
        alert("Geolocation is not supported by this browser.");
    }
}

/**
 * Searches for a location using the Nominatim API based on an address string
 * and updates the display with the coordinates of the first result.
 * @param {string} address - The address or location name to search for.
 */
export async function handleAddressSearch(address) {
    if (!address) {
        return;
    }
    try {
        // 1. Fetch data
        const url = `${API_ENDPOINT}?format=json&q=${encodeURIComponent(address)}`;
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Nominatim API request failed with status ${response.status}`);
        }
        const data = await response.json();

        // 2. Process data and update display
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
