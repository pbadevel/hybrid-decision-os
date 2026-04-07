import React from 'react';


export const KPIMetrics: React.FC = () => {
  const metrics = [
    { label: 'LATENCY', val: 'ENG: 12ms | AI: 1450ms', color: 'text-text', icon: '⚡' },
    { label: 'CRITICAL FAILURES PREVENTED', val: '1,248', color: 'text-danger', icon: '🛡️' },
    { label: 'COMPLIANCE SCORE', val: 'ENG: 100% | AI: 99.6%', color: 'text-success', icon: '✓' },
    { label: 'LATENCY ADVANTAGE', val: '98.2% Faster vs Pure AI', color: 'text-info', icon: '◷' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-slide-in">
      {metrics.map((kpi, i) => (
        <div key={i} className="glass-panel rounded-lg p-4 hover:border-info/30 transition-all duration-300 group">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">{kpi.icon}</span>
            <div className="text-[10px] text-textMuted uppercase tracking-wider font-mono">{kpi.label}</div>
          </div>
          <div className={`text-base font-bold ${kpi.color} group-hover:scale-105 transition-transform origin-left`}>
            {kpi.val}
          </div>
          <div className="mt-2 h-0.5 bg-gradient-to-r from-transparent via-current to-transparent opacity-0 group-hover:opacity-30 transition-opacity" style={{ color: kpi.color === 'text-text' ? '#e4e4e7' : kpi.color === 'text-danger' ? '#ef4444' : kpi.color === 'text-success' ? '#22c55e' : '#3b82f6' }} />
        </div>
      ))}
    </div>
  );
};