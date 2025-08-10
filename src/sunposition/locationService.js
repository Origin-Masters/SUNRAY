import { showUserError, clearUserError } from './uiService.js';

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
    clearUserError();
    if (navigator.geolocation) {
        try {
            const position = await new Promise((resolve, reject) => {
                // Set a timeout to prevent indefinite waiting
                const timeoutId = setTimeout(() => reject(new Error("Geolocation timed out.")), 10000);
                navigator.geolocation.getCurrentPosition(
                    (pos) => {
                        clearTimeout(timeoutId);
                        resolve(pos);
                    },
                    (err) => {
                        clearTimeout(timeoutId);
                        reject(err);
                    }
                );
            });
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            updateLocationDisplay(lat, lon);
        } catch (error) {
            console.error("Geolocation error:", error);
            showUserError("Could not get location. Please grant permission or enter an address manually.");
        }
    } else {
        showUserError("Geolocation is not supported by this browser.");
    }
}

/**
 * Searches for a location using the Nominatim API based on an address string
 * and updates the display with the coordinates of the first result.
 * @param {string} address - The address or location name to search for.
 */
export async function handleAddressSearch(address) {
    clearUserError();
    if (!address) {
        showUserError("Please enter an address to search.");
        return;
    }
    try {
        const url = `${API_ENDPOINT}?format=json&q=${encodeURIComponent(address)}`;
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }
        const data = await response.json();

        if (data && data.length > 0) {
            const lat = parseFloat(data[0].lat);
            const lon = parseFloat(data[0].lon);
            updateLocationDisplay(lat, lon);
        } else {
            showUserError("Location not found. Please try a different search term.");
        }
    } catch (error) {
        console.error("Error finding location:", error);
        showUserError("Could not search for location. Please check your network connection.");
    }
}