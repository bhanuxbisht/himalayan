/**
 * /live-local — Full Dedicated Live Local Page
 * Phase 5 — Storytelling hero + all 11 experiences + how it works + WhatsApp CTA
 */

import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { experiences } from "@/data/experiences";
import type { ExperienceCategory } from "@/lib/schemas";

export const metadata: Metadata = {
  title: "Live Local Experiences — Himalayan Village Homestays | Live Local Himalaya",
  description:
    "Live like a local in Uttarakhand — authentic village homestays, Garhwali & Kumaoni food, local festivals, farming, forest walks, and stargazing. Not a resort. The real Himalayas.",
};

const WHATSAPP_URL =
  "https://wa.me/91XXXXXXXXXX?text=Hi%20Live%20Local%20Himalaya%2C%20I%27m%20interested%20in%20a%20village%20homestay%20experience%20in%20Uttarakhand.";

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

const EXPERIENCE_ICONS: Record<string, React.ReactNode> = {
  "stay-himalayan-village": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" /></svg>
  ),
  "live-with-local-families": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" /></svg>
  ),
  "traditional-garhwali-kumaoni-food": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24"><path d="M18.06 23h1.66c.84 0 1.53-.65 1.63-1.47L23 5.05h-5V1h-1.97v4.05h-4.97l1.65 16.48c.1.82.79 1.47 1.63 1.47h1.66l.72-7.22h2.62l.72 7.22zM12 5V1h-2v4H5.03l1.65 16.48c.1.82.79 1.47 1.63 1.47h1.66l.72-7.22h2.62l.72 7.22h1.66c.84 0 1.53-.65 1.63-1.47L18.97 5H12z" /></svg>
  ),
  "village-walks": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24"><path d="M13.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L4 8.3V13h2V9.6l3.8-.7z" /></svg>
  ),
  "farming-experience": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24"><path d="M17 8C8 10 5.9 16.17 3.82 21H5.71c.98-2.37 2.14-4.78 4.29-6.49V21h2v-9.5c1-.26 2-.41 3-.41V21h2V8z" /></svg>
  ),
  "local-festivals": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24"><path d="M12 2L9.19 8.63 2 9.24 7.46 13.97 5.82 21 12 17.27 18.18 21 16.54 13.97 22 9.24 14.81 8.63 12 2z" /></svg>
  ),
  "hidden-waterfalls": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" /></svg>
  ),
  "forest-walks": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24"><path d="M12 2L4 14h3v8h10v-8h3L12 2zm0 3.8l4.5 6.7H14v6h-4v-6H7.5L12 5.8z" /></svg>
  ),
  "stargazing": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24"><path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4a1 1 0 0 0 1.25 1.25l1.79-.62C8.93 21.26 10.88 22 13 22c4.97 0 9-4.03 9-9 0-4.97-4.03-9-9-9zm0 16c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z" /></svg>
  ),
  "bonfire-evenings": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24"><path d="M12 3C9.17 5.92 6.5 9.38 6.5 13.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5C17.5 9.38 14.83 5.92 12 3zm0 14c-1.93 0-3.5-1.57-3.5-3.5 0-2.82 2.05-5.69 3.5-7.55 1.45 1.86 3.5 4.73 3.5 7.55 0 1.93-1.57 3.5-3.5 3.5z" /></svg>
  ),
  "photography-tours": (
    <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24"><path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" /></svg>
  ),
};

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Tell Us Your Dates",
    body: "Contact us on WhatsApp or through the enquiry form. Share your dates, group size, and interests.",
  },
  {
    step: "02",
    title: "We Match You to a Village",
    body: "Based on season and availability, we connect you with a host family in Garhwal or Kumaon — where the experience is genuine, not packaged.",
  },
  {
    step: "03",
    title: "Live, Eat & Explore",
    body: "Arrive, settle in, and let village life unfold at its own pace. We stay available for support throughout your stay.",
  },
];

export default function LiveLocalPage() {
  return (
    <main id="main-content">

        {/* Hero */}
        <section className="bg-white pt-10 pb-12 border-b border-slate-200">
          <div className="container-base">
            <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[var(--color-brand-green-700)] transition-colors" style={{ textDecoration: "none" }}>Home</Link>
              <span>/</span>
              <span className="text-slate-800 font-semibold">Live Local</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-5">
                <span className="inline-block text-xs font-bold tracking-[0.18em] uppercase text-[var(--color-brand-accent-500)]">
                  THE REAL HIMALAYAS
                </span>

                <h1
                  className="text-4xl sm:text-5xl font-bold text-slate-900 leading-tight"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Live Local Experiences
                </h1>

                <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
                  Sleep in a stone house. Cook on a wood fire. Walk trails that connect villages. This is Uttarakhand as the people who live here know it — not as a tourist destination.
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

              {/* Feature Grid — Quick Glance Stats */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "11 Experiences", sub: "Village stays to photography tours" },
                  { label: "Garhwal & Kumaon", sub: "Host families across both regions" },
                  { label: "Year-Round", sub: "Seasonal experiences matched to dates" },
                  { label: "Direct Booking", sub: "No middlemen — WhatsApp enquiry" },
                ].map((stat) => (
                  <div key={stat.label} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-base font-bold text-slate-900">{stat.label}</span>
                    <p className="text-xs text-slate-500 font-normal leading-snug">{stat.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 11 Experiences Grid */}
        <section className="bg-white py-16 border-b border-slate-200" aria-labelledby="experiences-heading">
          <div className="container-base">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
              <h2
                id="experiences-heading"
                className="text-3xl sm:text-4xl font-bold text-slate-900"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Available Experiences
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Add any of these as a standalone stay or as an add-on to a tour package.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {experiences.map((exp) => {
                const icon = EXPERIENCE_ICONS[exp.slug] ?? (
                  <svg className="w-5 h-5 fill-current text-[var(--color-brand-green-700)]" viewBox="0 0 24 24"><path d="M14 6l-3.8 5.7L8 9 2 18h20L14 6z" /></svg>
                );
                return (
                  <article
                    key={exp.slug}
                    className="story-card-hover flex flex-col p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-full bg-[var(--color-brand-green-50)] border border-[var(--color-brand-green-200)] flex items-center justify-center">
                        {icon}
                      </div>
                      <span className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${CATEGORY_STYLES[exp.category]}`}>
                        {CATEGORY_DISPLAY_LABELS[exp.category]}
                      </span>
                    </div>

                    <h3
                      className="text-lg font-bold text-slate-900 leading-snug"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {exp.name}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
                      {exp.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-slate-50 py-16 border-b border-slate-200" aria-labelledby="how-it-works-heading">
          <div className="container-base">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
              <h2
                id="how-it-works-heading"
                className="text-3xl sm:text-4xl font-bold text-slate-900"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                How It Works
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                We don't run cookie-cutter village tours. Every stay is arranged directly with a real host family.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {HOW_IT_WORKS.map((step) => (
                <div key={step.step} className="flex flex-col items-start p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[var(--color-brand-green-700)] text-white flex items-center justify-center text-lg font-bold shadow-md">
                    {step.step}
                  </div>
                  <h3
                    className="text-xl font-bold text-slate-900"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WhatsApp CTA */}
        <section className="bg-white py-16">
          <div className="container-base max-w-3xl mx-auto text-center space-y-6">
            <h2
              className="text-2xl sm:text-3xl font-bold text-slate-900"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Ready to Live Like a Local?
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Tell us your dates and interests. We'll match you with a host family in Garhwal or Kumaon that fits your group.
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
