/**
 * LIVE LOCAL HIMALAYA — TOUR PACKAGES DATA
 *
 * RULES.md 3.5 — NO-FABRICATION RULE:
 * - priceFrom: null  → displays "Price on Request" in UI
 * - durationDays: null → displays "Duration on Request"
 * - status: "content-pending" → shows styled placeholder, not fabricated content
 * - itinerary: [] → empty until client provides real day-by-day data
 * - highlights: [] → empty until client provides real highlights
 *
 * bestSeason and difficultyLevel are geographic/factual — safe to include.
 * Do NOT add any price, review count, star rating, or itinerary detail
 * without explicit client confirmation.
 */

import type { Package } from "@/lib/schemas";

export const packages: Package[] = [
  {
    slug: "char-dham-yatra",
    name: "Char Dham Yatra",
    category: "yatra",
    tagline: "The sacred circuit of Yamunotri, Gangotri, Kedarnath & Badrinath",
    heroImage: undefined,
    gallery: [],
    durationDays: null,
    priceFrom: null,
    highlights: [],
    itinerary: [],
    inclusions: [],
    exclusions: [],
    difficultyLevel: "moderate",
    bestSeason: "May – June, September – October",
    metaTitle: "Char Dham Yatra Package | Live Local Himalaya",
    metaDescription:
      "Complete Char Dham Yatra — Yamunotri, Gangotri, Kedarnath & Badrinath. Contact us for pricing and availability.",
    status: "content-pending",
  },
  {
    slug: "kedarnath-yatra",
    name: "Kedarnath Yatra",
    category: "yatra",
    tagline: "Journey to the abode of Lord Shiva at 3,583m",
    heroImage: undefined,
    gallery: [],
    durationDays: null,
    priceFrom: null,
    highlights: [],
    itinerary: [],
    inclusions: [],
    exclusions: [],
    difficultyLevel: "moderate",
    bestSeason: "May – June, September – October",
    metaTitle: "Kedarnath Yatra Package 2026 | Live Local Himalaya",
    metaDescription:
      "Kedarnath Yatra package from Uttarakhand. Helicopter and trek options available. Contact for pricing.",
    status: "content-pending",
  },
  {
    slug: "badrinath-tour",
    name: "Badrinath Tour",
    category: "yatra",
    tagline: "Seek blessings at Badri Vishal, the most sacred Vishnu shrine",
    heroImage: undefined,
    gallery: [],
    durationDays: null,
    priceFrom: null,
    highlights: [],
    itinerary: [],
    inclusions: [],
    exclusions: [],
    difficultyLevel: "easy",
    bestSeason: "May – June, September – November",
    metaTitle: "Badrinath Tour Package | Live Local Himalaya",
    metaDescription:
      "Badrinath Dham tour packages from Uttarakhand. Combine with Auli or Valley of Flowers. Contact for pricing.",
    status: "content-pending",
  },
  {
    slug: "valley-of-flowers-trek",
    name: "Valley of Flowers Trek",
    category: "trek",
    tagline: "UNESCO World Heritage trek through a carpet of Himalayan wildflowers",
    heroImage: undefined,
    gallery: [],
    durationDays: null,
    priceFrom: null,
    highlights: [],
    itinerary: [],
    inclusions: [],
    exclusions: [],
    difficultyLevel: "moderate",
    bestSeason: "July – September",
    metaTitle: "Valley of Flowers Trek Package | Live Local Himalaya",
    metaDescription:
      "Trek through the Valley of Flowers, Uttarakhand — UNESCO World Heritage Site. July–September bloom season.",
    status: "content-pending",
  },
  {
    slug: "chopta-tungnath-chandrashila-trek",
    name: "Chopta – Tungnath – Chandrashila Trek",
    category: "trek",
    tagline:
      "The highest Shiva temple in the world, with 360° Himalayan panoramas",
    heroImage: undefined,
    gallery: [],
    durationDays: null,
    priceFrom: null,
    highlights: [],
    itinerary: [],
    inclusions: [],
    exclusions: [],
    difficultyLevel: "moderate",
    bestSeason: "March – May, October – November",
    metaTitle: "Chopta Tungnath Chandrashila Trek | Live Local Himalaya",
    metaDescription:
      "Trek to Tungnath (world's highest Shiva temple) and Chandrashila summit from Chopta, Uttarakhand.",
    status: "content-pending",
  },
  {
    slug: "auli-tour",
    name: "Auli Tour",
    category: "hill-station",
    tagline: "India's premier ski destination with sweeping views of Nanda Devi",
    heroImage: undefined,
    gallery: [],
    durationDays: null,
    priceFrom: null,
    highlights: [],
    itinerary: [],
    inclusions: [],
    exclusions: [],
    difficultyLevel: "easy",
    bestSeason: "December – March (skiing), April – June (summer visits)",
    metaTitle: "Auli Tour Package | Live Local Himalaya",
    metaDescription:
      "Auli ski resort and summer retreat packages. Cable car, skiing, Nanda Devi views — contact for details.",
    status: "content-pending",
  },
  {
    slug: "mussoorie-dhanaulti",
    name: "Mussoorie & Dhanaulti",
    category: "hill-station",
    tagline: "The Queen of Hills and her serene forest retreat",
    heroImage: undefined,
    gallery: [],
    durationDays: null,
    priceFrom: null,
    highlights: [],
    itinerary: [],
    inclusions: [],
    exclusions: [],
    difficultyLevel: "easy",
    bestSeason: "March – June, September – November",
    metaTitle: "Mussoorie & Dhanaulti Tour Package | Live Local Himalaya",
    metaDescription:
      "Mussoorie and Dhanaulti hill station packages from Uttarakhand — waterfalls, forests, and mountain views.",
    status: "content-pending",
  },
  {
    slug: "rishikesh-haridwar",
    name: "Rishikesh & Haridwar",
    category: "yatra",
    tagline: "Ganga aarti, yoga capital, and white-water adventure — all in one",
    heroImage: undefined,
    gallery: [],
    durationDays: null,
    priceFrom: null,
    highlights: [],
    itinerary: [],
    inclusions: [],
    exclusions: [],
    difficultyLevel: "easy",
    bestSeason: "October – March",
    metaTitle: "Rishikesh & Haridwar Tour Package | Live Local Himalaya",
    metaDescription:
      "Rishikesh rafting, Ganga aarti at Haridwar — spiritual and adventure tour packages from Live Local Himalaya.",
    status: "content-pending",
  },
  {
    slug: "nainital-bhimtal",
    name: "Nainital & Bhimtal",
    category: "hill-station",
    tagline: "Kumaon's twin lake towns, quieter than the tourist trail",
    heroImage: undefined,
    gallery: [],
    durationDays: null,
    priceFrom: null,
    highlights: [],
    itinerary: [],
    inclusions: [],
    exclusions: [],
    difficultyLevel: "easy",
    bestSeason: "March – June, September – November",
    metaTitle: "Nainital & Bhimtal Tour Package | Live Local Himalaya",
    metaDescription:
      "Nainital and Bhimtal lake tour packages — Kumaon hills, boating, views, and local culture.",
    status: "content-pending",
  },
  {
    slug: "jim-corbett-national-park",
    name: "Jim Corbett National Park",
    category: "wildlife",
    tagline: "India's oldest national park — Bengal tigers in the Himalayan foothills",
    heroImage: undefined,
    gallery: [],
    durationDays: null,
    priceFrom: null,
    highlights: [],
    itinerary: [],
    inclusions: [],
    exclusions: [],
    difficultyLevel: "easy",
    bestSeason: "November – June (park closed July–October)",
    metaTitle: "Jim Corbett National Park Package | Live Local Himalaya",
    metaDescription:
      "Jim Corbett tiger safari and jungle stay packages from Uttarakhand. Jeep and canter safaris available.",
    status: "content-pending",
  },
];

/**
 * Helper: get a single package by slug.
 * Returns undefined if not found — caller must handle this gracefully.
 */
export function getPackageBySlug(slug: string): Package | undefined {
  return packages.find((p) => p.slug === slug);
}

/**
 * Helper: get packages filtered by category.
 */
export function getPackagesByCategory(
  category: Package["category"]
): Package[] {
  return packages.filter((p) => p.category === category);
}
