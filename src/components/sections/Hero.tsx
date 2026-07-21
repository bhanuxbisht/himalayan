/**
 * Hero — Full-Width Authentic Uttarakhand Photography Storytelling Hero Section
 * Inspired by Seematra & World-Class Luxury Travel Aesthetics
 */

import { Button } from "@/components/ui/Button";

const WHATSAPP_URL =
  "https://wa.me/91XXXXXXXXXX?text=Hi%20Live%20Local%20Himalaya%2C%20I%20want%20to%20know%20more%20about%20your%20Uttarakhand%20packages.";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-4 pb-12" aria-label="Hero — Live Local Himalaya">
      {/* Full-Width Authentic Uttarakhand Photography Canvas */}
      <div className="relative w-full min-h-[520px] sm:min-h-[600px] md:min-h-[660px] flex items-center justify-center rounded-3xl overflow-hidden shadow-2xl mx-auto max-w-[1380px] px-4">

        {/* High-Resolution Uttarakhand Mountain & Village Photography Backdrop */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, rgba(15, 23, 42, 0.55) 0%, rgba(15, 23, 42, 0.35) 50%, rgba(255, 255, 255, 1) 100%), url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2000&auto=format&fit=crop')",
          }}
        />

        {/* Centered Editorial Storytelling Content */}
        <div className="relative z-10 container-base text-center py-16 px-4 space-y-6 max-w-4xl mx-auto">

          {/* Main Editorial Headline */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.12] tracking-tight drop-shadow-lg"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Live in the Himalayas.{" "}
            <span className="italic font-normal text-[var(--color-brand-accent-300)] block sm:inline">
              Not just visit them.
            </span>
          </h1>

          {/* Subtitle Paragraph */}
          <p className="text-base sm:text-lg md:text-xl text-white/95 max-w-2xl mx-auto leading-relaxed font-normal drop-shadow-md">
            Char Dham Yatras, wildflower treks, authentic village homestays, and remote work stays — operated directly by mountain families in Uttarakhand.
          </p>

          {/* High-Contrast Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            {/* Primary Terracotta Accent Button */}
            <a
              href="/packages"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[var(--color-brand-accent-500)] text-white text-base font-bold shadow-[0_6px_20px_rgba(217,102,33,0.4)] hover:bg-[var(--color-brand-accent-600)] hover:scale-[1.02] transition-all w-full sm:w-auto cursor-pointer"
              style={{ textDecoration: "none" }}
            >
              Explore All Packages →
            </a>

            {/* Official WhatsApp Button */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[var(--color-whatsapp)] text-white text-base font-bold shadow-[0_6px_20px_rgba(37,211,102,0.4)] hover:bg-[var(--color-whatsapp-hover)] hover:scale-[1.02] transition-all w-full sm:w-auto cursor-pointer"
              style={{ textDecoration: "none" }}
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.572-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              <span>WhatsApp Us</span>
            </a>
          </div>

        </div>

      </div>

      {/* Floating Sleek Trust Ribbon Container */}
      <div className="container-base -mt-8 relative z-20">
        <div className="bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-full py-4 px-6 md:px-10 shadow-lg max-w-4xl mx-auto">
          <ul
            className="flex flex-wrap justify-center items-center gap-x-8 gap-y-3 text-xs sm:text-sm text-slate-800 font-semibold"
            role="list"
          >
            <li className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-[var(--color-brand-green-100)] text-[var(--color-brand-green-700)] flex items-center justify-center text-xs font-bold">
                ✓
              </div>
              <span>Uttarakhand Local Operators</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-[var(--color-brand-green-100)] text-[var(--color-brand-green-700)] flex items-center justify-center text-xs font-bold">
                ✓
              </div>
              <span>10 Curated Tour Packages</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-[var(--color-brand-green-100)] text-[var(--color-brand-green-700)] flex items-center justify-center text-xs font-bold">
                ✓
              </div>
              <span>Real Village Homestays</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
