import React from 'react';
import type { DecisionCase } from '@/types';


export const InputPanel: React.FC<{ data: DecisionCase }> = ({ data }) => (
  <div className="glass-panel rounded-lg p-5 h-full flex flex-col relative overflow-hidden animate-slide-in">
    <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-info to-transparent animate-scanline" />
    
    <div className="flex items-center gap-2 mb-4">
      <div className="flex gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-info animate-pulse" />
        <span className="w-1.5 h-1.5 rounded-full bg-info animate-pulse delay-75" />
        <span className="w-1.5 h-1.5 rounded-full bg-info animate-pulse delay-150" />
      </div>
      <h2 className="text-xs font-semibold text-info uppercase tracking-widest">Input Stream</h2>
    </div>
    
    <div className="flex-1 font-mono text-xs text-textMuted bg-bg/50 p-4 rounded-lg border border-border/50 whitespace-pre-wrap overflow-auto relative">
      <div className="absolute inset-0 bg-gradient-to-b from-info/5 to-transparent pointer-events-none" />
      <div className="relative animate-data-stream">
        {data.input_data}
      </div>
    </div>
    
    <div className="mt-4 flex items-center gap-2 text-[10px] text-textMuted/50 uppercase font-mono">
      <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
      Raw Data Payload
    </div>
  </div>
);