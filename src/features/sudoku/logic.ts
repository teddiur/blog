import type { Board, BoardElement, Grid, SolvedResult } from './types';

const SIZE = 9;
const limits = [{ start: 0, end: 2 }, { start: 3, end: 5 }, { start: 6, end: 8 }]
const grids = limits.map(row => limits.map(column => ({ column, row }))).flat()

const shuffle = <T>(array: T[]): T[] => {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array
}

const dontHaveDuplicate = (coll: BoardElement[]): boolean => {
    const arr = coll.filter(v => v !== '' && v !== 0);
    return new Set(arr).size === arr.length;
}

const cleanRows = (board: Board): boolean => {
    return board.every(row => dontHaveDuplicate(row))
}

const getGridByCell = (row: number, column: number): Grid => {
    const rowLimit = limits.find(({ start, end }) => row >= start && row <= end)
    const columnLimit = limits.find(({ start, end }) => column >= start && column <= end)

    if (!rowLimit || !columnLimit) {
        throw new Error(`Cell (${row}, ${column}) is out of bounds for a 9x9 board`)
    }

    return { row: rowLimit, column: columnLimit }
}

const getColumn = (board: Board, columnNumber: number): BoardElement[] => {
    return board.map(row => row[columnNumber])
}

const getRow = (board: Board, rowNumber: number): BoardElement[] => {
    return board[rowNumber].slice()
}

const cleanColumns = (board: Board): boolean => {
    return board.every((_, index) => dontHaveDuplicate(getColumn(board, index)))
}

const getGrid = (board: Board, grid: Grid): BoardElement[] => {
    const numbers: BoardElement[] = []
    for (let rowNumber = grid.row.start; rowNumber <= grid.row.end; rowNumber++) {
        const row = board[rowNumber];
        for (let columnNumber = grid.column.start; columnNumber <= grid.column.end; columnNumber++) {
            const element = row[columnNumber]
            numbers.push(element)
        }
    }
    return numbers
}


const cleanGrids = (board: Board): boolean => {
    return grids.every(grid => dontHaveDuplicate(getGrid(board, grid)))
}

export const isValidBoard = (board: Board): boolean => {
    return cleanColumns(board) &&
        cleanRows(board)
        && cleanGrids(board)
}

const getNextEmptyCell = (board: Board): number[] | null => {
    if (!board) return null

    for (let rowNumber = 0; rowNumber < board.length; rowNumber++) {
        for (let columnNumber = 0; columnNumber < board[0].length; columnNumber++) {
            const cell = board[rowNumber][columnNumber] as BoardElement;

            if (cell === 0 || cell === '') {
                return [rowNumber, columnNumber]
            }
        }

    }
    return null
}

const getPossibleValues = (board: Board, row: number, column: number): number[] => {
    const allNumbers = Array.from({ length: 9 }, (_, i) => i + 1)
    const seenNumbers = new Set(getColumn(board, column)
        .concat(getRow(board, row))
        .concat(getGrid(board, getGridByCell(row, column))))
    // console.log({ row, column, seenNumbers })
    return allNumbers.filter(e => !seenNumbers.has(e))
}

let tries = 0

export const solveBoard = (board: Board, solutions: Board[]): Board[] => {
    if (solutions.length >= 10) {
        return solutions
    }

    const cell = getNextEmptyCell(board)
    if (cell === null) {
        const copied = board.map(row => row.slice())
        solutions.push(copied)
        console.log({ tries, solutions })
        // return a copy — the caller will keep backtracking and erase this board
        return solutions

    }
    const [row, column] = cell

    const possibleValues = getPossibleValues(board, row, column)
    let totalSolutions = solutions

    for (const element of shuffle(possibleValues)) {
        board[row][column] = element

        solveBoard(board, totalSolutions)

        board[row][column] = 0 // backtrack so the next candidate starts clean
    }

    return solutions
}