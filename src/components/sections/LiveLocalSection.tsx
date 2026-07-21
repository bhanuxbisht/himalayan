/**
 * LiveLocalSection — World-Class Village Experiences Showcase
 * Enforces Hand Pointer Cursors on All Interactive Cards
 */

import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { experiences } from "@/data/experiences";
import type { ExperienceCategory } from "@/lib/schemas";

const CATEGORY_DISPLAY_LABELS: Record<ExperienceCategory, string> = {
  "village-stay": "Homestay",
  nature: "Nature",
  culture: "Culture",
  food: "Cuisine",
};

const CATEGORY_STYLES: Record<ExperienceCategory, string> = {
  "village-stay": "bg-amber-50 text-amber-800 border-amber-200",
  nature: "bg-emerald-50 text-emerald-800 border-emerald-200",
  culture: "bg-sky-50 text-sky-800 border-sky-200",
  food: "bg-orange-50 text-orange-800 border-orange-200",
};

// Vector SVG Icons mapping for all 11 experiences
const EXPERIENCE_VECTOR_ICONS: Record<string, React.ReactNode> = {
  "stay-in-a-himalayan-village": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24">
      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
    </svg>
  ),
  "live-with-local-families": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24">
      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
    </svg>
  ),
  "traditional-garhwali-kumaoni-food": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24">
      <path d="M18.06 23h1.66c.84 0 1.53-.65 1.63-1.47L23 5.05h-5V1h-1.97v4.05h-4.97l1.65 16.48c.1.82.79 1.47 1.63 1.47h1.66l.72-7.22h2.62l.72 7.22zM12 5V1h-2v4H5.03l1.65 16.48c.1.82.79 1.47 1.63 1.47h1.66l.72-7.22h2.62l.72 7.22h1.66c.84 0 1.53-.65 1.63-1.47L18.97 5H12z" />
    </svg>
  ),
  "village-walks": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24">
      <path d="M13.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L4 8.3V13h2V9.6l3.8-.7z" />
    </svg>
  ),
  "farming-experience": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24">
      <path d="M17 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm-5 6c0-2.76 2.24-5 5-5s5 2.24 5 5-2.24 5-5 5-5-2.24-5-5zM3 21v-2c0-2.21 3.58-4 8-4s8 1.79 8 4v2H3z" />
    </svg>
  ),
  "local-festivals": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24">
      <path d="M12 2L9.19 8.63 2 9.24 7.46 13.97 5.82 21 12 17.27 18.18 21 16.54 13.97 22 9.24 14.81 8.63 12 2z" />
    </svg>
  ),
  "hidden-waterfalls": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </svg>
  ),
  "forest-walks": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24">
      <path d="M12 2L4 14h3v8h10v-8h3L12 2zm0 3.8l4.5 6.7H14v6h-4v-6H7.5L12 5.8z" />
    </svg>
  ),
  "stargazing": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24">
      <path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4a1 1 0 0 0 1.25 1.25l1.79-.62C8.93 21.26 10.88 22 13 22c4.97 0 9-4.03 9-9 0-4.97-4.03-9-9-9zm0 16c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z" />
    </svg>
  ),
  "bonfire-evenings": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24">
      <path d="M12 12.9c-2.28 0-4.13 1.85-4.13 4.13s1.85 4.13 4.13 4.13 4.13-1.85 4.13-4.13-1.85-4.13-4.13-4.13zm0 6.75c-1.45 0-2.62-1.17-2.62-2.62 0-.82.38-1.55.97-2.03.3.49.83.83 1.45.83.92 0 1.67-.75 1.67-1.67 0-.25-.06-.48-.15-.7 1.01.4 1.68 1.41 1.68 2.57 0 1.45-1.17 2.62-2.6 2.62zM12 3C9.17 5.92 6.5 9.38 6.5 13.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5C17.5 9.38 14.83 5.92 12 3zm0 14c-1.93 0-3.5-1.57-3.5-3.5 0-2.82 2.05-5.69 3.5-7.55 1.45 1.86 3.5 4.73 3.5 7.55 0 1.93-1.57 3.5-3.5 3.5z" />
    </svg>
  ),
  "photography-tours": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24">
      <path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" />
    </svg>
  ),
};

export function LiveLocalSection() {
  return (
    <section
      id="live-local-section"
      className="pt-16 pb-20 md:pt-24 md:pb-28 bg-white border-t border-slate-200 scroll-mt-24"
      aria-labelledby="live-local-heading"
    >
      <Container>
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="inline-block text-xs font-bold tracking-[0.18em] uppercase text-[var(--color-brand-accent-500)]">
            THE REAL HIMALAYAS
          </span>

          <h2
            id="live-local-heading"
            className="text-4xl sm:text-5xl font-bold text-slate-900 leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Live Local Experiences
          </h2>

          <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
            Authentic village homestays, Garhwali & Kumaoni food, seasonal farming, and local festivals — experience the mountains as a guest, not a tourist.
          </p>
        </div>

        {/* 11 Experiences Grid with Interactive Pointer Cursor on Every Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-14">
          {experiences.map((exp) => {
            const svgIcon = EXPERIENCE_VECTOR_ICONS[exp.slug] ?? (
              <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24">
                <path d="M14 6l-3.8 5.7L8 9 2 18h20L14 6z" />
              </svg>
            );

            return (
              <Link
                key={exp.slug}
                href="/live-local"
                className="story-card-hover flex flex-col justify-between p-6 rounded-3xl bg-white border border-slate-200 shadow-sm cursor-pointer group"
                style={{ textDecoration: "none" }}
              >
                <div className="space-y-4">
                  {/* Vector SVG Badge Header */}
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-full bg-[var(--color-brand-green-50)] border border-[var(--color-brand-green-200)] flex items-center justify-center shadow-2xs group-hover:scale-110 transition-transform">
                      {svgIcon}
                    </div>
                    
                    <span className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${CATEGORY_STYLES[exp.category]}`}>
                      {CATEGORY_DISPLAY_LABELS[exp.category]}
                    </span>
                  </div>

                  <h3
                    className="text-lg font-bold text-slate-900 leading-snug group-hover:text-[var(--color-brand-green-700)] transition-colors"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {exp.name}
                  </h3>

                  {/* 14px Description Text */}
                  <p className="text-sm text-slate-700 leading-relaxed font-normal">
                    {exp.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom CTA Row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <Link
            href="/live-local"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[var(--color-brand-accent-500)] text-white text-base font-bold shadow-[0_4px_14px_rgba(217,102,33,0.3)] hover:bg-[var(--color-brand-accent-600)] hover:scale-[1.02] transition-all cursor-pointer"
            style={{ textDecoration: "none" }}
          >
            Explore Village Homestays →
          </Link>
          
          <p className="text-sm font-medium text-slate-600">
            Available as add-ons to packages or standalone homestay bookings.
          </p>
        </div>
      </Container>
    </section>
  );
}
