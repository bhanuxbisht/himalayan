/**
 * LiveLocalSection — Showcase of all 11 village experiences
 *
 * Renders from /data/experiences.ts — grouped by category.
 * Server component. Named export per RULES.md 3.2.
 */

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { experiences } from "@/data/experiences";
import type { ExperienceCategory } from "@/lib/schemas";

// Category display order and labels
const CATEGORY_ORDER: ExperienceCategory[] = [
  "village-stay",
  "nature",
  "culture",
  "food",
];

const CATEGORY_DISPLAY_LABELS: Record<ExperienceCategory, string> = {
  "village-stay": "Stay & Stay",
  nature:         "Nature",
  culture:        "Culture",
  food:           "Food",
};

export function LiveLocalSection() {
  return (
    <section
      className="section-padding"
      style={{ backgroundColor: "var(--color-brand-green-50)" }}
      aria-labelledby="live-local-heading"
    >
      <Container>
        <SectionHeading
          eyebrow="Our Differentiator"
          heading="Live Local Experiences"
          subheading="Not a curated show. Not a tourist trail. These are the experiences that make the Himalayas feel like a place you've actually been to."
          align="center"
        />
        <span id="live-local-heading" className="sr-only">Live Local Experiences</span>

        {/* All 11 experiences as a card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-10">
          {experiences.map((exp) => (
            <article
              key={exp.slug}
              className="flex flex-col gap-3 p-5 rounded-[var(--radius-card)] border"
              style={{
                backgroundColor: "var(--color-brand-earth-50)",
                borderColor: "var(--color-brand-earth-200)",
              }}
            >
              {/* Icon + category */}
              <div className="flex items-center justify-between">
                <span className="text-2xl" role="img" aria-hidden="true">
                  {exp.icon ?? "✦"}
                </span>
                <Badge variant={exp.category}>
                  {CATEGORY_DISPLAY_LABELS[exp.category]}
                </Badge>
              </div>

              {/* Name */}
              <h3
                className="text-base font-bold"
                style={{
                  fontFamily: "var(--font-heading)",
                  color: "var(--color-brand-earth-900)",
                }}
              >
                {exp.name}
              </h3>

              {/* Description */}
              <p
                className="text-sm leading-relaxed flex-1"
                style={{ color: "var(--color-brand-earth-600)" }}
              >
                {exp.description}
              </p>
            </article>
          ))}
        </div>

        {/* CTA to dedicated page */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="primary" size="lg" href="/live-local">
            Explore All Experiences
          </Button>
          <p
            className="text-sm"
            style={{ color: "var(--color-brand-earth-600)" }}
          >
            Available as add-ons to any package or standalone village stays.
          </p>
        </div>
      </Container>
    </section>
  );
}
