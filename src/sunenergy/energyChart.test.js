import { describe, it, expect, vi, beforeEach } from 'vitest';
import { drawEnergyDiagram } from './energyChart.js';
import * as mod from './energyChart.js';

describe('prepareChartData', () => {
    it('uses provided data and calculates min/max correctly', () => {
        const { theData, minX, maxX, maxY } = mod.prepareChartData(mod.sampleData);

        expect(theData).toEqual(mod.sampleData);
        expect(minX).toBe(6);
        expect(maxX).toBe(20);
        expect(maxY).toBe(0.95);
    });

    it('falls back to sampleData when empty', () => {
        const { theData } = mod.prepareChartData([]);
        expect(theData).toEqual(mod.sampleData);
    });
});

describe('calculateYStep', () => {
    it.each([
        [0.5, 0.2],
        [3, 0.5],
        [7, 1],
        [40, 5],
        [100, 10],
        [250, 25]
    ])('returns correct step for maxY=%d', (maxY, expected) => {
        expect(mod.calculateYStep(maxY)).toBe(expected);
    });
});

describe('JSXGraph integration', () => {
    let board;

    beforeEach(() => {
        // Mock board.create
        board = { create: vi.fn() };

        // Mock JXG global
        global.JXG = {
            JSXGraph: {
                initBoard: vi.fn(() => board)
            }
        };
    });

    it('initChartBoard calls JSXGraph.initBoard with correct args', () => {
        mod.initChartBoard(1, 10, 20, 5);
        expect(JXG.JSXGraph.initBoard).toHaveBeenCalledWith('box', expect.objectContaining({
            boundingbox: expect.any(Array),
            gridY: 5
        }));
    });

    it('drawAxesAndGrid draws grid lines and axes', () => {
        mod.drawAxesAndGrid(board, 1, 10, 20, 5);
        expect(board.create).toHaveBeenCalled();
    });

    it('drawLabelsAndTitles draws labels and titles', () => {
        const data = [[1, 2, 'A']];
        mod.drawLabelsAndTitles(board, data, 1, 10, 20, 5);
        expect(board.create).toHaveBeenCalled();
    });

    it('drawDataBars creates bars and labels', () => {
        const data = [[1, 5, 'A']];
        mod.drawDataBars(board, data, 5, 20);
        expect(board.create).toHaveBeenCalledWith(
            'polygon',
            expect.any(Array),
            expect.objectContaining({ fillColor: expect.any(String) })
        );
    });
});

describe('drawEnergyDiagram', () => {
    beforeEach(() => {
        global.JXG = {
            JSXGraph: {
                initBoard: vi.fn(() => ({ create: vi.fn() }))
            }
        };
    });

    it('returns a board instance', async () => {
        const board = await drawEnergyDiagram([[1, 2, 'X']]);
        expect(board).toBeDefined();
        expect(board.create).toBeInstanceOf(Function);
    });
});