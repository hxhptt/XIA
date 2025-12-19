
import React from 'react';
import { GameState } from '../types';
import { COLS, ROWS } from '../constants';

interface TetrisBoardProps {
  gameState: GameState;
}

const TetrisBoard: React.FC<TetrisBoardProps> = ({ gameState }) => {
  const { grid, activePiece } = gameState;

  const renderGrid = () => {
    const displayGrid = grid.map(row => [...row]);

    if (activePiece) {
      activePiece.shape.forEach((row, y) => {
        row.forEach((value, x) => {
          if (value !== 0) {
            const gridY = activePiece.position.y + y;
            const gridX = activePiece.position.x + x;
            if (gridY >= 0 && gridY < ROWS && gridX >= 0 && gridX < COLS) {
              displayGrid[gridY][gridX] = activePiece.color;
            }
          }
        });
      });
    }

    return displayGrid.map((row, y) => (
      row.map((cell, x) => (
        <div
          key={`${y}-${x}`}
          className={`w-full aspect-square border-[1px] border-slate-800 transition-colors duration-100 ${
            cell ? `${cell} rounded-sm` : 'bg-slate-900/50'
          }`}
        />
      ))
    ));
  };

  return (
    <div className="relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
      
      <div className="relative bg-slate-950 border-2 border-slate-800 rounded-lg overflow-hidden shadow-2xl">
        <div 
          className="grid grid-cols-10 gap-[1px] w-[300px] md:w-[350px]"
          style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}
        >
          {renderGrid()}
        </div>

        {(gameState.gameOver || gameState.paused) && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-20">
            {gameState.gameOver ? (
              <div className="text-center animate-bounce">
                <h2 className="text-4xl font-orbitron font-bold text-red-500 mb-4 tracking-widest">游戏结束</h2>
                <p className="text-slate-300 font-medium">最终得分: {gameState.score}</p>
              </div>
            ) : (
              <h2 className="text-4xl font-orbitron font-bold text-blue-400 tracking-widest">暂停中</h2>
            )}
          </div>
        )}

        <div className="scanline"></div>
      </div>
    </div>
  );
};

export default TetrisBoard;
