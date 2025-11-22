'use client';

import { FormEvent, useState } from 'react';
import { ChatMessage } from '@/types';
import { PaperAirplaneIcon, SparklesIcon } from '@heroicons/react/24/solid';

interface Props {
  history: ChatMessage[];
}

export function ChatPanel({ history }: Props) {
  const [message, setMessage] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage('');
  };

  return (
    <div className="card h-full flex flex-col shadow-elevated">
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Analyst chat</p>
          <p className="text-sm text-slate-700">Ask about signals, risks, and recommended actions</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="badge bg-brand-light text-brand-dark border border-brand-light/50">Live</span>
          <SparklesIcon className="h-5 w-5 text-danger-500" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        {history.map((message) => (
          <div key={message.id} className="flex flex-col gap-1">
            <div className="text-xs uppercase tracking-[0.15em] text-slate-500">{message.role}</div>
            <div
              className={`rounded-2xl px-3 py-2 text-sm leading-relaxed border ${
                message.role === 'assistant'
                  ? 'bg-slate-900 text-white border-slate-800'
                  : 'bg-white text-slate-800 border-slate-100'
              }`}
            >
              {message.content}
            </div>
            <span className="text-[11px] text-slate-500">{message.timestamp}</span>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="p-3 border-t border-slate-100">
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-full px-3 py-2 shadow-inner">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 text-sm text-slate-800 placeholder:text-slate-400 bg-transparent border-none focus:outline-none"
            placeholder="Ask about trends, exposure, or response options"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-slate-900 text-white disabled:opacity-40"
            disabled={!message.trim()}
          >
            <PaperAirplaneIcon className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
