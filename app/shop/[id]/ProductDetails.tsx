'use client';

import React, { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  CheckCircle2,
  Box,
  Cpu,
  MessageCircle,
  PackageX,
  ArrowLeft,
} from 'lucide-react';
import { useGetAllProductsQuery, useGetProductDetailsQuery } from '@/redux/api/productApi';
import { toRobotProduct } from '@/lib/productMapper';
import ProductDetailActions from './ProductDetailActions';
import ProductImageGallery from './ProductImageGallery';
import { formatPrice } from '@/lib/currency';

// At or below this many units the stock count is shown as a "low stock" warning.
const LOW_STOCK = 5;

export function ProductDetailsSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 animate-pulse" aria-busy="true">
      <div className="h-3 w-48 rounded bg-slate-800 mb-8" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-6 aspect-square rounded-3xl bg-slate-900" />
        <div className="lg:col-span-6 space-y-5">
          <div className="h-4 w-32 rounded bg-slate-800" />
          <div className="h-10 w-3/4 rounded-xl bg-slate-800" />
          <div className="h-4 w-full rounded bg-slate-800" />
          <div className="h-20 w-full rounded-2xl bg-slate-900" />
          <div className="h-4 w-5/6 rounded bg-slate-800" />
          <div className="h-4 w-2/3 rounded bg-slate-800" />
          <div className="h-12 w-full rounded-xl bg-slate-800" />
        </div>
      </div>
    </div>
  );
}

