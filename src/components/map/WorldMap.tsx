'use client';

import { useState } from 'react';
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps';

import { Signal } from '@/types';

const severityColor: Record<Signal['severity'], string> = {
  1: '#FBD5D8',
  2: '#F8A9B3',
  3: '#F07184',
  4: '#E63946',
  5: '#A41828'
};

const dotShadow = '0 8px 25px rgba(166, 24, 40, 0.25)';

type Props = {
  signals: Signal[];
  onSelect: (signal: Signal) => void;
  activeId?: string;
};

// Use hosted TopoJSON to avoid bundling issues with large world data files.
const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

const getRadius = (peopleAffected: number) => {
  const base = Math.log10(Math.max(peopleAffected, 1));
  return Math.min(18, Math.max(6, base * 4));
};

export function WorldMap({ signals, onSelect, activeId }: Props) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="relative h-full w-full card p-4 md:p-6 gradient-bg overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Global signals</p>
          <h2 className="text-xl md:text-2xl font-semibold text-slate-900">Watch map</h2>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-600">
          <span className="h-2 w-2 rounded-full bg-danger-400" />
          <span>severity</span>
          <span className="h-2 w-6 rounded-full bg-gradient-to-r from-danger-100 to-danger-700" />
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-danger-100 blur-3xl opacity-60" />
        <div className="absolute right-0 top-24 h-32 w-32 rounded-full bg-brand-light blur-3xl opacity-70" />
      </div>

      <ComposableMap projection="geoEqualEarth" className="w-full h-full">
        <ZoomableGroup zoom={1.1} minZoom={0.8} maxZoom={5} translateExtent={[[-1000, -500], [1000, 500]]}>
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#E8EEF7"
                  stroke="#CBD5E1"
                  strokeWidth={0.35}
                  style={{ default: { outline: 'none' }, hover: { outline: 'none' }, pressed: { outline: 'none' } }}
                />
              ))
            }
          </Geographies>

          {signals.map((signal) => {
            const radius = getRadius(signal.peopleAffected);
            const isActive = signal.id === activeId || signal.id === hoveredId;
            return (
              <Marker
                key={signal.id}
                coordinates={[signal.coords.lon, signal.coords.lat]}
                onMouseEnter={() => setHoveredId(signal.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onSelect(signal)}
              >
                <g className="cursor-pointer">
                  <circle r={radius} fill={`${severityColor[signal.severity]}cc`} stroke="white" strokeWidth={1.8} style={{ filter: dotShadow ? `drop-shadow(${dotShadow})` : undefined }} />
                  <circle r={radius / 2} fill={severityColor[signal.severity]} stroke="white" strokeWidth={1.2} />
                  {isActive && (
                    <circle r={radius + 4} fill="none" stroke={severityColor[signal.severity]} strokeWidth={2} className="animate-ping" />
                  )}
                </g>
              </Marker>
            );
          })}
        </ZoomableGroup>
      </ComposableMap>

      {hoveredId && (
        <div className="absolute left-6 bottom-6 w-80 max-w-full card p-4 shadow-lg border-slate-100">
          {(() => {
            const hovered = signals.find((s) => s.id === hoveredId);
            if (!hovered) return null;
            return (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Signal</p>
                    <p className="text-sm font-semibold text-slate-900">{hovered.title}</p>
                    <p className="text-xs text-slate-600">{hovered.location}</p>
                  </div>
                  <span className="badge bg-danger-50 text-danger-700 border border-danger-100">Level {hovered.severity}</span>
                </div>
                <p className="text-sm text-slate-700 overflow-hidden">{hovered.summary}</p>
                <div className="flex items-center gap-3 text-xs text-slate-600">
                  <span>{hovered.peopleAffected.toLocaleString()} affected</span>
                  <span className="h-1 w-16 rounded-full bg-slate-200">
                    <span
                      className="block h-1 rounded-full bg-danger-500"
                      style={{ width: `${Math.min(100, Math.round(hovered.impactScore * 100))}%` }}
                    />
                  </span>
                  <span>impact</span>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {hovered.tags.map((tag) => (
                    <span key={tag} className="badge bg-slate-100 text-slate-700">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}
