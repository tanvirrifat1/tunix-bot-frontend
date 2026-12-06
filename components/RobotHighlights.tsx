'use client';

import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { HIGHLIGHTS } from '@/data/highlights';
import { OledScreen, PhotoTile } from '@/components/HighlightVisuals';

export default function RobotHighlights() {
  const { theme, mounted } = useTheme();
  const isLight = mounted && theme === 'light';

  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 -z-10 h-80 w-[70%] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl"
      />

      {/* Header */}
      <div className="mb-12 text-center">
        <span
          className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em] ring-1 ${
            isLight ? 'bg-indigo-50 text-indigo-700 ring-indigo-200' : 'bg-indigo-400/10 text-indigo-300 ring-indigo-400/30'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
          Small bot, big personality
        </span>
        <h2
          className={`mt-4 text-4xl sm:text-5xl font-black tracking-tight lowercase ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}
        >
          what your desk buddy{' '}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent animate-gradient-shift">
            can do
          </span>
        </h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {HIGHLIGHTS.map((h, i) => (
          <article
            key={h.slug}
            className={`group relative aspect-[4/5] overflow-hidden rounded-[2rem] ring-1 transition-all duration-500 hover:-translate-y-2 ${
              isLight
                ? 'bg-slate-100 ring-slate-200 shadow-lg hover:shadow-2xl hover:shadow-indigo-500/25 hover:ring-indigo-400/70'
                : 'bg-slate-900 ring-white/10 hover:shadow-[0_25px_70px_-15px_rgba(129,140,248,0.45)] hover:ring-indigo-400/60'
            }`}
          >
            <PhotoTile images={h.images} title={h.title} />

            {/* Dark fade so the text always reads */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05040d] via-[#05040d]/30 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

            {/* Top row: index + OLED readout */}
            <div className="absolute inset-x-4 top-4 flex items-start justify-between">
              <span className="rounded-full bg-black/40 px-3 py-1 font-mono text-xs font-bold tracking-widest text-white/80 ring-1 ring-white/15 backdrop-blur-md">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="origin-top-right transition-transform duration-500 group-hover:scale-110">
                <OledScreen kind={h.screen} />
              </div>
            </div>

            {/* Glass caption */}
            <div className="absolute inset-x-3 bottom-3 rounded-3xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur-xl transition-all duration-500 group-hover:bg-white/15 group-hover:ring-indigo-300/40">
              <h3 className="text-2xl font-black lowercase leading-tight tracking-tight text-white">
                {h.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200/90">{h.text}</p>
              <span className="mt-4 block h-0.5 w-10 rounded-full bg-gradient-to-r from-indigo-400 to-violet-500 transition-all duration-500 group-hover:w-24" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
