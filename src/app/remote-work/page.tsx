/**
 * /remote-work — Full Dedicated Remote Work Stays Page
 * Phase 5 — Storytelling hero + 4 plan cards + inclusions + WhatsApp CTA
 */

import type { Metadata } from "next";
import Link from "next/link";
import { ContentPending } from "@/components/ui/ContentPending";
import { remoteWorkPlans } from "@/data/remote-work-plans";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Remote Work Stays in Uttarakhand — Mountain Villages | Live Local Himalaya",
  description:
    "Work remotely from a Himalayan village — 15, 20, 30 day stays or custom duration. Homestay accommodation, all meals, weekend treks, and reliable Wi-Fi (where available). Uttarakhand, India.",
};

const WHATSAPP_URL =
  "https://wa.me/91XXXXXXXXXX?text=Hi%20Live%20Local%20Himalaya%2C%20I%27m%20interested%20in%20a%20remote%20work%20stay%20in%20Uttarakhand.";

const PLAN_ICONS: Record<string, React.ReactNode> = {
  "remote-work-15-days": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24">
      <path d="M14 6l-3.8 5.7L8 9 2 18h20L14 6z" />
    </svg>
  ),
  "remote-work-20-days": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24">
      <path d="M12 2L1 21h22L12 2zm0 3.8l7.5 13.2H4.5L12 5.8z" />
    </svg>
  ),
  "remote-work-30-days": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24">
      <path d="M12 3L2 19h20L12 3zm0 4.5l5.5 8.5h-11L12 7.5z" />
    </svg>
  ),
  "remote-work-custom-stay": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24">
      <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2z" />
    </svg>
  ),
};

const STANDARD_INCLUSIONS = remoteWorkPlans[0]?.inclusions ?? [];

const WHY_REMOTE = [
  {
    title: "Real Village, Not a Resort",
    body: "You're staying with a family in a working mountain village — not in a purpose-built coworking retreat. The difference is real.",
  },
  {
    title: "Work Hours Your Own",
    body: "No forced itinerary. Mornings can be work hours. Afternoons can be walks. Structure it around your projects.",
  },
  {
    title: "Weekends on Trails",
    body: "Every stay includes weekend experiences — treks, nature walks, or local festivals depending on season and availability.",
  },
  {
    title: "Honest About Connectivity",
    body: "Wi-Fi is available where infrastructure supports it. We'll tell you what to expect at your specific location before you book.",
  },
];

export default function RemoteWorkPage() {
  return (
    <main id="main-content">

        {/* Hero */}
        <section className="bg-white pt-10 pb-14 border-b border-slate-200">
          <div className="container-base">
            <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[var(--color-brand-green-700)] transition-colors" style={{ textDecoration: "none" }}>Home</Link>
              <span>/</span>
              <span className="text-slate-800 font-semibold">Remote Work</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-5">
                <span className="inline-block text-xs font-bold tracking-[0.18em] uppercase text-[var(--color-brand-accent-500)]">
                  WORK FROM THE MOUNTAINS
                </span>
                <h1
                  className="text-4xl sm:text-5xl font-bold text-slate-900 leading-tight"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Remote Work Stays
                </h1>
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
                  Your office has a Himalayan view. Live in a quiet mountain village, work at your own pace, and spend weekends exploring alpine trails — not sitting in a coworking space.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[var(--color-whatsapp)] text-white text-base font-bold shadow-[0_6px_20px_rgba(37,211,102,0.35)] hover:bg-[var(--color-whatsapp-hover)] hover:scale-[1.02] transition-all cursor-pointer"
                    style={{ textDecoration: "none" }}
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.572-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" /></svg>
                    Enquire on WhatsApp
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-white text-slate-700 text-sm font-semibold border border-slate-200 hover:border-slate-300 transition-all cursor-pointer"
                    style={{ textDecoration: "none" }}
                  >
                    Send an Enquiry →
                  </Link>
                </div>
              </div>

              {/* Why Remote Work Here */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WHY_REMOTE.map((item) => (
                  <div key={item.title} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4 Plan Cards */}
        <section className="bg-white py-16 border-b border-slate-200" aria-labelledby="plans-heading">
          <div className="container-base">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
              <h2
                id="plans-heading"
                className="text-3xl sm:text-4xl font-bold text-slate-900"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Choose Your Duration
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                All plans include the same full set of inclusions. Longer stays offer more weekend experiences.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {remoteWorkPlans.map((plan) => {
                const icon = PLAN_ICONS[plan.slug];
                return (
                  <article
                    key={plan.slug}
                    className="story-card-hover flex flex-col p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[var(--color-brand-green-50)] border border-[var(--color-brand-green-200)] flex items-center justify-center">
                        {icon}
                      </div>
                      <h3
                        className="text-xl font-bold text-slate-900"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {plan.durationLabel}
                      </h3>
                    </div>

                    {plan.highlights.length > 0 && (
                      <ul className="space-y-2 flex-1">
                        {plan.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2 text-sm text-slate-700 font-medium">
                            <span className="text-[var(--color-brand-green-700)] font-bold flex-shrink-0">—</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Pricing</span>
                      {plan.priceFrom ? (
                        <span className="text-sm font-extrabold text-[var(--color-brand-green-800)]">
                          From {formatPrice(plan.priceFrom)}
                        </span>
                      ) : (
                        <ContentPending variant="inline" label="Price on Request" />
                      )}
                    </div>

                    <a
                      href={`${WHATSAPP_URL.replace("interested%20in%20a%20remote%20work%20stay", `interested%20in%20the%20${encodeURIComponent(plan.durationLabel)}%20remote%20work%20stay`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-[var(--color-brand-green-700)] text-white text-sm font-bold hover:bg-[var(--color-brand-green-800)] transition-all cursor-pointer"
                      style={{ textDecoration: "none" }}
                    >
                      Enquire →
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Every Stay Includes */}
        <section className="bg-slate-50 py-16 border-b border-slate-200" aria-labelledby="inclusions-heading">
          <div className="container-base">
            <div className="max-w-3xl mx-auto">
              <h2
                id="inclusions-heading"
                className="text-3xl sm:text-4xl font-bold text-slate-900 mb-10 text-center"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Every Stay Includes
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {STANDARD_INCLUSIONS.map((item) => (
                  <div key={item} className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-200">
                    <div className="w-6 h-6 rounded-full bg-[var(--color-brand-green-100)] text-[var(--color-brand-green-700)] flex items-center justify-center text-xs font-bold flex-shrink-0">
                      ✓
                    </div>
                    <span className="text-sm text-slate-800 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-white py-16">
          <div className="container-base max-w-3xl mx-auto text-center space-y-6">
            <h2
              className="text-2xl sm:text-3xl font-bold text-slate-900"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Ready to Work from the Mountains?
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Tell us your dates, preferred duration, and whether you need a solo setup or space for a team. We'll share availability and connectivity details for your location.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[var(--color-whatsapp)] text-white text-base font-bold shadow-[0_6px_20px_rgba(37,211,102,0.35)] hover:bg-[var(--color-whatsapp-hover)] hover:scale-[1.02] transition-all cursor-pointer"
              style={{ textDecoration: "none" }}
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.572-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" /></svg>
              Chat on WhatsApp Now
            </a>
          </div>
        </section>

      </main>
  );
}
