"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function CartDrawer() {
  const {
    locale,
    t,
    cart,
    cartTotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useLanguage();

  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    clearCart();
    setOrderPlaced(true);
    setTimeout(() => setOrderPlaced(false), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]">
      <div className="flex h-full w-full max-w-md flex-col justify-between bg-[#FAF8F5] p-5 shadow-2xl sm:p-6">
        {/* رأس السلة */}
        <div className="flex items-center justify-between border-b border-[#E8E2D9] pb-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#8C583A]" />
            <h2 className="text-lg font-bold text-[#231F1C]">{t.cart.title}</h2>
          </div>

          <button
            type="button"
            onClick={closeCart}
            aria-label="Close Cart"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2DAD0] bg-white text-[#231F1C] transition hover:bg-[#F2EDE4]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* محتوى السلة */}
        <div className="my-4 flex-1 space-y-4 overflow-y-auto pe-1">
          {orderPlaced && (
            <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              <span>{t.cart.orderConfirmed}</span>
            </div>
          )}

          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center space-y-4 py-12 text-center">
              <p className="max-w-xs text-sm leading-relaxed text-[#5C534A]">
                {t.cart.empty}
              </p>
              <Link
                href="/products"
                onClick={closeCart}
                className="rounded-xl bg-[#8C583A] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#75482E]"
              >
                {t.cart.browseBtn}
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-3.5 rounded-2xl border border-[#E8E2D9] bg-white p-3.5"
              >
                <img
                  src={item.image}
                  alt={locale === "ar" ? item.nameAr : item.nameEn}
                  className="h-20 w-20 shrink-0 rounded-xl object-cover"
                />

                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-[#231F1C]">
                        {locale === "ar" ? item.nameAr : item.nameEn}
                      </h3>
                      <p className="text-xs text-[#6C6258]">
                        {item.price.toLocaleString()} {t.cart.currency}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Remove item"
                      className="text-[#8A7F74] transition hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, -1)}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#DDD5C9] bg-[#FAF8F5] text-[#231F1C] hover:bg-[#EFEAE2]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-6 text-center text-sm font-semibold text-[#231F1C]">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, 1)}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#DDD5C9] bg-[#FAF8F5] text-[#231F1C] hover:bg-[#EFEAE2]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* ملخص الإجمالي */}
        {cart.length > 0 && (
          <div className="space-y-3 border-t border-[#E8E2D9] pt-4">
            <p className="text-xs text-[#6C6258]">{t.cart.deliveryNote}</p>

            <div className="flex items-center justify-between text-base font-bold text-[#231F1C]">
              <span>{t.cart.total}</span>
              <span>
                {cartTotal.toLocaleString()} {t.cart.currency}
              </span>
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleCheckout}
                className="flex-1 rounded-xl bg-[#8C583A] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#75482E]"
              >
                {t.cart.checkoutBtn}
              </button>
              <button
                type="button"
                onClick={clearCart}
                className="rounded-xl border border-[#DDD5C9] bg-white px-4 py-3 text-sm font-medium text-[#5C534A] transition hover:bg-[#F2EDE4]"
              >
                {t.cart.clearBtn}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}