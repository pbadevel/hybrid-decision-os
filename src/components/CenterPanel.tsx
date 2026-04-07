import React from 'react';
import type { DecisionCase } from '@/types';

const statusColor = (dec: string) => {
  if (dec.includes('REJECT') || dec.includes('SHUTDOWN')) return 'text-danger';
  if (dec.includes('APPROVE')) return 'text-success';
  if (dec.includes('IGNORE') || dec.includes('MANUAL')) return 'text-warning';
  return 'text-text';
};

const statusBg = (dec: string) => {
  if (dec.includes('REJECT') || dec.includes('SHUTDOWN')) return 'bg-danger/10 border-danger/30';
  if (dec.includes('APPROVE')) return 'bg-success/10 border-success/30';
  if (dec.includes('IGNORE') || dec.includes('MANUAL')) return 'bg-warning/10 border-warning/30';
  return 'bg-panel border-border';
};

export const CenterPanel: React.FC<{ data: DecisionCase }> = ({ data }) => (
  <div className="glass-panel rounded-lg p-5 h-full flex flex-col gap-4 animate-slide-in">
    <div className={`rounded-lg p-4 border ${statusBg(data.engine_decision)} transition-all duration-500`}>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2 h-2 rounded-full bg-info animate-pulse-glow" />
        <h3 className="text-[10px] text-info font-bold uppercase tracking-widest">The Engine</h3>
      </div>
      <div className="flex justify-between items-center mb-2">
        <span className={`text-lg font-bold ${statusColor(data.engine_decision)}`}>{data.engine_decision}</span>
        <span className="text-[10px] text-textMuted font-mono bg-panel px-2 py-1 rounded">{data.engine_latency_ms}ms</span>
      </div>
      <p className="text-xs text-textMuted mb-3">{data.engine_reason}</p>
      <div className="w-full bg-[#1a1a24] h-1.5 rounded-full overflow-hidden">
        <div className="bg-gradient-to-r from-info to-info/50 h-full rounded-full animate-pulse" style={{ width: '100%' }} />
      </div>
    </div>

    <div className={`rounded-lg p-4 border ${statusBg(data.ai_decision)} transition-all duration-500`}>
      <div className="flex items-center gap-2 mb-3">
        <div className="flex gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-warning animate-pulse" />
          <span className="w-1.5 h-1.5 rounded-full bg-warning animate-pulse delay-100" />
          <span className="w-1.5 h-1.5 rounded-full bg-warning animate-pulse delay-200" />
        </div>
        <h3 className="text-[10px] text-warning font-bold uppercase tracking-widest">The AI</h3>
      </div>
      <div className="flex justify-between items-center mb-2">
        <span className={`text-lg font-bold ${statusColor(data.ai_decision)}`}>{data.ai_decision}</span>
        <span className="text-[10px] text-textMuted font-mono bg-panel px-2 py-1 rounded">{data.ai_latency_ms}ms</span>
      </div>
      <p className="text-xs text-textMuted mb-3">{data.ai_reason}</p>
      <span className="inline-flex items-center gap-1.5 text-[10px] px-2 py-1 bg-warning/10 text-warning rounded border border-warning/20">
        <span className="w-1 h-1 rounded-full bg-warning animate-pulse" />
        INFERENCE
      </span>
    </div>

    <div className="flex-1 flex flex-col items-center justify-center border border-dashed border-purple/30 rounded-lg p-4 bg-purple/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple/10 via-transparent to-info/10" />
      <div className="relative z-10 text-center">
        <span className="text-[10px] text-purple font-bold uppercase tracking-widest mb-2 block">Arbitrator Node</span>
        <div className="flex justify-center gap-2 mb-2">
          <span className="w-2 h-2 bg-purple rounded-full animate-ping" />
          <span className="w-2 h-2 bg-purple rounded-full animate-ping delay-100" />
          <span className="w-2 h-2 bg-purple rounded-full animate-ping delay-200" />
        </div>
        {data.conflict ? (
          <div className="flex items-center justify-center gap-2 text-[10px] text-danger font-mono tracking-wide bg-danger/10 px-3 py-1.5 rounded border border-danger/20">
            <span className="w-1.5 h-1.5 rounded-full bg-danger animate-pulse" />
            CONFLICT DETECTED
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2 text-[10px] text-success font-mono tracking-wide bg-success/10 px-3 py-1.5 rounded border border-success/20">
            <span className="w-1.5 h-1.5 rounded-full bg-success" />
            ALIGNMENT VERIFIED
          </div>
        )}
      </div>
    </div>
  </div>
);