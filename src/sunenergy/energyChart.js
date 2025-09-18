/**
 * Default data used for the chart if no other data is provided.
 * @type {Array<[number, number, string]>}
 */
export const sampleData = [
    [6, 0.02, '06:00'], [7, 0.10, '07:00'], [8, 0.25, '08:00'],
    [9, 0.45, '09:00'], [10, 0.65, '10:00'], [11, 0.80, '11:00'],
    [12, 0.90, '12:00'], [13, 0.95, '13:00'], [14, 0.88, '14:00'],
    [15, 0.75, '15:00'], [16, 0.55, '16:00'], [17, 0.35, '17:00'],
    [18, 0.15, '18:00'], [19, 0.05, '19:00'], [20, 0.01, '20:00']
];

/**
 * Prepares the data for the chart, calculating min/max values.
 * @param {Array<[number, number, string]>} eventCoordinates - The data points for the chart.
 * @returns {{theData: Array<[number, number, string]>, minX: number, maxX: number, maxY: number}}
 */
export function prepareChartData(eventCoordinates) {
    const hasData = Array.isArray(eventCoordinates) && eventCoordinates.length > 0;
    const theData = hasData ? eventCoordinates : sampleData;
    let minX = Number.MAX_VALUE, maxX = Number.MIN_VALUE, maxY = 0;
    for (const point of theData) {
        minX = Math.min(minX, point[0]);
        maxX = Math.max(maxX, point[0]);
        maxY = Math.max(maxY, point[1]);
    }
    return { theData, minX, maxX, maxY };
}

/**
 * Calculates the appropriate step size for the Y-axis based on the maximum value.
 * @param {number} maxY - The maximum Y value in the dataset.
 * @returns {number} The calculated step size for the Y-axis.
 */
export function calculateYStep(maxY) {
    if (maxY <= 1) return 0.2;
    if (maxY <= 5) return 0.5;
    if (maxY <= 10) return 1;
    if (maxY <= 50) return 5;
    if (maxY <= 100) return 10;
    return Math.ceil(maxY / 10); // For larger values, aim for 10 steps
}

/**
 * Initializes the JSXGraph board with calculated dimensions and properties.
 * @param {number} minX - The minimum X value.
 * @param {number} maxX - The maximum X value.
 * @param {number} adjustedMaxY - The adjusted maximum Y value for the axis.
 * @param {number} yStep - The step size for the Y-axis grid.
 * @returns {JXG.Board} The initialized JSXGraph board.
 */
export function initChartBoard(minX, maxX, adjustedMaxY, yStep) {
    const xPadding = (maxX - minX) * 0.15;
    return JXG.JSXGraph.initBoard('box', {
        boundingbox: [
            minX - xPadding * 2,
            adjustedMaxY * 1.3,
            maxX + xPadding,
            -0.15 * adjustedMaxY
        ],
        axis: false,
        grid: true,
        gridX: 1,
        gridY: yStep,
        showNavigation: true,
    });
}

/**
 * Draws the grid lines and main axes on the board.
 * @param {JXG.Board} board - The JSXGraph board instance.
 * @param {number} minX - The minimum X value.
 * @param {number} maxX - The maximum X value.
 * @param {number} adjustedMaxY - The adjusted maximum Y value.
 * @param {number} yStep - The step size for the Y-axis.
 */
export function drawAxesAndGrid(board, minX, maxX, adjustedMaxY, yStep) {
    const xPadding = (maxX - minX) * 0.15;
    // Draw horizontal grid lines with dynamic steps
    for (let i = 0; i <= adjustedMaxY; i += yStep) {
        board.create('line', [[minX - xPadding, i], [maxX + xPadding, i]], {
            strokeColor: '#E5E5E5', strokeWidth: 0.5, dash: 1, fixed: true
        });
    }
    // Draw axes
    board.create('line', [[minX - xPadding, 0], [maxX + xPadding, 0]], { strokeColor: '#333', strokeWidth: 2, fixed: true });
    board.create('line', [[minX - xPadding, 0], [minX - xPadding, adjustedMaxY * 1.1]], { strokeColor: '#333', strokeWidth: 2, fixed: true });
}

/**
 * Draws all text elements on the chart, including labels and titles.
 * @param {JXG.Board} board - The JSXGraph board instance.
 * @param {Array<[number, number, string]>} theData - The chart data.
 * @param {number} minX - The minimum X value.
 * @param {number} maxX - The maximum X value.
 * @param {number} adjustedMaxY - The adjusted maximum Y value.
 * @param {number} yStep - The step size for the Y-axis.
 * @param {string} unitLabel - The unit label for Y-axis values (e.g., ' kWh', 'W/m²').
 * @param {string} yTitle - The title for the Y-axis.
 * @param {string} xTitle - The title for the X-axis.
 * @param {string} mainTitle - The main chart title.
 */
