/**
 * Hero — Storytelling Mountain Hero Section
 * Co-Founder & Lead Designer Crafted Architecture
 */

import Link from "next/link";
import { Button } from "@/components/ui/Button";

const WHATSAPP_URL =
  "https://wa.me/91XXXXXXXXXX?text=Hi%20Live%20Local%20Himalaya%2C%20I%20want%20to%20know%20more%20about%20your%20Uttarakhand%20packages.";

export function Hero() {
  return (
    <section className="relative overflow-hidden hero-story-bg pt-6 pb-16 md:pt-10 md:pb-24" aria-label="Hero — Live Local Himalaya">
      <div className="container-base relative z-10">

        {/* Editorial Storytelling Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Story & Call to Action (7 Cols) */}
          <div className="lg:col-span-7 text-left space-y-6">

            {/* Main Editorial Headline */}
            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[var(--color-brand-earth-900)] leading-[1.12] tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Live in the Himalayas.{" "}
              <span className="italic font-normal text-[var(--color-brand-accent-500)] block sm:inline">
                Not just visit them.
              </span>
            </h1>

            {/* Subtitle / Story Intro */}
            <p className="text-base sm:text-lg text-[var(--color-brand-earth-800)] max-w-xl leading-relaxed font-normal">
              Experience the shrines of Char Dham, high-altitude wildflower treks, authentic village homestays, and peaceful mountain remote work retreats — operated directly from Uttarakhand.
            </p>

            {/* Primary & WhatsApp Action CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button variant="primary" size="lg" href="/packages">
                Explore All Packages →
              </Button>

              {/* High Contrast Official WhatsApp CTA */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[var(--color-whatsapp)] text-white text-base font-bold shadow-[0_6px_20px_rgba(37,211,102,0.35)] hover:bg-[var(--color-whatsapp-hover)] hover:scale-[1.02] transition-all"
                style={{ textDecoration: "none" }}
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.572-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
                <span>WhatsApp Us</span>
              </a>
            </div>

            {/* Key Differentiators */}
            <div className="pt-6 border-t border-[var(--color-brand-earth-200)] grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-semibold text-[var(--color-brand-earth-700)]">
              <div className="flex items-center gap-2">
                <span className="text-[var(--color-brand-green-700)]">✓</span> Uttarakhand Local Operators
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[var(--color-brand-green-700)]">✓</span> 10 Curated Packages
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <span className="text-[var(--color-brand-green-700)]">✓</span> Real Village Homestays
              </div>
            </div>

          </div>

          {/* Right Column: Immersive Himalayan Mountain Nature Visual Frame (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[var(--color-brand-earth-200)] bg-[var(--color-brand-green-800)] min-h-[380px] sm:min-h-[440px] flex flex-col justify-end p-8 text-white group">
              
              {/* Mountain Art / Landscape Backdrop Canvas */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage:
                    "radial-gradient(ellipse at 50% 30%, rgba(35, 78, 57, 0.4) 0%, rgba(19, 38, 25, 0.9) 100%), url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop')",
                }}
              />

              {/* Floating Glass Pill Badge Overlay */}
              <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/25 text-[11px] font-bold uppercase tracking-wider text-white shadow-xs">
                  Garhwal & Kumaon Valleys
                </div>

                <h2
                  className="text-2xl sm:text-3xl font-bold leading-tight text-white drop-shadow-md"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Authentic Himalayan Living
                </h2>

                <p className="text-xs sm:text-sm text-white/90 leading-relaxed drop-shadow-sm max-w-md">
                  Experience traditional mountain homestays, local family dining, and serene high-altitude retreats surrounded by pine forests and snow peaks.
                </p>

                <div className="pt-2 flex items-center justify-between border-t border-white/20">
                  <span className="text-xs font-semibold text-white/90">Explore Village Stays</span>
                  <Link
                    href="/live-local"
                    className="text-xs font-bold text-[var(--color-brand-accent-100)] hover:underline flex items-center gap-1"
                  >
                    View Experiences →
                  </Link>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
