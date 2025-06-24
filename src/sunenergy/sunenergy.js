import { getHourlyRadiation, getMonthlyRadiation, getYearlyRadiation } from './pvgisService.js';
import { drawEnergyDiagram } from './energyChart.js';
// Import the location handlers
import { handleAddressSearch, handleDetectLocation } from '../sunposition/locationService.js';

// When the page is fully loaded, initialize the chart and set up all button event listeners.
document.addEventListener('DOMContentLoaded', () => {
    drawEnergyDiagram();

    // Setup for location buttons
    document.getElementById('search-location').addEventListener('click', handleAddressSearch);
    document.getElementById('detect-location').addEventListener('click', handleDetectLocation);

    // Setup for energy mode buttons
    const modeButtons = document.querySelectorAll('.energy-section .mode-btn');
    modeButtons.forEach(button => {
        button.addEventListener('click', (event) => handleModeButtonClick(event, modeButtons));
    });
});

/**
 * Handles clicks on the mode buttons to fetch and display solar radiation data.
 * @param {Event} event The click event.
 * @param {NodeListOf<Element>} modeButtons The collection of mode buttons.
 */
async function handleModeButtonClick(event, modeButtons) {
    modeButtons.forEach(btn => btn.classList.remove('active'));
    const activeButton = event.currentTarget;
    activeButton.classList.add('active');

    const selectedMode = activeButton.dataset.mode;
    const today = new Date();
    let data;

    // Get lat/lon from the DOM elements updated by locationService.js
    const lat = parseFloat(document.getElementById('lat').textContent);
    const lon = parseFloat(document.getElementById('lon').textContent);

    // Validate that the location has been set.
    if (isNaN(lat) || isNaN(lon)) {
        alert("Location not available. Please set a location first.");
        activeButton.classList.remove('active');
        return;
    }

    try {
        // Fetch data based on the selected mode.
        switch (selectedMode) {
            case 'day':
                // For 'daily', we get hourly radiation for the current day.
                data = await getHourlyRadiation(lon, lat, today, 0, 23);
                break;
            case 'month':
                // For 'monthly', we get the average daily radiation for the current month.
                data = await getMonthlyRadiation(lon, lat, today.getFullYear(), today.getMonth() + 1);
                break;
            case 'year':
                // For 'yearly', we get the average monthly radiation for the current year.
                data = await getYearlyRadiation(lon, lat, today.getFullYear());
                break;
            default:
                console.error('Unknown mode:', selectedMode);
                return;
        }
        // Redraw the diagram with the new data and the selected mode for context.
        drawEnergyDiagram(data, selectedMode);
    } catch (error) {
        console.error(`Failed to fetch ${selectedMode} radiation data:`, error);
        alert(`Could not load data for ${selectedMode} view. Please try again later.`);
        activeButton.classList.remove('active');
    }
}
