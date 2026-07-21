/**
 * FeaturedPackages — Homepage section showing select tour packages
 *
 * Shows the first 6 packages from the data layer as a responsive grid.
 * Server component — reads directly from /data, no client JS needed.
 * Named export per RULES.md 3.2.
 */

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PackageCard } from "@/components/ui/PackageCard";
import { Button } from "@/components/ui/Button";
import { packages } from "@/data/packages";

// Show 6 packages on homepage — users see all 10 on /packages
const FEATURED_COUNT = 6;

export function FeaturedPackages() {
  const featured = packages.slice(0, FEATURED_COUNT);

  return (
    <section
      className="section-padding"
      style={{ backgroundColor: "var(--color-brand-earth-50)" }}
      aria-labelledby="packages-heading"
    >
      <Container>
        <SectionHeading
          eyebrow="Uttarakhand Tours"
          heading="Popular Packages"
          subheading="From the sacred Char Dham circuit to high-altitude treks and wildlife safaris — every package is crafted for the way Uttarakhand deserves to be experienced."
          align="center"
        />
        {/* id for aria-labelledby */}
        <span id="packages-heading" className="sr-only">Popular Packages</span>

        {/* Package grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {featured.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>

        {/* View all CTA */}
        <div className="flex justify-center">
          <Button variant="secondary" size="lg" href="/packages">
            View All {packages.length} Packages →
          </Button>
        </div>
      </Container>
    </section>
  );
}
