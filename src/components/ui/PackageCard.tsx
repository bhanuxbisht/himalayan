/**
 * PackageCard — Renders a single tour package as a card
 *
 * Receives a Package object from /data — never hardcodes package data.
 * Handles both content-pending and published states cleanly.
 * (RULES.md 3.1 — dynamic components render from /data and props)
 *
 * Named export per RULES.md 3.2.
 */

import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Badge, CATEGORY_LABELS } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ContentPending } from "@/components/ui/ContentPending";
import { formatPrice, formatDuration } from "@/lib/utils";
import type { Package } from "@/lib/schemas";

interface PackageCardProps {
  pkg: Package;
}

export function PackageCard({ pkg }: PackageCardProps) {
  const packageUrl = `/packages/${pkg.slug}`;
  const whatsappMsg = encodeURIComponent(
    `Hi, I'm interested in the ${pkg.name} package. Can you share the pricing and itinerary details?`
  );
  // TODO Phase 6: replace with real number
  const whatsappUrl = `https://wa.me/91XXXXXXXXXX?text=${whatsappMsg}`;

  return (
    <Card hoverable as="article" aria-label={pkg.name}>
      {/* Package image */}
      {pkg.heroImage ? (
        // Real image — Phase 3 enhancement: use next/image here
        <div
          className="w-full overflow-hidden"
          style={{ aspectRatio: "16/9" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={pkg.heroImage}
            alt={pkg.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      ) : (
        <ContentPending
          variant="image"
          label="Package Photo"
          hint="Photo coming soon"
          aspectRatio="16/9"
          className="rounded-none rounded-t-[var(--radius-card)]"
        />
      )}

      <Card.Body>
        {/* Category badge */}
        <div className="flex items-center justify-between mb-3">
          <Badge variant={pkg.category}>
            {CATEGORY_LABELS[pkg.category]}
          </Badge>
          {pkg.bestSeason && (
            <span
              className="text-xs"
              style={{ color: "var(--color-brand-earth-500)" }}
            >
              {pkg.bestSeason}
            </span>
          )}
        </div>

        {/* Package name */}
        <h3
          className="text-xl font-bold mb-1"
          style={{
            fontFamily: "var(--font-heading)",
            color: "var(--color-brand-earth-900)",
          }}
        >
          <Link
            href={packageUrl}
            className="hover:text-[var(--color-brand-green-600)] transition-colors"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            {pkg.name}
          </Link>
        </h3>

        {/* Tagline */}
        {pkg.tagline && (
          <p
            className="text-sm mb-4 leading-snug"
            style={{ color: "var(--color-brand-earth-600)" }}
          >
            {pkg.tagline}
          </p>
        )}

        {/* Duration + Price row */}
        <div className="flex items-center gap-4 mb-4">
          <div>
            <p
              className="text-xs uppercase tracking-wide mb-0.5"
              style={{ color: "var(--color-brand-earth-500)" }}
            >
              Duration
            </p>
            {pkg.durationDays ? (
              <p
                className="text-sm font-semibold"
                style={{ color: "var(--color-brand-earth-800)" }}
              >
                {formatDuration(pkg.durationDays)}
              </p>
            ) : (
              <ContentPending variant="inline" label="On Request" />
            )}
          </div>
          <div
            className="w-px self-stretch"
            style={{ backgroundColor: "var(--color-brand-earth-200)" }}
            aria-hidden="true"
          />
          <div>
            <p
              className="text-xs uppercase tracking-wide mb-0.5"
              style={{ color: "var(--color-brand-earth-500)" }}
            >
              Starting From
            </p>
            {pkg.priceFrom ? (
              <p
                className="text-sm font-bold"
                style={{ color: "var(--color-brand-green-600)" }}
              >
                {formatPrice(pkg.priceFrom)}
              </p>
            ) : (
              <ContentPending variant="inline" label="Price on Request" />
            )}
          </div>
        </div>

        {/* Highlights — only if they exist */}
        {pkg.highlights.length > 0 && (
          <ul className="space-y-1 mb-4">
            {pkg.highlights.slice(0, 3).map((h) => (
              <li
                key={h}
                className="flex items-start gap-2 text-sm"
                style={{ color: "var(--color-brand-earth-700)" }}
              >
                <span
                  className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: "var(--color-brand-green-400)" }}
                  aria-hidden="true"
                />
                {h}
              </li>
            ))}
          </ul>
        )}
      </Card.Body>

      {/* CTA footer */}
      <Card.Footer>
        <div className="flex gap-2">
          <Button variant="primary" size="sm" href={whatsappUrl} external>
            Book Now
          </Button>
          <Button variant="secondary" size="sm" href={packageUrl}>
            Details
          </Button>
        </div>
      </Card.Footer>
    </Card>
  );
}
