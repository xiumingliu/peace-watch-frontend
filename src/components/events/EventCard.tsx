'use client';

import { useState } from 'react';
import { Signal } from '@/types';
import { ChevronDownIcon, LinkIcon } from '@heroicons/react/24/outline';

interface Props {
  signal: Signal;
}

const severityTone: Record<Signal['severity'], string> = {
  1: 'text-emerald-600 bg-emerald-50 border-emerald-100',
  2: 'text-amber-600 bg-amber-50 border-amber-100',
  3: 'text-orange-600 bg-orange-50 border-orange-100',
  4: 'text-danger-600 bg-danger-50 border-danger-100',
  5: 'text-danger-700 bg-danger-100 border-danger-200'
};

export function EventCard({ signal }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-3xl border border-slate-100 bg-white/80 p-4 shadow-sm">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="flex w-full items-start gap-3 text-left"
      >
        <div className={`badge border ${severityTone[signal.severity]}`}>Level {signal.severity}</div>
        <div className="flex-1">
          <p className="text-sm uppercase tracking-[0.25em] text-slate-400">{signal.location}</p>
          <h3 className="text-xl font-semibold text-slate-900">{signal.title}</h3>
          <p className="text-sm text-slate-600">{signal.summary}</p>
          <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-500">
            <span>{signal.peopleAffected.toLocaleString()} affected</span>
            <span className="h-1 w-20 rounded-full bg-slate-200">
              <span
                className="block h-1 rounded-full bg-danger-500"
                style={{ width: `${Math.min(100, Math.round(signal.impactScore * 100))}%` }}
              />
            </span>
            <span>Impact confidence</span>
            {signal.tags.map((tag) => (
              <span key={tag} className="badge bg-slate-100 text-slate-700">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <ChevronDownIcon
          className={`h-5 w-5 text-slate-500 transition-transform ${expanded ? 'rotate-180' : ''}`}
        />
      </button>

      {expanded && (
        <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
          {signal.sources.map((source) => (
            <div key={source.name} className="rounded-2xl border border-slate-100 bg-white/90 p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{source.name}</p>
                  <p className="text-xs text-slate-500">{source.time}</p>
                </div>
                {source.url && (
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 hover:text-slate-900"
                  >
                    Open <LinkIcon className="h-4 w-4" />
                  </a>
                )}
              </div>
              <p className="mt-2 text-sm text-slate-600">{source.summary}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
