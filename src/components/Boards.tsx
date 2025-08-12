import type { TBoard } from '../types';
import { initGame } from '../utils';
import Cell from './Cell';

const BOARD: TBoard = initGame(5, 5, 9);
const Board = () => {
    return (
        <div className="board">
            {BOARD.map((row) => (
                <div className="row">
                    {row.map((cell) => (
                        <Cell cell = {cell}/>
                    ))}
                </div>
            ))}
        </div>
    );
}

export default Board;