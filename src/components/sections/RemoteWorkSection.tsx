/**
 * RemoteWorkSection — Teaser for digital nomad stays
 *
 * Renders the 4 remote work plans from /data.
 * Honesty rule: Wi-Fi qualifier "where available" is preserved from the data.
 * Server component. Named export per RULES.md 3.2.
 */

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ContentPending } from "@/components/ui/ContentPending";
import { formatPrice } from "@/lib/utils";
import { remoteWorkPlans } from "@/data/remote-work-plans";

// Icons for each plan duration
const PLAN_ICONS: Record<string, string> = {
  "remote-work-15-days":      "🌄",
  "remote-work-20-days":      "🏔️",
  "remote-work-30-days":      "🗻",
  "remote-work-custom-stay":  "✦",
};

export function RemoteWorkSection() {
  return (
    <section
      className="section-padding"
      style={{ backgroundColor: "var(--color-brand-sky-50)" }}
      aria-labelledby="remote-work-heading"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Left — copy block */}
          <div>
            <SectionHeading
              eyebrow="Work From The Mountains"
              heading="Remote Work Stays"
              subheading="Your office has a Himalayan view. Live in a village, work at your own pace, and spend weekends on trails — not in a coworking space."
              align="left"
            />
            <span id="remote-work-heading" className="sr-only">Remote Work Stays</span>

            {/* What's included — from the data */}
            {remoteWorkPlans[0] && (
              <div className="mb-8">
                <p
                  className="text-xs font-semibold tracking-widest uppercase mb-3"
                  style={{ color: "var(--color-brand-earth-500)" }}
                >
                  Every Stay Includes
                </p>
                <ul className="space-y-2">
                  {remoteWorkPlans[0].inclusions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm"
                      style={{ color: "var(--color-brand-earth-700)" }}
                    >
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: "var(--color-brand-sky-500)" }}
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <Button variant="primary" size="lg" href="/remote-work">
              View Remote Work Plans
            </Button>
          </div>

          {/* Right — plan cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {remoteWorkPlans.map((plan) => (
              <Card key={plan.slug} as="article" aria-label={`${plan.durationLabel} remote work stay`}>
                <Card.Body>
                  {/* Duration icon + label */}
                  <div className="text-2xl mb-3" aria-hidden="true">
                    {PLAN_ICONS[plan.slug] ?? "🏔️"}
                  </div>
                  <h3
                    className="text-lg font-bold mb-1"
                    style={{
                      fontFamily: "var(--font-heading)",
                      color: "var(--color-brand-earth-900)",
                    }}
                  >
                    {plan.durationLabel}
                  </h3>

                  {/* Highlights */}
                  {plan.highlights.length > 0 && (
                    <ul className="space-y-1 mt-2 mb-3">
                      {plan.highlights.map((h) => (
                        <li
                          key={h}
                          className="text-xs"
                          style={{ color: "var(--color-brand-earth-600)" }}
                        >
                          — {h}
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Price */}
                  {plan.priceFrom ? (
                    <p
                      className="text-sm font-bold mt-auto"
                      style={{ color: "var(--color-brand-green-600)" }}
                    >
                      From {formatPrice(plan.priceFrom)}
                    </p>
                  ) : (
                    <ContentPending variant="inline" label="Price on Request" />
                  )}
                </Card.Body>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
