/**
 * ROOT LAYOUT — Live Local Himalaya
 *
 * Fonts: Playfair Display (heading) + Inter (body) — confirmed Phase 2.
 * Navbar and Footer are rendered here so they appear on every page.
 * Each page's <main> sits between them.
 */

import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Live Local Himalaya — Uttarakhand Travel & Village Experiences",
    template: "%s | Live Local Himalaya",
  },
  description:
    "Uttarakhand tour packages, Himalayan village stays, and remote work in the mountains. Live the Himalayas, not just visit them.",
  keywords: [
    "Uttarakhand tour packages",
    "Char Dham Yatra",
    "Kedarnath Yatra",
    "Himalayan village stay",
    "remote work in mountains",
    "Live Local Himalaya",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Live Local Himalaya",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
