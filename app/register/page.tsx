"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Lock, Mail, User } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function RegisterPage() {
  const { t } = useLanguage();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center justify-center px-4 py-10 sm:px-6">
      <div className="w-full max-w-md rounded-2xl border border-[#E8E2D9] bg-white p-6 shadow-sm sm:p-8">
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-[#231F1C] sm:text-3xl">
            {t.auth.registerTitle}
          </h1>
          <p className="text-sm leading-relaxed text-[#5C534A]">
            {t.auth.registerSubtitle}
          </p>
        </div>

        {submitted && (
          <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{t.auth.successRegister}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="register-name"
              className="block text-sm font-medium text-[#231F1C]"
            >
              {t.auth.fullNameLabel}
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A7F74] ltr:left-3.5 rtl:right-3.5" />
              <input
                id="register-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={t.auth.fullNamePlaceholder}
                className="w-full rounded-xl border border-[#DDD5C9] bg-[#FAF8F5] py-2.5 text-sm text-[#231F1C] outline-none transition focus:border-[#8C583A] focus:bg-white ltr:pl-10 ltr:pr-4 rtl:pr-10 rtl:pl-4"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="register-email"
              className="block text-sm font-medium text-[#231F1C]"
            >
              {t.auth.emailLabel}
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A7F74] ltr:left-3.5 rtl:right-3.5" />
              <input
                id="register-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.auth.emailPlaceholder}
                className="w-full rounded-xl border border-[#DDD5C9] bg-[#FAF8F5] py-2.5 text-sm text-[#231F1C] outline-none transition focus:border-[#8C583A] focus:bg-white ltr:pl-10 ltr:pr-4 rtl:pr-10 rtl:pl-4"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="register-password"
              className="block text-sm font-medium text-[#231F1C]"
            >
              {t.auth.passwordLabel}
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A7F74] ltr:left-3.5 rtl:right-3.5" />
              <input
                id="register-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t.auth.passwordPlaceholder}
                className="w-full rounded-xl border border-[#DDD5C9] bg-[#FAF8F5] py-2.5 text-sm text-[#231F1C] outline-none transition focus:border-[#8C583A] focus:bg-white ltr:pl-10 ltr:pr-4 rtl:pr-10 rtl:pl-4"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 w-full rounded-xl bg-[#8C583A] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#75482E]"
          >
            {t.auth.registerBtn}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#5C534A]">
          {t.auth.haveAccount}{" "}
          <Link
            href="/login"
            className="font-semibold text-[#8C583A] transition hover:underline"
          >
            {t.auth.goLogin}
          </Link>
        </p>
      </div>
    </div>
  );
}