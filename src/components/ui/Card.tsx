/**
 * Card — Base card primitive (Elevated)
 */

import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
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
        "rounded-[var(--radius-card)] overflow-hidden",
        "border border-[var(--color-brand-earth-200)]",
        "bg-[var(--color-brand-earth-50)] shadow-[var(--shadow-card)]",
        hoverable ? "card-hover-effect cursor-pointer" : "",
        className,
      ].join(" ")}
      onClick={onClick}
    >
      {children}
    </Tag>
  );
}

function CardBody({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={["p-5 md:p-6", className].join(" ")}>{children}</div>;
}

function CardFooter({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={["px-5 md:px-6 py-3.5 border-t border-[var(--color-brand-earth-200)] bg-[var(--color-brand-earth-100)]/40", className].join(" ")}
    >
      {children}
    </div>
  );
}

Card.Body = CardBody;
Card.Footer = CardFooter;
