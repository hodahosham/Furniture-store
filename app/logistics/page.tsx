"use client";

import React from "react";
import Link from "next/link";
import { Clock, MapPin, ShieldCheck, Truck } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function LogisticsPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-6">
      <section className="max-w-2xl space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E2D8CA] bg-[#F3ECE2] px-3.5 py-1 text-xs font-medium text-[#8C583A]">
          <Truck className="h-3.5 w-3.5" />
          <span>{t.nav.logistics}</span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-[#231F1C] sm:text-4xl">
          {t.logistics.title}
        </h1>
        <p className="text-sm leading-relaxed text-[#5C534A] sm:text-base">
          {t.logistics.subtitle}
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-[#231F1C]">{t.logistics.stepsTitle}</h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {t.logistics.steps.map((item) => (
            <div
              key={item.step}
              className="space-y-3 rounded-2xl border border-[#E8E2D9] bg-white p-6"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F3ECE2] text-sm font-bold text-[#8C583A]">
                {item.step}
              </span>
              <h3 className="text-lg font-semibold text-[#231F1C]">{item.title}</h3>
              <p className="text-sm leading-relaxed text-[#5C534A]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-[#231F1C]">{t.logistics.zonesTitle}</h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {t.logistics.zones.map((zone) => (
            <div
              key={zone.area}
              className="space-y-3 rounded-2xl border border-[#E8E2D9] bg-white p-6"
            >
              <div className="flex items-center gap-2 text-[#8C583A]">
                <MapPin className="h-4 w-4" />
                <h3 className="text-base font-bold text-[#231F1C]">{zone.area}</h3>
              </div>

              <div className="flex items-center gap-2 text-sm text-[#5C534A]">
                <Clock className="h-4 w-4 text-[#8C583A]" />
                <span>{zone.time}</span>
              </div>

              <div className="flex items-center gap-2 border-t border-[#F0EBE3] pt-3 text-sm font-medium text-[#231F1C]">
                <ShieldCheck className="h-4 w-4 text-[#8C583A]" />
                <span>{zone.fee}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E4DDD2] bg-[#F2ECE3] px-6 py-7 sm:flex-row sm:items-center">
        <p className="text-sm font-medium text-[#231F1C] sm:text-base">
          {t.home.ctaBannerDesc}
        </p>
        <Link
          href="/products"
          className="rounded-xl bg-[#8C583A] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#75482E]"
        >
          {t.cart.browseBtn}
        </Link>
      </section>
    </div>
  );
}