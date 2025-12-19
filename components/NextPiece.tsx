
import React from 'react';
import { Tetromino } from '../types';

interface NextPieceProps {
  piece: Tetromino;
}

const NextPiece: React.FC<NextPieceProps> = ({ piece }) => {
  return (
    <div className="bg-slate-900/80 border border-slate-700 rounded-lg p-4 w-full">
      <h3 className="text-xs font-orbitron text-slate-400 mb-4 tracking-tighter uppercase">下个方块</h3>
      <div className="flex items-center justify-center min-h-[100px]">
        <div 
          className="grid gap-[2px]"
          style={{ 
            gridTemplateColumns: `repeat(${piece.shape[0].length}, 1fr)`,
          }}
        >
          {piece.shape.map((row, y) => (
            row.map((cell, x) => (
              <div
                key={`${y}-${x}`}
                className={`w-6 h-6 rounded-sm ${
                  cell ? piece.color : 'bg-transparent'
                }`}
              />
            ))
          ))}
        </div>
      </div>
    </div>
  );
};

export default NextPiece;
