'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Zap, Plus, Minus, PackageX } from 'lucide-react';
import { RobotProduct } from '@/lib/types';
import { useCart } from '@/context/CartContext';
import { useTheme } from '@/context/ThemeContext';
import { formatPrice } from '@/lib/currency';
import { isPreOrderProduct, maxOrderQty, PRE_ORDER_DELIVERY } from '@/lib/stock';

export default function ProductDetailActions({ product }: { product: RobotProduct }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { theme, mounted } = useTheme();
  const isLight = mounted && theme === 'light';

  const isPreOrder = isPreOrderProduct(product);
  const maxQty = maxOrderQty(product); // null = no limit (pre-order)
  const atMax = maxQty !== null && quantity >= maxQty;

  const handleIncrement = () => setQuantity((q) => (maxQty === null ? q + 1 : Math.min(maxQty, q + 1)));
  const handleDecrement = () => setQuantity((q) => Math.max(1, q - 1));

  return (
    <div className="space-y-4 pt-2">
      {/* Pre-order notice */}
      {isPreOrder && (
        <div
          className={`p-4 rounded-2xl border flex items-start gap-3 ${
            isLight
              ? 'bg-amber-50 border-amber-200 text-amber-900'
              : 'bg-amber-950/40 border-amber-800/60 text-amber-200'
          }`}
        >
          <PackageX className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
          <div className="text-xs space-y-1">
            <span className="font-bold text-amber-600 block text-sm">Pre-order</span>
            <p className={isLight ? 'text-slate-700' : 'text-slate-300'}>
              এই রোবটটি প্রি-অর্ডারে পাওয়া যাচ্ছে। {PRE_ORDER_DELIVERY}।
            </p>
          </div>
        </div>
      )}

      {/* Quantity Selector */}
      <div className="flex items-center gap-4">
        <span className={`text-xs font-semibold ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
          Quantity:
        </span>
        <div
          className={`flex items-center rounded-xl border p-1 ${
            isLight
              ? 'bg-slate-100 border-slate-200 text-slate-800'
              : 'bg-slate-900 border-slate-700 text-white'
          }`}
        >
          <button
            type="button"
            onClick={handleDecrement}
            className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors cursor-pointer ${
              isLight
                ? 'text-slate-500 hover:text-slate-900 hover:bg-slate-200'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
            aria-label="Decrease quantity"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className={`w-10 text-center font-bold text-sm ${isLight ? 'text-slate-900' : 'text-white'}`}>
            {quantity}
          </span>
          <button
            type="button"
            onClick={handleIncrement}
            disabled={atMax}
            title={atMax ? `স্টকে মাত্র ${maxQty}টি আছে` : undefined}
            className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
              isLight
                ? 'text-slate-500 hover:text-slate-900 hover:bg-slate-200'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
            aria-label="Increase quantity"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
        <span className={`text-xs ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
          Subtotal: <strong className={isLight ? 'text-indigo-700 font-bold' : 'text-indigo-400 font-bold'}>{formatPrice(product.price * quantity)}</strong>
        </span>
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        {/* Instant 1-Step Guest Order */}
        <Link
          href={`/order?quickBuy=${product.id}&qty=${quantity}`}
          className="py-3 px-5 rounded-xl font-bold text-sm bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 text-white hover:brightness-110 shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 always-white"
        >
          <Zap className="h-4 w-4 fill-white text-white" />
          <span>{isPreOrder ? 'Pre-order Now' : 'Fast Order (No Login)'}</span>
        </Link>

        {/* Add to Bag */}
        <button
          type="button"
          onClick={() => addToCart(product, quantity)}
          className={`py-3 px-5 rounded-xl font-semibold text-sm border flex items-center justify-center gap-2 transition-all cursor-pointer ${
            isLight
              ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200'
              : 'bg-slate-800 hover:bg-slate-700 text-white border-slate-700 hover:border-indigo-500/50'
          }`}
        >
          <ShoppingBag className={`h-4 w-4 ${isLight ? 'text-indigo-600' : 'text-indigo-400'}`} />
          <span>Add to Bag</span>
        </button>
      </div>
    </div>
  );
}
