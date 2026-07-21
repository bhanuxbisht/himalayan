/**
 * LIVE LOCAL HIMALAYA — TESTIMONIALS DATA
 *
 * RULES.md 3.5 — NO-FABRICATION RULE (hard rule):
 * This array is intentionally EMPTY.
 * No testimonial, reviewer name, quote, star rating, or review count
 * may be added until a real one is provided by the client.
 *
 * When you have real testimonials, add them here with status: "published".
 * The UI will show a styled "Reviews coming soon" placeholder until then.
 *
 * Example of a real testimonial entry (DO NOT USE — template only):
 *
 * {
 *   id: "t001",
 *   name: "Priya Sharma",           // ← real person's name
 *   location: "Mumbai",             // ← real location
 *   packageSlug: "kedarnath-yatra", // ← optional link to the package
 *   quote: "...",                   // ← verbatim quote, not paraphrased
 *   rating: 5,                      // ← real rating
 *   date: "2025-10-15",             // ← approximate date
 *   status: "published",
 * }
 */

import type { Testimonial } from "@/lib/schemas";

export const testimonials: Testimonial[] = [];
// ↑ DO NOT add placeholder or invented testimonials.
// See RULES.md Section 3.5.
