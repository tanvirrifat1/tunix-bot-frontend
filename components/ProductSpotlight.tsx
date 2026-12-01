'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { RobotProduct } from '@/lib/types';
import { useStockModal } from '@/context/StockModalContext';

interface ProductSpotlightProps {
  product: RobotProduct;
}

/**
 * Full-width, bold-colour band that spotlights a single robot:
 * photo on the left, oversized name + key buying info on the right.
 */
export default function ProductSpotlight({ product }: ProductSpotlightProps) {
  const { openStockModal } = useStockModal();
  const isOutOfStock = !product.inStock || product.stockCount <= 0;

  return (
    <section id="robots" className="relative isolate scroll-mt-24 overflow-hidden bg-gradient-to-br from-cyan-500 via-sky-600 to-blue-700 py-16 sm:py-24">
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
          href={`/shop/${product.slug}`}
          className="group relative block aspect-[4/3] w-full overflow-hidden rounded-3xl bg-[#020617]/40 ring-1 ring-white/20 shadow-2xl shadow-blue-950/40"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
          {product.badge && (
            <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-slate-900 shadow">
              {product.badge}
            </span>
          )}
        </Link>

        {/* Copy */}
        <div className="text-slate-50">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-cyan-100">
            Spotlight · {product.category}
          </span>

          <h2 className="mt-3 text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[0.95] lowercase">
            {product.name.split(' ').slice(0, 2).join(' ')}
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
            orders of $150 or more. Rated {product.rating}/5 by {product.reviewCount} desk owners,
            with a 7-day replacement guarantee.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {isOutOfStock ? (
              <button
                type="button"
                onClick={() => openStockModal(product)}
                className="rounded-full bg-[#020617] px-7 py-3.5 text-sm font-bold text-slate-50 shadow-lg transition hover:bg-[#0b1224] hover:-translate-y-0.5"
              >
                Pre-order
              </button>
            ) : (
              <Link
                href={`/order?quickBuy=${product.id}&qty=1`}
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
              href={`/shop/${product.slug}`}
              className="rounded-full border-2 border-white/80 px-6 py-3 text-sm font-bold text-slate-50 transition hover:bg-white hover:text-slate-900"
            >
              See {product.name.split(' ').slice(0, 2).join(' ')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
