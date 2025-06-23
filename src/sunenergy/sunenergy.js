import {drawEnergyDiagram} from './energyChart.js';

/**
 * This script runs after the entire HTML document has been loaded.
 * It serves as the main entry point for the energy chart functionality.
 */
document.addEventListener('DOMContentLoaded', () => {
    // Initially draw the energy diagram with default data.
    drawEnergyDiagram();

    // Find all mode-switching buttons within the energy section.
    const modeButtons = document.querySelectorAll('.energy-section .mode-btn');

    // Add a click event listener to each button.
    modeButtons.forEach(button => {
        button.addEventListener('click', (event) => handleModeButtonClick(event, modeButtons));
    });
});

/**
 * Handles the click event on a mode button.
 * It updates the UI to show which button is active and determines the selected mode.
 * @param {Event} event - The click event object from the button.
 * @param {NodeListOf<Element>} modeButtons - The collection of all mode buttons.
 */
function handleModeButtonClick(event, modeButtons) {

    // First, remove the 'active' class from all buttons to reset them.
    modeButtons.forEach(btn => btn.classList.remove('active'));
    // Then, add the 'active' class to the specific button that was clicked.
    event.currentTarget.classList.add('active');

    // Read the mode from the 'data-mode' attribute of the clicked button.
    const selectedMode = event.currentTarget.dataset.mode;
    console.log('Selected mode:', selectedMode);

    // TODO: Use 'selectedMode' to fetch new data and redraw the diagram.
    // e.g., drawEnergyDiagram(selectedMode);
}
