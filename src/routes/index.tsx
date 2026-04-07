import { useState } from 'react';
import { Header } from '@/components/Header';
import { InputPanel } from '@/components/InputPanel';
import { CenterPanel } from '@/components/CenterPanel';
import { OutputPanel } from '@/components/OutputPanel';
import { DecisionTrace } from '@/components/DecisionTrace';
import { KPIMetrics } from '@/components/KPIMetrics';
import { useCaseQuery } from '@/hooks/useCaseQuery';
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })


function App() {
 const [selectedCase, setSelectedCase] = useState('CASE-001');
  const { data, isLoading } = useCaseQuery(selectedCase);

  if (isLoading || !data) {
    return <div className="flex items-center justify-center h-screen text-textMued font-mono text-sm">INITIALIZING SYSTEM...</div>;
  }

  return (
    <div className="min-h-screen bg-bg text-text p-4 md:p-6 flex flex-col gap-4  mx-auto">
      <Header selectedCase={selectedCase} onChange={setSelectedCase} />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 flex-1">
        <div className="md:col-span-3 h-full min-h-[280px]">
          <InputPanel data={data} />
        </div>
        <div className="md:col-span-5 h-full min-h-[280px]">
          <CenterPanel data={data} />
        </div>
        <div className="md:col-span-4 h-full min-h-[280px]">
          <OutputPanel data={data} />
        </div>
      </div>

      <DecisionTrace data={data} />
      <KPIMetrics />
    </div>
  );
};