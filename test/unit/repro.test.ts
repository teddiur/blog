import { solveBoard } from '../../src/features/sudoku/logic'
import type { Board } from '../../src/features/sudoku/types'
import { assert, it } from 'vitest'

// Puzzle with 36 clues and exactly one solution, so the result is
// deterministic no matter which candidate order the shuffle picks.
const puzzle: Board = [
  [0, 2, 0, 4, 0, 6, 7, 0, 9],
  [0, 8, 9, 0, 0, 3, 4, 0, 0],
  [0, 5, 0, 7, 0, 9, 0, 2, 0],
  [3, 0, 0, 0, 7, 5, 0, 0, 0],
  [0, 9, 0, 0, 4, 8, 0, 0, 0],
  [0, 0, 4, 3, 0, 2, 0, 6, 0],
  [0, 3, 2, 5, 9, 0, 6, 7, 0],
  [0, 4, 0, 0, 0, 1, 0, 9, 5],
  [0, 1, 0, 8, 6, 0, 0, 0, 0]
]
const expectedSolution: Board = [
  [1, 2, 3, 4, 5, 6, 7, 8, 9],
  [7, 8, 9, 1, 2, 3, 4, 5, 6],
  [4, 5, 6, 7, 8, 9, 1, 2, 3],
  [3, 6, 8, 9, 7, 5, 2, 1, 4],
  [2, 9, 1, 6, 4, 8, 5, 3, 7],
  [5, 7, 4, 3, 1, 2, 9, 6, 8],
  [8, 3, 2, 5, 9, 4, 6, 7, 1],
  [6, 4, 7, 2, 3, 1, 8, 9, 5],
  [9, 1, 5, 8, 6, 7, 3, 4, 2]
]

it('solves the cyclic board', () => {
  const res = solveBoard(JSON.parse(JSON.stringify(puzzle)), [])
  assert.strictEqual(res.length, 1)
  assert.deepEqual(res[0], expectedSolution)
}, 120_000)
