/**
 * AboutValues — Core pillars and community commitment section.
 */

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PILLARS = [
  {
    icon: "🤝",
    title: "Community Partnerships",
    description:
      "We do not build mass commercial resorts. We partner directly with family homestays, local guides, and village artisans across Garhwal and Kumaon.",
  },
  {
    icon: "✨",
    title: "Unfiltered Authenticity",
    description:
      "No staged cultural performances or commercialized tourist traps. Real village walks, seasonal farming, home cooking, and genuine Himalayan hospitality.",
  },
  {
    icon: "🏔️",
    title: "Responsible Mountain Travel",
    description:
      "We respect fragile high-altitude ecosystems. We advocate zero-waste habits, trail cleanup, and small-group travel that minimizes environmental impact.",
  },
  {
    icon: "🔒",
    title: "Honest & Transparent Promises",
    description:
      "We strictly state facts — from realistic trip pricing to Wi-Fi availability in remote valleys. No fabricated promises or hidden surprises.",
  },
] as const;

export function AboutValues() {
  return (
    <section className="section-padding bg-[var(--color-brand-earth-100)]">
      <Container size="default">
        <SectionHeading
          eyebrow="Our Guiding Principles"
          heading="Built on Trust & Respect"
          subheading="How we operate every tour, village stay, and remote work retreat."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="p-8 rounded-[var(--radius-card)] bg-[var(--color-brand-earth-50)] border border-[var(--color-brand-earth-200)] flex items-start gap-5 shadow-[var(--shadow-card)]"
            >
              <div className="text-4xl p-3 bg-[var(--color-brand-earth-100)] rounded-xl flex-shrink-0">
                {pillar.icon}
              </div>
              <div>
                <h3
                  className="text-xl font-bold text-[var(--color-brand-earth-900)] mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {pillar.title}
                </h3>
                <p className="text-sm text-[var(--color-brand-earth-600)] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
