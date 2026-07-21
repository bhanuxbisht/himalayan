/**
 * ReviewsSection — Customer testimonials
 *
 * RULES.md 3.5 — NO-FABRICATION RULE:
 * Shows ContentPending block until real testimonials exist in /data/testimonials.ts.
 * When real testimonials are added with status: "published", they render automatically.
 *
 * Server component. Named export per RULES.md 3.2.
 */

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContentPending } from "@/components/ui/ContentPending";
import { testimonials } from "@/data/testimonials";

export function ReviewsSection() {
  // Only show published testimonials
  const published = testimonials.filter((t) => t.status === "published");

  return (
    <section
      className="section-padding"
      style={{ backgroundColor: "var(--color-brand-earth-50)" }}
      aria-labelledby="reviews-heading"
    >
      <Container size="narrow">
        <SectionHeading
          eyebrow="What Travellers Say"
          heading="Guest Reviews"
          align="center"
        />
        <span id="reviews-heading" className="sr-only">Guest Reviews</span>

        {published.length === 0 ? (
          /* No fabricated reviews — honest content-pending state */
          <ContentPending
            variant="block"
            label="Reviews Coming Soon"
            hint="We'll share real guest stories here once we have them. No invented testimonials — that's our promise."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {published.map((review) => (
              <blockquote
                key={review.id}
                className="p-6 rounded-[var(--radius-card)] border"
                style={{
                  backgroundColor: "var(--color-brand-earth-100)",
                  borderColor: "var(--color-brand-earth-200)",
                }}
              >
                {/* Star rating */}
                <div className="flex gap-0.5 mb-3" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      aria-hidden="true"
                      style={{
                        color: i < review.rating
                          ? "var(--color-brand-accent-500)"
                          : "var(--color-brand-earth-300)",
                      }}
                    >
                      ★
                    </span>
                  ))}
                </div>

                {/* Quote */}
                <p
                  className="text-sm leading-relaxed mb-4 italic"
                  style={{ color: "var(--color-brand-earth-700)" }}
                >
                  &ldquo;{review.quote}&rdquo;
                </p>

                {/* Attribution */}
                <footer>
                  <cite
                    className="text-sm font-semibold not-italic"
                    style={{ color: "var(--color-brand-earth-900)" }}
                  >
                    {review.name}
                  </cite>
                  <span
                    className="text-sm"
                    style={{ color: "var(--color-brand-earth-500)" }}
                  >
                    {" "}— {review.location}
                    {review.packageSlug && ` · ${review.packageSlug}`}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
