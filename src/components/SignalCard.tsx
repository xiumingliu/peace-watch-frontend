import { Signal } from '@/types';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';

type Props = {
  signal: Signal;
  onSelect?: (signal: Signal) => void;
  isActive?: boolean;
};

const severityLabel: Record<Signal['severity'], string> = {
  1: 'Low',
  2: 'Guarded',
  3: 'Elevated',
  4: 'High',
  5: 'Severe'
};

export function SignalCard({ signal, onSelect, isActive }: Props) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(signal)}
      className={`card w-full text-left p-4 sm:p-5 transition hover:-translate-y-0.5 hover:shadow-lg border ${
        isActive ? 'border-danger-200 shadow-lg' : 'border-white/60'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{signal.location}</p>
          <h3 className="text-lg font-semibold text-slate-900 leading-snug">{signal.title}</h3>
        </div>
        <span className="badge bg-danger-50 text-danger-700 border border-danger-100">{severityLabel[signal.severity]}</span>
      </div>
      <p className="text-sm text-slate-700 mt-2 overflow-hidden">{signal.summary}</p>
      <div className="flex items-center gap-3 mt-4 text-xs text-slate-600">
        <div className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-danger-500" />
          <span>{signal.peopleAffected.toLocaleString()} affected</span>
        </div>
        <span className="h-1 w-16 rounded-full bg-slate-200">
          <span className="block h-1 rounded-full bg-danger-500" style={{ width: `${Math.min(100, Math.round(signal.impactScore * 100))}%` }} />
        </span>
        <span>impact</span>
        <ArrowUpRightIcon className="h-4 w-4 text-slate-400 ml-auto" />
      </div>
      <div className="flex flex-wrap gap-2 mt-3">
        {signal.tags.map((tag) => (
          <span key={tag} className="badge bg-slate-100 text-slate-700">
            {tag}
          </span>
        ))}
      </div>
    </button>
  );
}
