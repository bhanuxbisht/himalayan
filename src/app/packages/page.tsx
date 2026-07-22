/**
 * /packages — All Tour Packages Listing Page
 * Phase 4 — Category filter tabs + 10 PackageCards grid
 */

import type { Metadata } from "next";
import { PackagesHero } from "@/components/sections/PackagesHero";
import { PackageCard } from "@/components/ui/PackageCard";
import { packages } from "@/data/packages";
import type { PackageCategory } from "@/lib/schemas";

export const metadata: Metadata = {
  title: "Uttarakhand Tour Packages — Char Dham, Treks & More | Live Local Himalaya",
  description:
    "Explore 10 handpicked Uttarakhand tour packages — Char Dham Yatra, Valley of Flowers trek, Jim Corbett safari, Auli, Mussoorie & more. Operated directly from the mountains.",
};

const CATEGORY_LABELS: Record<PackageCategory | "all", string> = {
  all: "All Packages",
  yatra: "Yatra & Pilgrimage",
  trek: "Treks",
  "hill-station": "Hill Stations",
  wildlife: "Wildlife",
};

const CATEGORY_COUNTS = Object.fromEntries(
  (["all", "yatra", "trek", "hill-station", "wildlife"] as const).map((cat) => [
    cat,
    cat === "all"
      ? packages.length
      : packages.filter((p) => p.category === cat).length,
  ])
) as Record<PackageCategory | "all", number>;

interface PageProps {
  searchParams: Promise<{ category?: string }>;
}

type CategoryFilter = PackageCategory | "all";

const VALID_CATEGORIES: CategoryFilter[] = ["all", "yatra", "trek", "hill-station", "wildlife"];

export default async function PackagesPage({ searchParams }: PageProps) {
  const { category } = await searchParams;
  const activeCategory: CategoryFilter =
    VALID_CATEGORIES.includes(category as CategoryFilter)
      ? (category as CategoryFilter)
      : "all";

  const filteredPackages =
    activeCategory === "all"
      ? packages
      : packages.filter((p) => p.category === activeCategory);


  return (
    <main id="main-content">
      <PackagesHero />

      <section className="pt-10 pb-20 bg-white" aria-labelledby="packages-grid-heading">
        <div className="container-base">

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter by package category">
            {(["all", "yatra", "trek", "hill-station", "wildlife"] as const).map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <a
                  key={cat}
                  href={cat === "all" ? "/packages" : `/packages?category=${cat}`}
                  role="tab"
                  aria-selected={isActive}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all border cursor-pointer ${
                    isActive
                      ? "bg-[var(--color-brand-green-700)] text-white border-[var(--color-brand-green-700)] shadow-md"
                      : "bg-white text-slate-700 border-slate-200 hover:border-[var(--color-brand-green-300)] hover:text-[var(--color-brand-green-700)]"
                  }`}
                  style={{ textDecoration: "none" }}
                >
                  {CATEGORY_LABELS[cat]}
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {CATEGORY_COUNTS[cat]}
                  </span>
                </a>
              );
            })}
          </div>

          {/* Packages Grid */}
          <h2 id="packages-grid-heading" className="sr-only">
            {CATEGORY_LABELS[activeCategory]} ({filteredPackages.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPackages.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>

          {filteredPackages.length === 0 && (
            <p className="text-center text-slate-500 py-20 text-base">
              No packages in this category yet. Check back soon.
            </p>
          )}

        </div>
      </section>
    </main>
  );
}
