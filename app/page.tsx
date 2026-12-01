'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Truck, ShieldCheck, RotateCcw, MessageCircle } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import InteractiveHeroRobot from '@/components/InteractiveHeroRobot';
import ProductSpotlight from '@/components/ProductSpotlight';
import RobotHighlights from '@/components/RobotHighlights';
import TypewriterWords from '@/components/TypewriterWords';
import Reveal from '@/components/Reveal';
import { useTheme } from '@/context/ThemeContext';

const HERO_WORDS = ['companion', 'gaming buddy', 'tiny pet', 'focus coach'];

const TRUST = [
  { icon: Truck, label: '2–4 day delivery' },
  { icon: ShieldCheck, label: 'Cash on delivery' },
  { icon: RotateCcw, label: '7-day replacement' },
];

export default function HomePage() {
  const { theme, mounted } = useTheme();
  const isLight = mounted && theme === 'light';
  const featured = PRODUCTS[0];

  return (
    <div className="space-y-24 sm:space-y-32 pb-24 overflow-hidden">
      {/* HERO */}
      <section className="relative pt-10 lg:pt-16">
        {/* Drifting glow blobs */}
        <div
          aria-hidden="true"
          className={`animate-blob absolute top-0 left-1/4 h-[420px] w-[420px] rounded-full blur-[120px] pointer-events-none ${
            isLight ? 'bg-cyan-300/30' : 'bg-cyan-500/20'
          }`}
        />
        <div
          aria-hidden="true"
          className={`animate-blob absolute top-24 right-0 h-[360px] w-[360px] rounded-full blur-[120px] pointer-events-none [animation-delay:-6s] ${
            isLight ? 'bg-blue-300/30' : 'bg-blue-600/20'
          }`}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
            {/* Copy */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-7">
              <p
                className={`animate-rise-in inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold ${
                  isLight
                    ? 'border-cyan-200 bg-cyan-50 text-cyan-700'
                    : 'border-cyan-400/20 bg-cyan-400/5 text-cyan-300'
                }`}
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Now delivering across Bangladesh
              </p>

              <h1
                className={`animate-rise-in text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-[0.9] ${
                  isLight ? 'text-slate-900' : 'text-white'
                }`}
                style={{ animationDelay: '80ms' }}
              >
                Zumi{' '}
                <span className="relative inline-block">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 blur-2xl opacity-50 bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600"
                  />
                  <span className="relative bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 bg-clip-text text-transparent animate-gradient-shift">
                    1.0
                  </span>
                </span>
              </h1>

              <p
                className={`animate-rise-in text-2xl sm:text-3xl font-semibold ${
                  isLight ? 'text-slate-700' : 'text-slate-200'
                }`}
                style={{ animationDelay: '160ms' }}
              >
                Your desk&apos;s new{' '}
                <TypewriterWords
                  words={HERO_WORDS}
                  className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
                />
              </p>

              <p
                className={`animate-rise-in text-base sm:text-lg max-w-lg mx-auto lg:mx-0 leading-relaxed ${
                  isLight ? 'text-slate-600' : 'text-slate-400'
                }`}
                style={{ animationDelay: '240ms' }}
              >
                A tiny robot that lives on your desk, shows its feelings on an OLED face and keeps you
                company while you work.
              </p>

              {/* CTAs */}
              <div
                className="animate-rise-in flex flex-wrap items-center justify-center lg:justify-start gap-3"
                style={{ animationDelay: '320ms' }}
              >
                <Link
                  href={`/order?quickBuy=${featured.id}&qty=1`}
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-cyan-500/30 transition-all hover:-translate-y-0.5 hover:shadow-cyan-500/50"
                >
                  Order now
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/features"
                  className={`inline-flex items-center gap-2 rounded-full border px-7 py-3.5 text-sm font-bold transition-colors ${
                    isLight
                      ? 'border-slate-300 text-slate-800 hover:border-cyan-500 hover:text-cyan-700'
                      : 'border-white/15 text-white hover:border-cyan-400 hover:text-cyan-300'
                  }`}
                >
                  See what it can do
                </Link>
              </div>

              {/* Trust chips */}
              <ul
                className={`animate-rise-in flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2 text-xs font-semibold ${
                  isLight ? 'text-slate-500' : 'text-slate-400'
                }`}
                style={{ animationDelay: '400ms' }}
              >
                {TRUST.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-1.5">
                    <Icon className={`h-4 w-4 ${isLight ? 'text-cyan-600' : 'text-cyan-400'}`} />
                    {label}
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive robot */}
            <div className="lg:col-span-5 flex flex-col items-center animate-rise-in" style={{ animationDelay: '200ms' }}>
              <InteractiveHeroRobot />
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT SPOTLIGHT */}
      <Reveal>
        <ProductSpotlight product={featured} />
      </Reveal>

      {/* FEATURE HIGHLIGHTS */}
      <Reveal>
        <RobotHighlights />
      </Reveal>

      {/* CLOSING CTA */}
      <Reveal>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-[#060a14] px-6 py-16 sm:px-16 sm:py-20 text-center ring-1 ring-white/10">
            <div
              aria-hidden="true"
              className="animate-blob absolute -top-24 left-1/2 h-72 w-[80%] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/40 via-sky-500/30 to-blue-600/40 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.2)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
            />
            <div className="relative">
              <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-50">
                Ready to meet{' '}
                <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">Zumi</span>?
              </h2>
              <p className="mx-auto mt-5 max-w-md text-base sm:text-lg text-slate-300/90">
                Order today, pay when it arrives. Questions? We reply fast on WhatsApp.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Link
                  href={`/order?quickBuy=${featured.id}&qty=1`}
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-slate-900 shadow-xl transition-all hover:-translate-y-0.5 hover:shadow-cyan-400/40"
                >
                  Order now
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href="https://wa.me/8801904482088?text=Hi%20Zovion%20Tech!%20I%20have%20a%20question%20about%20Zumi."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-sm font-bold text-slate-50 transition-colors hover:border-emerald-400 hover:text-emerald-300"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp us
                </a>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
