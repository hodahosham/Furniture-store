import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";
import { LanguageProvider } from "./context/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Furniture Store | متجر الأثاث",
  description: "Modern furniture collections, catalog, cart, logistics, and accounts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-[#FAF8F5] text-[#231F1C] antialiased`}
      >
        <LanguageProvider>
          <Navbar />
          <CartDrawer />
          <main className="min-h-[calc(100vh-4rem)]">{children}</main>
        </LanguageProvider>
      </body>
    </html>
  );
}