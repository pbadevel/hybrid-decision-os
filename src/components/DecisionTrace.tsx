import React from 'react';
import type { DecisionCase } from '@/types';

export const DecisionTrace: React.FC<{ data: DecisionCase }> = ({ data }) => (
  <div className="glass-panel rounded-lg p-5 animate-slide-in">
    <div className="flex items-center gap-2 mb-4">
      <div className="flex gap-1">
        <span className="w-1 h-4 bg-info rounded-full animate-pulse" />
        <span className="w-1 h-4 bg-info rounded-full animate-pulse delay-75" />
        <span className="w-1 h-4 bg-info rounded-full animate-pulse delay-150" />
      </div>
      <h3 className="text-[10px] font-semibold text-info uppercase tracking-widest font-mono">Decision Trace Log</h3>
    </div>
    
    <div className="font-mono text-[10px] space-y-2 text-textMuted">
      <div className="flex items-start gap-3 p-2 rounded bg-bg/30 border border-border/30 hover:border-info/30 transition-colors">
        <span className="text-info shrink-0">[SYS]</span>
        <span>Input received | ID: <span className="text-text">{data.id}</span></span>
      </div>
      
      <div className="flex items-start gap-3 p-2 rounded bg-bg/30 border border-border/30 hover:border-warning/30 transition-colors">
        <span className="text-warning shrink-0">[AI]</span>
        <span>Model inference complete | <span className="text-text">{data.ai_latency_ms}ms</span></span>
      </div>
      
      <div className="flex items-start gap-3 p-2 rounded bg-bg/30 border border-border/30 hover:border-info/30 transition-colors">
        <span className="text-info shrink-0">[ENG]</span>
        <span>Rule engine executed | <span className="text-text">{data.engine_latency_ms}ms</span> | <span className={data.engine_decision.includes('REJECT') ? 'text-danger' : 'text-success'}>{data.engine_decision}</span></span>
      </div>
      
      {data.conflict && (
        <div className="flex items-start gap-3 p-2 rounded bg-danger/5 border border-danger/20">
          <span className="text-danger shrink-0">[ARB]</span>
          <span>Conflict detected | Triggering arbitration protocol</span>
        </div>
      )}
      
      <div className="flex items-start gap-3 p-2 rounded bg-success/5 border border-success/20">
        <span className="text-success shrink-0">[FIN]</span>
        <span>Final decision locked | <span className="text-text font-semibold">{data.hybrid_result}</span> | Latency advantage: <span className="text-info">{data.latency_diff}</span></span>
      </div>
    </div>
  </div>
);