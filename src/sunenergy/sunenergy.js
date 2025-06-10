import {drawEnergyDiagram} from './energyChart.js';

document.addEventListener('DOMContentLoaded', () => {
    drawEnergyDiagram();
    const modeButtons = document.querySelectorAll('.energy-section .mode-btn');

    modeButtons.forEach(button => {
        button.addEventListener('click', (event) => handleModeButtonClick(event, modeButtons));
    });
});

function handleModeButtonClick(event, modeButtons) {

    modeButtons.forEach(btn => btn.classList.remove('active'));
    event.currentTarget.classList.add('active');

    const selectedMode = event.currentTarget.dataset.mode;
    console.log('Selected mode:', selectedMode);
}
