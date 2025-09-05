import { showUserError, clearUserError } from './uiService.js'

const API_ENDPOINT = "https://nominatim.openstreetmap.org"

/**
 * Attempts to detect the user's current location using the browser's Geolocation API.
 * Returns latitude, longitude, and a formatted address string.
 * Displays user-friendly error messages if detection fails.
 *
 * @async
 * @function
 * @returns {Promise<{lat: number, lon: number, address: string} | null>}
 * An object containing the detected latitude, longitude, and formatted address, or null if detection fails.
 */
export async function handleDetectLocation() {
    clearUserError()
    if (!navigator.geolocation) {
        showUserError("Geolocation is not supported by this browser.")
        return null
    }

    try {
        const position = await new Promise((resolve, reject) => {
            const timeoutId = setTimeout(() => reject(new Error("Geolocation timed out.")), 20000)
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

/**
 * Searches for a location by a given address string using the OpenStreetMap Nominatim API.
 * Returns latitude, longitude, and the original address if a match is found.
 * Displays user-friendly error messages if the search fails or no results are found.
 *
 * @async
 * @function
 * @param {string} address - The address string to search for.
 * @returns {Promise<{lat: number, lon: number, address: string} | null>}
 * An object containing the latitude, longitude, and address if found, or null if the search fails.
 */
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
