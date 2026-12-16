import React, { useState } from 'react';
import styles from '../sudoku.module.css';
import SudokuCell from './SudokuCell';

interface SudokuGridProps {
  board: (number | '')[][];
  onChange: (event: React.ChangeEvent<HTMLInputElement>, row: number, column: number) => number | null;
}

const SudokuGrid: React.FC<SudokuGridProps> = ({ board, onChange }) => {
  const [hoveredValue, setHoveredValue] = useState<number | null>(null);

  return (
    <div className={styles.grid}>
      {board.map((row, rowNumber) =>
        row.map((cell, columnNumber) => {
          const isFilled = typeof cell === 'number' && cell > 0;
          return (
            <SudokuCell
              key={`${rowNumber}-${columnNumber}`}
              value={cell == 0 ? '' : cell}
              row={rowNumber}
              column={columnNumber}
              onChange={onChange}
              isHighlighted={hoveredValue !== null && hoveredValue === cell}
              onMouseEnter={() => isFilled && setHoveredValue(cell as number)}
              onMouseLeave={() => setHoveredValue(null)}
            />
          );
        }),
      )}
    </div>
  );
};

export default SudokuGrid;
