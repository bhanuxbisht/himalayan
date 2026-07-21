/**
 * Badge — Category label chip
 *
 * Used for: package categories (Yatra, Trek, Hill Station, Wildlife),
 *           experience categories, content-pending labels.
 *
 * Variants map 1:1 to PackageCategory from schemas.ts
 */

import React from "react";
import type { PackageCategory } from "@/lib/schemas";

type BadgeVariant = PackageCategory | "content-pending" | "nature" | "culture" | "food" | "village-stay" | "default";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

// Label display map — human-readable from the schema enum
export const CATEGORY_LABELS: Record<PackageCategory, string> = {
  yatra:         "Yatra",
  trek:          "Trek",
  "hill-station": "Hill Station",
  wildlife:      "Wildlife",
};

const variantStyles: Record<BadgeVariant, string> = {
  // Package categories
  yatra:
    "bg-[var(--color-brand-accent-100)] text-[var(--color-brand-accent-700)] border border-[var(--color-brand-accent-200)]",
  trek:
    "bg-[var(--color-brand-green-100)] text-[var(--color-brand-green-700)] border border-[var(--color-brand-green-200)]",
  "hill-station":
    "bg-[var(--color-brand-sky-100)] text-[var(--color-brand-sky-700)] border border-[var(--color-brand-sky-200)]",
  wildlife:
    "bg-[var(--color-brand-earth-100)] text-[var(--color-brand-earth-700)] border border-[var(--color-brand-earth-200)]",

  // Experience categories
  "village-stay":
    "bg-[var(--color-brand-accent-100)] text-[var(--color-brand-accent-700)] border border-[var(--color-brand-accent-200)]",
  food:
    "bg-[var(--color-brand-earth-100)] text-[var(--color-brand-earth-700)] border border-[var(--color-brand-earth-200)]",
  nature:
    "bg-[var(--color-brand-green-100)] text-[var(--color-brand-green-700)] border border-[var(--color-brand-green-200)]",
  culture:
    "bg-[var(--color-brand-sky-100)] text-[var(--color-brand-sky-700)] border border-[var(--color-brand-sky-200)]",

  // Status
  "content-pending":
    "bg-[var(--color-brand-earth-100)] text-[var(--color-brand-earth-600)] border border-dashed border-[var(--color-brand-earth-300)]",

  default:
    "bg-[var(--color-brand-earth-100)] text-[var(--color-brand-earth-700)] border border-[var(--color-brand-earth-200)]",
};

export function Badge({ variant = "default", children, className = "" }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center",
        "text-xs font-medium tracking-wide uppercase",
        "px-2.5 py-1 rounded-[var(--radius-sm)]",
        variantStyles[variant],
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}
