/**
 * WhyChooseUs — Trust signals section
 *
 * Static content — these are factual differentiators, not fabricated stats.
 * No "X happy travelers" or invented numbers (RULES.md 3.5).
 * Server component. Named export per RULES.md 3.2.
 */

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Differentiators — real claims, no invented numbers
const REASONS = [
  {
    icon: "🏡",
    title: "Uttarakhand-Based & Locally Operated",
    description:
      "We live here. Our team is from Garhwal and Kumaon — not a travel agency that visits once a year and sells packages.",
  },
  {
    icon: "🤝",
    title: "Direct Relationships with Village Families",
    description:
      "Every homestay host is someone we know personally. No middlemen, no hotel chains — the money goes to the families you stay with.",
  },
  {
    icon: "🧭",
    title: "Honest About What We Offer",
    description:
      "We won't quote you a price we can't honour, or promise Wi-Fi we can't guarantee. What we say is what you get.",
  },
  {
    icon: "📱",
    title: "Accessible via WhatsApp, Always",
    description:
      "No automated responses. You'll talk to a real person who knows the route, the season, and the conditions.",
  },
  {
    icon: "🌿",
    title: "Community-First Travel",
    description:
      "Our mission is authentic experiences that support local families and help sustain Himalayan villages — not just sightseeing.",
  },
  {
    icon: "🗺️",
    title: "Every Route, Every Season",
    description:
      "From Char Dham in May to Chopta in March snowfall — we know what's open, accessible, and worth it at every time of year.",
  },
] as const;

export function WhyChooseUs() {
  return (
    <section
      className="section-padding"
      style={{ backgroundColor: "var(--color-brand-earth-100)" }}
      aria-labelledby="why-choose-heading"
    >
      <Container>
        <SectionHeading
          eyebrow="Why Live Local Himalaya"
          heading="The Company That Lives Here"
          subheading="What makes us different isn't a tagline — it's how we operate day to day."
          align="center"
        />
        <span id="why-choose-heading" className="sr-only">Why Live Local Himalaya</span>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REASONS.map((reason) => (
            <div
              key={reason.title}
              className="flex flex-col gap-3 p-6 rounded-[var(--radius-card)] border"
              style={{
                backgroundColor: "var(--color-brand-earth-50)",
                borderColor: "var(--color-brand-earth-200)",
              }}
            >
              <span className="text-3xl" role="img" aria-hidden="true">
                {reason.icon}
              </span>
              <h3
                className="text-base font-bold"
                style={{
                  fontFamily: "var(--font-heading)",
                  color: "var(--color-brand-earth-900)",
                }}
              >
                {reason.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--color-brand-earth-600)" }}
              >
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
