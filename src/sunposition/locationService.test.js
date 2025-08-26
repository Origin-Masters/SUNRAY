
import { describe, it, expect, vi, beforeEach } from "vitest";
import { updateLocationDisplay, handleDetectLocation, handleAddressSearch } from "./locationService.js";

//fake DOM (simuliert Webseite)
describe("updateLocationDisplay", () => {
    beforeEach(() => {
        document.body.innerHTML = `
      <span id="lat"></span>
      <span id="lon"></span>
      <input id="address" />
    `;
    });
//geprüft ob DOM Felder korrekt gesetzt werden
    it("updates the DOM with given coordinates", () => {
        updateLocationDisplay(52.52, 13.405); // Berlin

        expect(document.getElementById("lat").textContent).toBe("52.520000");
        expect(document.getElementById("lon").textContent).toBe("13.405000");
        expect(document.getElementById("address").value).toBe("52.520000, 13.405000");
    });
});
//Mocks/Spies werden zurückgesetzt
describe("handleDetectLocation", () => {
    beforeEach(() => {
        document.body.innerHTML = `
      <span id="lat"></span>
      <span id="lon"></span>
      <input id="address" />
    `;
        vi.restoreAllMocks();
    });

    //Prüfen, ob DOM korrekt gesetzt wird, wenn Geolocation erfolgreich ist
    it("uses geolocation and updates the DOM", async () => {
        const mockPosition = { coords: { latitude: 40.7128, longitude: -74.006 } }; // NYC
        global.navigator.geolocation = {
            getCurrentPosition: vi.fn((success) => success(mockPosition)),
        };

        await handleDetectLocation();

        expect(document.getElementById("lat").textContent).toBe("40.712800");
        expect(document.getElementById("lon").textContent).toBe("-74.006000");
    });

    // Fehlerhandling von handleDetectLocation wird getestet
    it("alerts on geolocation error", async () => {
        const mockError = new Error("Permission denied");
        global.navigator.geolocation = {
            getCurrentPosition: vi.fn((_, error) => error(mockError)),
        };
        global.alert = vi.fn();

        await handleDetectLocation();

        expect(global.alert).toHaveBeenCalledWith("Geolocation error: Permission denied");
    });
});

describe("handleAddressSearch", () => {
    beforeEach(() => {
        document.body.innerHTML = `
      <span id="lat"></span>
      <span id="lon"></span>
      <input id="address" />
    `;
        vi.restoreAllMocks();
    });

    //fetch wird gemockt, prüft ob DOM korrekt aktualisiert wird
    it("fetches coordinates and updates the DOM", async () => {
        global.fetch = vi.fn(() =>
            Promise.resolve({
                ok: true,
                json: () =>
                    Promise.resolve([
                        { lat: "48.8566", lon: "2.3522" }, // Paris
                    ]),
            })
        );

        await handleAddressSearch("Paris");

        expect(document.getElementById("lat").textContent).toBe("48.856600");
        expect(document.getElementById("lon").textContent).toBe("2.352200");
    });

    //testet Fehlerhandling bei fehlender Adresse
    it("alerts if location not found", async () => {
        global.fetch = vi.fn(() =>
            Promise.resolve({
                ok: true,
                json: () => Promise.resolve([]),
            })
        );
        global.alert = vi.fn();

        await handleAddressSearch("UnknownPlace");

        expect(global.alert).toHaveBeenCalledWith("Location not found. Please try again.");
    });


});