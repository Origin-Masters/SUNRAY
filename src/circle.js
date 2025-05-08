// src/circle.js
import JXG from 'jsxgraph';
import {convertCoordination} from "./jpl";

document.addEventListener("DOMContentLoaded", () => {

    const board = JXG.JSXGraph.initBoard('box', {
        boundingbox: [-100, 100, 100, -100],
        axis: true,
        showNavigation: true,
    });

    // const center = board.create('point', [0, 0], { name: 'Center' });
    // const pointOnCircle = board.create('point', [3, 0], { name: 'Radius Point' });

    //board.create('circle', [center, pointOnCircle], { strokeColor: 'blue' });

    //const degToRad = (deg) => (deg * Math.PI) / 180;

    // Sample data: [azimuth in degrees, elevation, time label]
    const data= [
        [105, 10, '07:44'],
        [108, 15, '08:00'],
        [120, 25, '10:00'],
        [150, 35, '12:00'],
        [195, 40, '14:00'],
        [225, 35, '16:00'],
        [255, 25, '18:00'],
        [258, 20, '18:53']
    ];





});
