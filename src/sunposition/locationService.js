const API_ENDPOINT = "https://nominatim.openstreetmap.org";

export function updateLocationDisplay(lat, lon) {
    document.getElementById('lat').textContent = lat.toFixed(6);
    document.getElementById('lon').textContent = lon.toFixed(6);
    document.getElementById('address').value = `${lat.toFixed(6)}, ${lon.toFixed(6)}`;
}

export async function handleDetectLocation() {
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

export async function handleAddressSearch(address) {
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
