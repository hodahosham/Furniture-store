"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { useLanguage } from "./context/LanguageContext";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const heroImage =
  "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80";

const packageImages = [
  "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=900&q=80",
];

const featureIcons = [ShieldCheck, Truck, Sparkles];

export default function HomePage() {
  const { t, dir } = useLanguage();
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <div className="mx-auto max-w-6xl space-y-20 px-4 py-8 sm:px-6 sm:py-12">
      {/* قسم البداية Hero */}
      <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.45 }}
          className="order-2 space-y-5 lg:order-1 lg:col-span-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E2D8CA] bg-[#F3ECE2] px-3.5 py-1 text-xs font-medium text-[#8C583A]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {t.home.badge}
          </span>

          <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#231F1C] sm:text-4xl lg:text-5xl">
            {t.home.heroTitle}
          </h1>

          <p className="max-w-xl text-sm leading-relaxed text-[#5C534A] sm:text-base">
            {t.home.heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#packages"
              className="inline-flex items-center gap-2 rounded-xl bg-[#8C583A] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#75482E]"
            >
              <span>{t.home.primaryCta}</span>
              <ArrowIcon className="h-4 w-4" />
            </a>

            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-xl border border-[#DDD5C9] bg-white px-5 py-3 text-sm font-medium text-[#231F1C] transition hover:bg-[#F2EDE4]"
            >
              {t.home.secondaryCta}
            </Link>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.08 }}
          className="order-1 lg:order-2 lg:col-span-6"
        >
          <div className="overflow-hidden rounded-2xl border border-[#E6DFD5] bg-[#EFEAE2] shadow-sm">
            <div className="aspect-[4/3] w-full sm:aspect-[16/11]">
              <img
                src={heroImage}
                alt={t.home.heroTitle}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* قسم المميزات */}
      <section className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-[#231F1C] sm:text-3xl">
            {t.home.featuresTitle}
          </h2>
          <p className="text-sm leading-relaxed text-[#5C534A] sm:text-base">
            {t.home.featuresSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.home.features.map((item, idx) => {
            const Icon = featureIcons[idx % featureIcons.length];
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E8E2D9] bg-white p-6 transition hover:border-[#D6CBB9]"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4EFE8] text-[#8C583A]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-[#231F1C]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C534A]">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* قسم المجموعات الجاهزة */}
      <section id="packages" className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-[#231F1C] sm:text-3xl">
            {t.home.packagesTitle}
          </h2>
          <p className="text-sm leading-relaxed text-[#5C534A] sm:text-base">
            {t.home.packagesSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.home.packages.map((pkg, idx) => (
            <article
              key={pkg.name}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#E8E2D9] bg-white transition hover:shadow-sm"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFEAE2]">
                <img
                  src={packageImages[idx % packageImages.length]}
                  alt={pkg.name}
                  className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-[#231F1C]">{pkg.name}</h3>
                  <p className="text-sm leading-relaxed text-[#5C534A]">{pkg.desc}</p>
                </div>

                <div className="border-t border-[#F0EBE3] pt-3">
                  <span className="text-sm font-semibold text-[#8C583A]">{pkg.price}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* بانر الدعوة لإنشاء حساب */}
      <section className="rounded-2xl border border-[#E4DDD2] bg-[#F2ECE3] px-6 py-8 sm:px-10 sm:py-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl space-y-2">
            <h2 className="text-2xl font-bold text-[#231F1C]">{t.home.ctaBannerTitle}</h2>
            <p className="text-sm leading-relaxed text-[#5C534A] sm:text-base">
              {t.home.ctaBannerDesc}
            </p>
          </div>

          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-xl bg-[#231F1C] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#3A342F]"
          >
            <span>{t.home.ctaBannerBtn}</span>
            <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* الفوتر المترجم */}
      <footer className="flex flex-col items-center justify-between gap-4 border-t border-[#E8E2D9] pt-8 text-sm text-[#6C6258] sm:flex-row">
        <p>
          © 2026 {t.brand} {t.footer.rights}
        </p>

        <div className="flex items-center gap-6">
          <Link href="/" className="transition hover:text-[#231F1C]">
            {t.footer.home}
          </Link>
          <Link href="/login" className="transition hover:text-[#231F1C]">
            {t.footer.login}
          </Link>
          <Link href="/register" className="transition hover:text-[#231F1C]">
            {t.footer.register}
          </Link>
        </div>
      </footer>
    </div>
  );
}