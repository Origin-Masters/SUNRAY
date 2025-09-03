// angles.test.ts
import { describe, it, expect } from 'vitest';
import { toRad, toDeg, convertCoordination, parseSunposition } from './jpl.js';

const EPS = 1e-10; // Toleranz

describe('toRad', () => {
    it('converts degrees to radians correctly for common angles', () => {
        expect(toRad(0)).toBeCloseTo(0, 12);
        expect(toRad(180)).toBeCloseTo(Math.PI, 12);
        expect(toRad(360)).toBeCloseTo(2 * Math.PI, 12);
        expect(toRad(90)).toBeCloseTo(Math.PI / 2, 12);
    });

    it('handles negative angles', () => {
        expect(toRad(-90)).toBeCloseTo(-Math.PI / 2, 12);
    });
});

describe('toDeg', () => {
    it('converts radians to degrees correctly for common angles', () => {
        expect(toDeg(0)).toBeCloseTo(0, 12);
        expect(toDeg(Math.PI)).toBeCloseTo(180, 12);
        expect(toDeg(2 * Math.PI)).toBeCloseTo(360, 12);
        expect(toDeg(Math.PI / 2)).toBeCloseTo(90, 12);
    });

    it('handles negative angles', () => {
        expect(toDeg(-Math.PI / 2)).toBeCloseTo(-90, 12);
    });
});

describe('toDeg ⟷ toRad round-trip', () => {
    const samples = [-720, -360, -181, -180, -90, -45, -0.5, 0, 0.5, 12.34, 45, 89.999, 90, 123.456, 180, 270, 360, 720];
    it('toDeg(toRad(deg)) ≈ deg', () => {
        for (const deg of samples) {
            expect(toDeg(toRad(deg))).toBeCloseTo(deg, 10);
        }
    });

    it('toRad(toDeg(rad)) ≈ rad', () => {
        const rads = samples.map((d) => toRad(d));
        for (const r of rads) {
            expect(toRad(toDeg(r))).toBeCloseTo(r, 10);
        }
    });
});

describe('convertCoordination', () => {
    it('altitude 0° projects to unit circle with azimuth mapping', () => {
        // azimuth 0° -> convertedAzi = 90°, so (x≈0, y≈1)
        let { x, y } = convertCoordination({ azimuth: 0, altitude: 0 });
        expect(x).toBeCloseTo(0, 10);
        expect(y).toBeCloseTo(1, 10);

        // azimuth 90° -> convertedAzi = 0°, so (x≈1, y≈0)
        ({ x, y } = convertCoordination({ azimuth: 90, altitude: 0 }));
        expect(x).toBeCloseTo(1, 10);
        expect(y).toBeCloseTo(0, 10);

        // azimuth 180° -> convertedAzi = -90°, so (x≈0, y≈-1)
        ({ x, y } = convertCoordination({ azimuth: 180, altitude: 0 }));
        expect(x).toBeCloseTo(0, 10);
        expect(y).toBeCloseTo(-1, 10);

        // azimuth 270° -> convertedAzi = -180°, so (x≈-1, y≈0)
        ({ x, y } = convertCoordination({ azimuth: 270, altitude: 0 }));
        expect(x).toBeCloseTo(-1, 10);
        expect(y).toBeCloseTo(0, 10);
    });

    it('altitude 90° collapses to origin', () => {
        const { x, y } = convertCoordination({ azimuth: 123, altitude: 90 });
        expect(Math.abs(x)).toBeLessThan(EPS);
        expect(Math.abs(y)).toBeLessThan(EPS);
    });

    it('45°/45° gives x=y=0.5 on unit-radius projection', () => {
        const { x, y } = convertCoordination({ azimuth: 45, altitude: 45 });
        expect(x).toBeCloseTo(0.5, 10);
        expect(y).toBeCloseTo(0.5, 10);
    });

    it('increases altitude shrinks radius via cos(alt)', () => {
        const a0 = convertCoordination({ azimuth: 30, altitude: 0 });
        const a60 = convertCoordination({ azimuth: 30, altitude: 60 });
        const r0 = Math.hypot(a0.x, a0.y);
        const r60 = Math.hypot(a60.x, a60.y);
        expect(r0).toBeCloseTo(1, 10);
        expect(r60).toBeCloseTo(Math.cos(Math.PI / 3), 10); // = 0.5
    });
});

describe('parseSunposition', () => {
    it('parses numbers and numeric strings', () => {
        expect(parseSunposition({ azi: 15, alt: 30 })).toEqual({ azimuth: 15, altitude: 30 });
        expect(parseSunposition({ azi: '15', alt: '30' })).toEqual({ azimuth: 15, altitude: 30 });
        expect(parseSunposition({ azi: '-12.5', alt: '0' })).toEqual({ azimuth: -12.5, altitude: 0 });
        expect(parseSunposition({ azi: '  42  ', alt: '  -7.25' })).toEqual({ azimuth: 42, altitude: -7.25 });
    });

    it('throws RangeError on NaN inputs', () => {
        expect(() => parseSunposition({ azi: 'abc', alt: 0 })).toThrow(RangeError);
        expect(() => parseSunposition({ azi: 0, alt: 'not-a-number' })).toThrow(RangeError);
        // Explicit NaN
        expect(() => parseSunposition({ azi: NaN, alt: 10 })).toThrow(RangeError);
    });

    it('returns a plain object with exact keys azimuth & altitude', () => {
        const result = parseSunposition({ azi: 1, alt: 2 });
        expect(Object.prototype.toString.call(result)).toBe('[object Object]');
        expect(Object.keys(result).sort()).toEqual(['altitude', 'azimuth']);
        expect(result).toStrictEqual({ azimuth: 1, altitude: 2 });
    });
});