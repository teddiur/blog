
import { solveBoard, shuffleInitialBoard, createSudokuPuzzleFromSolved, stringify } from './logic'
import type { Board } from './types'
import type { ChangeEvent } from 'react'
import { useState } from 'react';
import SudokuGrid from './components/SudokuGrid'
import styles from './sudoku.module.css'

const initialBoard: Board = Array.from({ length: 9 }, () => new Array(9).fill(0))

export function Sudoku() {
    const [board, setBoard] = useState<Board>(initialBoard)

    const setCell = (row: number, column: number, value: number) => {
        setBoard(v => v.map((r, rIndex) => row == rIndex ?
            r.map((c, cIndex) => cIndex == column ? value : c)
            : r))
    }

    const onChange = (e: ChangeEvent<HTMLInputElement>, row: number, column: number): number | null => {
        const next = e.target.value
        const cell = board[row][column]
        const current = typeof cell === 'number' && cell > 0 ? String(cell) : ''

        if (next === current) {
            // Nothing was typed (e.g. the caret just moved) — nothing to store.
            return null
        }

        if (next === '') {
            // The cell was cleared.
            setCell(row, column, 0)
            return null
        }

        // Discover the newly typed character by removing the previous value
        // from the new string. Works whether it was appended ("18") or
        // inserted at the start ("81").
        let typed = next
        const index = next.indexOf(current)
        if (index >= 0) {
            typed = next.slice(0, index) + next.slice(index + current.length)
        }

        const value = Number(typed)
        if (Number.isInteger(value) && value > 0 && value <= 9) {
            setCell(row, column, value)
            return value
        }

        return null
    }

    return (
        <div className={styles.sudoku}>
            <h1 className={styles.title}>Sudoku</h1>
            <SudokuGrid board={board} onChange={onChange} />
            <p className={styles.hint}>Preencha cada quadrado com números de 1 a 9.<br />Nenhum número pode repetir na coluna, linha ou no quadrado 3x3.</p>
            <button onClick={() => {
                const solutions = solveBoard(board, [])
                if (solutions.length > 0) {
                    console.log(solutions.length)
                    setBoard(solutions[0])

                }
            }}>Resolver</button>

            <button onClick={() => {
                const newBoard = shuffleInitialBoard(JSON.parse(JSON.stringify(initialBoard)), 10)
                setBoard(newBoard)

            }}>Shuffle</button>
            <button onClick={() => {
                const { puzzle, solved } = createSudokuPuzzleFromSolved(JSON.parse(JSON.stringify(board)), 50)

                setBoard(puzzle)
                const encoded = stringify(puzzle) + stringify(solved)

            }}>Generate</button>
        </div>
    );
}


