export async function drawEnergyDiagram(eventCoordinates) {
    const sampleData = [
        [6, 0.02, '06:00'],
        [7, 0.10, '07:00'],
        [8, 0.25, '08:00'],
        [9, 0.45, '09:00'],
        [10, 0.65, '10:00'],
        [11, 0.80, '11:00'],
        [12, 0.90, '12:00'],
        [13, 0.95, '13:00'],
        [14, 0.88, '14:00'],
        [15, 0.75, '15:00'],
        [16, 0.55, '16:00'],
        [17, 0.35, '17:00'],
        [18, 0.15, '18:00'],
        [19, 0.05, '19:00'],
        [20, 0.01, '20:00']
    ];

    const hasData = Array.isArray(eventCoordinates) && eventCoordinates.length > 0;
    const theData = hasData ? eventCoordinates : sampleData;

    let minX = Number.MAX_VALUE, maxX = Number.MIN_VALUE;
    let maxY = 0;

    for (const point of theData) {
        minX = Math.min(minX, point[0]);
        maxX = Math.max(maxX, point[0]);
        maxY = Math.max(maxY, point[1]);
    }

    const xPadding = (maxX - minX) * 0.15;
    const yPadding = maxY * 0.15;

    const board = JXG.JSXGraph.initBoard('box', {
        boundingbox: [
            minX - xPadding * 2,
            maxY * 1.3,
            maxX + xPadding,
            -0.15 * maxY  // Mehr Platz unten für die Labels
        ],
        axis: false,
        grid: true,
        gridX: 1,
        gridY: maxY / 10,
        showNavigation: true,
        showCopyright: false
    });

    // Nur noch horizontale Gitterlinien
    for (let i = 0; i <= maxY; i += maxY / 10) {
        board.create('line', [[minX - xPadding, i], [maxX + xPadding, i]], {
            strokeColor: '#E5E5E5',
            strokeWidth: 0.5,
            dash: 1
        });
    }

    // Achsen
    const xAxis = board.create('line', [[minX - xPadding, 0], [maxX + xPadding, 0]], {
        strokeColor: '#333',
        strokeWidth: 2
    });

    const yAxis = board.create('line', [[minX - xPadding, 0], [minX - xPadding, maxY * 1.1]], {
        strokeColor: '#333',
        strokeWidth: 2
    });

    // X-Achsen Labels aus den Daten (dritter Wert)
    for (let i = 0; i < theData.length; i++) {
        const [x, y, label] = theData[i];


        // Erstelle das Label unter der X-Achse
        board.create('text', [x, -0.08 * maxY, label], {
            fontSize: 10,
            anchorX: 'middle',
            color: '#333',
            fontWeight: 'bold'
        });
    }

    // Skalierung Y-Achse
    for (let i = 0; i <= maxY; i += maxY / 5) {
        board.create('point', [minX - xPadding, i], {
            size: 0,
            name: i.toFixed(2) + ' kWh',
            label: { offset: [-10, 0], fontSize: 10, anchorX: 'right' }
        });
    }

    // Achsenbeschriftungen
    board.create('text', [maxX + xPadding * 0.5, -0.05 * maxY, 'Zeitraum'], {
        fontSize: 14,
        fontWeight: 'bold',
        anchorX: 'middle'
    });

    board.create('text', [minX - xPadding * 1.5, maxY * 0.55, 'Energieertrag'], {
        fontSize: 14,
        fontWeight: 'bold',
        anchorX: 'middle',
        rotate: 90
    });

    // Titel mit Untertitel
    board.create('text', [(minX + maxX) / 2, maxY * 1.2, 'Solarenergie-Erzeugung'], {
        fontSize: 18,
        fontWeight: 'bold',
        anchorX: 'middle'
    });

    // Farbverlauf basierend auf Energiehöhe
    const xData = theData.map(p => p[0]);
    const yData = theData.map(p => p[1]);

    // Einzelne Balken mit individuellen Farben erstellen
    const colors = ['#FFE135', '#FFD700', '#FFA500', '#FF8C00', '#FF7F50'];

    for (let i = 0; i < theData.length; i++) {
        const [x, y, label] = theData[i];  // Hier extrahieren wir auch das Label
        const colorIndex = Math.floor((y / maxY) * (colors.length - 1));
        const color = colors[colorIndex];

        // Balken erstellen
        board.create('polygon', [
            [x - 0.3, 0],
            [x + 0.3, 0],
            [x + 0.3, y],
            [x - 0.3, y]
        ], {
            fillColor: color,
            strokeColor: '#D2691E',
            strokeWidth: 1,
            fillOpacity: 0.8
        });

        // Wert-Label über dem Balken
        board.create('text', [x, y + maxY * 0.02, y.toFixed(2)], {
            fontSize: 9,
            anchorX: 'middle',
            fontWeight: 'bold'
        });
    }

    return board;
}