'use client';

import React, { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShieldCheck,
  Zap,
  Trash2,
  Plus,
  Minus,
  Bot,
  Banknote,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  PackageX,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { getProductById } from '@/data/products';
import type { CreateOrderRequest, RobotProduct } from '@/lib/types';
import { useTheme } from '@/context/ThemeContext';
import { useGetProductDetailsQuery } from '@/redux/api/productApi';
import { useCreateOrderMutation } from '@/redux/api/orderApi';
import { toRobotProduct } from '@/lib/productMapper';
import { formatPrice } from '@/lib/currency';
import { isPreOrderProduct, maxOrderQty, PRE_ORDER_DELIVERY } from '@/lib/stock';

const DELIVERY_AREAS = [
  { id: 'inside-dhaka', label: 'Inside Dhaka', labelBn: 'ঢাকার ভিতরে', fee: 60 },
  { id: 'outside-dhaka', label: 'Outside Dhaka', labelBn: 'ঢাকার বাইরে', fee: 120 },
] as const;

type DeliveryAreaId = (typeof DELIVERY_AREAS)[number]['id'];

function OrderFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { cart, clearCart } = useCart();
  const { theme, mounted } = useTheme();
  const isLight = mounted && theme === 'light';

  const quickBuyId = searchParams.get('quickBuy');
  const quickBuyQty = parseInt(searchParams.get('qty') || '1', 10);

  // Active items for this order: either quickBuy item or current cart
  const [orderItems, setOrderItems] = useState<{ product: RobotProduct; quantity: number }[]>([]);

  // Customer Form fields (strictly minimal & authentication-free)
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [email, setEmail] = useState(''); // Optional
  const [orderNotes, setOrderNotes] = useState(''); // Optional
  const [paymentMethod] = useState<'Cash on Delivery'>('Cash on Delivery');
  const [honeypot, setHoneypot] = useState(''); // Anti-spam hidden field
  const [deliveryArea, setDeliveryArea] = useState<DeliveryAreaId | null>(null);

  const [createOrder, { isLoading: loading }] = useCreateOrderMutation();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // "Order now" product: local catalogue first, otherwise fetched from the backend API
  const localQuickBuy = quickBuyId ? getProductById(quickBuyId) : undefined;
  const { data: quickBuyData, isFetching: isQuickBuyLoading } = useGetProductDetailsQuery(
    quickBuyId ?? '',
    { skip: !quickBuyId || !!localQuickBuy }
  );
  const quickBuyProduct =
    localQuickBuy ?? (quickBuyData?.data ? toRobotProduct(quickBuyData.data) : null);
  const quickBuyQuantity = Math.max(1, Number.isFinite(quickBuyQty) ? quickBuyQty : 1);

  // Initialize order items whenever their source changes (quick-buy product or cart).
  // Done during render instead of in an effect to avoid an extra render pass.
  const itemsSourceKey = quickBuyProduct
    ? `qb:${quickBuyProduct.id}:${quickBuyQuantity}`
    : isQuickBuyLoading
    ? 'loading'
    : `cart:${cart.map((c) => `${c.product.id}x${c.quantity}`).join(',')}`;
  const [loadedSourceKey, setLoadedSourceKey] = useState<string | null>(null);
  if (itemsSourceKey !== loadedSourceKey) {
    setLoadedSourceKey(itemsSourceKey);
    setOrderItems(
      quickBuyProduct
        ? [{ product: quickBuyProduct, quantity: quickBuyQuantity }]
        : cart.map((c) => ({ product: c.product, quantity: c.quantity }))
    );
  }

  // Adjust item quantity
  const handleUpdateQuantity = (productId: string, delta: number) => {
    const target = orderItems.find((item) => item.product.id === productId);
    const max = target ? maxOrderQty(target.product) : null;
    if (target && delta > 0 && max !== null && target.quantity + delta > max) {
      setErrorMessage(
        `দুঃখিত! "${target.product.name}" এর স্টকে মাত্র ${max}টি আছে। এর বেশি অর্ডার করা যাবে না।`
      );
      return;
    }
    setErrorMessage(null);

    setOrderItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as { product: RobotProduct; quantity: number }[]
    );
  };

  const handleRemoveItem = (productId: string) => {
    setOrderItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  // Pricing calculations
  const subtotal = orderItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const selectedArea = DELIVERY_AREAS.find((a) => a.id === deliveryArea) ?? null;
  const shippingFee = selectedArea && subtotal > 0 ? selectedArea.fee : 0;
  const totalAmount = subtotal + shippingFee;

  // In stock, but the ordered quantity is more than what's available (pre-orders have no limit)
  const overStockItems = orderItems.filter((item) => {
    const max = maxOrderQty(item.product);
    return max !== null && item.quantity > max;
  });
  const hasOverStock = overStockItems.length > 0;
  const overStockMessage = hasOverStock
    ? `দুঃখিত! "${overStockItems[0].product.name}" এর স্টকে মাত্র ${overStockItems[0].product.stockCount}টি আছে, কিন্তু আপনি ${overStockItems[0].quantity}টি অর্ডার করছেন। পরিমাণ কমিয়ে ${overStockItems[0].product.stockCount}টি বা তার কম করুন।`
    : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Prevent ordering more than the available stock
    if (hasOverStock) {
      setErrorMessage(overStockMessage);
      return;
    }

    // Client preliminary checks
    if (orderItems.length === 0) {
      setErrorMessage('No robot selected. Please add a robot to your order first.');
      return;
    }

    if (!fullName.trim() || fullName.trim().length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (!phone.trim() || phone.trim().length < 6) {
      setErrorMessage('Please enter a valid phone number for courier delivery.');
      return;
    }

    if (!deliveryAddress.trim() || deliveryAddress.trim().length < 8) {
      setErrorMessage('Please enter your complete delivery street address.');
      return;
    }

    if (!selectedArea) {
      setErrorMessage('Please select your delivery area (Inside or Outside Dhaka).');
      return;
    }

    // Spam honeypot trap
    if (honeypot.trim() !== '') {
      return;
    }

    const payload: CreateOrderRequest = {
      customer: {
        fullName: fullName.trim(),
        phone: phone.trim(),
        deliveryAddress: deliveryAddress.trim(),
        email: email.trim() || undefined,
        orderNotes: orderNotes.trim() || undefined,
      },
      items: orderItems.map((item) => ({
        product: item.product.id,
        quantity: item.quantity,
      })),
      paymentMethod,
      shippingFee,
    };

    try {
      const res = await createOrder(payload).unwrap();

      // Clear local cart if order came from cart
      clearCart();

      // Redirect to confirmation page with the order reference
      const orderRef = res.data?.orderNumber ?? res.data?._id ?? '';
      router.push(`/order-confirmation?orderNumber=${encodeURIComponent(orderRef)}`);
    } catch (err) {
      // RTK Query error: { status, data } where data is the backend's JSON body
      const apiMessage =
        err && typeof err === 'object' && 'data' in err
          ? (err.data as { message?: string } | undefined)?.message
          : undefined;
      const isNetworkError =
        err && typeof err === 'object' && 'status' in err && err.status === 'FETCH_ERROR';
      setErrorMessage(
        isNetworkError
          ? 'A network error occurred. Please try again or order directly via WhatsApp.'
          : apiMessage || 'Failed to place order. Please try again.'
      );
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      {/* Page Title */}
      <div>
        <div
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-2 border ${
            isLight
              ? 'bg-indigo-50 border-indigo-200 text-indigo-800'
              : 'bg-indigo-950/70 border-indigo-800/50 text-indigo-300'
          }`}
        >
          <Zap className={`h-3.5 w-3.5 ${isLight ? 'text-indigo-600' : 'text-indigo-400'}`} />
          <span>Frictionless 1-Step Guest Checkout</span>
        </div>
        <h1
          className={`text-3xl sm:text-4xl font-extrabold ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}
        >
          Simple Order Form
        </h1>
        <p className={`mt-1 text-sm ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
          No passwords, no accounts, and no registration required. Simply enter where to deliver your robot.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Guest Order Form */}
        <div
          className={`lg:col-span-7 rounded-3xl p-6 sm:p-8 border space-y-6 transition-colors ${
            isLight
              ? 'bg-white border-slate-200 shadow-sm'
              : 'glass-panel border-slate-800'
          }`}
        >
          <div
            className={`flex items-center justify-between pb-4 border-b ${
              isLight ? 'border-slate-100' : 'border-slate-800'
            }`}
          >
            <h2
              className={`text-base font-bold flex items-center gap-2 ${
                isLight ? 'text-slate-900' : 'text-white'
              }`}
            >
              <ShieldCheck className="h-5 w-5 text-emerald-500" />
              Customer & Delivery Details
            </h2>
            <span
              className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                isLight
                  ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
                  : 'text-emerald-400 bg-emerald-950/60 border-emerald-800/50'
              }`}
            >
              Zero Login Required
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Honeypot field (hidden from real users, catches automated bots) */}
            <div className="hidden" aria-hidden="true">
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {/* Full Name */}
            <div>
              <label
                className={`block text-xs font-semibold mb-1 ${
                  isLight ? 'text-slate-700' : 'text-slate-200'
                }`}
              >
                Full Name <span className="text-indigo-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Alex Morgan"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl text-sm border focus:outline-none transition-colors ${
                  isLight
                    ? 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-indigo-500'
                    : 'bg-slate-950 border-slate-700 text-white placeholder-slate-500 focus:border-indigo-500'
                }`}
              />
            </div>

            {/* Phone Number */}
            <div>
              <label
                className={`block text-xs font-semibold mb-1 ${
                  isLight ? 'text-slate-700' : 'text-slate-200'
                }`}
              >
                Phone Number (For Delivery Confirmation) <span className="text-indigo-500">*</span>
              </label>
              <input
                type="tel"
                required
                placeholder="e.g. 01712345678 or +1 (555) 019-2834"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl text-sm border focus:outline-none transition-colors ${
                  isLight
                    ? 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-indigo-500'
                    : 'bg-slate-950 border-slate-700 text-white placeholder-slate-500 focus:border-indigo-500'
                }`}
              />
              <span className={`text-[11px] mt-1 block ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                The courier will call this number before arrival.
              </span>
            </div>

            {/* Delivery Address */}
            <div>
              <label
                className={`block text-xs font-semibold mb-1 ${
                  isLight ? 'text-slate-700' : 'text-slate-200'
                }`}
              >
                Full Delivery Address <span className="text-indigo-500">*</span>
              </label>
              <textarea
                required
                rows={3}
                placeholder="House / Apartment number, Road / Street, Sector / Area, City"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl text-sm border focus:outline-none transition-colors ${
                  isLight
                    ? 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-indigo-500'
                    : 'bg-slate-950 border-slate-700 text-white placeholder-slate-500 focus:border-indigo-500'
                }`}
              />
            </div>

            {/* Optional Email */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label
                  className={`block text-xs font-semibold ${
                    isLight ? 'text-slate-700' : 'text-slate-200'
                  }`}
                >
                  Email Address
                </label>
                <span className="text-[10px] text-slate-400 font-semibold uppercase">
                  Optional
                </span>
              </div>
              <input
                type="email"
                placeholder="e.g. alex@example.com (optional receipt copy)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl text-sm border focus:outline-none transition-colors ${
                  isLight
                    ? 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-indigo-500'
                    : 'bg-slate-950 border-slate-700 text-white placeholder-slate-500 focus:border-indigo-500'
                }`}
              />
            </div>

            {/* Optional Order Notes */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label
                  className={`block text-xs font-semibold ${
                    isLight ? 'text-slate-700' : 'text-slate-200'
                  }`}
                >
                  Order Notes / Delivery Instructions
                </label>
                <span className="text-[10px] text-slate-400 font-semibold uppercase">
                  Optional
                </span>
              </div>
              <input
                type="text"
                placeholder="e.g. Please leave with building front desk or call before 5pm"
                value={orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl text-sm border focus:outline-none transition-colors ${
                  isLight
                    ? 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-indigo-500'
                    : 'bg-slate-950 border-slate-700 text-white placeholder-slate-500 focus:border-indigo-500'
                }`}
              />
            </div>

            {/* Delivery Area - sets the shipping fee */}
            <fieldset className="pt-2">
              <legend
                className={`block text-xs font-semibold mb-2 ${
                  isLight ? 'text-slate-700' : 'text-slate-200'
                }`}
              >
                Delivery Area (ডেলিভারি এলাকা) <span className="text-indigo-500">*</span>
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DELIVERY_AREAS.map((area) => {
                  const isSelected = deliveryArea === area.id;
                  return (
                    <label
                      key={area.id}
                      className={`p-4 rounded-2xl border flex items-center justify-between gap-3 cursor-pointer transition-all ${
                        isSelected
                          ? isLight
                            ? 'bg-indigo-50 border-indigo-500 ring-2 ring-indigo-500/20'
                            : 'bg-indigo-950/40 border-indigo-500 ring-2 ring-indigo-500/20'
                          : isLight
                          ? 'bg-white border-slate-300 hover:border-indigo-500'
                          : 'bg-slate-950 border-slate-700 hover:border-indigo-500'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="deliveryArea"
                          value={area.id}
                          checked={isSelected}
                          onChange={() => {
                            setDeliveryArea(area.id);
                            setErrorMessage(null);
                          }}
                          className="h-4 w-4 accent-indigo-500"
                        />
                        <div>
                          <span
                            className={`block text-sm font-bold ${
                              isLight ? 'text-slate-900' : 'text-white'
                            }`}
                          >
                            {area.label}
                          </span>
                          <span className={`block text-[11px] ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                            {area.labelBn}
                          </span>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-indigo-500">{formatPrice(area.fee)}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Payment Method - Cash on Delivery Only */}
            <div className="pt-2">
              <label
                className={`block text-xs font-semibold mb-2 ${
                  isLight ? 'text-slate-700' : 'text-slate-200'
                }`}
              >
                Payment Option:
              </label>
              <div
                className={`p-4 rounded-2xl border flex items-center justify-between gap-4 transition-all ${
                  isLight
                    ? 'bg-indigo-50/70 border-indigo-400 ring-1 ring-indigo-400/50 shadow-xs'
                    : 'bg-indigo-950/40 border-indigo-500/80 text-white shadow-sm ring-1 ring-indigo-500/40'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`p-2.5 rounded-xl shrink-0 ${
                      isLight
                        ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                        : 'bg-emerald-950/80 text-emerald-400 border border-emerald-700/60'
                    }`}
                  >
                    <Banknote className="h-5 w-5" />
                  </div>
                  <div>
                    <span
                      className={`text-sm font-bold block ${
                        isLight ? 'text-slate-900' : 'text-white'
                      }`}
                    >
                      Cash on Delivery (COD)
                    </span>
                    <p className={`text-xs mt-0.5 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                      Pay in cash directly to the courier upon parcel delivery & inspection.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0 px-3 py-1 rounded-full text-xs font-semibold text-emerald-500 bg-emerald-500/10 border border-emerald-500/25">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Available</span>
                </div>
              </div>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2.5">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-500" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Quantity exceeds stock warning */}
            {hasOverStock && errorMessage !== overStockMessage && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2.5">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-500" />
                <span>{overStockMessage}</span>
              </div>
            )}

            {/* Submit Order Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading || orderItems.length === 0 || hasOverStock}
                className="w-full py-4 px-6 rounded-2xl font-black text-base flex items-center justify-center gap-2 transition-all cursor-pointer bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 text-white hover:brightness-110 shadow-xl shadow-indigo-500/30 always-white disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span>Saving Order Securely...</span>
                ) : (
                  <>
                    <Zap className="h-5 w-5 fill-white text-white" />
                    <span>Confirm & Place Order ({formatPrice(totalAmount)})</span>
                  </>
                )}
              </button>
            </div>

            <p className={`text-center text-[11px] pt-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
              By placing this order, you agree to our{' '}
              <Link href="/privacy-policy" className="text-indigo-600 underline">
                Privacy
              </Link>{' '}
              and{' '}
              <Link href="/shipping-return-policy" className="text-indigo-600 underline">
                Return
              </Link>{' '}
              policies.
            </p>
          </form>
        </div>

        {/* Right Column: Order Summary & Review */}
        <div className="lg:col-span-5 space-y-6">
          <div
            className={`rounded-3xl p-6 border space-y-4 transition-colors ${
              isLight
                ? 'bg-white border-slate-200 shadow-sm'
                : 'glass-panel border-slate-800'
            }`}
          >
            <h3
              className={`text-sm font-bold uppercase tracking-wider flex items-center justify-between ${
                isLight ? 'text-slate-900' : 'text-white'
              }`}
            >
              <span>Order Summary</span>
              <span className={`text-xs normal-case font-medium ${isLight ? 'text-indigo-700' : 'text-indigo-400'}`}>
                {orderItems.reduce((acc, i) => acc + i.quantity, 0)} items
              </span>
            </h3>

            {/* Items list */}
            {isQuickBuyLoading && orderItems.length === 0 ? (
              <div className="flex items-center gap-3 animate-pulse" aria-busy="true">
                <div className={`w-14 h-14 rounded-xl ${isLight ? 'bg-slate-200' : 'bg-slate-800'}`} />
                <div className="flex-1 space-y-2">
                  <div className={`h-3 w-2/3 rounded ${isLight ? 'bg-slate-200' : 'bg-slate-800'}`} />
                  <div className={`h-3 w-1/3 rounded ${isLight ? 'bg-slate-200' : 'bg-slate-800'}`} />
                </div>
              </div>
            ) : orderItems.length === 0 ? (
              <div className={`py-8 text-center text-xs space-y-3 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                <Bot className="h-8 w-8 text-slate-400 mx-auto" />
                <p className="font-medium">No robots selected yet.</p>
                <Link
                  href="/#robots"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-500/10 text-indigo-500 border border-indigo-500/30 hover:bg-indigo-500/20 transition-all inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Bot className="h-3.5 w-3.5" />
                  <span>Browse Robots</span>
                </Link>
              </div>
            ) : (
              <div className={`space-y-3 divide-y ${isLight ? 'divide-slate-100' : 'divide-slate-800/80'}`}>
                {orderItems.map((item) => (
                  <div key={item.product.id} className="pt-3 first:pt-0 flex items-center gap-3">
                    <div
                      className={`relative w-14 h-14 rounded-xl border overflow-hidden shrink-0 ${
                        isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950 border-slate-800'
                      }`}
                    >
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        sizes="56px"
                        className="object-contain p-1"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4
                        className={`text-xs font-semibold truncate ${
                          isLight ? 'text-slate-900' : 'text-white'
                        }`}
                      >
                        {item.product.name}
                      </h4>
                      <p className={`text-[11px] font-bold ${isLight ? 'text-indigo-700' : 'text-indigo-400'}`}>
                        {formatPrice(item.product.price)} each
                      </p>

                      {isPreOrderProduct(item.product) && (
                        <span className="text-[10px] font-bold text-amber-600 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30 inline-flex items-center gap-1 mt-1">
                          <PackageX className="h-3 w-3" /> Pre-order · {PRE_ORDER_DELIVERY}
                        </span>
                      )}

                      {!isPreOrderProduct(item.product) && item.quantity > item.product.stockCount && (
                        <span className="text-[10px] font-bold text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20 inline-flex items-center gap-1 mt-1">
                          <AlertCircle className="h-3 w-3" /> স্টকে মাত্র {item.product.stockCount}টি আছে
                        </span>
                      )}

                      <div className="flex items-center gap-2 mt-1">
                        <div
                          className={`flex items-center rounded-md border ${
                            isLight
                              ? 'bg-slate-100 border-slate-200 text-slate-800'
                              : 'bg-slate-800 border-slate-700 text-white'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => handleUpdateQuantity(item.product.id, -1)}
                            className={`px-1.5 py-0.5 text-xs transition-colors cursor-pointer ${
                              isLight ? 'text-slate-500 hover:text-slate-900' : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            <Minus className="h-2.5 w-2.5" />
                          </button>
                          <span className={`px-2 text-xs font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleUpdateQuantity(item.product.id, 1)}
                            disabled={!isPreOrderProduct(item.product) && item.quantity >= item.product.stockCount}
                            title={
                              !isPreOrderProduct(item.product) && item.quantity >= item.product.stockCount
                                ? `স্টকে মাত্র ${item.product.stockCount}টি আছে`
                                : undefined
                            }
                            className={`px-1.5 py-0.5 text-xs transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                              isLight ? 'text-slate-500 hover:text-slate-900' : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            <Plus className="h-2.5 w-2.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleRemoveItem(item.product.id)}
                          className="text-slate-400 hover:text-rose-500 text-xs ml-auto cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className={`text-xs font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Calculations Breakdown */}
            <div
              className={`pt-4 border-t space-y-2 text-xs ${
                isLight ? 'border-slate-100' : 'border-slate-800'
              }`}
            >
              <div className={`flex justify-between ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                <span>Subtotal (Server Verified)</span>
                <span className={`font-semibold ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>${subtotal}</span>
              </div>
              <div className={`flex justify-between ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                <span>
                  Delivery Charge{selectedArea ? ` (${selectedArea.label})` : ''}
                </span>
                <span className={`font-semibold ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>
                  {selectedArea ? formatPrice(shippingFee) : 'Select area'}
                </span>
              </div>
              <div
                className={`flex justify-between pt-2 border-t text-sm font-bold ${
                  isLight ? 'border-slate-100 text-slate-900' : 'border-slate-800 text-white'
                }`}
              >
                <span>Total Payable</span>
                <span className={`font-extrabold text-lg ${isLight ? 'text-indigo-700' : 'text-indigo-400'}`}>
                  {formatPrice(totalAmount)}
                </span>
              </div>
            </div>
          </div>

          {/* WhatsApp Support Callout */}
          <div
            className={`p-4 rounded-2xl border flex items-center gap-3 transition-colors ${
              isLight
                ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                : 'bg-emerald-950/30 border-emerald-800/50 text-emerald-300'
            }`}
          >
            <div
              className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 border ${
                isLight
                  ? 'bg-emerald-100 border-emerald-300 text-emerald-700'
                  : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
              }`}
            >
              <MessageCircle className="h-5 w-5" />
            </div>
            <div className="text-xs">
              <p className={`font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                Need immediate order help?
              </p>
              <p className={isLight ? 'text-slate-600' : 'text-slate-400'}>
                You can also place or confirm orders directly via WhatsApp at any time.
              </p>
              <a
                href="https://wa.me/8801904482088?text=Hi%20Zovion%20Tech!%20I'd%20like%20to%20place%20an%20order."
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-600 font-bold hover:underline mt-1 inline-block"
              >
                Open WhatsApp Chat (01904482088) →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrderPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[50vh] flex items-center justify-center text-indigo-500">
          Loading order form...
        </div>
      }
    >
      <OrderFormContent />
    </Suspense>
  );
}
