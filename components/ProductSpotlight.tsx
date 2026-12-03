'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, Star, Wallet } from 'lucide-react';
import { useStockModal } from '@/context/StockModalContext';
import { useGetAllProductsQuery } from '@/redux/api/productApi';

const SECTION_CLASS =
  'relative isolate scroll-mt-24 overflow-hidden bg-gradient-to-br from-[#e6f5f8] via-[#eaf1fb] to-[#dfe8fa] dark:from-[#071a2b] dark:via-[#0b2140] dark:to-[#1b1550] dark:border-y dark:border-white/5 py-16 sm:py-24';

/**
 * Full-width, bold-colour band that spotlights a single robot:
 * photo on the left, oversized name + key buying info on the right.
 * Shows the first product from GET /product/get-all.
 */
export default function ProductSpotlight() {
  const { openStockModal } = useStockModal();
  const { data, isLoading, isError, refetch } = useGetAllProductsQuery({ page: 1, limit: 1 });
  const product = data?.data?.[0];

  if (isLoading) {
    return (
      <section id="robots" className={SECTION_CLASS} aria-busy="true">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center animate-pulse">
          <div className="aspect-[4/3] w-full rounded-3xl bg-slate-900/10 dark:bg-white/15" />
          <div className="space-y-5">
            <div className="h-3 w-40 rounded bg-slate-900/10 dark:bg-white/25" />
            <div className="h-16 w-3/4 rounded-xl bg-slate-900/10 dark:bg-white/25" />
            <div className="h-4 w-full rounded bg-slate-900/10 dark:bg-white/20" />
            <div className="h-4 w-5/6 rounded bg-slate-900/10 dark:bg-white/20" />
            <div className="h-4 w-2/3 rounded bg-slate-900/10 dark:bg-white/20" />
            <div className="h-12 w-64 rounded-full bg-slate-900/10 dark:bg-white/25" />
          </div>
        </div>
      </section>
    );
  }

  if (isError || !product) {
    return (
      <section id="robots" className={SECTION_CLASS}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-800 dark:text-slate-50">
          <p className="text-lg font-semibold">
            {isError ? "Couldn't load products right now." : 'No products available yet.'}
          </p>
          {isError && (
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-5 rounded-full border-2 border-slate-800 dark:border-white/80 px-6 py-3 text-sm font-bold transition hover:bg-slate-800 hover:text-slate-50 dark:hover:bg-white dark:hover:text-slate-900"
            >
              Try again
            </button>
          )}
        </div>
      </section>
    );
  }

  const isOutOfStock = !product.inStock || product.stockCount <= 0;
  const coverImage = product.image?.[0];
  const shortName = product.name.split(' ').slice(0, 2).join(' ');

  const discount =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  const perks = [
    { icon: Wallet, label: 'Cash on delivery' },
  ];

  const primaryBtn =
    'group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-bold shadow-lg transition-all hover:-translate-y-0.5 ' +
    'bg-[#020617] text-slate-50 hover:shadow-blue-900/30 ' +
    'dark:bg-gradient-to-r dark:from-cyan-400 dark:to-blue-500 dark:text-slate-950 dark:shadow-cyan-500/30 dark:hover:shadow-cyan-400/50';

  return (
    <section id="robots" className={SECTION_CLASS}>
      {/* Grid texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 [background-image:linear-gradient(rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.06)_1px,transparent_1px)] dark:[background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
      />
      {/* Drifting glow blobs */}
      <div
        aria-hidden="true"
        className="animate-blob absolute -top-32 -left-32 -z-10 h-[26rem] w-[26rem] rounded-full bg-cyan-300/40 dark:bg-cyan-500/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-blob absolute -bottom-40 -right-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-violet-300/40 dark:bg-violet-600/30 blur-3xl [animation-delay:-7s]"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400/20 dark:bg-blue-600/20 blur-3xl"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Photo with glowing gradient frame */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="animate-pulse-glow absolute -inset-4 rounded-[2.25rem] bg-gradient-to-tr from-cyan-400/40 via-blue-500/30 to-violet-500/40 blur-2xl"
          />
          <Link
            href={`/shop/${product._id}`}
            className="group relative block rounded-[1.9rem] bg-gradient-to-tr from-cyan-400 via-blue-500 to-violet-500 animate-gradient-shift p-[2px] shadow-2xl shadow-blue-900/20 dark:shadow-blue-950/60"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.8rem] bg-slate-200 dark:bg-[#020617]">
              {coverImage && (
                <Image
                  src={coverImage}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              )}
              {/* Glass sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/10"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-slate-900 shadow backdrop-blur">
                  <Sparkles className="h-3 w-3 text-cyan-600" />
                  {product.badge}
                </span>
              )}
              {discount && (
                <span className="absolute top-4 right-4 rounded-full bg-rose-500 px-3 py-1 text-[11px] font-black text-slate-50 shadow-lg shadow-rose-500/40">
                  -{discount}%
                </span>
              )}
            </div>
          </Link>

          {/* Floating rating chip */}
          {product.rating != null && (
            <div className="animate-float absolute -top-5 -left-3 sm:-left-6 flex items-center gap-2 rounded-2xl border border-slate-900/10 dark:border-white/10 bg-[#fbfaf6]/90 dark:bg-[#0b1224]/85 px-3.5 py-2.5 shadow-xl backdrop-blur-md [animation-delay:-2s]">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="text-sm font-black text-slate-900 dark:text-slate-50">{product.rating}</span>
              {product.reviewCount != null && (
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">({product.reviewCount})</span>
              )}
            </div>
          )}
        </div>

        {/* Copy */}
        <div className="text-slate-900 dark:text-slate-50">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-600/20 dark:border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em] text-cyan-700 dark:text-cyan-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500" />
            </span>
            Spotlight{product.category ? ` · ${product.category}` : ''}
          </span>

          <h2 className="mt-5 pb-2 text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[0.95] lowercase bg-gradient-to-r from-slate-900 via-blue-700 to-violet-700 dark:from-white dark:via-cyan-200 dark:to-violet-300 bg-clip-text text-transparent animate-gradient-shift">
            {shortName}
          </h2>

          <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            {product.tagline}.
          </p>

          {/* Price */}
          <div className="mt-6 flex items-end gap-3">
            <span className="text-4xl sm:text-5xl font-black tracking-tight bg-gradient-to-r from-cyan-600 to-blue-700 dark:from-cyan-300 dark:to-blue-400 bg-clip-text text-transparent">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="pb-1.5 text-lg font-semibold line-through text-slate-400 dark:text-slate-500">
                ${product.originalPrice}
              </span>
            )}
          </div>

          {/* Perks */}
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {perks.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-slate-900/10 dark:border-white/10 bg-[#fbfaf6]/70 dark:bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 backdrop-blur"
              >
                <Icon className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-300" />
                {label}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {isOutOfStock ? (
              <button type="button" onClick={() => openStockModal()} className={primaryBtn}>
                <span className="relative z-10">Pre-order</span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                <span aria-hidden="true" className="spotlight-shine" />
              </button>
            ) : (
              <Link href={`/order?quickBuy=${product._id}&qty=1`} className={primaryBtn}>
                <span className="relative z-10">Order now</span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                <span aria-hidden="true" className="spotlight-shine" />
              </Link>
            )}

            <Link
              href={`/shop/${product._id}`}
              className="rounded-full border-2 border-slate-800 dark:border-white/30 px-6 py-3 text-sm font-bold text-slate-900 dark:text-slate-50 backdrop-blur transition hover:bg-slate-800 hover:text-slate-50 dark:hover:border-white dark:hover:bg-white dark:hover:text-slate-900"
            >
              See {shortName}
            </Link>
          </div>

          <p className="mt-5 flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span
              className={`h-2 w-2 rounded-full ${
                isOutOfStock ? 'bg-rose-400' : 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]'
              }`}
            />
            {isOutOfStock ? 'Out of stock, pre-order open' : 'In stock, ready to ship'}
          </p>
        </div>
      </div>
    </section>
  );
}
