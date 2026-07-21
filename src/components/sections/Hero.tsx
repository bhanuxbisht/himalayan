/**
 * Hero — Homepage hero section
 *
 * Phase 3: Static layout with ContentPending image placeholder.
 * Phase 3+ Enhancement: 2.5D CSS scroll-driven parallax layers will be
 *                        added here once real photography is confirmed.
 *
 * Content: brand tagline, subheading, two CTAs (browse packages + WhatsApp).
 * Named export per RULES.md 3.2.
 */

import { Button } from "@/components/ui/Button";
import { ContentPending } from "@/components/ui/ContentPending";

// TODO Phase 6: replace with real WhatsApp number
const WHATSAPP_URL =
  "https://wa.me/91XXXXXXXXXX?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20your%20Uttarakhand%20packages.";

export function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      aria-label="Hero — Live Local Himalaya"
    >
      {/* Background image layer — ContentPending until photography confirmed */}
      <div className="relative w-full" style={{ minHeight: "560px" }}>
        <ContentPending
          variant="image"
          label="Hero Photography"
          hint="Real Uttarakhand mountain photography replaces this in Phase 3 enhancement"
          aspectRatio="21/9"
          className="w-full rounded-none"
        />

        {/* Overlay for text legibility — retained when real image arrives */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
          style={{
            background: "linear-gradient(to bottom, rgba(18,32,24,0.3) 0%, rgba(18,32,24,0.6) 100%)",
          }}
        >
          {/* Eyebrow */}
          <p
            className="text-xs font-semibold tracking-[0.2em] uppercase mb-4"
            style={{ color: "var(--color-brand-accent-200)" }}
          >
            Uttarakhand, India
          </p>

          {/* Main headline */}
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 max-w-3xl"
            style={{ fontFamily: "var(--font-heading)", lineHeight: 1.15 }}
          >
            Live in the Himalayas.
            <br />
            <span style={{ color: "var(--color-brand-accent-200)" }}>
              Not just visit them.
            </span>
          </h1>

          {/* Supporting line */}
          <p
            className="text-base md:text-lg text-white/90 mb-8 max-w-xl leading-relaxed"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Char Dham Yatra, Himalayan treks, village homestays, and remote work
            stays — all from a company that actually lives here.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button variant="primary" size="lg" href="/packages">
              Browse Packages
            </Button>
            <Button
              variant="secondary"
              size="lg"
              href={WHATSAPP_URL}
              external
              className="border-white text-white hover:bg-white/10"
            >
              WhatsApp Us
            </Button>
          </div>
        </div>
      </div>

      {/* Trust strip below hero */}
      <div
        className="border-t border-b"
        style={{
          backgroundColor: "var(--color-brand-green-800)",
          borderColor: "var(--color-brand-green-700)",
        }}
      >
        <div className="container-base py-4">
          <ul
            className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-white/80"
            role="list"
            aria-label="Key features"
          >
            {[
              "Uttarakhand-based & locally operated",
              "10 curated tour packages",
              "Village homestays & local families",
              "Remote work mountain stays",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: "var(--color-brand-accent-400)" }}
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
