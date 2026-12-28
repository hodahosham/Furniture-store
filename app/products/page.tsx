"use client";

import React, { useState } from "react";
import { Check, Plus } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface ProductItem {
  id: string;
  category: "sofas" | "bedrooms" | "dining" | "lounges";
  nameAr: string;
  nameEn: string;
  descAr: string;
  descEn: string;
  categoryAr: string;
  categoryEn: string;
  price: number;
  image: string;
}

const PRODUCTS: ProductItem[] = [
  {
    id: "sofa-nordic-3",
    category: "sofas",
    nameAr: "كنبة نورديك ثلاثية مريحة",
    nameEn: "Nordic 3-Seater Sofa",
    descAr: "تنجيد ناعم مقاوم للبقع مع أرجل خشب زان متينة ومقعد واسع.",
    descEn: "Soft stain-resistant fabric with solid beech legs and deep seating.",
    categoryAr: "كنب",
    categoryEn: "Sofas",
    price: 16500,
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "sofa-velvet-warm",
    category: "sofas",
    nameAr: "كنبة معيشة دافئة للغرف المفتوحة",
    nameEn: "Warm Open-Space Sofa",
    descAr: "تصميم انسيابي بألوان محايدة مريحة يلائم المساحات العصرية.",
    descEn: "Streamlined silhouette in calm neutral tones for modern living rooms.",
    categoryAr: "كنب",
    categoryEn: "Sofas",
    price: 19200,
    image:
      "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "bedroom-oak-suite",
    category: "bedrooms",
    nameAr: "غرفة نوم خشب بلوط هادئة",
    nameEn: "Calm Oak Bedroom Suite",
    descAr: "سرير بظهر مبطن وكمودينات بتشطيب خشبي دافئ لإحساس بالسكينة.",
    descEn: "Padded headboard bed and matching nightstands in warm wood finish.",
    categoryAr: "غرف نوم",
    categoryEn: "Bedrooms",
    price: 24500,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "bedroom-minimal-bed",
    category: "bedrooms",
    nameAr: "سرير مينيمال مع تخزين جانبي",
    nameEn: "Minimalist Platform Bed",
    descAr: "خطوط بسيطة وعملية تمنح غرفة النوم اتساعًا وراحة بصرية.",
    descEn: "Clean, practical lines that give bedrooms openness and calm balance.",
    categoryAr: "غرف نوم",
    categoryEn: "Bedrooms",
    price: 13800,
    image:
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "dining-table-set",
    category: "dining",
    nameAr: "طاولة سفرة خشب طبيعي مع كراسي",
    nameEn: "Solid Wood Dining Set",
    descAr: "سطح خشبي متين مع كراسي مريحة للجلسات اليومية والمناسبات.",
    descEn: "Sturdy wood tabletop paired with supportive chairs for daily dining.",
    categoryAr: "سفرة",
    categoryEn: "Dining",
    price: 14200,
    image:
      "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "lounge-reading-chair",
    category: "lounges",
    nameAr: "كرسي استرخاء للقراءة",
    nameEn: "Reading Lounge Chair",
    descAr: "زاوية مريحة للقهوة والقراءة مع دعم مثالي للظهر والرقبة.",
    descEn: "Cozy corner chair with supportive back angle for reading and rest.",
    categoryAr: "زوايا استرخاء",
    categoryEn: "Lounge Nooks",
    price: 7900,
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",
  },
];

export default function ProductsPage() {
  const { locale, t, addToCart, openCart } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts =
    selectedCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const handleAdd = (product: ProductItem) => {
    addToCart({
      id: product.id,
      nameAr: product.nameAr,
      nameEn: product.nameEn,
      categoryAr: product.categoryAr,
      categoryEn: product.categoryEn,
      price: product.price,
      image: product.image,
    });
    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId((prev) => (prev === product.id ? null : prev));
    }, 1200);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6">
      {/* العنوان والتصفية */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-[#231F1C] sm:text-4xl">
            {t.products.title}
          </h1>
          <p className="text-sm leading-relaxed text-[#5C534A] sm:text-base">
            {t.products.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={openCart}
          className="self-start rounded-xl border border-[#DDD5C9] bg-white px-4 py-2.5 text-sm font-medium text-[#231F1C] transition hover:bg-[#F2EDE4] md:self-auto"
        >
          {t.nav.cart}
        </button>
      </div>

      {/* أزرار التصفية حسب النوع */}
      <div className="flex flex-wrap gap-2.5">
        {t.products.categories.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                active
                  ? "bg-[#8C583A] text-white"
                  : "border border-[#E2DAD0] bg-white text-[#5C534A] hover:bg-[#F2EDE4] hover:text-[#231F1C]"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* شبكة المنتجات الريسبونسف */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => {
          const isAdded = justAddedId === product.id;
          return (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#E8E2D9] bg-white transition hover:shadow-sm"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFEAE2]">
                <img
                  src={product.image}
                  alt={locale === "ar" ? product.nameAr : product.nameEn}
                  className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
                <div className="space-y-2">
                  <span className="inline-block rounded-full bg-[#F3ECE2] px-3 py-0.5 text-xs font-medium text-[#8C583A]">
                    {locale === "ar" ? product.categoryAr : product.categoryEn}
                  </span>
                  <h2 className="text-lg font-semibold text-[#231F1C]">
                    {locale === "ar" ? product.nameAr : product.nameEn}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#5C534A]">
                    {locale === "ar" ? product.descAr : product.descEn}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[#F0EBE3] pt-4">
                  <span className="text-base font-bold text-[#231F1C]">
                    {product.price.toLocaleString()} {t.products.currency}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleAdd(product)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-medium text-white transition sm:text-sm ${
                      isAdded
                        ? "bg-emerald-700"
                        : "bg-[#8C583A] hover:bg-[#75482E]"
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>{t.products.addedNotice}</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" />
                        <span>{t.products.addToCart}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}