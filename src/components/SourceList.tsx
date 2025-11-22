import { Signal } from '@/types';
import { LinkIcon } from '@heroicons/react/24/outline';

interface Props {
  signal: Signal;
}

export function SourceList({ signal }: Props) {
  return (
    <div className="card p-4 sm:p-5">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Sources</p>
          <h3 className="text-lg font-semibold text-slate-900">{signal.sources.length} references</h3>
        </div>
        <span className="badge bg-slate-100 text-slate-700">Updated {signal.updated}</span>
      </div>
      <div className="space-y-4">
        {signal.sources.map((source, idx) => (
          <div key={source.name + idx} className="p-3 rounded-xl border border-slate-100 bg-white/80">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">{source.name}</p>
                <p className="text-xs text-slate-500">{source.time}</p>
              </div>
              {source.url && (
                <a
                  href={source.url}
                  className="text-xs inline-flex items-center gap-1 text-slate-700 hover:text-slate-900"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open <LinkIcon className="h-4 w-4" />
                </a>
              )}
            </div>
            <p className="text-sm text-slate-700 mt-2">{source.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
