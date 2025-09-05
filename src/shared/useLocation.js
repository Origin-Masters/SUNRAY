import { ref } from 'vue'
import { handleDetectLocation, handleAddressSearch } from './locationService.js'

/**
 * Custom Vue composable for handling location data.
 * Provides reactive address, latitude, and longitude values,
 * along with methods to detect the user's current location
 * or search for a location by address.
 *
 * @returns {Object} An object containing reactive location data and methods.
 * @property {Ref<string>} address - Reactive string representing the current address or coordinates.
 * @property {Ref<string>} lat - Reactive string representing the latitude of the location.
 * @property {Ref<string>} lon - Reactive string representing the longitude of the location.
 * @property {Function} onDetect - Function to detect the user's current location.
 * @property {Function} onSearch - Function to search for a location by the address string.
 */
export function useLocation() {
    /** @type {Ref<string>} */
    const address = ref('')

    /** @type {Ref<string>} */
    const lat = ref('')

    /** @type {Ref<string>} */
    const lon = ref('')

    /**
     * Detects the user's current location using handleDetectLocation.
     * Updates the reactive `lat`, `lon`, and `address` values with the result.
     *
     * @async
     * @returns {Promise<void>}
     */
    async function onDetect() {
        const result = await handleDetectLocation()
        if (result) {
            lat.value = result.lat.toFixed(6)
            lon.value = result.lon.toFixed(6)
            address.value = `${lat.value}, ${lon.value}`
        }
    }

    /**
     * Searches for a location based on the current `address` value
     * using handleAddressSearch. Updates `lat` and `lon` if a result is found.
     *
     * @async
     * @returns {Promise<void>}
     */
    async function onSearch() {
        const result = await handleAddressSearch(address.value)
        if (result) {
            lat.value = result.lat.toFixed(6)
            lon.value = result.lon.toFixed(6)
        }
    }

    return { address, lat, lon, onDetect, onSearch }
}
