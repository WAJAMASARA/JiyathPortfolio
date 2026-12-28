/**
 * Pure TypeScript 3x3 sliding tile puzzle utilities.
 * Shared between client UI and server-side verification routes.
 *
 * State representation: array of length 9 containing numbers 0..8,
 * where 0 is the empty slot and the solved goal state is [1,2,3,4,5,6,7,8,0].
 */

export const PUZZLE_SIZE = 3;
export const TILE_COUNT = PUZZLE_SIZE * PUZZLE_SIZE;
export const SOLVED_STATE: readonly number[] = [1, 2, 3, 4, 5, 6, 7, 8, 0];

export function isValidBoard(board: unknown): board is number[] {
  if (!Array.isArray(board) || board.length !== TILE_COUNT) return false;
  const seen = new Set<number>();
  for (const cell of board) {
    if (typeof cell !== "number" || !Number.isInteger(cell)) return false;
    if (cell < 0 || cell >= TILE_COUNT || seen.has(cell)) return false;
    seen.add(cell);
  }
  return seen.size === TILE_COUNT;
}

export function isSolved(board: readonly number[]): boolean {
  if (board.length !== TILE_COUNT) return false;
  for (let i = 0; i < TILE_COUNT; i++) {
    if (board[i] !== SOLVED_STATE[i]) return false;
  }
  return true;
}

export function getNeighbors(emptyIndex: number): number[] {
  const row = Math.floor(emptyIndex / PUZZLE_SIZE);
  const col = emptyIndex % PUZZLE_SIZE;
  const neighbors: number[] = [];
  if (row > 0) neighbors.push(emptyIndex - PUZZLE_SIZE);
  if (row < PUZZLE_SIZE - 1) neighbors.push(emptyIndex + PUZZLE_SIZE);
  if (col > 0) neighbors.push(emptyIndex - 1);
  if (col < PUZZLE_SIZE - 1) neighbors.push(emptyIndex + 1);
  return neighbors;
}

export function applyMove(board: readonly number[], tileIndex: number): number[] | null {
  if (tileIndex < 0 || tileIndex >= TILE_COUNT) return null;
  const emptyIndex = board.indexOf(0);
  if (emptyIndex === -1) return null;
  const neighbors = getNeighbors(emptyIndex);
  if (!neighbors.includes(tileIndex)) return null;

  const next = [...board];
  next[emptyIndex] = next[tileIndex];
  next[tileIndex] = 0;
  return next;
}

/**
 * Generates a guaranteed solvable, fast-to-solve (roughly 15–30 seconds)
 * 3x3 board by taking `steps` random valid moves backwards from the solved state.
 */
export function generateSolvableBoard(steps = 10): number[] {
  const board = [...SOLVED_STATE];
  let prevEmpty = -1;

  for (let step = 0; step < steps; step++) {
    const emptyIndex = board.indexOf(0);
    const candidates = getNeighbors(emptyIndex).filter((idx) => idx !== prevEmpty);
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    prevEmpty = emptyIndex;
    board[emptyIndex] = board[pick];
    board[pick] = 0;
  }

  // Ensure the player always has something meaningful to solve
  if (isSolved(board)) {
    return generateSolvableBoard(steps);
  }
  return board;
}

/**
 * Replays an array of clicked tile indices against an initial board
 * and confirms every move is legal and reaches SOLVED_STATE.
 */
export function verifyMoveSequence(
  initialBoard: readonly number[],
  moves: unknown,
  maxMoves = 250
): boolean {
  if (!isValidBoard(initialBoard) || !Array.isArray(moves)) return false;
  if (moves.length === 0 || moves.length > maxMoves) return false;

  let current = [...initialBoard];
  for (const move of moves) {
    if (typeof move !== "number" || !Number.isInteger(move)) return false;
    const next = applyMove(current, move);
    if (!next) return false;
    current = next;
  }

  return isSolved(current);
}
