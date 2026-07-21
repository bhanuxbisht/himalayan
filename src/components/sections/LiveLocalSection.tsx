/**
 * LiveLocalSection — Authentic Village Experiences Showcase
 */

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { experiences } from "@/data/experiences";
import type { ExperienceCategory } from "@/lib/schemas";

const CATEGORY_DISPLAY_LABELS: Record<ExperienceCategory, string> = {
  "village-stay": "Homestay",
  nature: "Nature",
  culture: "Culture",
  food: "Cuisine",
};

export function LiveLocalSection() {
  return (
    <section
      className="section-padding bg-[var(--color-brand-green-50)]/60 border-t border-[var(--color-brand-earth-200)]"
      aria-labelledby="live-local-heading"
    >
      <Container>
        <SectionHeading
          eyebrow="The Real Himalayas"
          heading="Live Local Experiences"
          subheading="Authentic village homestays, Garhwali & Kumaoni food, seasonal farming, and local festivals — experience the mountains as a guest, not a tourist."
          align="center"
        />
        <span id="live-local-heading" className="sr-only">Live Local Experiences</span>

        {/* 11 experiences as a responsive card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-12">
          {experiences.map((exp) => (
            <article
              key={exp.slug}
              className="story-card-hover flex flex-col justify-between p-6 rounded-[var(--radius-card)] bg-white border border-[var(--color-brand-earth-200)] shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl" role="img" aria-hidden="true">
                    {exp.icon ?? "🏔️"}
                  </span>
                  <Badge variant={exp.category}>
                    {CATEGORY_DISPLAY_LABELS[exp.category]}
                  </Badge>
                </div>

                <h3
                  className="text-lg font-bold text-[var(--color-brand-earth-900)] mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {exp.name}
                </h3>

                <p className="text-xs text-[var(--color-brand-earth-700)] leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="primary" size="lg" href="/live-local">
            Explore Village Homestays →
          </Button>
          <p className="text-xs text-[var(--color-brand-earth-600)] font-medium">
            Available as add-ons to packages or standalone homestay bookings.
          </p>
        </div>
      </Container>
    </section>
  );
}
