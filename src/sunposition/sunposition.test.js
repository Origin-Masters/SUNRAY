// main.test.js
import { describe, it, expect, vi, beforeEach } from "vitest";
/**
 * @vitest-environment jsdom
 */

vi.mock("./locationService.js", () => ({
    handleDetectLocation: vi.fn(),
    handleAddressSearch: vi.fn(),
}));
vi.mock("./sunService.js", () => ({
    handleOkButtonClick: vi.fn(),
    refreshSunPosition: vi.fn(),
    debounce: vi.fn((fn) => fn),
}));
vi.mock("./circle.js", () => ({
    redraw: vi.fn(),
}));

// Reimport mocks
import { handleDetectLocation, handleAddressSearch } from "./locationService.js";
import { handleOkButtonClick, refreshSunPosition } from "./sunService.js";
import { redraw } from "./circle.js";


import "./sunposition.js";

// kreieren künstlichen DOM mit leerem Body (Browser Simulation)
describe("main.js DOM event bindings", () => {
    function createDom() {
        document.body.innerHTML = "";

        const timeFrom = document.createElement("input");
        timeFrom.id = "time-from";

        const timeTo = document.createElement("input");
        timeTo.id = "time-to";

        const okBtn = document.createElement("button");
        okBtn.id = "ok";

        const detectLocationBtn = document.createElement("button");
        detectLocationBtn.id = "detect-location";

        const searchLocationBtn = document.createElement("button");
        searchLocationBtn.id = "search-location";

        const addressInput = document.createElement("input");
        addressInput.id = "address";
        addressInput.value = "Test Address";

        document.body.appendChild(timeFrom);
        document.body.appendChild(timeTo);
        document.body.appendChild(okBtn);
        document.body.appendChild(detectLocationBtn);
        document.body.appendChild(searchLocationBtn);
        document.body.appendChild(addressInput);
    }

    beforeEach(() => {
        createDom(); //DOM wird neu aufgebaut
        vi.clearAllMocks(); //Mock-Aufrufe löschen
        document.dispatchEvent(new Event("DOMContentLoaded"));
    });
    //DOM Events testen

    //testen, ob redraw automatisch aufgerufen wird, sobald Seite geladen wird
    it("calls redraw() on DOMContentLoaded", () => {
        expect(redraw).toHaveBeenCalled();
    });

    //simuliert User ändert Feld
    it("calls refreshSunPosition when #time-from changes", async () => {
        document.getElementById("time-from").dispatchEvent(new Event("change"));
        await Promise.resolve();
        expect(refreshSunPosition).toHaveBeenCalled();
    });

    //simuliert Änderung im Feld time-to
    it("calls refreshSunPosition when #time-to changes", async () => {
        document.getElementById("time-to").dispatchEvent(new Event("change"));
        await Promise.resolve();
        expect(refreshSunPosition).toHaveBeenCalled();
    });

    //Klick auf ok Button
    it("calls handleOkButtonClick when #ok is clicked", () => {
        document.getElementById("ok").click();
        expect(handleOkButtonClick).toHaveBeenCalled();
    });

    //Klick auf detect-location Button
    it("calls handleDetectLocation and refreshSunPosition when #detect-location is clicked", async () => {
        document.getElementById("detect-location").click();
        await Promise.resolve();
        expect(handleDetectLocation).toHaveBeenCalled();
        expect(refreshSunPosition).toHaveBeenCalled();
    });

    //Klick auf search-location
    it("calls handleAddressSearch and refreshSunPosition when #search-location is clicked", async () => {
        document.getElementById("search-location").click();
        await Promise.resolve();
        expect(handleAddressSearch).toHaveBeenCalledWith("Test Address");
        expect(refreshSunPosition).toHaveBeenCalled();
    });

    //simuliert Fenster wird resized
    it("calls refreshSunPosition on window resize (debounced)", async () => {
        window.dispatchEvent(new Event("resize"));
        await Promise.resolve();
        expect(refreshSunPosition).toHaveBeenCalled();
    });
});