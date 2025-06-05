// src/circle.js
import JXG from 'jsxgraph';
import {convertCoordination, toRad} from "./jpl";

export function redraw(eventOrCoordinates) {


    // Sample Daten: [azimuth in Grad, Höhe, UhrZeit]
    const sampleDaten = [
        [105, 10, '07:44'],
        [108, 15, '08:00'],
        [120, 25, '10:00'],
        [150, 35, '12:00'],
        [195, 40, '14:00'],
        [225, 35, '16:00'],
        [255, 25, '18:00'],
        [258, 20, '18:53']
    ];

    const theData = Array.isArray(eventOrCoordinates) ? eventOrCoordinates : sampleDaten;

    const board = JXG.JSXGraph.initBoard('box', {
        boundingbox: [-1.5, 1.5, 1.5, -1.5],
        axis: false,
        showNavigation: true,
        keepaspectratio: true // Add this line
    });

    // sun position array
    const sunPositions = [];

    // Create points on the circle
    for (const data of theData) {
        const {x, y} = convertCoordination({azimuth: data[0], altitude: data[1]});
        const point = board.create('point', [x, y], {name: '', fixed: true});
        sunPositions.push(point);

        // after creating each point
        // euclidean norm (length) of the vector (x, y)
        const length = Math.sqrt(x * x + y * y);
        const offset = 0.1;                     // adjust this value for more/less spacing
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

    //console.log("Points coordinates:", sunPositions.map(p => [p.X(), p.Y()]));

    // Create a line connecting all points
    board.create('cardinalspline', [sunPositions, 0.5, 'uniform'], {
        strokeColor: 'red',
        strokeWidth: 2,
        highlight: true,
        fixed: true
    });


    const center = board.create('point', [0, 0], {
        name: 'Observer',
        fixed: true
    });
    // Create circle with fixed radius of 1
    board.create('circle', [center, 1], {
        strokeColor: 'blue',
        fixed: true
    });



    // Draw concentric altitude circles at specific altitude values
    const altitudes = [10, 20, 30, 40, 50, 60, 70, 80];

    function altRadius(altitude) {
        // Radius is 1 at horizon -> alt. 0
        // Radius is 0 at center -> alt. 90
        return Math.cos(toRad(altitude));
    }

    // Draw the altitude circles
    altitudes.forEach(altitude => {
        const radius = altRadius(altitude);

        // create each circle from center to radius
        board.create('circle', [[0, 0], radius], {
            strokeColor: '#eb4ad8',
            strokeWidth: 1,
            dash: 2,
            fixed: true
        });






        board.create('text',
            [0.05, -radius, altitude + '°' ],

            {
            fontSize: 10,
            fixed: true,
            anchorX: 'left',
            cssStyle: 'font-weight: bold'
        });
    });



    // static labels (N, E, S, W)

    board.create('text', [0, 1.15, 'N'], {
        fontSize: 18,
        cssStyle: 'font-weight: bold', fixed: true
    });
    board.create('text', [1.2, 0.05, 'E'], {
        fontSize: 18,
        cssStyle: 'font-weight: bold', fixed: true
    });
    board.create('text', [0, -1.15, 'S'], {
        fontSize: 18,
        cssStyle: 'font-weight: bold', fixed: true
    });
    board.create('text', [-1.2, 0.05, 'W'], {
        fontSize: 18,
        cssStyle: 'font-weight: bold', fixed: true
    });


    // Draw tick marks and angle labels every 15 degrees
    for (let angle = 0; angle < 360; angle += 15) {

        const rad = toRad(angle)

        // calculate two points for tick mark
        // tick-mark points are both inside and outside the circle
        // multiplying by 0.95 and 1.05
        // to be slightly inside or outside


        // x coordninate of point on UC
        const x1 = 0.95 * Math.sin(rad);
        // y coordninate of point on UC
        const y1 = 0.95 * Math.cos(rad);
        const x2 = 1.05 * Math.sin(rad);
        const y2 = 1.05 * Math.cos(rad);

        // Draw tick mark
        // [x1, y1] and [x2, y2] represent two points
        board.create('line', [[x1, y1], [x2, y2]], {
            straightFirst: false,
            straightLast: false,
            strokeWidth: 2,
            strokeColor: '#30dbf8',
            fixed: true
        });


        // Place angle label slightly farther out, 15 % from UC
        const labelX = 1.15 * Math.sin(rad);
        const labelY = 1.15 * Math.cos(rad);

        board.create('text', [labelX, labelY, `${angle}°`], {
            fontSize: 10,
            fixed: true,
            anchorX: 'middle',
            anchorY: 'middle'
        });
    }

    for (let angle = 0; angle < 360; angle += 5) {
        const rad = toRad(angle);

        // Marker position on the unit circle
        const x = Math.sin(rad);
        const y = Math.cos(rad);

        // Draw a small marker (point) at each 5-degree position
        board.create('point', [x, y], {
            name: '',
            size: 1,
            color: '#148aec',
            fixed: true,
            showInfobox: false
        });

        // Draw a line from the center to the marker
        board.create('line', [[0, 0], [x, y]], {
            straightFirst: false,
            straightLast: false,
            strokeWidth: 0.5,
            strokeColor: '#cccccc',
            fixed: true
        });






    }
}

document.addEventListener("DOMContentLoaded", redraw);
