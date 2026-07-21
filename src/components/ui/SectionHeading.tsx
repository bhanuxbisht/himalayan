/**
 * SectionHeading — Consistent section title block
 *
 * Used at the top of every homepage section and inner page section.
 * Ensures heading hierarchy, typography, and spacing are consistent
 * across the entire site without repeating markup in every section.
 *
 * Props:
 *   eyebrow  — Small uppercase label above the heading (optional)
 *   heading  — The main h2 / h3 text
 *   subheading — Supporting sentence below (optional)
 *   align    — "left" | "center" (default center)
 *   level    — HTML heading level (default 2)
 */

import React from "react";

type AlignOption = "left" | "center";

interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  align?: AlignOption;
  level?: 2 | 3 | 4;
  className?: string;
}

const alignStyles: Record<AlignOption, string> = {
  left:   "text-left",
  center: "text-center mx-auto",
};

export function SectionHeading({
  eyebrow,
  heading,
  subheading,
  align = "center",
  level = 2,
  className = "",
}: SectionHeadingProps) {
  const Heading = `h${level}` as "h2" | "h3" | "h4";

  return (
    <div
      className={[
        "mb-10 md:mb-14",
        alignStyles[align],
        align === "center" ? "max-w-2xl" : "",
        className,
      ].join(" ")}
    >
      {/* Eyebrow — small label above the heading */}
      {eyebrow && (
        <p
          className="text-xs font-semibold tracking-[0.15em] uppercase mb-3"
          style={{ color: "var(--color-brand-accent-500)" }}
        >
          {eyebrow}
        </p>
      )}

      {/* Main heading */}
      <Heading
        className="text-3xl md:text-4xl lg:text-5xl font-bold"
        style={{
          fontFamily: "var(--font-heading)",
          color: "var(--color-brand-earth-900)",
        }}
      >
        {heading}
      </Heading>

      {/* Subheading */}
      {subheading && (
        <p
          className="mt-4 text-base md:text-lg leading-relaxed"
          style={{ color: "var(--color-brand-earth-600)" }}
        >
          {subheading}
        </p>
      )}
    </div>
  );
}
