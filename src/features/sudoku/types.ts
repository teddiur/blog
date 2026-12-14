export type BoardElement = number | ''
export type Board = BoardElement[][]

export interface Grid {
    row: { start: number, end: number }
    column: { start: number, end: number }
}

export interface SolvedResult {
    board: Board
    solutions: Board[]
}