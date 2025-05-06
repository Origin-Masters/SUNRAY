// src/circle.js
import JXG from 'jsxgraph';

document.addEventListener("DOMContentLoaded", () => {
    const board = JXG.JSXGraph.initBoard('circlebox', {
        boundingbox: [-5, 5, 5, -5],
        axis: true
    });

    const center = board.create('point', [0, 0], { name: 'Center' });
    const pointOnCircle = board.create('point', [3, 0], { name: 'Radius Point' });

    board.create('circle', [center, pointOnCircle], { strokeColor: 'blue' });
});
