'use client';

import React from 'react';
import Link from 'next/link';
import { Bot, MessageCircle, Mail } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

const COLUMNS = [
  {
    title: 'Shop',
    links: [
      { name: 'Vector X1', href: '/shop/vector-x1-cyber-scout' },
      { name: 'Eilik', href: '/shop/eilik-emotion-bot' },
      { name: 'Deskimon Duo', href: '/shop/deskimon-duo-bundle' },
      { name: 'Order now', href: '/order' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { name: 'Features', href: '/features' },
      { name: 'About', href: '/about' },
      { name: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Help',
    links: [
      { name: 'Shipping & returns', href: '/shipping-return-policy' },
      { name: 'Privacy', href: '/privacy-policy' },
    ],
  },
];

export default function Footer() {
  const { theme, mounted } = useTheme();
  const isLight = mounted && theme === 'light';

  return (
    <footer className="relative mt-10 overflow-hidden">
      {/* Gradient hairline */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-5">
          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <span className={`font-extrabold text-lg ${isLight ? 'text-slate-900' : 'text-white'}`}>
                Zovion
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"> Tech</span>
              </span>
            </Link>
            <p className={`text-sm max-w-xs leading-relaxed ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
              Tiny desk robots with big personalities. Delivered across Bangladesh, cash on delivery.
            </p>
            <div className="flex gap-2">
              <a
                href="https://wa.me/8801904482088?text=Hi%20Zovion%20Tech!%20I%20have%20an%20order%20question."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className={`h-10 w-10 flex items-center justify-center rounded-full border transition-colors ${
                  isLight
                    ? 'border-slate-200 text-slate-600 hover:text-emerald-600 hover:border-emerald-300'
                    : 'border-white/10 text-slate-300 hover:text-emerald-400 hover:border-emerald-400/50'
                }`}
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="mailto:support@zoviontech.com"
                aria-label="Email"
                className={`h-10 w-10 flex items-center justify-center rounded-full border transition-colors ${
                  isLight
                    ? 'border-slate-200 text-slate-600 hover:text-cyan-700 hover:border-cyan-300'
                    : 'border-white/10 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/50'
                }`}
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4
                className={`text-xs font-bold uppercase tracking-[0.2em] mb-4 ${
                  isLight ? 'text-slate-900' : 'text-slate-200'
                }`}
              >
                {col.title}
              </h4>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className={`transition-colors ${
                        isLight ? 'text-slate-500 hover:text-cyan-700' : 'text-slate-400 hover:text-cyan-300'
                      }`}
                    >
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className={`mt-12 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-xs ${
            isLight ? 'border-slate-200 text-slate-500' : 'border-white/5 text-slate-500'
          }`}
        >
          <p>© 2026 Zovion Tech. All rights reserved.</p>
          <p>WhatsApp: 01904482088</p>
        </div>
      </div>
    </footer>
  );
}
