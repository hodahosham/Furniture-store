"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Locale = "ar" | "en";

export interface CartItem {
  id: string;
  nameAr: string;
  nameEn: string;
  categoryAr: string;
  categoryEn: string;
  price: number;
  image: string;
  quantity: number;
}

const translations = {
  ar: {
    brand: "Furniture.",
    nav: {
      home: "الرئيسية",
      products: "المنتجات",
      logistics: "التوصيل",
      login: "تسجيل الدخول",
      register: "إنشاء حساب",
      cart: "السلة",
      langToggle: "English",
    },
    home: {
      badge: "تشكيلة 2026 الجديدة",
      heroTitle: "أثاث عصري يجمع بين الدفء والراحة اليومية",
      heroSubtitle:
        "قطع مختارة بعناية من الخشب الطبيعي والأقمشة الفاخرة لتمنح منزلك حضورًا هادئًا وتفاصيل تدوم لسنوات.",
      primaryCta: "تصفح المنتجات",
      secondaryCta: "تسجيل الدخول",
      featuresTitle: "لماذا يختار عملاؤنا متجرنا؟",
      featuresSubtitle: "جودة تصنيع واضحة وتجربة تسوق مريحة من أول زيارة حتى التركيب.",
      features: [
        {
          title: "خامات طبيعية متينة",
          desc: "أخشاب مختارة وتشطيبات مقاومة للاستخدام اليومي مع ضمان جودة حقيقي.",
        },
        {
          title: "توصيل وتركيب منظم",
          desc: "تغليف آمن ومواعيد تسليم دقيقة داخل المدينة مع فريق تركيب متخصص.",
        },
        {
          title: "تصميم متوازن لجميع المساحات",
          desc: "مقاسات عملية وألوان هادئة تناسب الشقق العصرية والمساحات المفتوحة.",
        },
      ],
      packagesTitle: "مجموعات جاهزة للغرف",
      packagesSubtitle: "تنسيقات متكاملة توفر عليكِ عناء اختيار كل قطعة منفردة.",
      packages: [
        {
          name: "ركن المعيشة الهادئ",
          desc: "كنبة مريحة ثلاثية المقاعد مع طاولة قهوة خشبية ومقعدين جلد دافئين.",
          price: "18,500 ج.م",
        },
        {
          name: "زاوية القراءة والاسترخاء",
          desc: "كرسي مبطن ناعم مع إضاءة أرضية دافئة وطاولة جانبية عملية.",
          price: "7,900 ج.م",
        },
        {
          name: "طقم السفرة العائلي",
          desc: "طاولة خشب متينة مع أربعة كراسي مريحة للجلسات اليومية والعزائم.",
          price: "14,200 ج.م",
        },
      ],
      ctaBannerTitle: "جاهزة لتنسيق مساحتك القادمة؟",
      ctaBannerDesc: "أنشئي حسابًا جديدًا لحفظ اختياراتك ومتابعة طلباتك بسهولة.",
      ctaBannerBtn: "إنشاء حساب الآن",
    },
    products: {
      title: "كتالوج الأثاث",
      subtitle: "اختاري حسب نوع الغرفة أو القطعة وأضيفي ما يناسب منزلك إلى السلة.",
      addToCart: "أضيفي للسلة",
      addedNotice: "تمت الإضافة إلى السلة",
      currency: "ج.م",
      categories: [
        { id: "all", label: "الكل" },
        { id: "sofas", label: "كنب" },
        { id: "bedrooms", label: "غرف نوم" },
        { id: "dining", label: "سفرة" },
        { id: "lounges", label: "زوايا استرخاء" },
      ],
    },
    cart: {
      title: "سلة المشتريات",
      empty: "السلة فارغة حاليًا. أضيفي بعض قطع الأثاث لتبدئي.",
      browseBtn: "تصفح المنتجات",
      subtotal: "الإجمالي الفرعي",
      deliveryNote: "التوصيل والتركيب يُحتسبان في صفحة التوصيل.",
      total: "الإجمالي الكلي",
      checkoutBtn: "إتمام الطلب",
      clearBtn: "تفريغ السلة",
      orderConfirmed: "تم تسجيل طلبك بنجاح! سنتواصل معكِ لتأكيد موعد التوصيل.",
      currency: "ج.م",
    },
    logistics: {
      title: "اللوجستيات والتوصيل والتركيب",
      subtitle: "نحرص على وصول كل قطعة بأمان تام وفي الموعد المتفق عليه.",
      stepsTitle: "كيف تتم رحلة طلبك؟",
      steps: [
        {
          step: "01",
          title: "تأكيد الطلب والمقاسات",
          desc: "نراجع تفاصيل الطلب والتأكد من ملاءمة المداخل والممرات قبل الشحن.",
        },
        {
          step: "02",
          title: "التغليف الواقي والشحن",
          desc: "تغليف بزوايا حماية وأقمشة واقية لمنع أي خدوش أثناء النقل.",
        },
        {
          step: "03",
          title: "التركيب والمعاينة",
          desc: "فريقنا يركّب القطع في مكانها المحدد ويتأكد من ثباتها وتسليمها جاهزة.",
        },
      ],
      zonesTitle: "مناطق ومواعيد التوصيل",
      zones: [
        { area: "القاهرة والجيزة", time: "2 - 4 أيام عمل", fee: "مجاني للطلبات فوق 15,000 ج.م" },
        { area: "الإسكندرية والدلتا", time: "3 - 6 أيام عمل", fee: "ابتداءً من 650 ج.م" },
        { area: "المدن الجديدة والمحافظات", time: "4 - 7 أيام عمل", fee: "حسب المسافة وحجم الطلب" },
      ],
    },
    auth: {
      loginTitle: "مرحبًا بعودتك",
      loginSubtitle: "سجّلي دخولك لمتابعة طلباتك وتنسيقات الأثاث المحفوظة.",
      registerTitle: "إنشاء حساب جديد",
      registerSubtitle: "ابدئي رحلتك مع تشكيلات أثاث متكاملة تناسب ذوقك.",
      fullNameLabel: "الاسم الكامل",
      fullNamePlaceholder: "اكتبي اسمك الكامل",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "name@example.com",
      passwordLabel: "كلمة المرور",
      passwordPlaceholder: "••••••••",
      rememberMe: "تذكرني على هذا الجهاز",
      forgotPassword: "نسيتِ كلمة المرور؟",
      loginBtn: "دخول",
      registerBtn: "إنشاء الحساب",
      noAccount: "ليس لديكِ حساب؟",
      haveAccount: "لديكِ حساب بالفعل؟",
      goRegister: "أنشئي حسابًا",
      goLogin: "سجّلي الدخول",
      successLogin: "تم تسجيل الدخول بنجاح!",
      successRegister: "تم إنشاء الحساب بنجاح!",
    },
    footer: {
      rights: "جميع الحقوق محفوظة.",
      home: "الرئيسية",
      products: "المنتجات",
      logistics: "التوصيل",
      login: "تسجيل الدخول",
      register: "إنشاء حساب",
    },
  },
  en: {
    brand: "Furniture.",
    nav: {
      home: "Home",
      products: "Products",
      logistics: "Logistics",
      login: "Log In",
      register: "Register",
      cart: "Cart",
      langToggle: "عربي",
    },
    home: {
      badge: "2026 Collection",
      heroTitle: "Modern furniture crafted for everyday warmth",
      heroSubtitle:
        "Thoughtfully curated solid wood pieces and tactile fabrics designed to bring calm balance to your home.",
      primaryCta: "Explore Products",
      secondaryCta: "Log In",
      featuresTitle: "Why homeowners choose us",
      featuresSubtitle: "Transparent craftsmanship and a smooth experience from browsing to setup.",
      features: [
        {
          title: "Durable Natural Materials",
          desc: "Selected timbers and resilient finishes built for daily living.",
        },
        {
          title: "Scheduled Delivery & Setup",
          desc: "Protective packaging and reliable delivery slots with careful placement.",
        },
        {
          title: "Balanced Proportions",
          desc: "Calm palettes and practical dimensions tailored for modern spaces.",
        },
      ],
      packagesTitle: "Curated Room Sets",
      packagesSubtitle: "Cohesive pairings so every piece works together effortlessly.",
      packages: [
        {
          name: "Calm Living Lounge",
          desc: "Three-seater sofa paired with a warm timber coffee table and leather ottomans.",
          price: "$690",
        },
        {
          name: "Reading & Relax Nook",
          desc: "Upholstered lounge chair with warm floor lighting and a compact side table.",
          price: "$295",
        },
        {
          name: "Everyday Dining Set",
          desc: "Sturdy wood dining table with four supportive chairs for daily meals.",
          price: "$540",
        },
      ],
      ctaBannerTitle: "Ready to shape your next space?",
      ctaBannerDesc: "Create an account to save favorites and track your orders in one place.",
      ctaBannerBtn: "Create Account",
    },
    products: {
      title: "Furniture Catalog",
      subtitle: "Filter by room or category and add pieces to your cart.",
      addToCart: "Add to Cart",
      addedNotice: "Added to cart",
      currency: "EGP",
      categories: [
        { id: "all", label: "All" },
        { id: "sofas", label: "Sofas" },
        { id: "bedrooms", label: "Bedrooms" },
        { id: "dining", label: "Dining" },
        { id: "lounges", label: "Lounge Nooks" },
      ],
    },
    cart: {
      title: "Shopping Cart",
      empty: "Your cart is currently empty. Add furniture pieces to get started.",
      browseBtn: "Browse Products",
      subtotal: "Subtotal",
      deliveryNote: "Delivery and assembly details are outlined on the Logistics page.",
      total: "Estimated Total",
      checkoutBtn: "Place Order",
      clearBtn: "Clear Cart",
      orderConfirmed: "Your order has been placed! We will reach out to confirm delivery.",
      currency: "EGP",
    },
    logistics: {
      title: "Logistics, Delivery & Assembly",
      subtitle: "We make sure every piece arrives safely and on schedule.",
      stepsTitle: "How your delivery works",
      steps: [
        {
          step: "01",
          title: "Order & Space Check",
          desc: "We confirm your order details and room access before dispatch.",
        },
        {
          step: "02",
          title: "Protective Wrapping & Transit",
          desc: "Corner guards and padded wraps protect surfaces throughout transport.",
        },
        {
          step: "03",
          title: "In-Room Setup & Inspection",
          desc: "Our crew places and assembles your pieces cleanly before wrapping up.",
        },
      ],
      zonesTitle: "Delivery Zones & Timelines",
      zones: [
        { area: "Cairo & Giza", time: "2 - 4 business days", fee: "Free over 15,000 EGP" },
        { area: "Alexandria & Delta", time: "3 - 6 business days", fee: "Starting at 650 EGP" },
        { area: "New Cities & Governorates", time: "4 - 7 business days", fee: "Based on distance & size" },
      ],
    },
    auth: {
      loginTitle: "Welcome back",
      loginSubtitle: "Sign in to access your saved pieces and order updates.",
      registerTitle: "Create your account",
      registerSubtitle: "Join to save room ideas and enjoy a tailored shopping flow.",
      fullNameLabel: "Full Name",
      fullNamePlaceholder: "Enter your full name",
      emailLabel: "Email Address",
      emailPlaceholder: "name@example.com",
      passwordLabel: "Password",
      passwordPlaceholder: "••••••••",
      rememberMe: "Remember me",
      forgotPassword: "Forgot password?",
      loginBtn: "Sign In",
      registerBtn: "Create Account",
      noAccount: "Don't have an account?",
      haveAccount: "Already have an account?",
      goRegister: "Register",
      goLogin: "Log In",
      successLogin: "Signed in successfully!",
      successRegister: "Account created successfully!",
    },
    footer: {
      rights: "All rights reserved.",
      home: "Home",
      products: "Products",
      logistics: "Logistics",
      login: "Log In",
      register: "Register",
    },
  },
} as const;

