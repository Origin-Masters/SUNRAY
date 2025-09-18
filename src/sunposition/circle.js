// src/sunposition/circle.js
import JXG from 'jsxgraph';
import {convertCoordination, toRad} from "./jpl";

// Sample Data: [azimuth in degrees, altitude, time string]
export const SAMPLE_DATA = [
    [105, 10, '07:44'],
    [108, 15, '08:00'],
    [120, 25, '10:00'],
    [150, 35, '12:00'],
    [195, 40, '14:00'],
    [225, 35, '16:00'],
    [255, 25, '18:00'],
    [258, 20, '18:53']
];

/**
 * Draws the sun's path, points, and time labels.
 * @param {JXG.Board} board - The JSXGraph board instance.
 * @param {Array<Array<number|string>>} sunData - The sun position data.
 */
export function drawSunPath(board, sunData) {
    const sunPositions = [];
    for (const data of sunData) {
        const {x, y} = convertCoordination({azimuth: data[0], altitude: data[1]});
        const point = board.create('point', [x, y], {name: '', fixed: true});
        sunPositions.push(point);

        // Calculate label position to be outside the point
        const length = Math.sqrt(x * x + y * y);
        const offset = 0.1; // Adjust for more/less spacing
        const labelX = (x / length) * (length + offset);
        const labelY = (y / length) * (length + offset);

        board.create('text', [labelX, labelY, data[2]], {
            fontSize: 10,
            color: '#ff0000',
            fixed: true,
            anchorX: 'middle',
            anchorY: 'middle',
            cssStyle: 'font-weight: 900;'
        });
    }
    // Draw a spline connecting all sun positions.
    board.create('cardinalspline', [sunPositions, 0.5, 'uniform'], {
        strokeColor: 'red',
        strokeWidth: 2,
        highlight: true,
        // keepAspectRatio: true // This will prevent stretching
        fixed: true,
    });
}

/**
 * Draws concentric circles for altitude levels.
 * @param {JXG.Board} board - The JSXGraph board instance.
 */
export function drawAltitudeCircles(board) {
    const altitudes = [10, 20, 30, 40, 50, 60, 70, 80];
    const altRadius = (altitude) => Math.cos(toRad(altitude));

    altitudes.forEach(altitude => {
        const radius = altRadius(altitude);
        board.create('circle', [[0, 0], radius], {
            strokeColor: '#eb4ad8',
            strokeWidth: 1,
            dash: 2,
            fixed: true
        });
        board.create('text', [0.05, -radius, `${altitude}°`], {
            fontSize: 10,
            fixed: true,
            anchorX: 'left',
            cssStyle: 'font-weight: bold'
        });
    });
}

/**
 * Draws compass direction labels (N, E, S, W).
 * @param {JXG.Board} board - The JSXGraph board instance.
 */
export function drawCompassLabels(board) {
    const labelStyle = {fontSize: 18, cssStyle: 'font-weight: bold', fixed: true};
    board.create('text', [0, 1.15, 'N'], labelStyle);
    board.create('text', [1.2, 0.05, 'E'], labelStyle);
    board.create('text', [0, -1.15, 'S'], labelStyle);
    board.create('text', [-1.2, 0.05, 'W'], labelStyle);
}

/**
 * Draws tick marks and labels for azimuth angles.
 * @param {JXG.Board} board - The JSXGraph board instance.
 */
export function drawAzimuthTicks(board) {
    // Draw tick marks and angle labels every 15 degrees
    for (let angle = 0; angle < 360; angle += 15) {
        const rad = toRad(angle);
        const sinRad = Math.sin(rad);
        const cosRad = Math.cos(rad);

        // Tick mark points (inside and outside the main circle)
        const x1 = 0.95 * sinRad;
        const y1 = 0.95 * cosRad;
        const x2 = 1.05 * sinRad;
        const y2 = 1.05 * cosRad;

        board.create('line', [[x1, y1], [x2, y2]], {
            straightFirst: false,
            straightLast: false,
            strokeWidth: 2,
            strokeColor: '#30dbf8',
            fixed: true
        });

        // Place angle label slightly farther out
        const labelX = 1.15 * sinRad;
        const labelY = 1.15 * cosRad;
        board.create('text', [labelX, labelY, `${angle}°`], {
            fontSize: 10,
            fixed: true,
            anchorX: 'middle',
            anchorY: 'middle'
        });
    }
}

/**
 * Draws reference lines and markers from the center for azimuth.
 * @param {JXG.Board} board - The JSXGraph board instance.
 */
export function drawAzimuthReferenceLines(board) {
    // Draw a small marker and a line from the center every 5 degrees
    for (let angle = 0; angle < 360; angle += 5) {
        const rad = toRad(angle);
        const x = Math.sin(rad);
        const y = Math.cos(rad);

        board.create('point', [x, y], {
            name: '',
            size: 1,
            color: '#148aec',
            fixed: true,
            showInfobox: false
        });

        board.create('line', [[0, 0], [x, y]], {
            straightFirst: false,
            straightLast: false,
            strokeWidth: 0.5,
            strokeColor: '#cccccc',
            fixed: true
        });
    }
}

/**
 * Redraws the entire sun position chart.
 * Data handling and display logic are separated.
 * All drawing operations are encapsulated within this function.
 * @param {Array<Array<number|string>>} [eventOrCoordinates] - The data to plot.
 * If not provided, sample data will be used.
 */
export function redraw(eventOrCoordinates) {

    // --- Data Provisioning ---
    // Use provided data or fall back to sample data.
    const dataToDisplay = Array.isArray(eventOrCoordinates) ? eventOrCoordinates : SAMPLE_DATA;

    // --- Board Initialization ---
    const board = JXG.JSXGraph.initBoard('box', {
        boundingbox: [-1.5, 1.5, 1.5, -1.5],
        axis: false,
        showNavigation: true,
        keepaspectratio: true
    });

    // --- Main Drawing Execution ---

    // Draw the main components of the chart
    drawSunPath(board, dataToDisplay);
    drawAltitudeCircles(board);
    drawCompassLabels(board);
    drawAzimuthTicks(board);
    drawAzimuthReferenceLines(board);

    // Draw the observer point and the main circle (horizon)
    const center = board.create('point', [0, 0], {name: 'Observer', fixed: true});
    board.create('circle', [center, 1], {strokeColor: 'blue', fixed: true});
}