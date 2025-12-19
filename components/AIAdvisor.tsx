
import React, { useState, useEffect } from 'react';
import { getAIAdvice } from '../services/geminiService';
import { GameState, AIRating } from '../types';

interface AIAdvisorProps {
  gameState: GameState;
}

const AIAdvisor: React.FC<AIAdvisorProps> = ({ gameState }) => {
  const [advice, setAdvice] = useState<AIRating | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchAdvice = async () => {
    if (gameState.gameOver || gameState.paused || !gameState.activePiece) return;
    setLoading(true);
    const result = await getAIAdvice(
      gameState.grid,
      gameState.activePiece.type,
      gameState.nextPiece.type,
      gameState.score
    );
    setAdvice(result);
    setLoading(false);
  };

  useEffect(() => {
    const interval = setInterval(() => {
        if (!loading) fetchAdvice();
    }, 20000);
    
    return () => clearInterval(interval);
  }, [gameState.score, gameState.lines]);

  return (
    <div className="bg-slate-900/80 border border-slate-700 rounded-lg p-4 w-full transition-all duration-300">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs font-orbitron text-purple-400 tracking-tighter uppercase flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
          Gemini 战略顾问
        </h3>
        <button 
          onClick={fetchAdvice}
          disabled={loading}
          className="text-[10px] bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 px-2 py-1 rounded transition-colors disabled:opacity-50"
        >
          {loading ? '思考中...' : '刷新建议'}
        </button>
      </div>

      <div className="space-y-2">
        <div className="text-[11px] text-slate-400">
          <span className="text-purple-300 font-bold">建议操作:</span> {advice?.move || '等待扫描数据...'}
        </div>
        <div className="text-[11px] italic text-slate-300 leading-relaxed border-l-2 border-purple-500/50 pl-2">
          "{advice?.advice || '正在分析当前的方块序列。'}"
        </div>
      </div>
    </div>
  );
};

export default AIAdvisor;
