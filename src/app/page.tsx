'use client';

import { useState } from 'react';
import { WorldMap } from '@/components/map/WorldMap';
import { ChatPanel } from '@/components/ChatPanel';
import { chatHistory, signals } from '@/data/signals';
import { Signal } from '@/types';

export default function Home() {
  const [activeSignal, setActiveSignal] = useState<Signal>(signals[0]);

  return (
    <div className="flex h-[calc(100vh-3rem)] gap-6">
      <section className="flex flex-col flex-[1.618] h-full">
        <div className="flex items-center justify-between pb-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Global map</p>
            <h1 className="text-2xl font-semibold text-slate-900">Live risk signals</h1>
          </div>
          <span className="badge bg-slate-900 text-white border border-slate-900/10">World view</span>
        </div>
        <div className="flex-1 h-full">
          <WorldMap signals={signals} onSelect={setActiveSignal} activeId={activeSignal?.id} />
        </div>
      </section>
      <aside className="flex flex-col flex-1 h-full">
        <div className="flex items-center justify-between pb-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Analyst channel</p>
            <h2 className="text-lg font-semibold text-slate-900">Chat workspace</h2>
          </div>
        </div>
        <div className="flex-1 h-full">
          <ChatPanel history={chatHistory} />
        </div>
      </aside>
    </div>
  );
}
