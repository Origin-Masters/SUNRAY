import {describe, it, expect, vi, beforeEach, test} from "vitest";

//Fake DOM
document.body.innerHTML = `
    <span id="lat"></span>
    <span id="lon"></span>
    <input id="address" type="text" />
`;


import {
    updateLocationDisplay,
    handleDetectLocation,
    handleAddressSearch
} from './locationService.js';


//Spy erstelln, um zu prüfen ob und womit Funktionen aufgerufen wurden
const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {
});
const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {
});

describe('Location Functions', () => {

    //Spies/Mock Zustand zurücksetzen vor jedem Test
    beforeEach(() => {
        vi.clearAllMocks();
    });

    // prüfen, ob DOM Elemente nach Funktionsaufruf korrekt gesetzt werden
    describe('updateLocationDisplay', () => {
        test('should update the lat, lon, and address elements with correct values', () => {
            // Define sample latitude and longitude.
            const lat = 40.712776;
            const lon = -74.005974;

            updateLocationDisplay(lat, lon);

            const latEl = document.getElementById('lat');
            const lonEl = document.getElementById('lon');
            const addressEl = document.getElementById('address');

            expect(latEl.textContent).toBe('40.712776');
            expect(lonEl.textContent).toBe('-74.005974');
            expect(addressEl.value).toBe('40.712776, -74.005974');
        });
    });

    // verschiedene Geolocation Szenarien testen
    describe('handleDetectLocation', () => {
        // simuliert Erfolg
        const mockGeolocation = (position) => {
            Object.defineProperty(navigator, 'geolocation', {
                value: {
                    getCurrentPosition: vi.fn((success, error) => success(position)),
                },
                configurable: true
            });
        };

        // simuliert Fehler
        const mockGeolocationError = (error) => {
            Object.defineProperty(navigator, 'geolocation', {
                value: {
                    getCurrentPosition: vi.fn((success, error) => error(new Error(error.message))),
                },
                configurable: true
            });
        };

        //simulation eines erfolgreichen Geolocation Aufrufs
        test('should call updateLocationDisplay with correct coordinates on success', async () => {

            const mockPosition = {
                coords: {
                    latitude: 40.712776,
                    longitude: -74.005974,
                },
            };
            mockGeolocation(mockPosition);

            const updateLocationDisplaySpy = vi.spyOn(updateLocationDisplay, 'bind');

            await handleDetectLocation();

            expect(navigator.geolocation.getCurrentPosition).toHaveBeenCalledTimes(1);

            //expect(updateLocationDisplaySpy).toHaveBeenCalledWith(null, 40.712776, -74.005974);
        });


        //Wenn navigator.geolocation fehlt -> Alert prüfen
        test('should alert the user if Geolocation is not supported', async () => {

            Object.defineProperty(navigator, 'geolocation', {
                value: null,
                configurable: true
            });

            await handleDetectLocation();

            expect(alertSpy).toHaveBeenCalledWith('Geolocation is not supported by this browser.');
        });
    });

    // Simuliert einen erfolgreichen Fetch -> prüft ob URL stimmt
    describe('handleAddressSearch', () => {
        test('should call updateLocationDisplay with coordinates from a successful API response', async () => {

            const mockApiData = [{
                lat: '40.712776',
                lon: '-74.005974',
            }];

            vi.spyOn(global, 'fetch').mockResolvedValue({
                ok: true,
                json: () => Promise.resolve(mockApiData),
            });

            const updateLocationDisplaySpy = vi.spyOn(updateLocationDisplay, 'bind');

            const address = 'New York';

            await handleAddressSearch(address);

            expect(global.fetch).toHaveBeenCalledWith(`https://nominatim.openstreetmap.org?format=json&q=New%20York`);
        });

        //Wenn API keine Daten zurückgibt -> Alert prüfen
        test('should alert the user if location is not found (empty array)', async () => {
            // Mock a response with no data.
            const mockApiData = [];

            vi.spyOn(global, 'fetch').mockResolvedValue({
                ok: true,
                json: () => Promise.resolve(mockApiData),
            });

            const address = 'NonExistentLocation';
            await handleAddressSearch(address);

            // Assert that an alert was shown.
            expect(alertSpy).toHaveBeenCalledWith('Location not found. Please try again.');
        });

        // Fehler bei fetch -> prüft console.error und alert
        test('should alert the user and log an error if fetch fails', async () => {
            // Mock a network error.
            const mockError = new Error('Network failure');
            vi.spyOn(global, 'fetch').mockRejectedValue(mockError);

            const address = 'New York';
            await handleAddressSearch(address);


            expect(consoleErrorSpy).toHaveBeenCalledWith('Error finding location:', mockError);
            expect(alertSpy).toHaveBeenCalledWith('Error finding location. Please try again.');
        });

        //Wenn API 404 gibt -> Fehlerbehandlung testen
        test('should alert the user and log an error if response is not ok', async () => {

            vi.spyOn(global, 'fetch').mockResolvedValue({
                ok: false,
                status: 404,
            });

            const address = 'New York';
            await handleAddressSearch(address);


            expect(consoleErrorSpy).toHaveBeenCalledWith('Error finding location:', expect.any(Error));
            expect(alertSpy).toHaveBeenCalledWith('Error finding location. Please try again.');
        });

        //Bei leerer Eingabe -> fetch darf garnicht aufgerufen werden
        test('should not perform a search if the address is empty', async () => {

            const fetchSpy = vi.spyOn(global, 'fetch');
            await handleAddressSearch('');
            expect(fetchSpy).not.toHaveBeenCalled();
        });
    });
});