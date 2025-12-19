
export type TetrominoType = 'I' | 'J' | 'L' | 'O' | 'S' | 'T' | 'Z';

export interface Tetromino {
  shape: number[][];
  color: string;
  type: TetrominoType;
}

export interface Position {
  x: number;
  y: number;
}

export interface GameState {
  grid: (string | null)[][];
  activePiece: ActivePiece | null;
  nextPiece: Tetromino;
  score: number;
  level: number;
  lines: number;
  gameOver: boolean;
  paused: boolean;
}

export interface ActivePiece extends Tetromino {
  position: Position;
}

export interface AIRating {
  move: string;
  advice: string;
}
