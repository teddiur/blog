import type { Board, BoardElement, Grid, PuzzleResult } from './types';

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
    const allNumbers = Array.from({ length: SIZE }, (_, i) => i + 1)
    const seenNumbers = new Set(getColumn(board, column)
        .concat(getRow(board, row))
        .concat(getGrid(board, getGridByCell(row, column))))
    return allNumbers.filter(e => !seenNumbers.has(e))
}



export const solveBoard = (board: Board, solutions: Board[]): Board[] => {
    if (solutions.length >= 2) {
        return solutions
    }

    const cell = getNextEmptyCell(board)

    if (cell === null) {
        if (isValidBoard(board)) {
            const copied = JSON.parse(JSON.stringify(board))
            solutions.push(copied)
        }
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

const getAllCells = (): number[][] => {
    const rows = Array.from({ length: SIZE }, (_, i) => i)
    const columns = Array.from({ length: SIZE }, (_, i) => i)
    return rows.map(row => columns.map(column => [row, column])).flat()
}

export const shuffleInitialBoard = (board: Board, totalFilled: number): Board => {
    const cells = shuffle(getAllCells())
    for (const [row, column] of cells.slice(0, totalFilled)) {
        const possibleValues = shuffle(getPossibleValues(board, row, column))
        board[row][column] = possibleValues[0]
    }

    return board
}

export const createSudokuPuzzleFromSolved = (board: Board, totalMissing: number): PuzzleResult => {
    let currentMissing = 0
    const allCells = shuffle(getAllCells())
    const solved = JSON.parse(JSON.stringify(board))
    while (currentMissing < totalMissing) {
        const cell = allCells.pop()
        if (!cell) break
        const [row, column] = cell
        const currentValue = board[row][column]
        board[row][column] = 0
        const solutions = solveBoard(JSON.parse(JSON.stringify(board)), [])

        if (solutions.length == 1) {
            currentMissing++
        } else {
            board[row][column] = currentValue
        }

    }

    return { solved, puzzle: board }
}

export const stringify = (board: Board): string => {
    return board.map(row => row.join("")).join("")
}