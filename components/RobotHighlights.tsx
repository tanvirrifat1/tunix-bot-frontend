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
        className="pointer-events-none absolute left-1/2 top-24 -z-10 h-80 w-[70%] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl"
      />

      {/* Header */}
      <div className="mb-12 text-center">
        <span
          className={`text-[11px] font-bold uppercase tracking-[0.25em] ${
            isLight ? 'text-cyan-700' : 'text-cyan-400'
          }`}
        >
          Small bot, big personality
        </span>
        <h2
          className={`mt-3 text-4xl sm:text-5xl font-black tracking-tight lowercase ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}
        >
          what your desk buddy{' '}
          <span className="bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 bg-clip-text text-transparent animate-gradient-shift">
            can do
          </span>
        </h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
        {HIGHLIGHTS.map((h) => (
          <article key={h.slug} className="group">
            {/* Photo card */}
            <div
              className={`relative aspect-[4/5] overflow-hidden rounded-3xl ring-1 transition-all duration-500 group-hover:-translate-y-1.5 ${
                isLight
                  ? 'bg-slate-100 ring-slate-200 shadow-md group-hover:shadow-2xl group-hover:shadow-cyan-500/20 group-hover:ring-cyan-400/70'
                  : 'bg-slate-900 ring-slate-800 group-hover:shadow-[0_20px_60px_-15px_rgba(34,211,238,0.35)] group-hover:ring-cyan-400/60'
              }`}
            >
              <PhotoTile images={h.images} title={h.title} />

              {/* Bottom fade for legibility */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020617]/80 via-[#020617]/10 to-transparent" />

              {/* Mini OLED screen readout */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 transition-transform duration-500 group-hover:scale-110">
                <OledScreen kind={h.screen} />
              </div>
            </div>

            {/* Copy */}
            <h3
              className={`mt-5 text-2xl sm:text-[1.7rem] font-black tracking-tight lowercase leading-tight transition-colors ${
                isLight ? 'text-slate-900 group-hover:text-cyan-700' : 'text-white group-hover:text-cyan-400'
              }`}
            >
              {h.title}
            </h3>
            <p className={`mt-2 text-sm leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
              {h.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
