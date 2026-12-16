import React from 'react';
import styles from '../sudoku.module.css';

interface SudokuCellProps {
  value: number | '';
  row: number;
  column: number;
  onChange: (event: React.ChangeEvent<HTMLInputElement>, row: number, column: number) => number | null;
  isHighlighted?: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

const gridSize = 9;

const SudokuCell: React.FC<SudokuCellProps> = ({
  value,
  row,
  column,
  onChange,
  isHighlighted = false,
  onMouseEnter,
  onMouseLeave,
}) => {
  const className = [
    styles.cell,
    column < 8 && (column + 1) % 3 === 0 ? styles.thickRight : '',
    row < 8 && (row + 1) % 3 === 0 ? styles.thickBottom : '',
    column === 8 ? styles.lastCol : '',
    row === 8 ? styles.lastRow : '',
  ]
    .filter(Boolean)
    .join(' ');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    // The parent owns the value normalization and returns the number that was
    // actually typed (or null when nothing valid was entered / the cell was
    // cleared). We only advance focus when a digit was stored.
    const value = onChange(event, row, column);
    if (value === null) {
      return;
    }

    const nextRow = column === gridSize - 1 ? row + 1 : row;
    const nextColumn = column === gridSize - 1 ? 0 : column + 1;
    if (nextRow >= gridSize) {
      return;
    }

    const nextInput = document.querySelector<HTMLInputElement>(
      `input[data-row="${nextRow}"][data-column="${nextColumn}"]`,
    );
    nextInput?.focus();
  };

  return (
    <div className={className}>
      <input
        className={[styles.input, isHighlighted ? styles.highlighted : '']
          .filter(Boolean)
          .join(' ')}
        data-row={row}
        data-column={column}
        value={value}
        inputMode="numeric"
        autoComplete="off"
        aria-label={`Row ${row + 1}, column ${column + 1}`}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onChange={handleChange}
      />
    </div>
  );
};

export default SudokuCell;
