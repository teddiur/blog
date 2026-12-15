import React from 'react';
import styles from '../sudoku.module.css';
import SudokuCell from './SudokuCell';

interface SudokuGridProps {
  board: (number | '')[][];
  onChange: (event: React.ChangeEvent<HTMLInputElement>, row: number, column: number) => void;
}

const SudokuGrid: React.FC<SudokuGridProps> = ({ board, onChange }) => {
  return (
    <div className={styles.grid}>
      {board.map((row, rowNumber) =>
        row.map((cell, columnNumber) => (
          <SudokuCell
            key={`${rowNumber}-${columnNumber}`}
            value={cell == 0 ? '' : cell}
            row={rowNumber}
            column={columnNumber}
            onChange={onChange}
          />
        )),
      )}
    </div>
  );
};

export default SudokuGrid;
