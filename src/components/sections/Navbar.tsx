"use client";

/**
 * Navbar — Glass Capsule Architecture with Prominent, Highly Legible Navigation
 */

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "Packages", href: "/packages" },
  { label: "Live Local", href: "/live-local" },
  { label: "Remote Work", href: "/remote-work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

const WHATSAPP_URL =
  "https://wa.me/91XXXXXXXXXX?text=Hi%20Live%20Local%20Himalaya%2C%20I%20want%20to%20know%20more%20about%20your%20Uttarakhand%20packages.";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 pt-3 pb-2 transition-all">
      <div className="container-base">
        {/* Unified Glass Capsule Header */}
        <div className="glass-capsule-nav rounded-full px-5 md:px-7 py-3 flex items-center justify-between transition-all">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group"
            style={{ textDecoration: "none" }}
          >
            <div className="w-9 h-9 rounded-full bg-[var(--color-brand-green-700)] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <svg className="w-5 h-5 fill-current text-white" viewBox="0 0 24 24">
                <path d="M14 6l-3.8 5.7L8 9 2 18h20L14 6z" />
              </svg>
            </div>
            <div className="flex flex-col leading-tight">
              <span
                className="text-lg md:text-xl font-bold text-[var(--color-brand-green-900)] tracking-tight"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Live Local
              </span>
              <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[var(--color-brand-earth-500)]">
                Himalaya
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links — Prominent, Larger Text Size (15px) */}
          <nav className="hidden lg:flex items-center gap-2" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 text-sm md:text-[15px] font-semibold rounded-full transition-all duration-200 ${
                    isActive
                      ? "bg-[var(--color-brand-green-700)] text-white shadow-xs font-bold"
                      : "text-[var(--color-brand-green-900)] hover:text-[var(--color-brand-green-700)] hover:bg-[var(--color-brand-sky-100)]"
                  }`}
                  style={{ textDecoration: "none" }}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Official WhatsApp Button */}
          <div className="hidden sm:flex items-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--color-whatsapp)] text-white text-sm font-bold shadow-[0_4px_14px_rgba(37,211,102,0.35)] hover:bg-[var(--color-whatsapp-hover)] hover:scale-[1.02] transition-all"
              style={{ textDecoration: "none" }}
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.572-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              <span>WhatsApp Us</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-[var(--color-brand-green-900)] hover:text-[var(--color-brand-green-700)]"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M4 8h16M4 16h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="lg:hidden mt-3 p-4 rounded-3xl glass-capsule-nav space-y-2 shadow-xl animate-in fade-in duration-200">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-5 py-3 text-base font-semibold rounded-full transition-colors ${
                    isActive
                      ? "bg-[var(--color-brand-green-700)] text-white"
                      : "text-[var(--color-brand-green-900)] hover:bg-[var(--color-brand-sky-100)]"
                  }`}
                  style={{ textDecoration: "none" }}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full bg-[var(--color-whatsapp)] text-white text-base font-bold shadow-md"
                style={{ textDecoration: "none" }}
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.572-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
