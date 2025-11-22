'use client';

import { useState } from 'react';
import type { ComponentType, SVGProps } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Route } from 'next';
import {
  ChartBarIcon,
  ChevronDoubleLeftIcon,
  HomeModernIcon,
  QueueListIcon
} from '@heroicons/react/24/outline';

const routes: Array<{ href: Route; label: string; icon: ComponentType<SVGProps<SVGSVGElement>> }> = [
  { href: '/', label: 'Home', icon: HomeModernIcon },
  { href: '/events', label: 'Events', icon: QueueListIcon },
  { href: '/analytics', label: 'Analytics', icon: ChartBarIcon }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900">
      <nav
        className={`relative flex flex-col border-r border-slate-200 bg-white/90 backdrop-blur transition-[width] duration-200 ${
          collapsed ? 'w-20' : 'w-72'
        }`}
      >
        <div className="flex items-center justify-between px-4 py-6">
          <div className={`font-semibold tracking-[0.2em] text-xs uppercase text-slate-500 ${collapsed ? 'opacity-0' : 'opacity-100'}`}>
            Peace Watch
          </div>
          <button
            type="button"
            aria-label={collapsed ? 'Expand navigator' : 'Collapse navigator'}
            onClick={() => setCollapsed((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm hover:bg-slate-50"
          >
            <ChevronDoubleLeftIcon
              className={`h-5 w-5 transition-transform ${collapsed ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
        <div className="flex-1 space-y-2 px-3">
          {routes.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`group flex items-center gap-3 rounded-2xl border px-3 py-3 text-sm font-medium transition-all ${
                  active
                    ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                    : 'border-transparent bg-white/60 text-slate-600 hover:border-slate-200 hover:bg-white'
                }`}
                title={collapsed ? label : undefined}
              >
                <Icon className="h-5 w-5" />
                <span className={`${collapsed ? 'hidden' : 'block'}`}>{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
      <main className="flex-1 h-screen overflow-hidden bg-slate-50">
        <div className="h-full overflow-hidden px-6 py-6">{children}</div>
      </main>
    </div>
  );
}
