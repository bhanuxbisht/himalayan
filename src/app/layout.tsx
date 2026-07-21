/**
 * ROOT LAYOUT — Live Local Himalaya
 * Google Fonts: Newsreader (Editorial Serif) + Plus Jakarta Sans (Modern Clean Sans)
 */

import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

const newsreader = Newsreader({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Live Local Himalaya — Authentic Uttarakhand Travel & Village Stays",
    template: "%s | Live Local Himalaya",
  },
  description:
    "Discover Char Dham Yatra, mountain treks, village homestays, and remote work retreats directly from Uttarakhand.",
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
      className={`${newsreader.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-[var(--color-brand-green-100)] selection:text-[var(--color-brand-green-900)]">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
