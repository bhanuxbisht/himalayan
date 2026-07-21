/**
 * PackageCard — Renders a single tour package as an elevated card with official WhatsApp integration.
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
    `Hi Live Local Himalaya, I'm interested in the ${pkg.name} package. Could you share details & pricing?`
  );
  const whatsappUrl = `https://wa.me/91XXXXXXXXXX?text=${whatsappMsg}`;

  return (
    <Card hoverable as="article" className="flex flex-col h-full bg-white">
      {/* Package Header Image / Placeholder */}
      <div className="relative">
        {pkg.heroImage ? (
          <div className="w-full overflow-hidden" style={{ aspectRatio: "16/10" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={pkg.heroImage}
              alt={pkg.name}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              loading="lazy"
            />
          </div>
        ) : (
          <ContentPending
            variant="image"
            label="Package Photo"
            aspectRatio="16/10"
            className="rounded-none rounded-t-[var(--radius-card)]"
          />
        )}
        <div className="absolute top-3 left-3">
          <Badge variant={pkg.category}>
            {CATEGORY_LABELS[pkg.category]}
          </Badge>
        </div>
      </div>

      <Card.Body className="flex-1 flex flex-col justify-between p-5">
        <div>
          {/* Best season chip */}
          {pkg.bestSeason && (
            <span className="text-[11px] font-medium text-[var(--color-brand-earth-500)] block mb-1">
              🗓️ {pkg.bestSeason}
            </span>
          )}

          {/* Package Title */}
          <h3
            className="text-xl font-bold mb-2 text-[var(--color-brand-earth-900)] leading-snug"
            style={{ fontFamily: "var(--font-heading)" }}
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
            <p className="text-xs text-[var(--color-brand-earth-600)] mb-4 leading-relaxed line-clamp-2">
              {pkg.tagline}
            </p>
          )}
        </div>

        {/* Duration & Price Bar */}
        <div className="pt-3 border-t border-[var(--color-brand-earth-200)] flex items-center justify-between mt-3">
          <div>
            <span className="text-[10px] uppercase font-semibold tracking-wider text-[var(--color-brand-earth-500)] block">
              Duration
            </span>
            {pkg.durationDays ? (
              <span className="text-xs font-bold text-[var(--color-brand-earth-800)]">
                {formatDuration(pkg.durationDays)}
              </span>
            ) : (
              <ContentPending variant="inline" label="On Request" />
            )}
          </div>

          <div className="text-right">
            <span className="text-[10px] uppercase font-semibold tracking-wider text-[var(--color-brand-earth-500)] block">
              Starting From
            </span>
            {pkg.priceFrom ? (
              <span className="text-sm font-extrabold text-[var(--color-brand-green-700)]">
                {formatPrice(pkg.priceFrom)}
              </span>
            ) : (
              <ContentPending variant="inline" label="Price on Request" />
            )}
          </div>
        </div>
      </Card.Body>

      <Card.Footer className="bg-[var(--color-brand-earth-50)]">
        <div className="grid grid-cols-2 gap-2 w-full">
          <Button variant="whatsapp" size="sm" href={whatsappUrl} external className="w-full">
            Book Now
          </Button>
          <Button variant="secondary" size="sm" href={packageUrl} className="w-full">
            Details
          </Button>
        </div>
      </Card.Footer>
    </Card>
  );
}
