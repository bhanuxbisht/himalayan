/**
 * ContentPending — No-fabrication placeholder (RULES.md 3.5)
 *
 * Use this wherever real content doesn't exist yet:
 *   - Package prices (priceFrom: null)
 *   - Package itineraries (itinerary: [])
 *   - Testimonials (status: "content-pending")
 *   - Images not yet provided
 *
 * Styled to look intentional, not broken — a clear visual signal
 * that this is awaiting real data, not a bug.
 *
 * Variants:
 *   inline   — small inline text replacement (e.g., price in a card)
 *   block    — full block placeholder (e.g., entire itinerary section)
 *   image    — image placeholder with correct aspect ratio maintained
 */

import React from "react";

type ContentPendingVariant = "inline" | "block" | "image";

interface ContentPendingProps {
  variant?: ContentPendingVariant;
  label?: string;         // What is pending — "Price", "Reviews", "Itinerary"
  hint?: string;          // Optional secondary line
  aspectRatio?: string;   // For image variant — e.g., "4/3", "16/9"
  className?: string;
}

export function ContentPending({
  variant = "inline",
  label = "Content Pending",
  hint,
  aspectRatio = "4/3",
  className = "",
}: ContentPendingProps) {
  // Inline — for inside cards, small spaces
  if (variant === "inline") {
    return (
      <span
        className={["inline-flex items-center gap-1.5 text-sm", className].join(" ")}
        style={{ color: "var(--color-brand-earth-500)" }}
        title="This information will be updated when confirmed"
      >
        <span
          aria-hidden="true"
          className="w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: "var(--color-brand-earth-300)" }}
        />
        {label}
      </span>
    );
  }

  // Image placeholder — maintains aspect ratio in the layout
  if (variant === "image") {
    return (
      <div
        className={[
          "flex flex-col items-center justify-center",
          "border-2 border-dashed rounded-[var(--radius-card)]",
          className,
        ].join(" ")}
        style={{
          aspectRatio,
          borderColor: "var(--color-brand-earth-300)",
          backgroundColor: "var(--color-brand-earth-100)",
          color: "var(--color-brand-earth-500)",
        }}
        role="img"
        aria-label={`${label} — image coming soon`}
      >
        {/* Mountain placeholder icon */}
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          style={{ color: "var(--color-brand-earth-300)" }}
        >
          <path
            d="M4 40 L16 20 L24 30 L32 16 L44 40 Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="34" cy="12" r="4" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
        <p className="mt-3 text-sm font-medium">{label}</p>
        {hint && <p className="mt-1 text-xs opacity-70">{hint}</p>}
      </div>
    );
  }

  // Block — full-section pending state
  return (
    <div
      className={[
        "flex flex-col items-center justify-center text-center",
        "py-12 px-6 rounded-[var(--radius-card)]",
        "border-2 border-dashed",
        className,
      ].join(" ")}
      style={{
        borderColor: "var(--color-brand-earth-300)",
        backgroundColor: "var(--color-brand-earth-50)",
        color: "var(--color-brand-earth-600)",
      }}
    >
      <div
        className="text-3xl mb-3"
        aria-hidden="true"
        style={{ color: "var(--color-brand-earth-300)" }}
      >
        ✦
      </div>
      <p className="text-base font-semibold" style={{ fontFamily: "var(--font-heading)" }}>
        {label}
      </p>
      {hint && (
        <p className="mt-2 text-sm leading-relaxed max-w-sm" style={{ color: "var(--color-brand-earth-500)" }}>
          {hint}
        </p>
      )}
    </div>
  );
}
