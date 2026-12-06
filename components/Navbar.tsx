"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, ShoppingBag, MessageCircle, Search, Menu, X, Sun, Moon } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";
import OrderStatusModal from "./OrderStatusModal";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Features", href: "/features" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const WA_URL =
  "https://wa.me/8801904482088?text=Hi%20Zovion%20Tech!%20I%20have%20a%20question%20about%20your%20desk%20robots.";

export default function Navbar() {
  const pathname = usePathname();
  const { totalItems, setIsCartOpen } = useCart();
  const { theme, toggleTheme, mounted } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isLight = mounted && theme === "light";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const iconBtn = `h-10 w-10 flex items-center justify-center rounded-full transition-all ${
    isLight
      ? "text-slate-600 hover:text-indigo-700 hover:bg-slate-100"
      : "text-slate-300 hover:text-indigo-300 hover:bg-white/5"
  }`;

  return (
    <>
      <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3">
        <div
          className={`max-w-6xl mx-auto rounded-full border backdrop-blur-xl transition-all duration-300 ${
            isLight
              ? "bg-white/80 border-slate-200/80"
              : "bg-slate-950/60 border-white/10"
          } ${
            scrolled
              ? isLight
                ? "shadow-lg shadow-slate-900/5"
                : "shadow-[0_10px_40px_-10px_rgba(129,140,248,0.25)]"
              : ""
          }`}
        >
          <div className="flex items-center justify-between h-14 sm:h-16 pl-3 pr-2 sm:pl-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 transition-transform group-hover:rotate-12 group-hover:scale-105">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <span
                className={`font-extrabold text-lg tracking-tight ${
                  isLight ? "text-slate-900" : "text-white"
                }`}
              >
                Zovion
                <span className="bg-gradient-to-r from-indigo-400 to-violet-500 bg-clip-text text-transparent">
                  {" "}Tech
                </span>
              </span>
            </Link>

            {/* Desktop links */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      active
                        ? isLight
                          ? "text-slate-900 bg-slate-100"
                          : "text-white bg-white/10"
                        : isLight
                          ? "text-slate-500 hover:text-slate-900"
                          : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {link.name}
                    {active && (
                      <span className="absolute left-1/2 -bottom-0.5 h-1 w-1 -translate-x-1/2 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.9)]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={toggleTheme}
                className={iconBtn}
                title={isLight ? "Switch to dark mode" : "Switch to light mode"}
                aria-label="Toggle theme"
              >
                {isLight ? <Moon className="h-[18px] w-[18px]" /> : <Sun className="h-[18px] w-[18px]" />}
              </button>

              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`hidden sm:flex ${iconBtn} hover:!text-emerald-500`}
                title="WhatsApp: 01904482088"
                aria-label="Chat on WhatsApp"
              >
                <MessageCircle className="h-[18px] w-[18px]" />
              </a>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center gap-2 h-10 pl-4 pr-4 rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-sm font-bold shadow-lg shadow-indigo-500/25 transition-all hover:shadow-indigo-500/50 hover:-translate-y-px"
                aria-label="Open bag"
              >
                <ShoppingBag className="h-4 w-4" />
                <span className="hidden sm:inline">Bag</span>
                {totalItems > 0 && (
                  <span className="flex items-center justify-center h-5 min-w-5 px-1 text-[11px] font-black rounded-full bg-white text-violet-700">
                    {totalItems}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`lg:hidden ${iconBtn}`}
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div
            className={`lg:hidden max-w-6xl mx-auto mt-2 rounded-3xl border p-3 backdrop-blur-xl animate-fade-in ${
              isLight ? "bg-white/95 border-slate-200 shadow-xl" : "bg-slate-950/90 border-white/10"
            }`}
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-2xl text-base font-semibold ${
                  isActive(link.href)
                    ? isLight
                      ? "text-indigo-700 bg-indigo-50"
                      : "text-indigo-300 bg-white/5"
                    : isLight
                      ? "text-slate-700"
                      : "text-slate-300"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="grid grid-cols-2 gap-2 mt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setStatusModalOpen(true);
                }}
                className={`flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-semibold ${
                  isLight ? "bg-slate-100 text-slate-800" : "bg-white/5 text-slate-200"
                }`}
              >
                <Search className="h-4 w-4" />
                Track order
              </button>
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-semibold bg-emerald-500/15 text-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      <OrderStatusModal isOpen={statusModalOpen} onClose={() => setStatusModalOpen(false)} />
    </>
  );
}
