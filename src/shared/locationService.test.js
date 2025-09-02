import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
    updateLocationDisplay,
    handleDetectLocation,
    handleAddressSearch,
} from "./locationService.js";
import { showUserError, clearUserError } from "./uiService.js";

// Mock uiService functions
vi.mock("./uiService.js", () => ({
    showUserError: vi.fn(),
    clearUserError: vi.fn(),
}));

describe("locationService with mock DOM", () => {
    let latEl, lonEl, addressEl;

    beforeEach(() => {
        // setup mock DOM
        latEl = document.createElement("div");
        latEl.id = "lat";
        lonEl = document.createElement("div");
        lonEl.id = "lon";
        addressEl = document.createElement("input");
        addressEl.id = "address";

        document.body.appendChild(latEl);
        document.body.appendChild(lonEl);
        document.body.appendChild(addressEl);

        vi.clearAllMocks();
    });

    afterEach(() => {
        document.body.innerHTML = "";
        vi.restoreAllMocks();
    });

    describe("updateLocationDisplay", () => {
        it("should update DOM elements", () => {
            updateLocationDisplay(10.123456, 20.654321);

            expect(document.getElementById("lat").textContent).toBe("10.123456");
            expect(document.getElementById("lon").textContent).toBe("20.654321");
            expect(document.getElementById("address").value).toBe("10.123456, 20.654321");
        });
    });

    describe("handleDetectLocation", () => {
        it("should update DOM on geolocation success", async () => {
            const mockPosition = {
                coords: { latitude: 1.23, longitude: 4.56 },
            };
            navigator.geolocation = {
                getCurrentPosition: (success) => success(mockPosition),
            };

            await handleDetectLocation();

            expect(clearUserError).toHaveBeenCalled();
            expect(latEl.textContent).toBe("1.230000");
            expect(lonEl.textContent).toBe("4.560000");
        });


        it("should show error on geolocation failure", async () => {
            navigator.geolocation = {
                getCurrentPosition: (_, error) => error(new Error("denied")),
            };

            await handleDetectLocation();

            expect(showUserError).toHaveBeenCalledWith(
                "Could not get location. Please grant permission or enter an address manually."
            );
        });

        it("should show error if geolocation unsupported", async () => {
            navigator.geolocation = undefined;

            await handleDetectLocation();

            expect(showUserError).toHaveBeenCalledWith(
                "Geolocation is not supported by this browser."
            );
        });
    });

    describe("handleAddressSearch", () => {
        it("should show error if address empty", async () => {
            await handleAddressSearch("");

            expect(showUserError).toHaveBeenCalledWith("Please enter an address to search.");
        });

        it("should update DOM on successful API call", async () => {
            global.fetch = vi.fn().mockResolvedValue({
                ok: true,
                json: () =>
                    Promise.resolve([{ lat: "11.1111", lon: "22.2222" }]),
            });

            await handleAddressSearch("test address");

            expect(clearUserError).toHaveBeenCalled();
            expect(latEl.textContent).toBe("11.111100");
            expect(lonEl.textContent).toBe("22.222200");
        });

        it("should show error if no results returned", async () => {
            global.fetch = vi.fn().mockResolvedValue({
                ok: true,
                json: () => Promise.resolve([]),
            });

            await handleAddressSearch("unknown place");

            expect(showUserError).toHaveBeenCalledWith(
                "Location not found. Please try a different search term."
            );
        });

        it("should show error if API fails with status", async () => {
            global.fetch = vi.fn().mockResolvedValue({
                ok: false,
                status: 500,
            });

            await handleAddressSearch("bad request");

            expect(showUserError).toHaveBeenCalledWith(
                "Could not search for location. Please check your network connection."
            );
        });

        it("should show error if fetch throws", async () => {
            global.fetch = vi.fn().mockRejectedValue(new Error("network fail"));

            await handleAddressSearch("network test");

            expect(showUserError).toHaveBeenCalledWith(
                "Could not search for location. Please check your network connection."
            );
        });
    });
});