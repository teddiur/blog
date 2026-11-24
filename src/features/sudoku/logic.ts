const SIZE = 9;

const dontHaveDuplicate = (coll: number[]): boolean => {
    const arr = coll.filter(v => Number.isInteger(v));
    return new Set(arr).size === arr.length;
}

const cleanRows = (board: number[][]): boolean => {
    return board.every(row => dontHaveDuplicate(row))
}

const getColumn = (board: number[][], columnNumber: number): number[] => {
    return board.map(row => row[columnNumber])
}

const cleanColumns = (board: number[][]): boolean => {
    return board.every((_, index) => dontHaveDuplicate(getColumn(board, index)))
}

const cleanQuadrants = (board: number[][]): boolean => {
    return true
}

export const isValidBoard = (board: number[][]): boolean => {
    return cleanColumns(board) &&
        cleanRows(board)
        && cleanQuadrants(board)
}