/**
 * STYLE GUIDE — Phase 2 Visual Identity Reference
 *
 * URL: /style-guide
 * Purpose: View all design tokens and UI components in-browser before
 *          building real pages. This is the Phase 2 deliverable — confirm
 *          everything looks right here before Phase 3 begins.
 *
 * This page is NOT linked in the site navigation — it is an internal tool.
 */

import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContentPending } from "@/components/ui/ContentPending";

export const metadata: Metadata = {
  title: "Style Guide — Phase 2 | Live Local Himalaya",
  description: "Internal design system reference — not indexed.",
  robots: { index: false, follow: false },
};

// ---------------------------------------------------------------------------
// Sub-section wrapper
// ---------------------------------------------------------------------------
function GuideSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-10 border-b" style={{ borderColor: "var(--color-brand-earth-200)" }}>
      <h2
        className="text-sm font-semibold tracking-widest uppercase mb-6"
        style={{ color: "var(--color-brand-earth-500)", fontFamily: "var(--font-body)" }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

// ---------------------------------------------------------------------------
// Color swatch
// ---------------------------------------------------------------------------
function ColorSwatch({
  cssVar,
  label,
  textDark = false,
}: {
  cssVar: string;
  label: string;
  textDark?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div
        className="w-full h-14 rounded-[var(--radius-card)]"
        style={{ backgroundColor: `var(${cssVar})` }}
      />
      <p
        className="text-xs font-medium"
        style={{ color: "var(--color-brand-earth-700)" }}
      >
        {label}
      </p>
      <p
        className="text-xs font-mono"
        style={{ color: "var(--color-brand-earth-500)" }}
      >
        {cssVar}
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function StyleGuidePage() {
  return (
    <main
      className="min-h-screen section-padding"
      style={{ backgroundColor: "var(--color-brand-earth-50)" }}
    >
      <Container>
        {/* Header */}
        <div className="mb-12 pb-8 border-b" style={{ borderColor: "var(--color-brand-earth-200)" }}>
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: "var(--color-brand-accent-500)" }}
          >
            Internal — Phase 2
          </p>
          <h1
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "var(--font-heading)", color: "var(--color-brand-earth-900)" }}
          >
            Live Local Himalaya
            <br />
            Design System
          </h1>
          <p style={{ color: "var(--color-brand-earth-600)" }}>
            Visual identity reference. Confirm every section looks correct before Phase 3 begins.
          </p>
        </div>

        {/* ── TYPOGRAPHY ────────────────────────────────────────────── */}
        <GuideSection title="Typography">
          <div className="space-y-6">
            <div>
              <p className="text-xs mb-2" style={{ color: "var(--color-brand-earth-500)" }}>
                Playfair Display — Heading serif
              </p>
              <p
                className="text-5xl font-bold"
                style={{ fontFamily: "var(--font-heading)", color: "var(--color-brand-earth-900)" }}
              >
                Live in the Himalayas.
              </p>
            </div>
            <div>
              <p className="text-xs mb-2" style={{ color: "var(--color-brand-earth-500)" }}>
                Playfair Display — H2 / Section heading
              </p>
              <p
                className="text-3xl font-bold"
                style={{ fontFamily: "var(--font-heading)", color: "var(--color-brand-earth-900)" }}
              >
                Char Dham Yatra Package
              </p>
            </div>
            <div>
              <p className="text-xs mb-2" style={{ color: "var(--color-brand-earth-500)" }}>
                Inter — Body text
              </p>
              <p
                className="text-base leading-relaxed max-w-xl"
                style={{ fontFamily: "var(--font-body)", color: "var(--color-brand-earth-800)" }}
              >
                Live Local Himalaya is not just a tour company. We help travellers experience
                Uttarakhand like locals — staying in villages, eating real food, working remotely
                from the mountains, and meeting the people who call these peaks home.
              </p>
            </div>
            <div>
              <p className="text-xs mb-2" style={{ color: "var(--color-brand-earth-500)" }}>
                Inter — Small / muted
              </p>
              <p
                className="text-sm"
                style={{ color: "var(--color-brand-earth-500)" }}
              >
                Duration: Price on Request · Best Season: May – October
              </p>
            </div>
          </div>
        </GuideSection>

        {/* ── COLORS ────────────────────────────────────────────────── */}
        <GuideSection title="Brand Colors — Green (Primary)">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {[50, 100, 200, 300, 500, 700].map((shade) => (
              <ColorSwatch
                key={shade}
                cssVar={`--color-brand-green-${shade}`}
                label={`Green ${shade}`}
              />
            ))}
          </div>
        </GuideSection>

        <GuideSection title="Brand Colors — Sky (Secondary)">
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
            {[50, 100, 300, 500, 700].map((shade) => (
              <ColorSwatch
                key={shade}
                cssVar={`--color-brand-sky-${shade}`}
                label={`Sky ${shade}`}
              />
            ))}
          </div>
        </GuideSection>

        <GuideSection title="Brand Colors — Accent / Terracotta (CTAs only)">
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
            {[50, 100, 200, 400, 500].map((shade) => (
              <ColorSwatch
                key={shade}
                cssVar={`--color-brand-accent-${shade}`}
                label={`Accent ${shade}`}
              />
            ))}
          </div>
          <p
            className="mt-4 text-xs"
            style={{ color: "var(--color-brand-earth-500)" }}
          >
            ⚠ Accent is reserved for CTAs (Book Now, WhatsApp, Enquire) — do not use for decorative elements.
          </p>
        </GuideSection>

        <GuideSection title="Brand Colors — Earth Tones (Neutrals)">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {[50, 100, 200, 500, 700, 900].map((shade) => (
              <ColorSwatch
                key={shade}
                cssVar={`--color-brand-earth-${shade}`}
                label={`Earth ${shade}`}
              />
            ))}
          </div>
        </GuideSection>

        {/* ── BUTTONS ───────────────────────────────────────────────── */}
        <GuideSection title="Buttons">
          <div className="space-y-6">
            {/* Primary */}
            <div>
              <p className="text-xs mb-3" style={{ color: "var(--color-brand-earth-500)" }}>
                Primary (Accent) — Book Now, WhatsApp, Enquire
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary" size="sm">Book Now</Button>
                <Button variant="primary" size="md">Book Now</Button>
                <Button variant="primary" size="lg">Book Now</Button>
                <Button variant="primary" size="md" disabled>Disabled</Button>
                <Button variant="primary" size="md" loading>Loading</Button>
              </div>
            </div>
            {/* Secondary */}
            <div>
              <p className="text-xs mb-3" style={{ color: "var(--color-brand-earth-500)" }}>
                Secondary (Green outline) — View Details, Explore
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="secondary" size="sm">View Details</Button>
                <Button variant="secondary" size="md">Explore Package</Button>
                <Button variant="secondary" size="lg">Learn More</Button>
              </div>
            </div>
            {/* Ghost */}
            <div>
              <p className="text-xs mb-3" style={{ color: "var(--color-brand-earth-500)" }}>
                Ghost — Navigation, tertiary actions
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="ghost" size="sm">Home</Button>
                <Button variant="ghost" size="md">Packages</Button>
                <Button variant="ghost" size="md">About Us</Button>
              </div>
            </div>
            {/* As anchor */}
            <div>
              <p className="text-xs mb-3" style={{ color: "var(--color-brand-earth-500)" }}>
                As anchor (href prop) — renders &lt;a&gt; tag
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary" href="/packages">Browse Packages →</Button>
                <Button
                  variant="secondary"
                  href="https://wa.me/91XXXXXXXXXX"
                  external
                >
                  WhatsApp Us ↗
                </Button>
              </div>
            </div>
          </div>
        </GuideSection>

        {/* ── BADGES ────────────────────────────────────────────────── */}
        <GuideSection title="Badges — Package & Experience Categories">
          <div className="flex flex-wrap gap-3">
            <Badge variant="yatra">Yatra</Badge>
            <Badge variant="trek">Trek</Badge>
            <Badge variant="hill-station">Hill Station</Badge>
            <Badge variant="wildlife">Wildlife</Badge>
            <Badge variant="village-stay">Village Stay</Badge>
            <Badge variant="food">Food</Badge>
            <Badge variant="nature">Nature</Badge>
            <Badge variant="culture">Culture</Badge>
            <Badge variant="content-pending">Content Pending</Badge>
          </div>
        </GuideSection>

        {/* ── CARDS ─────────────────────────────────────────────────── */}
        <GuideSection title="Cards">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Static card */}
            <Card>
              <Card.Body>
                <Badge variant="yatra" className="mb-3">Yatra</Badge>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Kedarnath Yatra
                </h3>
                <p className="text-sm mb-4" style={{ color: "var(--color-brand-earth-600)" }}>
                  Journey to the abode of Lord Shiva at 3,583m
                </p>
                <ContentPending variant="inline" label="Price on Request" />
              </Card.Body>
              <Card.Footer>
                <Button variant="primary" size="sm" href="/packages/kedarnath-yatra">
                  Book Now
                </Button>
              </Card.Footer>
            </Card>

            {/* Hoverable card */}
            <Card hoverable>
              <Card.Body>
                <Badge variant="trek" className="mb-3">Trek</Badge>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Valley of Flowers
                </h3>
                <p className="text-sm mb-4" style={{ color: "var(--color-brand-earth-600)" }}>
                  UNESCO World Heritage — July to September
                </p>
                <ContentPending variant="inline" label="Price on Request" />
              </Card.Body>
              <Card.Footer>
                <Button variant="secondary" size="sm" href="/packages/valley-of-flowers-trek">
                  View Details
                </Button>
              </Card.Footer>
            </Card>

            {/* Card with image placeholder */}
            <Card>
              <ContentPending
                variant="image"
                label="Package Image"
                hint="Photo added in Phase 3"
                aspectRatio="16/9"
                className="rounded-none rounded-t-[var(--radius-card)]"
              />
              <Card.Body>
                <Badge variant="wildlife" className="mb-3">Wildlife</Badge>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Jim Corbett Park
                </h3>
                <ContentPending variant="inline" label="Price on Request" />
              </Card.Body>
            </Card>
          </div>
        </GuideSection>

        {/* ── CONTENT PENDING ───────────────────────────────────────── */}
        <GuideSection title="ContentPending — No-Fabrication Placeholders">
          <div className="space-y-6">
            <div>
              <p className="text-xs mb-3" style={{ color: "var(--color-brand-earth-500)" }}>
                Inline — for prices, durations in cards
              </p>
              <div className="flex gap-4 flex-wrap">
                <ContentPending variant="inline" label="Price on Request" />
                <ContentPending variant="inline" label="Duration on Request" />
              </div>
            </div>
            <div>
              <p className="text-xs mb-3" style={{ color: "var(--color-brand-earth-500)" }}>
                Block — for missing sections (reviews, itinerary)
              </p>
              <ContentPending
                variant="block"
                label="Reviews Coming Soon"
                hint="We'll show real guest reviews here once we've had our first bookings. No invented testimonials."
              />
            </div>
            <div>
              <p className="text-xs mb-3" style={{ color: "var(--color-brand-earth-500)" }}>
                Image — maintains layout when photo isn't ready
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <ContentPending variant="image" label="Package Hero" aspectRatio="4/3" />
                <ContentPending variant="image" label="Gallery Photo" aspectRatio="4/3" />
                <ContentPending variant="image" label="Village Photo" aspectRatio="4/3" />
              </div>
            </div>
          </div>
        </GuideSection>

        {/* ── SECTION HEADING ───────────────────────────────────────── */}
        <GuideSection title="SectionHeading Component">
          <div className="space-y-10">
            <SectionHeading
              eyebrow="Uttarakhand's Sacred Circuit"
              heading="Tour Packages"
              subheading="Char Dham Yatra, himalayan treks, hill stations, and wildlife — all crafted for the way you want to travel."
              align="center"
            />
            <SectionHeading
              eyebrow="Our Differentiator"
              heading="Live Local Experiences"
              subheading="Village homestays, local food, farming, festivals — not curated, just real."
              align="left"
            />
          </div>
        </GuideSection>

        {/* ── FOOTER ────────────────────────────────────────────────── */}
        <div
          className="py-8 mt-4"
          style={{ color: "var(--color-brand-earth-500)" }}
        >
          <p className="text-sm">
            Phase 2 complete — visual identity finalized. Proceed to Phase 3 (Homepage) once photography is confirmed.
          </p>
        </div>
      </Container>
    </main>
  );
}
