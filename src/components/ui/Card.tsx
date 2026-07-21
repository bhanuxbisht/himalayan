/**
 * Card — Base card primitive
 *
 * A reusable surface component used for package cards, experience tiles,
 * and remote work plan cards. Content is always passed as children — this
 * component only controls the container shape, shadow, and hover behavior.
 *
 * Never hardcode package or experience data inside this component —
 * that lives in /data and gets passed as props to the consuming component.
 * (RULES.md 3.1)
 */

import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  /** Adds hover lift effect — use for clickable cards */
  hoverable?: boolean;
  as?: React.ElementType;
  onClick?: () => void;
}

export function Card({
  children,
  className = "",
  hoverable = false,
  as: Tag = "div",
  onClick,
}: CardProps) {
  return (
    <Tag
      className={[
        "rounded-[var(--radius-card)]",
        "overflow-hidden",
        "border border-[var(--color-brand-earth-200)]",
        "bg-[var(--color-brand-earth-50)]",
        "shadow-[var(--shadow-card)]",
        hoverable
          ? [
              "transition-all duration-[var(--transition-medium)]",
              "hover:-translate-y-1",
              "hover:shadow-[var(--shadow-card-hover)]",
              "cursor-pointer",
            ].join(" ")
          : "",
        className,
      ].join(" ")}
      onClick={onClick}
    >
      {children}
    </Tag>
  );
}

/**
 * Card.Body — Padded inner content area
 */
function CardBody({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={["p-5 md:p-6", className].join(" ")}>
      {children}
    </div>
  );
}

/**
 * Card.Footer — Bottom action area with a subtle separator
 */
function CardFooter({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={["px-5 md:px-6 py-4 border-t", className].join(" ")}
      style={{ borderColor: "var(--color-brand-earth-200)" }}
    >
      {children}
    </div>
  );
}

// Attach sub-components for compound pattern: <Card.Body />, <Card.Footer />
Card.Body = CardBody;
Card.Footer = CardFooter;
