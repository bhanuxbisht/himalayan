/**
 * Container — Page-width wrapper
 *
 * Applies the max-width + responsive horizontal padding from design tokens.
 * Use this as the outer wrapper for every section's content.
 *
 * Sizes:
 *   default → 1200px max-width  (standard page content)
 *   narrow  → 800px             (blog, about, single-column text)
 *   wide    → 1400px            (photo galleries, full-bleed grids)
 */

import React from "react";

type ContainerSize = "default" | "narrow" | "wide";

interface ContainerProps {
  size?: ContainerSize;
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}

const sizeStyles: Record<ContainerSize, string> = {
  narrow:  "max-w-[800px]",
  default: "max-w-[1200px]",
  wide:    "max-w-[1400px]",
};

export function Container({
  size = "default",
  children,
  className = "",
  as: Tag = "div",
}: ContainerProps) {
  return (
    <Tag
      className={[
        "container-base", // defined in globals.css — responsive padding
        sizeStyles[size],
        className,
      ].join(" ")}
    >
      {children}
    </Tag>
  );
}
