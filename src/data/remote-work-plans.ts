/**
 * LIVE LOCAL HIMALAYA — REMOTE WORK STAYS DATA
 *
 * 4 plans from Founding Document 1.4.
 * RULES.md 3.5: priceFrom is null — no fabricated prices.
 * Wi-Fi note: "High-Speed Wi-Fi (where available)" — keep the honest qualifier.
 * Do not change to "High-Speed Wi-Fi" — it overpromises mountain connectivity.
 */

import type { RemoteWorkPlan } from "@/lib/schemas";

// Inclusions shared across all plans (from Founding Document 1.4)
const STANDARD_INCLUSIONS = [
  "Comfortable Homestay Accommodation",
  "High-Speed Wi-Fi (where available — connectivity varies by location)",
  "Peaceful Work Environment",
  "All Local Meals (breakfast, lunch, dinner)",
  "Daily Housekeeping",
  "Airport / Railway Station Pickup & Drop",
  "Weekend Trek or Nature Walk",
  "Community Experiences with Local Families",
];

export const remoteWorkPlans: RemoteWorkPlan[] = [
  {
    slug: "remote-work-15-days",
    durationLabel: "15 Days",
    durationDays: 15,
    priceFrom: null, // Price on Request — per RULES.md 3.5
    inclusions: STANDARD_INCLUSIONS,
    location: undefined, // Content-pending — real village location to be confirmed
    highlights: [
      "Settle in at your own pace",
      "2 weekend experiences included",
      "Ideal for a short workcation trial",
    ],
    status: "content-pending",
  },
  {
    slug: "remote-work-20-days",
    durationLabel: "20 Days",
    durationDays: 20,
    priceFrom: null,
    inclusions: STANDARD_INCLUSIONS,
    location: undefined,
    highlights: [
      "3 weekend experiences included",
      "Mid-stay village walk",
      "Deeper immersion than a 2-week stay",
    ],
    status: "content-pending",
  },
  {
    slug: "remote-work-30-days",
    durationLabel: "30 Days",
    durationDays: 30,
    priceFrom: null,
    inclusions: STANDARD_INCLUSIONS,
    location: undefined,
    highlights: [
      "Full month of mountain living",
      "4+ weekend experiences included",
      "Festival participation (season-dependent)",
      "Best value per day of all plans",
    ],
    status: "content-pending",
  },
  {
    slug: "remote-work-custom-stay",
    durationLabel: "Custom Stay",
    durationDays: null, // Variable — client defines duration
    priceFrom: null,
    inclusions: STANDARD_INCLUSIONS,
    location: undefined,
    highlights: [
      "You define the duration — minimum 7 days",
      "Tailored experience package",
      "Flexible arrival and departure",
    ],
    status: "content-pending",
  },
];

/**
 * Helper: get a plan by slug.
 */
export function getRemoteWorkPlanBySlug(
  slug: string
): RemoteWorkPlan | undefined {
  return remoteWorkPlans.find((p) => p.slug === slug);
}
