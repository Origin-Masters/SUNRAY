import { describe, it, expect } from "vitest";
import { parseCoordinate, makeTimeInstant } from "./coordinate.js";



describe("parseCoordinate", () => {

    //testen, ob korrekt geparst wird
    it("should correctly parse and format azimuth and altitude", () => {
        const line = "2024-Jan-01 00:00, ...,,181.136495, -23.013931, ...";

        const result = parseCoordinate(line);

        expect(result).toEqual({
            azimuth: "181,136495",
            altitude: "-23,013931"
        });
    });

    //testen, bei weniger als 6 Nachkommastellen
    it("should format with exactly 6 decimals", () => {
        const line = "2024-Jan-01 00:00, ...,,12.1, 0.5, ...";

        const result = parseCoordinate(line);

        expect(result).toEqual({
            azimuth: "12,100000",
            altitude: "0,500000",
        });
    });

    //teste, wenn negative Werte kommen
    it("should handle negative values", () => {
        const line = "2024-Jan-01 00:00, ...,,-45.6789, -89.1, ...";

        const result = parseCoordinate(line);

        expect(result).toEqual({
            azimuth: "-45,678900",
            altitude: "-89,100000",
        });
    });
});





describe("makeTimeInstant", () => {

    //testen, dass wir nur Datumsteil + Uhrzeit 00:00 bekommen
    it("should format a date into YYYY-MM-DD 00:00", () => {
        const date = new Date("2024-05-15T15:30:00Z");

        const result = makeTimeInstant(date);

        expect(result).toBe("2024-05-15 00:00");
    });

    //testet, dass Datum mit Nullen aufgefüllt wird
    it("should pad month and day with zeros", () => {
        const date = new Date("2024-01-05T10:00:00Z");

        const result = makeTimeInstant(date);

        expect(result).toBe("2024-01-05 00:00");
    });

    //testen, ob ein Jahreswechsel richtig funktioniert
    it("should work with end-of-year dates", () => {
        const date = new Date("1999-12-31T23:59:59Z");

        const result = makeTimeInstant(date);

        expect(result).toBe("2000-01-01 00:00");
    });
});