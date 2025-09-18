
import { describe, it, expect, vi, beforeEach } from 'vitest';
import JXG from 'jsxgraph';
import {
    SAMPLE_DATA,
    drawSunPath,
    drawAltitudeCircles,
    drawCompassLabels,
    drawAzimuthTicks,
    drawAzimuthReferenceLines,
    redraw,
} from './circle.js';
import { convertCoordination, toRad } from './jpl.js';

//Mocks
vi.mock('jsxgraph', () => {
    return {
        default: {
            JSXGraph: {
                initBoard: vi.fn(),
            },
        },
    };
});

vi.mock('./jpl', () => {
    return {
        convertCoordination: vi.fn(),
        toRad: vi.fn(),
    };
});

describe('circle.js drawing functions', () => {
    let mockBoard;

    beforeEach(() => {
        mockBoard = {
            create: vi.fn(),
        };
        JXG.JSXGraph.initBoard.mockReturnValue(mockBoard);
        vi.clearAllMocks();
    });

    it('drawSunPath creates points, labels, and spline', () => {
        convertCoordination.mockReturnValue({ x: 1, y: 0 });

        drawSunPath(mockBoard, [[100, 20, '08:00']]);

        // one point
        expect(mockBoard.create).toHaveBeenCalledWith(
            'point',
            [1, 0],
            expect.objectContaining({ fixed: true }),
        );

        // one label
        expect(mockBoard.create).toHaveBeenCalledWith(
            'text',
            expect.any(Array),
            expect.objectContaining({ fontSize: 10, color: '#ff0000' }),
        );

        // spline
        expect(mockBoard.create).toHaveBeenCalledWith(
            'cardinalspline',
            expect.any(Array),
            expect.objectContaining({ strokeColor: 'red' }),
        );
    });

    it('drawAltitudeCircles creates circles and labels', () => {
        toRad.mockImplementation((deg) => (deg * Math.PI) / 180);

        drawAltitudeCircles(mockBoard);

        expect(toRad).toHaveBeenCalled();
        expect(mockBoard.create).toHaveBeenCalledWith(
            'circle',
            expect.any(Array),
            expect.objectContaining({ strokeColor: '#eb4ad8' }),
        );
        expect(mockBoard.create).toHaveBeenCalledWith(
            'text',
            expect.any(Array),
            expect.objectContaining({ cssStyle: 'font-weight: bold' }),
        );
    });

    it('drawCompassLabels creates N, E, S, W labels', () => {
        drawCompassLabels(mockBoard);

        expect(mockBoard.create).toHaveBeenCalledWith(
            'text',
            [0, 1.15, 'N'],
            expect.any(Object),
        );
        expect(mockBoard.create).toHaveBeenCalledWith(
            'text',
            [1.2, 0.05, 'E'],
            expect.any(Object),
        );
        expect(mockBoard.create).toHaveBeenCalledWith(
            'text',
            [0, -1.15, 'S'],
            expect.any(Object),
        );
        expect(mockBoard.create).toHaveBeenCalledWith(
            'text',
            [-1.2, 0.05, 'W'],
            expect.any(Object),
        );
    });

    it('drawAzimuthTicks draws lines and text labels every 15 degrees', () => {
        toRad.mockImplementation((deg) => (deg * Math.PI) / 180);

        drawAzimuthTicks(mockBoard);

        const calls = mockBoard.create.mock.calls;
        const lineCalls = calls.filter((c) => c[0] === 'line');
        const textCalls = calls.filter((c) => c[0] === 'text');

        expect(lineCalls.length).toBeGreaterThan(0);
        expect(textCalls.some((c) => c[1][2] === '0°')).toBe(true);
        expect(textCalls.some((c) => c[1][2] === '180°')).toBe(true);
    });

    it('drawAzimuthReferenceLines draws markers every 5 degrees', () => {
        toRad.mockImplementation((deg) => (deg * Math.PI) / 180);

        drawAzimuthReferenceLines(mockBoard);

        const calls = mockBoard.create.mock.calls;
        const pointCalls = calls.filter((c) => c[0] === 'point');
        const lineCalls = calls.filter((c) => c[0] === 'line');

        expect(pointCalls.length).toBeGreaterThan(0);
        expect(lineCalls.length).toBeGreaterThan(0);
    });

    it('redraw initializes board and draws everything with SAMPLE_DATA fallback', () => {
        convertCoordination.mockReturnValue({ x: 1, y: 0 });

        redraw();

        expect(JXG.JSXGraph.initBoard).toHaveBeenCalledWith(
            'box',
            expect.objectContaining({ boundingbox: [-1.5, 1.5, 1.5, -1.5] }),
        );
        expect(mockBoard.create).toHaveBeenCalled();
    });

    it('redraw uses provided data instead of SAMPLE_DATA', () => {
        convertCoordination.mockReturnValue({ x: 0.3, y: 0.4 });

        const customData = [[45, 10, '06:00']];
        redraw(customData);

        // check that custom data point was used
        expect(convertCoordination).toHaveBeenCalledWith(
            expect.objectContaining({ azimuth: 45, altitude: 10 }),
        );
    });

    it('SAMPLE_DATA contains expected structure', () => {
        expect(Array.isArray(SAMPLE_DATA)).toBe(true);
        SAMPLE_DATA.forEach((entry) => {
            expect(entry).toHaveLength(3);
            expect(typeof entry[0]).toBe('number'); // azimuth
            expect(typeof entry[1]).toBe('number'); // altitude
            expect(typeof entry[2]).toBe('string'); // time
        });
    });
});