type TranslationsType = typeof translations.ar;

interface LanguageContextValue {
  locale: Locale;
  dir: "rtl" | "ltr";
  t: TranslationsType;
  toggleLanguage: () => void;
  setLocale: (lang: Locale) => void;
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const setLocale = (lang: Locale) => {
    setLocaleState(lang);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("furniture_locale", lang);
    }
  };

  const toggleLanguage = () => {
    setLocale(locale === "ar" ? "en" : "ar");
  };

  useEffect(() => {
    const savedLocale =
      typeof window !== "undefined" ? window.localStorage.getItem("furniture_locale") : null;
    if (savedLocale === "ar" || savedLocale === "en") {
      setLocaleState(savedLocale);
    }

    const savedCart =
      typeof window !== "undefined" ? window.localStorage.getItem("furniture_cart") : null;
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) setCart(parsed);
      } catch {
        // تجاهل أي بيانات تالفة
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("furniture_cart", JSON.stringify(cart));
    }
  }, [cart]);

  const dir: "rtl" | "ltr" = locale === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  const addToCart = (item: Omit<CartItem, "quantity">) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <LanguageContext.Provider
      value={{
        locale,
        dir,
        t: translations[locale],
        toggleLanguage,
        setLocale,
        cart,
        cartCount,
        cartTotal,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}