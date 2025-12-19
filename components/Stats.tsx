
import React from 'react';

interface StatsProps {
  label: string;
  value: number | string;
  color?: string;
}

const Stats: React.FC<StatsProps> = ({ label, value, color = "text-cyan-400" }) => {
  return (
    <div className="bg-slate-900/80 border border-slate-700 rounded-lg p-4 w-full">
      <h3 className="text-xs font-orbitron text-slate-400 mb-1 tracking-tighter uppercase">{label}</h3>
      <p className={`text-2xl font-orbitron font-bold ${color} tabular-nums`}>
        {typeof value === 'number' ? value.toLocaleString() : value}
      </p>
    </div>
  );
};

export default Stats;
