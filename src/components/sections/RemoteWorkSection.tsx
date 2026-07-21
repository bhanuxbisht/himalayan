/**
 * RemoteWorkSection — World-Class Storytelling Remote Work Stays
 * Enforces Hand Pointer Cursors on All Plan Cards
 */

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ContentPending } from "@/components/ui/ContentPending";
import { formatPrice } from "@/lib/utils";
import { remoteWorkPlans } from "@/data/remote-work-plans";

// Vector SVG Icons for each plan duration
const PLAN_BADGES: Record<string, { label: string; svg: React.ReactNode }> = {
  "remote-work-15-days": {
    label: "15 Days",
    svg: (
      <svg className="w-4 h-4 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24">
        <path d="M14 6l-3.8 5.7L8 9 2 18h20L14 6z" />
      </svg>
    ),
  },
  "remote-work-20-days": {
    label: "20 Days",
    svg: (
      <svg className="w-4 h-4 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24">
        <path d="M12 2L1 21h22L12 2zm0 3.8l7.5 13.2H4.5L12 5.8z" />
      </svg>
    ),
  },
  "remote-work-30-days": {
    label: "30 Days",
    svg: (
      <svg className="w-4 h-4 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24">
        <path d="M12 3L2 19h20L12 3zm0 4.5l5.5 8.5h-11L12 7.5z" />
      </svg>
    ),
  },
  "remote-work-custom-stay": {
    label: "Custom Stay",
    svg: (
      <svg className="w-4 h-4 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24">
        <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2z" />
      </svg>
    ),
  },
};

export function RemoteWorkSection() {
  return (
    <section
      className="section-padding bg-white border-t border-slate-200"
      aria-labelledby="remote-work-heading"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Column: Copy Block (6 Cols) */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block text-xs font-bold tracking-[0.18em] uppercase text-[var(--color-brand-accent-500)]">
              WORK FROM THE MOUNTAINS
            </span>

            <h2
              id="remote-work-heading"
              className="text-4xl sm:text-5xl font-bold text-slate-900 leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Remote Work Stays
            </h2>

            <p className="text-base text-slate-700 leading-relaxed font-normal">
              Your office has a Himalayan view. Live in a quiet mountain village, work at your own pace with reliable Wi-Fi, and spend weekends exploring alpine trails.
            </p>

            {/* Included Specifications */}
            {remoteWorkPlans[0] && (
              <div className="pt-2 space-y-3.5">
                <h3 className="text-xs font-bold tracking-wider uppercase text-slate-400">
                  Every Stay Includes
                </h3>

                <ul className="space-y-2.5">
                  {remoteWorkPlans[0].inclusions.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm font-medium text-slate-800">
                      <div className="w-5 h-5 rounded-full bg-[var(--color-brand-green-100)] text-[var(--color-brand-green-700)] flex items-center justify-center text-xs font-bold flex-shrink-0">
                        ✓
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Refined Terracotta Primary Accent CTA Button */}
            <div className="pt-3">
              <Link
                href="/remote-work"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[var(--color-brand-accent-500)] text-white text-sm font-bold shadow-[0_4px_14px_rgba(217,102,33,0.3)] hover:bg-[var(--color-brand-accent-600)] hover:scale-[1.02] transition-all cursor-pointer"
                style={{ textDecoration: "none" }}
              >
                View Remote Work Plans →
              </Link>
            </div>
          </div>

          {/* Right Column: 4 Interactive Plan Cards with Pointer Cursor (6 Cols) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {remoteWorkPlans.map((plan) => {
              const badge = PLAN_BADGES[plan.slug] ?? {
                label: plan.durationLabel,
                svg: (
                  <svg className="w-4 h-4 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24">
                    <path d="M12 2L1 21h22L12 2z" />
                  </svg>
                ),
              };

              return (
                <Link
                  key={plan.slug}
                  href="/remote-work"
                  className="story-card-hover flex flex-col justify-between p-6 rounded-3xl bg-white border border-slate-200 shadow-xs cursor-pointer group"
                  style={{ textDecoration: "none" }}
                >
                  <div className="space-y-3">
                    {/* Vector SVG Icon Header */}
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[var(--color-brand-green-50)] border border-[var(--color-brand-green-200)] flex items-center justify-center shadow-2xs group-hover:scale-110 transition-transform">
                        {badge.svg}
                      </div>
                      <h3
                        className="text-lg font-bold text-slate-900 group-hover:text-[var(--color-brand-green-700)] transition-colors"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {plan.durationLabel}
                      </h3>
                    </div>

                    {/* Bullet Highlights */}
                    {plan.highlights.length > 0 && (
                      <ul className="space-y-1.5 pt-1">
                        {plan.highlights.map((h) => (
                          <li key={h} className="text-xs font-medium text-slate-600 flex items-start gap-2">
                            <span className="text-[var(--color-brand-green-700)] font-bold">—</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Price Tag */}
                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Pricing</span>
                    {plan.priceFrom ? (
                      <span className="text-xs font-extrabold text-[var(--color-brand-green-800)]">
                        From {formatPrice(plan.priceFrom)}
                      </span>
                    ) : (
                      <ContentPending variant="inline" label="Price on Request" />
                    )}
                  </div>
                </Link>
              );
            })}
          </div>

        </div>
      </Container>
    </section>
  );
}
