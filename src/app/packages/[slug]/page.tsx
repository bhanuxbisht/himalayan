/**
 * /packages/[slug] — Package Detail Page
 * Phase 4 — Full detail layout: hero, info, highlights, itinerary, booking CTA
 * RULES.md 3.5 — All pending content uses <ContentPending> — no fabrication.
 */

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ContentPending } from "@/components/ui/ContentPending";
import { packages, getPackageBySlug } from "@/data/packages";
import type { Package } from "@/lib/schemas";

interface Props {
  params: Promise<{ slug: string }>;
}

const DIFFICULTY_LABELS: Record<string, string> = {
  easy: "Easy",
  moderate: "Moderate",
  challenging: "Challenging",
  strenuous: "Strenuous",
};

const DIFFICULTY_COLORS: Record<string, string> = {
  easy: "bg-emerald-50 text-emerald-800 border-emerald-200",
  moderate: "bg-amber-50 text-amber-800 border-amber-200",
  challenging: "bg-orange-50 text-orange-800 border-orange-200",
  strenuous: "bg-red-50 text-red-800 border-red-200",
};

const CATEGORY_LABELS: Record<string, string> = {
  yatra: "Yatra & Pilgrimage",
  trek: "Trek",
  "hill-station": "Hill Station",
  wildlife: "Wildlife Safari",
};

const WHATSAPP_BASE = "https://wa.me/91XXXXXXXXXX?text=";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) return { title: "Package Not Found | Live Local Himalaya" };

  return {
    title: pkg.metaTitle ?? `${pkg.name} | Live Local Himalaya`,
    description:
      pkg.metaDescription ??
      `${pkg.name} — ${pkg.tagline ?? "Uttarakhand tour package by Live Local Himalaya."}`,
  };
}

