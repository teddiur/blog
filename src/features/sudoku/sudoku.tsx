
import { isValidBoard, solveBoard } from './logic'
import { useEffect, useState } from 'react';
import SudokuGrid from './components/SudokuGrid'
import styles from './sudoku.module.css'

const initialRow = () => new Array(9).fill('')
const initialBoard = new Array(9).fill(initialRow())
const aboard = [
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    [7, 8, 9, 1, 2, 3, 4, 5, 6],
    [4, 5, 6, 7, 8, 9, 1, 2, 3],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0]
]

export function Sudoku() {
    const [board, setBoard] = useState<number[][]>(aboard)

    const onChange = (e, row: number, column: number) => {
        const value = Number(e.target.value)

        if (Number.isInteger(value) && value > 0 && value <= 9
            || e.target.value == '') {
            setBoard(v => v.map((r, rIndex) => row == rIndex ?
                r.map((c, cIndex) => cIndex == column ? value : c)
                : r))
        }
    }

    useEffect(() => {
        console.log({ a: isValidBoard(board) })
        // solveBoard(board)
    }, [board])

    return (
        <div className={styles.sudoku}>
            <h1 className={styles.title}>Sudoku</h1>
            <SudokuGrid board={board} onChange={onChange} />
            <p className={styles.hint}>Preencha cada quadrado com números de 1 a 9.<br />Nenhum número pode repetir na coluna, linha ou no quadrado 3x3.</p>
            <button onClick={() => {
                const solutions = solveBoard(board, [])
                if (solutions.length > 0) {
                    setBoard(solutions[0])

                }

            }}>Resolver</button>
        </div>
    );
}


