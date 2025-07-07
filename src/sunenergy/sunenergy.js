import {getDailyRadiation, getMonthlyRadiation, getYearlyRadiation} from './pvgisService.js';
    import { drawEnergyDiagram } from './energyChart.js';
    // Import the location handlers
    import { handleAddressSearch, handleDetectLocation } from '../sunposition/locationService.js';

    // When the page is fully loaded, initialize the chart and set up all button event listeners.
    document.addEventListener('DOMContentLoaded', () => {
        drawEnergyDiagram(); // Initial draw with sample data

        // Setup for location buttons
        document.getElementById('search-location').addEventListener('click', async () => {
            await handleAddressSearch(document.getElementById('address').value);
            // After location is found, find the active mode button and click it to refresh the chart
            const activeButton = document.querySelector('.energy-section .mode-btn.active');
            if (activeButton) {
                activeButton.click();
            }
        });

        document.getElementById('detect-location').addEventListener('click', async () => {
            await handleDetectLocation();
            // After location is found, find the active mode button and click it to refresh the chart
            const activeButton = document.querySelector('.energy-section .mode-btn.active');
            if (activeButton) {
                activeButton.click();
            }
        });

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

        let data;
        const selectedMode = activeButton.dataset.mode;
        const today = new Date();

        // Get lat/lon from the DOM elements updated by locationService.js
        const lat = parseFloat(document.getElementById('lat').textContent);
        const lon = parseFloat(document.getElementById('lon').textContent);

        const timeFrom = document.getElementById('time-from').value;
        const timeTo = document.getElementById('time-to').value;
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

                    console.log("day mode selected");
                     data = await getDailyRadiation(lon, lat, today.getMonth() + 1, today.getDate());

                    break;
                case 'month':
                    console.log("month mode selected");
                     data = await getMonthlyRadiation(lat, lon, today.getMonth() + 1, today.getFullYear());
                    break;
                case 'year':
                    // For 'yearly', we get the average monthly radiation for the current year.
                    console.log("year mode selected");
                    data = await getYearlyRadiation(lat, lon);
                     break;
                default:
                    console.error('Unknown mode:', selectedMode);
                    return;
            }
            drawEnergyDiagram(data);

        } catch (error) {
            console.error(`Failed to fetch ${selectedMode} radiation data:`, error);
            alert(`Could not load data for ${selectedMode} view. Please try again later.`);
            activeButton.classList.remove('active');
        }
    }