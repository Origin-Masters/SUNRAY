import { showUserError, clearUserError } from './uiService.js'

const API_ENDPOINT = "https://nominatim.openstreetmap.org"

export async function handleDetectLocation() {
    clearUserError()
    if (!navigator.geolocation) {
        showUserError("Geolocation is not supported by this browser.")
        return null
    }

    try {
        const position = await new Promise((resolve, reject) => {
            const timeoutId = setTimeout(() => reject(new Error("Geolocation timed out.")), 10000)
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    clearTimeout(timeoutId)
                    resolve(pos)
                },
                (err) => {
                    clearTimeout(timeoutId)
                    reject(err)
                }
            )
        })
        return {
            lat: position.coords.latitude,
            lon: position.coords.longitude,
            address: `${position.coords.latitude.toFixed(6)}, ${position.coords.longitude.toFixed(6)}`
        }
    } catch (error) {
        console.error("Geolocation error:", error)
        showUserError("Could not get location. Please grant permission or enter an address manually.")
        return null
    }
}

export async function handleAddressSearch(address) {
    clearUserError()
    if (!address) {
        showUserError("Please enter an address to search.")
        return null
    }

    try {
        const url = `${API_ENDPOINT}?format=json&q=${encodeURIComponent(address)}`
        const response = await fetch(url)
        if (!response.ok) throw new Error(`API request failed with status ${response.status}`)

        const data = await response.json()
        if (data && data.length > 0) {
            return {
                lat: parseFloat(data[0].lat),
                lon: parseFloat(data[0].lon),
                address: address
            }
        } else {
            showUserError("Location not found. Please try a different search term.")
            return null
        }
    } catch (error) {
        console.error("Error finding location:", error)
        showUserError("Could not search for location. Please check your network connection.")
        return null
    }
}
