import React from 'react';
import { ScenarioSelector } from './ScenarioSelector';

interface Props {
  selectedCase: string;
  onChange: (id: string) => void;
}

export const Header: React.FC<Props> = ({ selectedCase, onChange }) => (
  <header className="relative border-b border-border py-4 px-6 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-r from-info/5 via-purple/5 to-info/5 animate-pulse" />
    <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-3 h-3 bg-success rounded-full status-indicator" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-wider gradient-text uppercase">Hybrid Decision OS</h1>
          <p className="text-[11px] text-textMuted mt-0.5 font-mono tracking-wide">
            CONTROL PANEL • <span className="text-success">SYSTEM READY (ACTIVE)</span>
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <ScenarioSelector selected={selectedCase} onChange={onChange} />
      </div>
    </div>
  </header>
);