import React from 'react';
import type { DecisionCase } from '@/types';

export const OutputPanel: React.FC<{ data: DecisionCase }> = ({ data }) => {
  const getTheme = () => {
    if (data.hybrid_result.includes('REJECT') || data.hybrid_result.includes('SHUTDOWN') || data.hybrid_result.includes('ALARM')) 
      return { 
        text: 'text-danger', 
        border: 'border-danger', 
        bg: 'bg-gradient-to-br from-danger/20 to-danger/5',
        glow: 'shadow-danger/20'
      };
    if (data.hybrid_result.includes('APPROVE') || data.hybrid_result.includes('DISCOUNT')) 
      return { 
        text: 'text-success', 
        border: 'border-success', 
        bg: 'bg-gradient-to-br from-success/20 to-success/5',
        glow: 'shadow-success/20'
      };
    return { 
      text: 'text-warning', 
      border: 'border-warning', 
      bg: 'bg-gradient-to-br from-warning/20 to-warning/5',
      glow: 'shadow-warning/20'
    };
  };

  const theme = getTheme();

  return (
    <div className="glass-panel rounded-lg p-5 h-full flex flex-col animate-slide-in">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 rounded-full bg-purple animate-pulse-glow" />
        <h2 className="text-xs font-semibold text-purple uppercase tracking-widest">Hybrid Output</h2>
      </div>
      
      <div className={`flex-1 border-2 ${theme.border} ${theme.bg} rounded-xl p-6 flex flex-col justify-center items-center text-center mb-4 shadow-lg ${theme.glow} transition-all duration-500`}>
        <span className={`text-3xl font-bold tracking-tight ${theme.text} mb-3 animate-slide-in`}>
          {data.hybrid_result}
        </span>
        {data.conflict ? (
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase bg-panel/80 px-3 py-1.5 rounded-lg text-danger border border-danger/30 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-danger animate-pulse" />
            AI FAILURE PREVENTED
          </div>
        ) : (
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase bg-panel/80 px-3 py-1.5 rounded-lg text-success border border-success/30 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-success" />
            NO CONFLICT
          </div>
        )}
      </div>
      
      <div className="text-xs text-textMuted bg-panel/50 p-3 rounded-lg border border-border/50">
        <span className="text-textMuted/60 uppercase block mb-2 font-mono text-[10px] tracking-wider">Resolution Logic</span>
        <p className="leading-relaxed">{data.resolution}</p>
      </div>
    </div>
  );
};