/**
 * Button — Primary UI primitive
 *
 * Variants:
 *   primary   → Terracotta/accent — for all CTAs (Book Now, WhatsApp, Enquire)
 *   secondary → Green outline — for secondary actions (View Details, Learn More)
 *   ghost     → No background — for tertiary/nav actions
 *
 * Sizes: sm | md | lg
 *
 * Rules: No inline colors — all from design tokens in globals.css (RULES.md 3.2)
 */

import React from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Render as an anchor tag — pass href to use */
  href?: string;
  /** Open link in new tab */
  external?: boolean;
  /** Show loading spinner */
  loading?: boolean;
  children: React.ReactNode;
}

// Style maps — tokens only, no arbitrary hex values
const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    "bg-[var(--color-brand-accent-500)]",
    "text-white",
    "border border-[var(--color-brand-accent-500)]",
    "shadow-[var(--shadow-button)]",
    "hover:bg-[var(--color-brand-accent-600)]",
    "hover:border-[var(--color-brand-accent-600)]",
    "active:bg-[var(--color-brand-accent-700)]",
  ].join(" "),

  secondary: [
    "bg-transparent",
    "text-[var(--color-brand-green-600)]",
    "border border-[var(--color-brand-green-500)]",
    "hover:bg-[var(--color-brand-green-50)]",
    "hover:text-[var(--color-brand-green-700)]",
    "active:bg-[var(--color-brand-green-100)]",
  ].join(" "),

  ghost: [
    "bg-transparent",
    "text-[var(--color-brand-earth-700)]",
    "border border-transparent",
    "hover:bg-[var(--color-brand-earth-100)]",
    "hover:text-[var(--color-brand-earth-900)]",
    "active:bg-[var(--color-brand-earth-200)]",
  ].join(" "),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "text-sm px-4 py-2 gap-1.5",
  md: "text-base px-6 py-3 gap-2",
  lg: "text-lg px-8 py-4 gap-2.5",
};

const baseStyles = [
  "inline-flex items-center justify-center",
  "font-medium font-[var(--font-body)]",
  "rounded-[var(--radius-button)]",
  "transition-all duration-[var(--transition-base)]",
  "cursor-pointer select-none",
  "whitespace-nowrap",
  "disabled:opacity-50 disabled:cursor-not-allowed",
  "focus-visible:outline-2 focus-visible:outline-[var(--color-brand-accent-500)] focus-visible:outline-offset-2",
].join(" ");

export function Button({
  variant = "primary",
  size = "md",
  href,
  external,
  loading = false,
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const classes = [
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className,
  ].join(" ");

  // Render as anchor when href is provided
  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        aria-disabled={disabled}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {loading && (
        <span
          className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"
          aria-hidden="true"
        />
      )}
      {children}
    </button>
  );
}
