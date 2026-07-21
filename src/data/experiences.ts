/**
 * LIVE LOCAL HIMALAYA — LIVE LOCAL EXPERIENCES DATA
 *
 * 11 experiences from the Founding Document 1.4.
 * Descriptions are kept brief and factual — no invented marketing superlatives.
 */

import type { Experience } from "@/lib/schemas";

export const experiences: Experience[] = [
  {
    slug: "stay-himalayan-village",
    name: "Stay in a Himalayan Village",
    description:
      "Sleep in a traditional stone-and-wood house in a working mountain village — not a resort. Wake up to peaks, not parking lots.",
    category: "village-stay",
    icon: "🏡",
  },
  {
    slug: "live-with-local-families",
    name: "Live with Local Families",
    description:
      "Be a guest in a Garhwali or Kumaoni family home. Share meals, routines, and stories — not a curated experience, but the real one.",
    category: "village-stay",
    icon: "👨‍👩‍👧",
  },
  {
    slug: "traditional-garhwali-kumaoni-food",
    name: "Traditional Garhwali & Kumaoni Food",
    description:
      "Mandua rotis, kafuli greens, bhang ki chutney, bal mithai — local cuisine cooked on wood fires, not adapted for tourist palates.",
    category: "food",
    icon: "🍲",
  },
  {
    slug: "village-walks",
    name: "Village Walks",
    description:
      "Walk terraced fields, stone paths, and forest trails that connect villages — guided by someone who grew up here, not a GPS route.",
    category: "culture",
    icon: "🚶",
  },
  {
    slug: "farming-experience",
    name: "Farming Experience",
    description:
      "Sow, tend, or harvest alongside local farmers in high-altitude fields. Seasonal and hands-on — what's available depends on when you visit.",
    category: "culture",
    icon: "🌾",
  },
  {
    slug: "local-festivals",
    name: "Local Festivals",
    description:
      "Uttarakhand has hundreds of village-level festivals through the year — Phool Dei, Harela, Ghee Sankranti. Timing-dependent; we'll match your dates where possible.",
    category: "culture",
    icon: "🎉",
  },
  {
    slug: "hidden-waterfalls",
    name: "Hidden Waterfalls",
    description:
      "Seasonal falls on forest trails that don't appear on Google Maps. Best in monsoon and early post-monsoon — June through September.",
    category: "nature",
    icon: "💧",
  },
  {
    slug: "forest-walks",
    name: "Forest Walks",
    description:
      "Rhododendron forests, oak canopies, and pine ridges — quiet walks with someone who can actually name what you're looking at.",
    category: "nature",
    icon: "🌲",
  },
  {
    slug: "stargazing",
    name: "Stargazing",
    description:
      "Village altitude, no light pollution. The Milky Way is visible on clear nights — best at new moon, October through March.",
    category: "nature",
    icon: "🌌",
  },
  {
    slug: "bonfire-evenings",
    name: "Bonfire Evenings",
    description:
      "Evenings around a wood fire with local music, local liquor if you like, and actual conversation — not a packaged cultural show.",
    category: "culture",
    icon: "🔥",
  },
  {
    slug: "photography-tours",
    name: "Photography Tours",
    description:
      "Dawn light on peaks, village life, wildflowers, and festival colour — guided specifically for photographers who want more than the standard viewpoints.",
    category: "nature",
    icon: "📷",
  },
];

/**
 * Helper: get experiences by category.
 */
export function getExperiencesByCategory(
  category: Experience["category"]
): Experience[] {
  return experiences.filter((e) => e.category === category);
}
