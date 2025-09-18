/**
 * Default data used for the chart if no other data is provided.
 * @type {Array<[number, number, string]>}
 */
const sampleData = [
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
function prepareChartData(eventCoordinates) {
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
function calculateYStep(maxY) {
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
function initChartBoard(minX, maxX, adjustedMaxY, yStep) {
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
        showCopyright: false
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
function drawAxesAndGrid(board, minX, maxX, adjustedMaxY, yStep) {
    const xPadding = (maxX - minX) * 0.15;

    // Draw horizontal grid lines with dynamic steps
    for (let i = 0; i <= adjustedMaxY; i += yStep) {
        board.create('line', [[minX - xPadding, i], [maxX + xPadding, i]], {
            strokeColor: '#E5E5E5', strokeWidth: 0.5, dash: 1
        });
    }

    // Draw axes
    board.create('line', [[minX - xPadding, 0], [maxX + xPadding, 0]], { strokeColor: '#333', strokeWidth: 2 });
    board.create('line', [[minX - xPadding, 0], [minX - xPadding, adjustedMaxY * 1.1]], { strokeColor: '#333', strokeWidth: 2 });
}

/**
 * Draws all text elements on the chart, including labels and titles.
 * @param {JXG.Board} board - The JSXGraph board instance.
 * @param {Array<[number, number, string]>} theData - The chart data.
 * @param {number} minX - The minimum X value.
 * @param {number} maxX - The maximum X value.
 * @param {number} adjustedMaxY - The adjusted maximum Y value.
 * @param {number} yStep - The step size for the Y-axis.
 */
function drawLabelsAndTitles(board, theData, minX, maxX, adjustedMaxY, yStep) {
    const xPadding = (maxX - minX) * 0.15;

// Problem : MONTHLY && YEARLY give us values in : kW * h * m^(-2) * d^(-1).
// And Daily gives us values in :  * m^(-2)

    const maxVal   = Math.max(...theData.map(p => p[1] || 0));
    const isHourly = maxVal > 20; // TODO: QUICK FIX !!   big => W/m², small => kWh/m²/day
    const unitLabel = isHourly ? 'W/m²' : 'kWh/m²/day';
    const yTitle    = isHourly ? 'Irradiance (W/m²)' : 'Energy (kWh/m²/day)';


    // X-axis labels from data
    for (const [x, , label] of theData) {
        board.create('text', [x, -0.08 * adjustedMaxY, label], {
            fontSize: 10,
            anchorX: 'middle',
            color: '#333',
            fontWeight: 'bold'
        });
    }

    // Y-axis scale with dynamic steps
    for (let i = 0; i <= adjustedMaxY; i += yStep) {
        board.create('point', [minX - xPadding, i], {
            size: 0, name: i.toFixed(2) + ' ' + unitLabel,
            label: { offset: [-10, 0], fontSize: 10, anchorX: 'right' }
        });
    }

    // Axis titles
    board.create('text', [maxX + xPadding * 0.5, -0.05 * adjustedMaxY, 'Time Period'], {
        fontSize: 14, fontWeight: 'bold',
        anchorX: 'middle'
    });
    board.create('text', [minX - xPadding * 0.8, adjustedMaxY * 0.55, yTitle], {
        fontSize: 14, fontWeight: 'bold',
        anchorX: 'middle', rotate: 90
    });

    // Main title
    board.create('text', [(minX + maxX) / 2, adjustedMaxY * 1.2, 'Solar Energy Generation'], {
        fontSize: 18, fontWeight: 'bold', anchorX: 'middle'
    });
}

/**
 * Draws the data bars on the chart.
 * @param {JXG.Board} board - The JSXGraph board instance.
 * @param {Array<[number, number, string]>} theData - The chart data.
 * @param {number} maxY - The original maximum Y value for color calculation.
 * @param {number} adjustedMaxY - The adjusted maximum Y value for positioning.
 */
function drawDataBars(board, theData, maxY, adjustedMaxY) {
    const colors = ['#FFE135', '#FFD700', '#FFA500', '#FF8C00', '#FF7F50'];

    for (const [x, y] of theData) {
        const colorIndex = Math.floor((y / maxY) * (colors.length - 1));
        const color = colors[colorIndex];

        // Create bar
        board.create('polygon', [
            [x - 0.3, 0], [x + 0.3, 0], [x + 0.3, y], [x - 0.3, y]
        ], {
            fillColor: color, strokeColor: '#D2691E', strokeWidth: 1, fillOpacity: 0.8
        });

        // Value label above the bar
        board.create('text', [x, y + adjustedMaxY * 0.02, y.toFixed(2)], {
            fontSize: 9, anchorX: 'middle', fontWeight: 'bold'
        });
    }
}

/**
 * Draws a complete solar energy bar chart using JSXGraph.
 * @param {Array<[number, number, string]>} eventCoordinates - An array of data points to plot.
 * Each point is a tuple: [x-value, y-value, x-label]. If not provided, sample data is used.
 * @returns {Promise<JXG.Board>} A promise that resolves with the created JSXGraph board instance.
 */
export async function drawEnergyDiagram(eventCoordinates) {
    // 1. Prepare data and calculate bounds
    const { theData, minX, maxX, maxY } = prepareChartData(eventCoordinates);

    // 2. Determine Y-axis scaling
    const yStep = calculateYStep(maxY);
    const adjustedMaxY = Math.ceil(maxY / yStep) * yStep; // Ensure the top of the axis includes maxY

    // 3. Initialize the chart board
    const board = initChartBoard(minX, maxX, adjustedMaxY, yStep);

    // 4. Draw background elements
    drawAxesAndGrid(board, minX, maxX, adjustedMaxY, yStep);

    // 5. Draw text elements
    drawLabelsAndTitles(board, theData, minX, maxX, adjustedMaxY, yStep);

    // 6. Draw the data bars
    drawDataBars(board, theData, maxY, adjustedMaxY);

    return board;
}
