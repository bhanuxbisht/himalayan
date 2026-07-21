/**
 * LIVE LOCAL HIMALAYA — ZOD SCHEMAS
 * System Design 2.3 — Data Model
 *
 * These schemas are the contract between the data layer and the UI.
 * A future CMS, booking engine, or admin panel reads from the same structure.
 * Do NOT loosen these types — the strictness is intentional.
 */

import { z } from "zod";

// ---------------------------------------------------------------------------
// Package Schema
// ---------------------------------------------------------------------------
export const PackageCategorySchema = z.enum([
  "yatra",        // Char Dham, Kedarnath, Badrinath
  "trek",         // Valley of Flowers, Chopta-Tungnath
  "hill-station", // Auli, Mussoorie, Nainital
  "wildlife",     // Jim Corbett
]);
export type PackageCategory = z.infer<typeof PackageCategorySchema>;

export const DifficultyLevelSchema = z.enum([
  "easy",
  "moderate",
  "challenging",
  "strenuous",
]);
export type DifficultyLevel = z.infer<typeof DifficultyLevelSchema>;

export const ContentStatusSchema = z.enum([
  "content-pending", // Data not yet provided by client — show styled placeholder
  "published",       // Real data verified — safe to display
]);
export type ContentStatus = z.infer<typeof ContentStatusSchema>;

export const ItineraryDaySchema = z.object({
  day: z.number().int().positive(),
  title: z.string(),
  description: z.string(),
});
export type ItineraryDay = z.infer<typeof ItineraryDaySchema>;

export const PackageSchema = z.object({
  slug: z.string(),
  name: z.string(),
  category: PackageCategorySchema,
  tagline: z.string().optional(),        // One-line hook for cards — content-pending until real copy
  heroImage: z.string().optional(),      // Path in /public/images — null until real images added
  gallery: z.array(z.string()).default([]),
  durationDays: z.number().int().positive().nullable(), // null = content-pending
  priceFrom: z.number().positive().nullable(),          // null = "Price on Request" per RULES.md 3.5
  highlights: z.array(z.string()).default([]),
  itinerary: z.array(ItineraryDaySchema).default([]),  // Empty until client provides day-by-day
  inclusions: z.array(z.string()).default([]),
  exclusions: z.array(z.string()).default([]),
  difficultyLevel: DifficultyLevelSchema.nullable(),
  bestSeason: z.string().nullable(),     // Geographic fact — safe to include if accurate
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  status: ContentStatusSchema,
});
export type Package = z.infer<typeof PackageSchema>;

// ---------------------------------------------------------------------------
// Experience Schema
// ---------------------------------------------------------------------------
export const ExperienceCategorySchema = z.enum([
  "village-stay",
  "food",
  "nature",
  "culture",
]);
export type ExperienceCategory = z.infer<typeof ExperienceCategorySchema>;

export const ExperienceSchema = z.object({
  slug: z.string(),
  name: z.string(),
  description: z.string(),
  image: z.string().optional(),
  category: ExperienceCategorySchema,
  icon: z.string().optional(), // Emoji or icon name for Phase 5
});
export type Experience = z.infer<typeof ExperienceSchema>;

// ---------------------------------------------------------------------------
// Remote Work Plan Schema
// ---------------------------------------------------------------------------
export const RemoteWorkPlanSchema = z.object({
  slug: z.string(),
  durationLabel: z.string(), // "15 Days", "20 Days", "30 Days", "Custom Stay"
  durationDays: z.number().int().positive().nullable(), // null for "Custom Stay"
  priceFrom: z.number().positive().nullable(),          // null = "Price on Request"
  inclusions: z.array(z.string()),
  location: z.string().optional(),   // Content-pending until real location confirmed
  highlights: z.array(z.string()).default([]),
  status: ContentStatusSchema,
});
export type RemoteWorkPlan = z.infer<typeof RemoteWorkPlanSchema>;

// ---------------------------------------------------------------------------
// Testimonial Schema
// ---------------------------------------------------------------------------
export const TestimonialSchema = z.object({
  id: z.string(),
  name: z.string(),
  location: z.string(),
  packageSlug: z.string().optional(),  // Optional link to the package they booked
  quote: z.string(),
  rating: z.number().min(1).max(5).int(),
  date: z.string().optional(),         // ISO date string — "2024-11-01"
  status: ContentStatusSchema,
  // RULES.md 3.5: no testimonial ships without a real one. This array starts empty.
});
export type Testimonial = z.infer<typeof TestimonialSchema>;
