// src/sunenergy/energyChart.js

import JXG from 'jsxgraph';
import { getDailyRadiation }from "./pvgisService.js";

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
