/**
 * Badge — Category label chip (Elevated)
 */

import React from "react";
import type { PackageCategory } from "@/lib/schemas";

type BadgeVariant =
  | PackageCategory
  | "content-pending"
  | "nature"
  | "culture"
  | "food"
  | "village-stay"
  | "default";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

export const CATEGORY_LABELS: Record<PackageCategory, string> = {
  yatra: "Yatra",
  trek: "Trek",
  "hill-station": "Hill Station",
  wildlife: "Wildlife",
};

const variantStyles: Record<BadgeVariant, string> = {
  yatra:
    "bg-[var(--color-brand-accent-50)] text-[var(--color-brand-accent-700)] border border-[var(--color-brand-accent-200)] font-semibold",
  trek:
    "bg-[var(--color-brand-green-50)] text-[var(--color-brand-green-700)] border border-[var(--color-brand-green-200)] font-semibold",
  "hill-station":
    "bg-[var(--color-brand-sky-50)] text-[var(--color-brand-sky-700)] border border-[var(--color-brand-sky-200)] font-semibold",
  wildlife:
    "bg-[var(--color-brand-earth-100)] text-[var(--color-brand-earth-800)] border border-[var(--color-brand-earth-300)] font-semibold",

  "village-stay":
    "bg-[var(--color-brand-accent-50)] text-[var(--color-brand-accent-700)] border border-[var(--color-brand-accent-200)] font-semibold",
  food:
    "bg-[var(--color-brand-earth-100)] text-[var(--color-brand-earth-800)] border border-[var(--color-brand-earth-300)] font-semibold",
  nature:
    "bg-[var(--color-brand-green-50)] text-[var(--color-brand-green-700)] border border-[var(--color-brand-green-200)] font-semibold",
  culture:
    "bg-[var(--color-brand-sky-50)] text-[var(--color-brand-sky-700)] border border-[var(--color-brand-sky-200)] font-semibold",

  "content-pending":
    "bg-[var(--color-brand-earth-100)] text-[var(--color-brand-earth-600)] border border-dashed border-[var(--color-brand-earth-300)] font-medium",

  default:
    "bg-[var(--color-brand-earth-100)] text-[var(--color-brand-earth-800)] border border-[var(--color-brand-earth-200)] font-medium",
};

export function Badge({ variant = "default", children, className = "" }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center",
        "text-[11px] tracking-wider uppercase",
        "px-2.5 py-0.5 rounded-full shadow-xs",
        variantStyles[variant],
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}
