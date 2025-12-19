
import React, { useEffect } from 'react';
import { useTetris } from './hooks/useTetris';
import TetrisBoard from './components/TetrisBoard';
import NextPiece from './components/NextPiece';
import Stats from './components/Stats';
import AIAdvisor from './components/AIAdvisor';

const App: React.FC = () => {
  const { 
    gameState, 
    movePiece, 
    handleRotate, 
    hardDrop, 
    togglePause, 
    resetGame 
  } = useTetris();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState.gameOver) return;

      switch (e.key) {
        case 'ArrowLeft':
          movePiece({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          movePiece({ x: 1, y: 0 });
          break;
        case 'ArrowDown':
          movePiece({ x: 0, y: 1 });
          break;
        case 'ArrowUp':
          handleRotate();
          break;
        case ' ':
          hardDrop();
          break;
        case 'p':
        case 'P':
          togglePause();
          break;
        case 'r':
        case 'R':
          resetGame();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState.gameOver, movePiece, handleRotate, hardDrop, togglePause, resetGame]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8 bg-[#020617] text-slate-100 overflow-y-auto">
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900 via-transparent to-transparent"></div>
        <div className="grid grid-cols-12 gap-4 h-full w-full">
            {Array.from({ length: 48 }).map((_, i) => (
                <div key={i} className="border-[0.5px] border-blue-500/20 h-24"></div>
            ))}
        </div>
      </div>

      <main className="relative z-10 flex flex-col lg:flex-row gap-8 items-start max-w-6xl w-full">
        <div className="flex flex-col gap-4 w-full lg:w-48 order-2 lg:order-1">
          <Stats label="等级" value={gameState.level} color="text-yellow-400" />
          <Stats label="消行" value={gameState.lines} color="text-green-400" />
          <Stats label="得分" value={gameState.score} color="text-cyan-400" />
          
          <div className="hidden lg:flex flex-col gap-2 mt-4 text-[10px] text-slate-500 font-orbitron uppercase">
            <p>方向键：移动/旋转</p>
            <p>空格：快速下落</p>
            <p>P：暂停游戏</p>
            <p>R：重置游戏</p>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center order-1 lg:order-2 w-full">
          <header className="text-center mb-6">
            <h1 className="text-4xl md:text-5xl font-orbitron font-bold tracking-[0.2em] bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600 mb-2">
              俄罗斯方块 PRO
            </h1>
            <p className="text-slate-500 font-orbitron text-[10px] tracking-widest uppercase">由 GEMINI 3 提供战略增强</p>
          </header>

          <TetrisBoard gameState={gameState} />

          <div className="flex gap-4 mt-8 w-full justify-center">
            <button 
              onClick={togglePause}
              className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-slate-100 font-orbitron rounded-full text-sm border border-slate-700 transition-all active:scale-95"
            >
              {gameState.paused ? '继续' : '暂停'}
            </button>
            <button 
              onClick={resetGame}
              className="px-6 py-2 bg-red-900/20 hover:bg-red-900/40 text-red-400 font-orbitron rounded-full text-sm border border-red-900/50 transition-all active:scale-95"
            >
              重置
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full lg:w-64 order-3">
          <NextPiece piece={gameState.nextPiece} />
          <AIAdvisor gameState={gameState} />
          
          <div className="bg-slate-900/80 border border-slate-700 rounded-lg p-4 w-full hidden md:block">
            <h3 className="text-[10px] font-orbitron text-slate-500 mb-2 uppercase">系统日志</h3>
            <div className="text-[10px] text-slate-400 font-mono">
              <p>{'>'} 引擎已启动...</p>
              <p>{'>'} 当前难度: {gameState.level > 5 ? '资深玩家' : '标准模式'}</p>
              <p>{'>'} Gemini 3 同步: 正常</p>
            </div>
          </div>
        </div>
      </main>

      <div className="fixed bottom-4 left-4 right-4 flex lg:hidden justify-between items-center z-50 pointer-events-none">
          <div className="grid grid-cols-3 gap-2 pointer-events-auto">
              <div />
              <button onTouchStart={() => handleRotate()} className="w-12 h-12 bg-slate-800/80 rounded-full flex items-center justify-center border border-slate-700 active:bg-blue-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
              </button>
              <div />
              <button onTouchStart={() => movePiece({x: -1, y: 0})} className="w-12 h-12 bg-slate-800/80 rounded-full flex items-center justify-center border border-slate-700 active:bg-blue-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
              </button>
              <button onTouchStart={() => movePiece({x: 0, y: 1})} className="w-12 h-12 bg-slate-800/80 rounded-full flex items-center justify-center border border-slate-700 active:bg-blue-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>
              <button onTouchStart={() => movePiece({x: 1, y: 0})} className="w-12 h-12 bg-slate-800/80 rounded-full flex items-center justify-center border border-slate-700 active:bg-blue-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </button>
          </div>
          <button onTouchStart={() => hardDrop()} className="w-16 h-16 bg-blue-600/80 rounded-full flex items-center justify-center border border-blue-400 active:bg-blue-400 pointer-events-auto shadow-lg shadow-blue-500/20">
             <span className="font-orbitron font-bold text-xs">下落</span>
          </button>
      </div>
    </div>
  );
};

export default App;
