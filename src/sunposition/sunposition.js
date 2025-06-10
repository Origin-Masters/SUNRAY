import { handleDetectLocation, handleAddressSearch } from './locationService.js';
import { handleOkButtonClick, refreshSunPosition, debounce } from './sunService.js';
import { redraw } from './circle.js';

document.addEventListener("DOMContentLoaded", () => {
    redraw();

    const timeFrom = document.getElementById('time-from');
    timeFrom.addEventListener("change", async () => {await refreshSunPosition()});

    const timeTo = document.getElementById('time-to');
    timeTo.addEventListener("change", async () => {await refreshSunPosition()});

    const okBtn = document.getElementById("ok");
    okBtn.addEventListener("click", () => {
        handleOkButtonClick();
    });

    const debouncedRefreshSunPosition = debounce(refreshSunPosition, 250); // 250ms delay

    // Listen for window resize events
    window.addEventListener('resize', debouncedRefreshSunPosition);

    // Geolocation and address search buttons
    const detectLocationBtn = document.getElementById("detect-location");
    const searchLocationBtn = document.getElementById("search-location");

    // Geolocation button
    detectLocationBtn.addEventListener("click", async () => {
        await handleDetectLocation();
        await refreshSunPosition();
    });

    searchLocationBtn.addEventListener("click", async function() {
        const address = document.getElementById('address').value;
        await handleAddressSearch(address);
        await refreshSunPosition();
    });
});
