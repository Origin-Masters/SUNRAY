// src/circle.js
import JXG from 'jsxgraph';
import {convertCoordination} from "./jpl";

document.addEventListener("DOMContentLoaded", () => {

    // Sample Daten: [azimuth in Grad, Höhe, UhrZeit]
    const sampleDaten= [
        [105, 10, '07:44'],
        [108, 15, '08:00'],
        [120, 25, '10:00'],
        [150, 35, '12:00'],
        [195, 40, '14:00'],
        [225, 35, '16:00'],
        [255, 25, '18:00'],
        [258, 20, '18:53']
    ];

    const board = JXG.JSXGraph.initBoard('box', {
        boundingbox: [-1.5, 1.5, 1.5, -1.5],
        axis: true,
        showNavigation: true,
    });

    // sun position array
    const sunPositions = [];

    // Create points on the circle
    for (const data of sampleDaten) {
        const {x, y} = convertCoordination({azimuth: data[0], altitude: data[1]});
        const point =  board.create('point', [x, y], { name: data[2] });
      sunPositions.push(point);
    }

    //console.log("Points coordinates:", sunPositions.map(p => [p.X(), p.Y()]));

    // Create a line connecting all points
    board.create('cardinalspline', [sunPositions, 0.5, 'uniform'], {
        strokeColor: 'red',
        strokeWidth: 2 ,
        highlight : true ,
    });





});
