import { ref } from 'vue'
import { handleDetectLocation, handleAddressSearch } from './locationService.js'
import { useToasts } from './useToasts.js'

/**
 * @description Composable for handling location detection and search functionality.
 * @returns {{
 *   address: import('vue').Ref<string>,
 *   lat: import('vue').Ref<string>,
 *   lon: import('vue').Ref<string>,
 *   isLoading: import('vue').Ref<boolean>,
 *   onDetect: () => Promise<boolean>,
 *   onSearch: () => Promise<boolean>
 * }}
 */
export function useLocation() {
    const address = ref('')
    const lat = ref('')
    const lon = ref('')
    const isLoading = ref(false)

    const { warning } = useToasts()

    /**
     * @description Detects the user's current geolocation, updates the latitude, longitude, and address fields.
     * @returns {Promise<boolean>} A promise that resolves to true on success, or false on failure.
     */
    async function onDetect() {
        isLoading.value = true
        try {
            const result = await handleDetectLocation()
            if (result) {
                lat.value = result.lat.toFixed(6)
                lon.value = result.lon.toFixed(6)
                address.value = `${lat.value}, ${lon.value}`
                return true // Success
            }
            return false // No result
        } catch (err) {
            console.error('Location detection failed:', err)
            return false // Error
        } finally {
            isLoading.value = false
        }
    }

    /**
     * @description Searches for a location based on the provided address string.
     * It updates the latitude and longitude.
     * @returns {Promise<boolean>} A promise that resolves to true on success, or false if the input is empty or an error occurs.
     */
    async function onSearch() {
        if (!address.value.trim()) {
            warning('Please enter an address before searching.')
            return false // No input
        }

        isLoading.value = true
        try {
            const result = await handleAddressSearch(address.value)
            if (result) {
                lat.value = result.lat.toFixed(6)
                lon.value = result.lon.toFixed(6)
                return true // Success
            }
            return false // No result
        } catch (err) {
            console.error('Address search failed:', err)
            return false // Error
        } finally {
            isLoading.value = false
        }
    }

    return {
        address,
        lat,
        lon,
        isLoading,
        onDetect,
        onSearch
    }
}
