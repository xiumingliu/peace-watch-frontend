import { MagnifyingGlassIcon, BellIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export function Header() {
  return (
    <header className="flex items-center justify-between gap-4 py-6">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Peace Watch</p>
        <h1 className="text-2xl md:text-3xl font-semibold text-slate-900">Global Risk Signals</h1>
        <p className="text-sm text-slate-600">Live intelligence on conflicts, climate shocks, and humanitarian pressures.</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2 bg-white border border-slate-200 rounded-full px-3 py-2 shadow-sm">
          <MagnifyingGlassIcon className="h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search locations or tags"
            className="border-none focus:outline-none text-sm text-slate-700 placeholder:text-slate-400 bg-transparent"
          />
        </div>
        <button className="relative h-10 w-10 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center">
          <BellIcon className="h-5 w-5 text-slate-700" />
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-danger-500" />
        </button>
        <Link href="#" className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-full bg-slate-900 text-white text-sm font-medium shadow">
          Launch console
        </Link>
      </div>
    </header>
  );
}
