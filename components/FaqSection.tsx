'use client';

import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { FAQS } from '@/data/faqs';

export default function FaqSection() {
  const { theme, mounted } = useTheme();
  const isLight = mounted && theme === 'light';
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
      {/* Header */}
      <div className="mb-10 text-center">
        <span
          className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em] ring-1 ${
            isLight ? 'bg-indigo-50 text-indigo-700 ring-indigo-200' : 'bg-indigo-400/10 text-indigo-300 ring-indigo-400/30'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
          FAQ
        </span>
        <h2
          className={`mt-4 text-4xl sm:text-5xl font-black tracking-tight lowercase ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}
        >
          questions,{' '}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent animate-gradient-shift">
            answered
          </span>
        </h2>
      </div>

      {/* Accordion */}
      <div className="space-y-3">
        {FAQS.map((faq, i) => {
          const isOpen = open === i;
          const panelId = `faq-panel-${i}`;
          const buttonId = `faq-button-${i}`;
          return (
            <div
              key={faq.question}
              className={`rounded-2xl ring-1 transition-colors ${
                isLight
                  ? `bg-white ${isOpen ? 'ring-indigo-300 shadow-lg shadow-indigo-500/10' : 'ring-slate-200'}`
                  : `bg-white/[0.03] ${isOpen ? 'ring-indigo-400/40' : 'ring-white/10'}`
              }`}
            >
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className={`flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left text-base sm:text-lg font-bold ${
                    isLight ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  {faq.question}
                  <Plus
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-45 text-indigo-500' : isLight ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  />
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <p
                    className={`px-5 pb-5 sm:px-6 text-sm sm:text-base leading-relaxed ${
                      isLight ? 'text-slate-600' : 'text-slate-400'
                    }`}
                  >
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
