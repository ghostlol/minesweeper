import type { TBoard } from "../types";

const createBoard = (rows: number, cols: number) => {
    const board: TBoard = [];
    
    for(let rowIndex = 0; rowIndex < rows; rowIndex++) {
        board[rowIndex] = [];

        for(let cellIndex = 0; cellIndex < cols; cellIndex++) {
            board[rowIndex][cellIndex] = {
                value: null,
                isFlagged: false,
                isOpened: false
            };
        }
    }

    return board;
}

export const initBoard = (rows: number, cols: number, totalMines: number) => {
    const emptyBoard = createBoard(rows, cols);

    return emptyBoard;
}

export const initGame = (rows: number, cols: number, totalMines: number) => {
    return initBoard(rows, cols, totalMines);
}