export default function ProductDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data, isLoading, isError, error, refetch } = useGetProductDetailsQuery(id);
  const { data: allProducts } = useGetAllProductsQuery({ page: 1, limit: 4 });

  if (isLoading) return <ProductDetailsSkeleton />;

  if (isError || !data?.data) {
    const notFound =
      !data?.data || (error && 'status' in error && (error.status === 404 || error.status === 400));
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-5">
        <PackageX className="h-10 w-10 text-rose-400 mx-auto" />
        <h1 className="text-2xl font-bold text-white">
          {notFound ? 'Product not found' : "Couldn't load this product"}
        </h1>
        <p className="text-sm text-slate-400">
          {notFound
            ? 'This product may have been removed or the link is incorrect.'
            : 'Please check your connection and try again.'}
        </p>
        <div className="flex justify-center gap-3">
          {!notFound && (
            <button
              type="button"
              onClick={() => refetch()}
              className="rounded-xl bg-indigo-500 px-5 py-2.5 text-sm font-bold text-white hover:brightness-110"
            >
              Try again
            </button>
          )}
          <Link
            href="/#robots"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-indigo-500/60"
          >
            <ArrowLeft className="h-4 w-4" /> Back to robots
          </Link>
        </div>
      </div>
    );
  }

  const product = toRobotProduct(data.data);
  const isOutOfStock = !product.inStock || product.stockCount <= 0;
  const relatedProducts = (allProducts?.data ?? []).filter((p) => p._id !== product.id).slice(0, 3);
  const waInquiryUrl = `https://wa.me/8801904482088?text=${encodeURIComponent(
    `Hi Zovion Tech! I'm interested in the ${product.name} (${formatPrice(product.price)}). Could you answer a quick question?`
  )}`;
  const specs = product.technicalSpecs;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <Link href="/" className="hover:text-white transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/#robots" className="hover:text-white transition-colors">
          Robots
        </Link>
        <span>/</span>
        <span className="text-indigo-400 font-medium truncate">{product.name}</span>
      </div>

      {/* Main Product Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left: Interactive Gallery Images */}
        <div className="lg:col-span-6">
          <ProductImageGallery product={product} />
        </div>

        {/* Right: Product Details & Purchase Actions */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              {product.category && (
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 bg-indigo-950/60 px-2.5 py-1 rounded-md border border-indigo-800/50">
                  {product.category}
                </span>
              )}
              {isOutOfStock ? (
                <span className="text-xs text-rose-400 font-bold flex items-center gap-1 bg-rose-950/60 px-2 py-0.5 rounded border border-rose-800/60">
                  <PackageX className="h-3.5 w-3.5 text-rose-400" /> Out of Stock
                </span>
              ) : (
                <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Ready for Fast Shipping
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {product.name}
            </h1>

            <p className="mt-2 text-sm text-slate-300 leading-relaxed">{product.tagline}</p>
          </div>

          {/* Pricing Box */}
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-baseline justify-between">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-black text-indigo-400">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="text-lg text-slate-500 line-through">{formatPrice(product.originalPrice)}</span>
              )}
            </div>

            <div className="text-right">
              {isOutOfStock ? (
                <>
                  <span className="text-xs font-bold text-rose-500 block">
                    ● Out of Stock (0 units available)
                  </span>
                  <span className="text-[11px] text-slate-400">Restock arriving soon</span>
                </>
              ) : (
                <div className="flex flex-col items-end">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    In stock
                  </span>
                  <span
                    className={`text-2xl font-black leading-tight ${
                      product.stockCount <= LOW_STOCK ? 'text-amber-500' : 'text-emerald-500'
                    }`}
                  >
                    {product.stockCount}{' '}
                    <span className="text-xs font-semibold">
                      {product.stockCount === 1 ? 'unit' : 'units'}
                    </span>
                  </span>
                  {product.stockCount <= LOW_STOCK && (
                    <span className="text-[11px] font-semibold text-amber-500">
                      Only {product.stockCount} left, order soon
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-b border-slate-800/80 py-4">
            {product.description}
          </p>

          {/* Key Features Bullet List */}
          {product.features.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Key Capabilities:
              </h3>
              <ul className="space-y-2">
                {product.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Client Action Buttons (Order Now & Add to Cart) */}
          <ProductDetailActions product={product} />

          {/* WhatsApp Inquiries button */}
          <div className="pt-2">
            <a
              href={waInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-emerald-950/40 border border-emerald-800/70 text-emerald-300 hover:bg-emerald-900/50 flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              <span>Ask a question about {product.name} on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Technical Specifications & What's In The Box */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-800">
        {specs && (
          <div className="p-6 rounded-3xl bg-slate-900/70 border border-slate-800 space-y-4">
            <div className="flex items-center gap-2">
              <Cpu className="h-5 w-5 text-indigo-400" />
              <h3 className="text-base font-bold text-white">Technical Specifications</h3>
            </div>

            <div className="divide-y divide-slate-800 text-xs">
              {[
                ['Display Face:', specs.display],
                ['Battery & Runtime:', specs.battery],
                ['Sensor Array:', specs.sensors?.join(', ')],
                ['Connectivity:', specs.connectivity],
                ['Dimensions:', specs.dimensions],
                ['Chassis Weight:', specs.weight],
                ['Chassis Materials:', specs.materials],
              ]
                .filter(([, value]) => value)
                .map(([label, value]) => (
                  <div key={label} className="py-2.5 flex justify-between gap-4">
                    <span className="text-slate-400">{label}</span>
                    <span className="font-semibold text-slate-200 text-right max-w-[60%]">{value}</span>
                  </div>
                ))}
            </div>
          </div>
        )}

        {product.inTheBox.length > 0 && (
          <div className="p-6 rounded-3xl bg-slate-900/70 border border-slate-800 space-y-4">
            <div className="flex items-center gap-2">
              <Box className="h-5 w-5 text-emerald-400" />
              <h3 className="text-base font-bold text-white">What&apos;s Inside The Box</h3>
            </div>

            <p className="text-xs text-slate-400">
              Every robot is individually calibrated and packed in shock-resistant packaging:
            </p>

            <ul className="space-y-3 pt-2">
              {product.inTheBox.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-2.5 text-xs text-slate-200 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Related products from the API */}
      {relatedProducts.length > 0 && (
        <div className="pt-8 border-t border-slate-800 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-bold text-white">Other Desk Companions</h2>
            <Link href="/#robots" className="text-xs font-semibold text-indigo-400 hover:text-indigo-300">
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <Link
                key={rel._id}
                href={`/shop/${rel._id}`}
                className="group rounded-3xl border border-slate-800 bg-slate-900/70 overflow-hidden hover:border-indigo-500/50 transition-colors"
              >
                <div className="relative aspect-[4/3] bg-slate-950">
                  {rel.image?.[0] && (
                    <Image
                      src={rel.image[0]}
                      alt={rel.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="text-sm font-bold text-white">{rel.name}</h3>
                  <p className="text-xs text-slate-400 line-clamp-1">{rel.tagline}</p>
                  <p className="text-sm font-black text-indigo-400">{formatPrice(rel.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
