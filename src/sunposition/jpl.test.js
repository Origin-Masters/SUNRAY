import { describe, it, expect } from "vitest";
import { toRad, toDeg, convertCoordination, parseSunposition } from "./jpl";
// adjust path to your file

describe("toRad()", () => {
    it("should convert degrees to radians correctly", () => {
        expect(toRad(0)).toBe(0);
        expect(toRad(180)).toBeCloseTo(Math.PI, 10);
        expect(toRad(90)).toBeCloseTo(Math.PI / 2, 10);
        expect(toRad(360)).toBeCloseTo(2 * Math.PI, 10);
    });
});

describe("toDeg()", () => {
    it("should convert radians to degrees correctly", () => {
        expect(toDeg(0)).toBe(0);
        expect(toDeg(Math.PI)).toBeCloseTo(180, 10);
        expect(toDeg(Math.PI / 2)).toBeCloseTo(90, 10);
        expect(toDeg(2 * Math.PI)).toBeCloseTo(360, 10);
    });
});

describe("convertCoordination()", () => {
    it("should return correct x,y for azimuth=0, altitude=0", () => {
        const result = convertCoordination({ azimuth: 0, altitude: 0 });
        expect(result.x).toBeCloseTo(0, 10);
        expect(result.y).toBeCloseTo(1, 10);
    });

    it("should return correct x,y for azimuth=90, altitude=0", () => {
        const result = convertCoordination({ azimuth: 90, altitude: 0 });
        expect(result.x).toBeCloseTo(1, 10);
        expect(result.y).toBeCloseTo(0, 10);
    });

    it("should return x,y close to 0 when altitude=90 (straight up)", () => {
        const result = convertCoordination({ azimuth: 45, altitude: 90 });
        expect(result.x).toBeCloseTo(0, 10);
        expect(result.y).toBeCloseTo(0, 10);
    });
});

describe("parseSunposition()", () => {
    it("should parse valid numeric strings into numbers", () => {
        const result = parseSunposition({ azi: "180", alt: "45" });
        expect(result).toEqual({ azimuth: 180, altitude: 45 });
    });

    it("should accept numbers directly", () => {
        const result = parseSunposition({ azi: 90, alt: 60 });
        expect(result).toEqual({ azimuth: 90, altitude: 60 });
    });

    it("should throw RangeError for invalid inputs", () => {
        expect(() => parseSunposition({ azi: "NaN", alt: "50" })).toThrow(RangeError);
        expect(() => parseSunposition({ azi: "90", alt: "oops" })).toThrow(RangeError);
        expect(() => parseSunposition({ azi: undefined, alt: 10 })).toThrow(RangeError);
    });
});