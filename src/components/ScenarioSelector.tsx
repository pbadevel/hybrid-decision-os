import React from 'react';
import { CASES } from '@/data/cases';

interface Props {
  selected: string;
  onChange: (id: string) => void;
}

export const ScenarioSelector: React.FC<Props> = ({ selected, onChange }) => {
  const currentCase = CASES.find(c => c.id === selected);

  return (
    <div className="flex flex-col gap-2 p-3">
      <label className="text-[10px] text-textMuted uppercase tracking-wider font-mono">
        Select Scenario
      </label>
      <div className="relative">
        <select
          value={selected}
          onChange={(e) => onChange(e.target.value)}
          className="appearance-none w-full bg-panel border border-border text-text text-sm rounded-lg px-4 py-2.5 pr-10 focus:outline-none focus:border-info focus:ring-1 focus:ring-info/20 transition-all cursor-pointer hover:border-textMuted/50"
        >
          {CASES.map(c => (
            <option key={c.id} value={c.id} className="bg-bg text-text">
              {c.id} — {c.scenario}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-textMuted">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      
      {currentCase && (
        <div className="flex items-center gap-2 text-[10px] font-mono">
          <span className={`w-1.5 h-1.5 rounded-full ${currentCase.conflict ? 'bg-danger animate-pulse' : 'bg-success'}`} />
          <span className={currentCase.conflict ? 'text-danger' : 'text-success'}>
            {currentCase.conflict ? 'CONFLICT DETECTED' : 'ALIGNMENT VERIFIED'}
          </span>
          <span className="text-textMuted/50">|</span>
          <span className="text-textMuted">{currentCase.engine_latency_ms}ms / {currentCase.ai_latency_ms}ms</span>
        </div>
      )}
    </div>
  );
};