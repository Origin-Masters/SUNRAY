import { ref } from 'vue'
import { handleDetectLocation, handleAddressSearch } from '../shared/locationService.js'

export function useLocation() {
    const address = ref('')
    const lat = ref('')
    const lon = ref('')

    async function onDetect() {
        const result = await handleDetectLocation()
        if (result) {
            lat.value = result.lat.toFixed(6)
            lon.value = result.lon.toFixed(6)
            address.value = `${lat.value}, ${lon.value}`
        }
    }

    async function onSearch() {
        const result = await handleAddressSearch(address.value)
        if (result) {
            lat.value = result.lat.toFixed(6)
            lon.value = result.lon.toFixed(6)
        }
    }

    return { address, lat, lon, onDetect, onSearch }
}
