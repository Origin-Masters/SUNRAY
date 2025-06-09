// src/sunenergy/sunEnergy.js

import JXG from 'jsxgraph';
import { getDailyRadiation }from  "../sunposition/pvgisService.js";

// Use the global JXG object instead of importing it
export async function drawEnergyDiagram(eventCoordinates) {
    // Sample data remains the same
    const sampleData = [
        [7.73, 0.05, '07:44'],
        [8.00, 0.12, '08:00'],
        [10.00, 0.55, '10:00'],
        [12.00, 0.85, '12:00'],
        [14.00, 0.78, '14:00'],
        [16.00, 0.45, '16:00'],
        [18.00, 0.15, '18:00'],
        [18.88, 0.03, '18:53']
    ];

    //const theData = Array.isArray(eventCoordinates) ? eventCoordinates : sampleData;
    const theData = await getDailyRadiation(6.995968,49.240474,new Date().getMonth()+1,'06','21');
    console.log(theData);
    // Initialize the board

    // Calculate data bounds
    // if we set minX to Max_VALUE and maxX to MIN_VALUE ->  find the actual bounds of the data
    let minX = Number.MAX_VALUE, maxX = Number.MIN_VALUE;
    let maxY = 0; // Energy Data cannot be negative


    for (const point of theData) {

        // for each point :
        // point[0] is the x value (time in hours)
        // point[1] is the y value (energy)

        // update minX to smallest  value encountered so far
        minX = Math.min(minX, point[0]);
        // update maxX to largest value encountered so far
        maxX = Math.max(maxX, point[0]);
        // update maxY to largest value encountered so far
        maxY = Math.max(maxY, point[1]);
    }

    // Add  bound padding
    const xPadding = (maxX - minX) * 0.1; // 10% padding on X
    const yPadding = maxY * 0.1; // 10% padding on top


    // Fix bounds -> visibility
    const vertScalFactor = 1.1;
    const leftPaddingFactor = 5.0;



    const board = JXG.JSXGraph.initBoard('energy-box', {
        boundingbox: [
            minX - (xPadding*leftPaddingFactor) , // left bound
            maxY * vertScalFactor,                // top bound
            maxX + xPadding ,                     // right bound
            -0.1 * maxY ] ,                       // bottom bound
        axis: true,
        grid: true,
        showNavigation: true,
        showCopyright: false ,

    });

    // Create bars for each data point
    const barWidth = 0.5; // Width of each bar

    // each x is the center of the bar
    // bar spans from 0 to y value

    for (const point of theData) {
        const x = point[0];                 // x value (time in hours)
        const y = point[1];                 // y value (energy)
        const label = point[2];             // label (time )

        // Create bar as a polygon
        const bar = board.create('polygon', [


            // 4 Points to create a rectangle
            [x - barWidth/2, 0],
            [x - barWidth/2, y],
            [x + barWidth/2, y],
            [x + barWidth/2, 0]

        ], {
            fillColor: '#ff7700',
            fillOpacity: 0.7,
            borders: {
                strokeColor: '#ff5500',
                strokeWidth: 2
            },
            vertices: {
                visible: true,
                fixed: true
            }
        });

        // Add label for each bar
        board.create('text', [x, y + 0.05, label], {
            anchorX: 'middle',
            anchorY: 'bottom',
            fontSize: 12,
            fixed: true
        });

        // Add value label
        board.create('text', [x, y/2, y.toFixed(2)], {
            anchorX: 'middle',
            anchorY: 'middle',
            fontSize: 12,
            color: 'white',
            fixed: true
        });
    }

    return board;
}

document.addEventListener("DOMContentLoaded", drawEnergyDiagram);
