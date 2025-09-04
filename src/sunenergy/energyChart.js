// src/sunenergy/energyChart.js

import JXG from 'jsxgraph';
import { getDailyRadiation }from "./pvgisService.js";

// Use the global JXG object instead of importing it
export async function drawEnergyDiagram(eventCoordinates) {


    // Sample data for testing
    const sampleData = [
        [6, 0.02, '06:00'],
        [7, 0.10, '07:00'],
        [8, 0.25, '08:00'],
        [9, 0.45, '09:00'],
        [10, 0.65, '10:00'],
        [11, 0.80, '11:00'],
        [12, 0.90, '12:00'],
        [13, 0.95, '13:00'], // Peak energy generation
        [14, 0.88, '14:00'],
        [15, 0.75, '15:00'],
        [16, 0.55, '16:00'],
        [17, 0.35, '17:00'],
        [18, 0.15, '18:00'],
        [19, 0.05, '19:00'],
        [20, 0.01, '20:00']
    ];


    console.log("given data for energy chart:", eventCoordinates);

    // Use sample data if the passed array is missing or empty
    const hasData = Array.isArray(eventCoordinates) && eventCoordinates.length > 0;
    const theData = hasData ? eventCoordinates : sampleData;
    // Initialize the board
    console.log("used data will be  ", theData);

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



    const board = JXG.JSXGraph.initBoard('box', {
        boundingbox: [
            minX - (xPadding*leftPaddingFactor) , // left bound
            maxY * vertScalFactor,                // top bound
            maxX + xPadding ,                     // right bound
            -0.1 * maxY ] ,                       // bottom bound
        axis: true,
        grid: true,
        showNavigation: true,
        showCopyright: false ,
        //keepAspectRatio: true // This will prevent stretching
    });


    // extract X, Y, Labels from theData
    const xData = theData.map(p => p[0]);
    const yData = theData.map(p => p[1]);

    const labels = yData.map(p => p.toFixed(2)); // format Y values to 2 decimal places


    const chart = board.create('chart', yData, {
        // bar expects one dimensional Y-Value Array

        chartStyle: 'bar',
        x : xData,
        width: 0.8,
        labels: labels,
        fillColor: '#DF4917',
        label: {
            fontSize: 12,
            display: 'internal',
            anchorX: 'middle',
            rotate: 0
        }
    });


    return board;
}