export function drawLabelsAndTitles(board, theData, minX, maxX, adjustedMaxY, yStep, unitLabel, yTitle, xTitle, mainTitle) {
    const xPadding = (maxX - minX) * 0.15;

    // X-axis labels from data
    for (const [x, , label] of theData) {
        board.create('text', [x, -0.08 * adjustedMaxY, label], {
            fontSize: 10, anchorX: 'middle', color: '#333', fontWeight: 'bold', fixed: true
        });
    }

    // Y-axis scale with dynamic steps
    for (let i = 0; i <= adjustedMaxY; i += yStep) {
        board.create('point', [minX - xPadding, i], {
            size: 0, name: i.toFixed(2) + unitLabel,
            label: { offset: [-10, 0], fontSize: 10, anchorX: 'right' },
            fixed: true
        });
    }

    // Axis titles
    board.create('text', [maxX + xPadding * 0.5, -0.05 * adjustedMaxY, xTitle], {
        fontSize: 14, fontWeight: 'bold', anchorX: 'middle', fixed: true
    });
    board.create('text', [minX - xPadding * 1.5, adjustedMaxY * 0.55, yTitle], {
        fontSize: 14, fontWeight: 'bold', anchorX: 'middle', rotate: 90, fixed: true
    });

    // Main title
    board.create('text', [(minX + maxX) / 2, adjustedMaxY * 1.2, mainTitle], {
        fontSize: 18, fontWeight: 'bold', anchorX: 'middle', fixed: true
    });
}

// In src/sunenergy/energyChart.js

/**
 * Draws the data bars on the chart.
 * @param {JXG.Board} board - The JSXGraph board instance.
 * @param {Array<[number, number, string]>} theData - The chart data.
 * @param {number} maxY - The original maximum Y value for color calculation.
 * @param {number} adjustedMaxY - The adjusted maximum Y value for positioning.
 */
export function drawDataBars(board, theData, maxY, adjustedMaxY) {
    const colors = ['#FFE135', '#FFD700', '#FFA500', '#FF8C00', '#FF7F50'];
    for (const [x, y] of theData) {
        const colorIndex = Math.floor((y / maxY) * (colors.length - 1));
        const color = colors[colorIndex];
        // Create bar
        board.create('polygon', [
            [x - 0.3, 0], [x + 0.3, 0], [x + 0.3, y], [x - 0.3, y]
        ], {
            fillColor: color,
            strokeColor: '#D2691E',
            strokeWidth: 1,
            fillOpacity: 0.8,
            fixed: true
        });
        // Value label above the bar
        board.create('text', [x, y + adjustedMaxY * 0.02, y.toFixed(2)], {
            fontSize: 9, anchorX: 'middle', fontWeight: 'bold', fixed: true
        });
    }
}


/**
 * Draws a complete solar energy bar chart using JSXGraph.
 * @param {Array<[number, number, string]>} eventCoordinates - An array of data points to plot.
 * Each point is a tuple: [x-value, y-value, x-label]. If not provided, sample data is used.
 * @param {Object} labels - Optional labels configuration.
 * @param {string} labels.unitLabel - Unit label for Y-axis values (default: ' kWh').
 * @param {string} labels.yTitle - Title for Y-axis (default: 'Energy Yield').
 * @param {string} labels.xTitle - Title for X-axis (default: 'Time Period').
 * @param {string} labels.mainTitle - Main chart title (default: 'Solar Energy Generation').
 * @returns {Promise<JXG.Board>} A promise that resolves with the created JSXGraph board instance.
 */
export async function drawEnergyDiagram(eventCoordinates, labels = {}) {
    // Default labels
    const {
        unitLabel = ' kWh',
        yTitle = 'Energy Yield',
        xTitle = 'Time Period',
        mainTitle = 'Solar Energy Generation'
    } = labels;

    // 1. Prepare data and calculate bounds
    const { theData, minX, maxX, maxY } = prepareChartData(eventCoordinates);

    // 2. Determine Y-axis scaling
    const yStep = calculateYStep(maxY);
    const adjustedMaxY = Math.ceil(maxY / yStep) * yStep; // Ensure the top of the axis includes maxY

    // 3. Initialize the chart board
    const board = initChartBoard(minX, maxX, adjustedMaxY, yStep);

    // 4. Draw background elements
    drawAxesAndGrid(board, minX, maxX, adjustedMaxY, yStep);

    // 5. Draw text elements with custom labels
    drawLabelsAndTitles(board, theData, minX, maxX, adjustedMaxY, yStep, unitLabel, yTitle, xTitle, mainTitle);

    // 6. Draw the data bars
    drawDataBars(board, theData, maxY, adjustedMaxY);

    return board;
}
