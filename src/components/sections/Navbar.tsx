"use client";

/**
 * Navbar — Site navigation
 *
 * Sticky top navigation with logo, main links, and a WhatsApp CTA.
 * "use client" — needed for mobile menu toggle state.
 * Named export per RULES.md 3.2.
 */

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

const NAV_LINKS = [
  { label: "Packages", href: "/packages" },
  { label: "Live Local", href: "/live-local" },
  { label: "Remote Work", href: "/remote-work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

// TODO Phase 6: replace with real WhatsApp number
const WHATSAPP_URL = "https://wa.me/91XXXXXXXXXX?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20your%20packages.";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{
        backgroundColor: "var(--color-brand-earth-50)",
        borderColor: "var(--color-brand-earth-200)",
      }}
    >
      <div className="container-base">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            href="/"
            className="flex flex-col leading-tight"
            style={{ textDecoration: "none" }}
          >
            <span
              className="text-lg font-bold"
              style={{
                fontFamily: "var(--font-heading)",
                color: "var(--color-brand-green-700)",
              }}
            >
              Live Local
            </span>
            <span
              className="text-xs tracking-widest uppercase"
              style={{ color: "var(--color-brand-earth-500)" }}
            >
              Himalaya
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium rounded-[var(--radius-button)] transition-colors duration-[var(--transition-base)]"
                style={{ color: "var(--color-brand-earth-700)" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="primary" size="sm" href={WHATSAPP_URL} external>
              WhatsApp Us
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-[var(--radius-button)]"
            style={{ color: "var(--color-brand-earth-700)" }}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              // X icon
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              // Hamburger
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <nav
            className="md:hidden py-4 border-t"
            style={{ borderColor: "var(--color-brand-earth-200)" }}
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2.5 text-sm font-medium rounded-[var(--radius-button)]"
                  style={{ color: "var(--color-brand-earth-800)" }}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 pt-3 border-t" style={{ borderColor: "var(--color-brand-earth-200)" }}>
                <Button variant="primary" size="md" href={WHATSAPP_URL} external>
                  WhatsApp Us
                </Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
