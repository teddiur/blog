import React from 'react';
import styles from '../sudoku.module.css';

interface SudokuCellProps {
  value: number | '';
  row: number;
  column: number;
  onChange: (event: React.ChangeEvent<HTMLInputElement>, row: number, column: number) => void;
}

const SudokuCell: React.FC<SudokuCellProps> = ({ value, row, column, onChange }) => {
  const className = [
    styles.cell,
    column < 8 && (column + 1) % 3 === 0 ? styles.thickRight : '',
    row < 8 && (row + 1) % 3 === 0 ? styles.thickBottom : '',
    column === 8 ? styles.lastCol : '',
    row === 8 ? styles.lastRow : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={className}>
      <input
        className={styles.input}
        value={value}
        inputMode="numeric"
        autoComplete="off"
        aria-label={`Row ${row + 1}, column ${column + 1}`}
        onChange={(event) => onChange(event, row, column)}
      />
    </div>
  );
};

export default SudokuCell;
