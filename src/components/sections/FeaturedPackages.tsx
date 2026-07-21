/**
 * FeaturedPackages — Storytelling Tour Packages Showcase
 */

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PackageCard } from "@/components/ui/PackageCard";
import { Button } from "@/components/ui/Button";
import { packages } from "@/data/packages";

const FEATURED_COUNT = 6;

export function FeaturedPackages() {
  const featured = packages.slice(0, FEATURED_COUNT);

  return (
    <section
      className="section-padding bg-white border-t border-slate-200"
      aria-labelledby="packages-heading"
    >
      <Container>
        <SectionHeading
          eyebrow="Uttarakhand Journeys"
          heading="Popular Packages"
          subheading="From sacred Char Dham yatras to high-altitude wildflower treks and wildlife safaris — every journey is planned directly from the mountains."
          align="center"
        />
        <span id="packages-heading" className="sr-only">Popular Packages</span>

        {/* Package grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featured.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>

        {/* View all CTA */}
        <div className="flex justify-center">
          <Button variant="secondary" size="lg" href="/packages">
            View All {packages.length} Tour Packages →
          </Button>
        </div>
      </Container>
    </section>
  );
}