export async function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export default async function PackageDetailPage({ params }: Props) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);

  if (!pkg) notFound();

  const whatsappMsg = encodeURIComponent(
    `Hi Live Local Himalaya, I'm interested in the ${pkg.name} package. Could you share details & pricing?`
  );
  const whatsappUrl = `${WHATSAPP_BASE}${whatsappMsg}`;

  return (
    <main id="main-content">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-slate-200 pt-4 pb-0">
          <div className="container-base">
            <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium py-3" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[var(--color-brand-green-700)] transition-colors" style={{ textDecoration: "none" }}>Home</Link>
              <span>/</span>
              <Link href="/packages" className="hover:text-[var(--color-brand-green-700)] transition-colors" style={{ textDecoration: "none" }}>Packages</Link>
              <span>/</span>
              <span className="text-slate-800 font-semibold">{pkg.name}</span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <section className="bg-white pt-8 pb-12">
          <div className="container-base">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

              {/* Left — Image + Category */}
              <div className="lg:col-span-7">
                {pkg.heroImage ? (
                  <div className="rounded-3xl overflow-hidden" style={{ aspectRatio: "16/10" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={pkg.heroImage}
                      alt={pkg.name}
                      className="w-full h-full object-cover"
                      loading="eager"
                    />
                  </div>
                ) : (
                  <ContentPending
                    variant="image"
                    label="Package Photo — Coming Soon"
                    aspectRatio="16/10"
                    className="rounded-3xl"
                  />
                )}
              </div>

              {/* Right — Details + Sticky Booking CTA */}
              <div className="lg:col-span-5 space-y-6">
                {/* Category + Difficulty Chips */}
                <div className="flex flex-wrap gap-2">
                  <span className="inline-block text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-[var(--color-brand-green-100)] text-[var(--color-brand-green-800)] border border-[var(--color-brand-green-200)]">
                    {CATEGORY_LABELS[pkg.category] ?? pkg.category}
                  </span>
                  {pkg.difficultyLevel && (
                    <span className={`inline-block text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full border ${DIFFICULTY_COLORS[pkg.difficultyLevel] ?? "bg-slate-50 text-slate-600 border-slate-200"}`}>
                      {DIFFICULTY_LABELS[pkg.difficultyLevel] ?? pkg.difficultyLevel}
                    </span>
                  )}
                </div>

                {/* Name + Tagline */}
                <div>
                  <h1
                    className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-3"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {pkg.name}
                  </h1>
                  {pkg.tagline && (
                    <p className="text-base text-slate-600 leading-relaxed font-normal">{pkg.tagline}</p>
                  )}
                </div>

                {/* Best Season */}
                {pkg.bestSeason && (
                  <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <div className="w-9 h-9 rounded-full bg-[var(--color-brand-green-100)] text-[var(--color-brand-green-700)] flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" />
                      </svg>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold tracking-widest uppercase text-slate-400 block">Best Season</span>
                      <span className="text-sm font-semibold text-slate-800">{pkg.bestSeason}</span>
                    </div>
                  </div>
                )}

                {/* Duration + Price */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-slate-400 block mb-1">Duration</span>
                    {pkg.durationDays ? (
                      <span className="text-lg font-bold text-slate-900">{pkg.durationDays}N/{pkg.durationDays + 1}D</span>
                    ) : (
                      <ContentPending variant="inline" label="On Request" />
                    )}
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-slate-400 block mb-1">Starting From</span>
                    {pkg.priceFrom ? (
                      <span className="text-lg font-bold text-[var(--color-brand-green-700)]">₹{pkg.priceFrom.toLocaleString("en-IN")}</span>
                    ) : (
                      <ContentPending variant="inline" label="Price on Request" />
                    )}
                  </div>
                </div>

                {/* WhatsApp Booking CTA */}
                <div className="space-y-3 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 w-full px-6 py-3.5 rounded-full bg-[var(--color-whatsapp)] text-white text-base font-bold shadow-[0_6px_20px_rgba(37,211,102,0.35)] hover:bg-[var(--color-whatsapp-hover)] hover:scale-[1.01] transition-all cursor-pointer"
                    style={{ textDecoration: "none" }}
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.572-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                    </svg>
                    Enquire on WhatsApp
                  </a>
                  <Link
                    href="/contact"
                    className="flex items-center justify-center gap-2 w-full px-6 py-3 rounded-full bg-white text-slate-800 text-sm font-semibold border border-slate-200 hover:border-[var(--color-brand-green-300)] hover:text-[var(--color-brand-green-700)] transition-all cursor-pointer"
                    style={{ textDecoration: "none" }}
                  >
                    Send a Detailed Enquiry →
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Highlights */}
        <section className="bg-slate-50 border-t border-slate-200 py-14">
          <div className="container-base">
            <h2
              className="text-2xl sm:text-3xl font-bold text-slate-900 mb-8"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Package Highlights
            </h2>
            {pkg.highlights.length > 0 ? (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {pkg.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-slate-200">
                    <div className="w-6 h-6 rounded-full bg-[var(--color-brand-green-100)] text-[var(--color-brand-green-700)] flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      ✓
                    </div>
                    <span className="text-sm text-slate-800 font-medium leading-relaxed">{h}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <ContentPending
                variant="block"
                label="Package Highlights"
                hint="Detailed highlights will be added once confirmed with the team."
              />
            )}
          </div>
        </section>

        {/* Itinerary */}
        <section className="bg-white border-t border-slate-200 py-14">
          <div className="container-base">
            <h2
              className="text-2xl sm:text-3xl font-bold text-slate-900 mb-8"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Day-by-Day Itinerary
            </h2>
            {pkg.itinerary.length > 0 ? (
              <ol className="space-y-6 relative before:absolute before:left-5 before:top-0 before:bottom-0 before:w-px before:bg-slate-200">
                {pkg.itinerary.map((day) => (
                  <li key={day.day} className="relative flex gap-6 pl-16">
                    <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-[var(--color-brand-green-700)] text-white flex items-center justify-center text-sm font-bold shadow-md">
                      {day.day}
                    </div>
                    <div className="flex-1 pb-6">
                      <h3 className="text-base font-bold text-slate-900 mb-1">{day.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{day.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <ContentPending
                variant="block"
                label="Day-by-Day Itinerary"
                hint="Detailed day-by-day itinerary will be provided once confirmed with the team. Contact us on WhatsApp for a preliminary plan."
              />
            )}
          </div>
        </section>

        {/* Inclusions / Exclusions */}
        <section className="bg-slate-50 border-t border-slate-200 py-14">
          <div className="container-base">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

              {/* Inclusions */}
              <div>
                <h2
                  className="text-xl sm:text-2xl font-bold text-slate-900 mb-6"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  What's Included
                </h2>
                {pkg.inclusions.length > 0 ? (
                  <ul className="space-y-3">
                    {pkg.inclusions.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-slate-800 font-medium">
                        <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                          ✓
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ContentPending variant="block" label="Inclusions" hint="Will be confirmed with the team." />
                )}
              </div>

              {/* Exclusions */}
              <div>
                <h2
                  className="text-xl sm:text-2xl font-bold text-slate-900 mb-6"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Not Included
                </h2>
                {pkg.exclusions.length > 0 ? (
                  <ul className="space-y-3">
                    {pkg.exclusions.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-slate-700 font-medium">
                        <div className="w-5 h-5 rounded-full bg-red-50 text-red-600 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                          ✕
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ContentPending variant="block" label="Exclusions" hint="Will be confirmed with the team." />
                )}
              </div>

            </div>
          </div>
        </section>

        {/* Bottom Booking CTA */}
        <section className="bg-white border-t border-slate-200 py-14">
          <div className="container-base max-w-3xl mx-auto text-center space-y-6">
            <h2
              className="text-2xl sm:text-3xl font-bold text-slate-900"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Ready to plan your {pkg.name}?
            </h2>
            <p className="text-base text-slate-600 leading-relaxed font-normal">
              Message us directly on WhatsApp for availability, pricing, and a personalised itinerary — built around your dates and group size.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[var(--color-whatsapp)] text-white text-base font-bold shadow-[0_6px_20px_rgba(37,211,102,0.35)] hover:bg-[var(--color-whatsapp-hover)] hover:scale-[1.02] transition-all cursor-pointer"
                style={{ textDecoration: "none" }}
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.572-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
                Enquire on WhatsApp
              </a>
              <Link
                href="/packages"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-white text-slate-700 text-sm font-semibold border border-slate-200 hover:border-slate-300 transition-all cursor-pointer"
                style={{ textDecoration: "none" }}
              >
                ← Browse All Packages
              </Link>
            </div>
          </div>
        </section>

      </main>
  );
}
