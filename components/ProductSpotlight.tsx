'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStockModal } from '@/context/StockModalContext';
import { useGetAllProductsQuery } from '@/redux/api/productApi';

const SECTION_CLASS =
  'relative isolate scroll-mt-24 overflow-hidden bg-gradient-to-br from-cyan-500 via-sky-600 to-blue-700 py-16 sm:py-24';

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
          <div className="aspect-[4/3] w-full rounded-3xl bg-white/15" />
          <div className="space-y-5">
            <div className="h-3 w-40 rounded bg-white/25" />
            <div className="h-16 w-3/4 rounded-xl bg-white/25" />
            <div className="h-4 w-full rounded bg-white/20" />
            <div className="h-4 w-5/6 rounded bg-white/20" />
            <div className="h-4 w-2/3 rounded bg-white/20" />
            <div className="h-12 w-64 rounded-full bg-white/25" />
          </div>
        </div>
      </section>
    );
  }

  if (isError || !product) {
    return (
      <section id="robots" className={SECTION_CLASS}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-50">
          <p className="text-lg font-semibold">
            {isError ? "Couldn't load products right now." : 'No products available yet.'}
          </p>
          {isError && (
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-5 rounded-full border-2 border-white/80 px-6 py-3 text-sm font-bold transition hover:bg-white hover:text-slate-900"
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

  return (
    <section id="robots" className={SECTION_CLASS}>
      {/* Dotted texture + soft glow, matching the hero backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.25)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -top-32 -left-32 -z-10 h-96 w-96 rounded-full bg-cyan-300/30 blur-3xl"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        {/* Photo */}
        <Link
          href={`/shop/${product._id}`}
          className="group relative block aspect-[4/3] w-full overflow-hidden rounded-3xl bg-[#020617]/40 ring-1 ring-white/20 shadow-2xl shadow-blue-950/40"
        >
          {coverImage && (
            <Image
              src={coverImage}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
          )}
          {product.badge && (
            <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-slate-900 shadow">
              {product.badge}
            </span>
          )}
        </Link>

        {/* Copy */}
        <div className="text-slate-50">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-cyan-100">
            Spotlight{product.category ? ` · ${product.category}` : ''}
          </span>

          <h2 className="mt-3 text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[0.95] lowercase">
            {shortName}
          </h2>

          <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-sky-50/90">
            {product.tagline}. Just ${product.price}
            {product.originalPrice && (
              <>
                {' '}
                <span className="line-through text-sky-100/60">${product.originalPrice}</span>
              </>
            )}
            , cash on delivery. Delivery takes 2 to 4 business days, and it&apos;s free on
            orders of $150 or more.
            {product.rating != null && product.reviewCount != null && (
              <> Rated {product.rating}/5 by {product.reviewCount} desk owners.</>
            )}{' '}
            Backed by a 7-day replacement guarantee.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {isOutOfStock ? (
              <button
                type="button"
                onClick={() => openStockModal()}
                className="rounded-full bg-[#020617] px-7 py-3.5 text-sm font-bold text-slate-50 shadow-lg transition hover:bg-[#0b1224] hover:-translate-y-0.5"
              >
                Pre-order
              </button>
            ) : (
              <Link
                href={`/order?quickBuy=${product._id}&qty=1`}
                className="rounded-full bg-[#020617] px-7 py-3.5 text-sm font-bold text-slate-50 shadow-lg transition hover:bg-[#0b1224] hover:-translate-y-0.5"
              >
                Order now
              </Link>
            )}

            <span className="flex items-center gap-2 text-xs font-semibold text-slate-50">
              <span
                className={`h-2 w-2 rounded-full ${
                  isOutOfStock ? 'bg-rose-400' : 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]'
                }`}
              />
              {isOutOfStock ? 'Out of stock, pre-order open' : 'In stock, cash on delivery'}
            </span>

            <Link
              href={`/shop/${product._id}`}
              className="rounded-full border-2 border-white/80 px-6 py-3 text-sm font-bold text-slate-50 transition hover:bg-white hover:text-slate-900"
            >
              See {shortName}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
