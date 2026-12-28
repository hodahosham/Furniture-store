"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, ShoppingBag, X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar() {
  const { t, toggleLanguage, cartCount, openCart } = useLanguage();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/products", label: t.nav.products },
    { href: "/logistics", label: t.nav.logistics },
    { href: "/login", label: t.nav.login },
    { href: "/register", label: t.nav.register },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8E2D9] bg-[#FAF8F5]/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="font-serif text-2xl font-semibold tracking-tight text-[#231F1C]"
        >
          {t.brand}
        </Link>

        {/* روابط الشاشات الكبيرة */}
        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "text-[#8C583A] underline decoration-[#8C583A] decoration-2 underline-offset-8"
                  : "text-[#5C534A] hover:text-[#231F1C]"
              }`}
            >
              {item.label}
            </Link>
          ))}

          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex items-center gap-2 rounded-xl bg-[#231F1C] px-3.5 py-2 text-xs font-medium text-white transition hover:bg-[#3A342F]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>{t.nav.cart}</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#8C583A] px-1.5 text-[11px] font-bold text-white">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex items-center gap-2 rounded-full border border-[#DDD5C9] bg-[#F2EDE4] px-3.5 py-1.5 text-xs font-medium text-[#231F1C] transition hover:bg-[#E7E0D3]"
          >
            <Globe className="h-3.5 w-3.5 text-[#8C583A]" />
            <span>{t.nav.langToggle}</span>
          </button>
        </nav>

        {/* أزرار الموبايل */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={openCart}
            aria-label={t.nav.cart}
            className="relative inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#231F1C] px-3 text-xs font-medium text-white"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>{cartCount}</span>
          </button>

          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD5C9] bg-[#F2EDE4] px-3 py-1.5 text-xs font-medium text-[#231F1C]"
          >
            <Globe className="h-3.5 w-3.5 text-[#8C583A]" />
            <span>{t.nav.langToggle}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2DAD0] bg-white text-[#231F1C]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* قائمة الموبايل متمركزة وواضحة */}
      {mobileOpen && (
        <div className="border-t border-[#E8E2D9] bg-[#FAF8F5] px-4 py-5 md:hidden">
          <nav className="mx-auto flex max-w-sm flex-col items-center gap-2 text-center">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`w-full rounded-xl px-4 py-2.5 text-base font-medium transition ${
                  isActive(item.href)
                    ? "bg-[#8C583A] text-white"
                    : "text-[#231F1C] hover:bg-[#F2EDE4]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}