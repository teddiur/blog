
import { isValidBoard } from './logic'
import { useEffect, useState } from 'react';

const initialRow = () => new Array(9).fill('')
const initialBoard = new Array(9).fill(initialRow())

export function Sudoku() {
    const [board, setBoard] = useState<number[][]>(initialBoard)

    const onChange = (e, row, column) => {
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
    }, [board])

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            {board.map((row, rowNumber) => {
                return <div key={rowNumber} style={{ display: 'flex', gap: '1rem', justifyContent: 'space-between', background: 'white' }}>
                    {row.map((cell, columnNumber) => {
                        return <input key={`${rowNumber}${columnNumber}`} value={cell} style={{ margin: 'auto', border: '0', padding: '1rem 0.5rem', width: '2rem' }} onChange={e => onChange(e, rowNumber, columnNumber)} />
                    })}
                </div>
            })}
        </div>
    );
}


