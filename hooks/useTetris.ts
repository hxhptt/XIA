
import { useState, useEffect, useCallback, useRef } from 'react';
import { COLS, ROWS, TETROMINOS, getRandomTetromino, INITIAL_DROP_TIME, MIN_DROP_TIME } from '../constants';
import { GameState, Position, ActivePiece, Tetromino } from '../types';
import { soundManager } from '../utils/soundManager';

const createEmptyGrid = () => Array.from({ length: ROWS }, () => Array(COLS).fill(null));

export const useTetris = () => {
  const [gameState, setGameState] = useState<GameState>({
    grid: createEmptyGrid(),
    activePiece: null,
    nextPiece: getRandomTetromino(),
    score: 0,
    level: 1,
    lines: 0,
    gameOver: false,
    paused: false,
  });

  const dropTimeRef = useRef<number>(INITIAL_DROP_TIME);
  const timerRef = useRef<number | null>(null);

  const spawnPiece = useCallback(() => {
    setGameState(prev => {
      const piece = prev.nextPiece;
      const nextPiece = getRandomTetromino();
      
      const activePiece: ActivePiece = {
        ...piece,
        position: { x: Math.floor(COLS / 2) - Math.floor(piece.shape[0].length / 2), y: 0 }
      };

      if (checkCollision(activePiece, { x: 0, y: 0 }, prev.grid)) {
        soundManager.playGameOver();
        return { ...prev, gameOver: true };
      }

      soundManager.playSpawn();
      return { ...prev, activePiece, nextPiece };
    });
  }, []);

  const checkCollision = (piece: ActivePiece, offset: Position, grid: (string | null)[][]) => {
    for (let y = 0; y < piece.shape.length; y++) {
      for (let x = 0; x < piece.shape[y].length; x++) {
        if (piece.shape[y][x] !== 0) {
          const newX = piece.position.x + x + offset.x;
          const newY = piece.position.y + y + offset.y;
          
          if (
            newX < 0 || 
            newX >= COLS || 
            newY >= ROWS ||
            (newY >= 0 && grid[newY][newX])
          ) {
            return true;
          }
        }
      }
    }
    return false;
  };

  const rotate = (shape: number[][]) => {
    const newShape = shape[0].map((_, index) => shape.map(col => col[index]).reverse());
    return newShape;
  };

  const clearLines = (grid: (string | null)[][]) => {
    let linesCleared = 0;
    const newGrid = grid.filter(row => {
      const isFull = row.every(cell => cell !== null);
      if (isFull) linesCleared++;
      return !isFull;
    });

    if (linesCleared > 0) {
      soundManager.playClear();
    }

    while (newGrid.length < ROWS) {
      newGrid.unshift(Array(COLS).fill(null));
    }

    return { newGrid, linesCleared };
  };

  const lockPiece = useCallback(() => {
    setGameState(prev => {
      if (!prev.activePiece) return prev;

      const newGrid = prev.grid.map(row => [...row]);
      prev.activePiece.shape.forEach((row, y) => {
        row.forEach((value, x) => {
          if (value !== 0) {
            const gridY = prev.activePiece!.position.y + y;
            const gridX = prev.activePiece!.position.x + x;
            if (gridY >= 0) {
              newGrid[gridY][gridX] = prev.activePiece!.color;
            }
          }
        });
      });

      const { newGrid: finalGrid, linesCleared } = clearLines(newGrid);
      const newScore = prev.score + (linesCleared * 100 * prev.level);
      const newLines = prev.lines + linesCleared;
      const newLevel = Math.floor(newLines / 10) + 1;
      
      dropTimeRef.current = Math.max(MIN_DROP_TIME, INITIAL_DROP_TIME - (newLevel - 1) * 100);

      return {
        ...prev,
        grid: finalGrid,
        score: newScore,
        lines: newLines,
        level: newLevel,
        activePiece: null,
      };
    });
    spawnPiece();
  }, [spawnPiece]);

  const movePiece = useCallback((offset: Position) => {
    setGameState(prev => {
      if (!prev.activePiece || prev.paused || prev.gameOver) return prev;
      if (!checkCollision(prev.activePiece, offset, prev.grid)) {
        if (offset.x !== 0) soundManager.playMove();
        return {
          ...prev,
          activePiece: {
            ...prev.activePiece,
            position: {
              x: prev.activePiece.position.x + offset.x,
              y: prev.activePiece.position.y + offset.y,
            }
          }
        };
      } else if (offset.y > 0) {
        lockPiece();
      }
      return prev;
    });
  }, [lockPiece]);

  const handleRotate = useCallback(() => {
    setGameState(prev => {
      if (!prev.activePiece || prev.paused || prev.gameOver) return prev;
      const rotatedShape = rotate(prev.activePiece.shape);
      const clonedPiece = { ...prev.activePiece, shape: rotatedShape };
      
      if (!checkCollision(clonedPiece, { x: 0, y: 0 }, prev.grid)) {
        soundManager.playRotate();
        return { ...prev, activePiece: clonedPiece };
      }
      return prev;
    });
  }, []);

  const drop = useCallback(() => {
    movePiece({ x: 0, y: 1 });
  }, [movePiece]);

  const hardDrop = useCallback(() => {
    setGameState(prev => {
      if (!prev.activePiece || prev.paused || prev.gameOver) return prev;
      let offset = 0;
      while (!checkCollision(prev.activePiece, { x: 0, y: offset + 1 }, prev.grid)) {
        offset++;
      }
      
      soundManager.playDrop();

      const newGrid = prev.grid.map(row => [...row]);
      prev.activePiece.shape.forEach((row, y) => {
        row.forEach((value, x) => {
          if (value !== 0) {
            const gridY = prev.activePiece!.position.y + y + offset;
            const gridX = prev.activePiece!.position.x + x;
            if (gridY >= 0) {
              newGrid[gridY][gridX] = prev.activePiece!.color;
            }
          }
        });
      });

      const { newGrid: finalGrid, linesCleared } = clearLines(newGrid);
      const newScore = prev.score + (linesCleared * 100 * prev.level) + (offset * 2);
      const newLines = prev.lines + linesCleared;
      const newLevel = Math.floor(newLines / 10) + 1;

      return {
        ...prev,
        grid: finalGrid,
        score: newScore,
        lines: newLines,
        level: newLevel,
        activePiece: null,
      };
    });
    spawnPiece();
  }, [spawnPiece]);

  useEffect(() => {
    if (!gameState.activePiece && !gameState.gameOver && !gameState.paused) {
      spawnPiece();
    }
  }, [gameState.activePiece, gameState.gameOver, gameState.paused, spawnPiece]);

  useEffect(() => {
    if (gameState.paused || gameState.gameOver) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = window.setInterval(drop, dropTimeRef.current);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [drop, gameState.paused, gameState.gameOver, gameState.level]);

  const togglePause = () => setGameState(prev => ({ ...prev, paused: !prev.paused }));
  
  const resetGame = () => {
    dropTimeRef.current = INITIAL_DROP_TIME;
    setGameState({
      grid: createEmptyGrid(),
      activePiece: null,
      nextPiece: getRandomTetromino(),
      score: 0,
      level: 1,
      lines: 0,
      gameOver: false,
      paused: false,
    });
  };

  return {
    gameState,
    movePiece,
    handleRotate,
    hardDrop,
    togglePause,
    resetGame,
  };
};
