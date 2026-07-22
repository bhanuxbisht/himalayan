/**
 * Logo — Pure Vector SVG Logo Component for Live Local Himalaya
 *
 * Scales vector graphics crisp on all screen resolutions (Retina / 4K).
 * Renders the brand's signature Garhwal peak + sun badge.
 */

import React from "react";

interface LogoProps {
  size?: number;
  className?: string;
}

export function LogoMark({ size = 36, className = "" }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={["flex-shrink-0", className].join(" ")}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="badgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1D5232" />
          <stop offset="100%" stop-color="#103620" />
        </linearGradient>

        <linearGradient id="sunGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#F59E0B" />
          <stop offset="100%" stop-color="#D96621" />
        </linearGradient>

        <linearGradient id="peakHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95" />
          <stop offset="100%" stop-color="#E2E8F0" stop-opacity="0.75" />
        </linearGradient>

        <linearGradient id="frontPeakGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#2D7A4D" />
          <stop offset="100%" stop-color="#18482A" />
        </linearGradient>
      </defs>

      {/* Circle Badge Outer Container */}
      <circle cx="50" cy="50" r="48" fill="url(#badgeGrad)" stroke="#2B7046" strokeWidth="1.5" />

      {/* Golden Himalayan Sun */}
      <circle cx="50" cy="38" r="14" fill="url(#sunGrad)" />

      {/* Back Mountain Range */}
      <polygon points="12,74 38,32 54,54 88,74" fill="#144227" opacity="0.9" />
      <polygon points="38,32 44,42 33,42" fill="url(#peakHighlight)" />

      {/* Primary Peak */}
      <polygon points="20,76 52,24 82,76" fill="url(#frontPeakGrad)" />
      <polygon points="52,24 59,38 45,38" fill="url(#peakHighlight)" />
      <polygon points="52,24 82,76 52,76" fill="#0E2E1A" opacity="0.3" />

      {/* Sun Ring Horizon Curve */}
      <path d="M 18,78 Q 50,86 82,78" fill="none" stroke="url(#sunGrad)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ size = 38, showText = true }: { size?: number; showText?: boolean }) {
  return (
    <div className="flex items-center gap-3 group">
      <LogoMark size={size} className="group-hover:scale-105 transition-transform duration-300 shadow-sm" />
      {showText && (
        <div className="flex flex-col leading-tight">
          <span
            className="text-lg md:text-xl font-bold text-[var(--color-brand-green-900)] tracking-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Live Local
          </span>
          <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[var(--color-brand-earth-500)]">
            Himalaya
          </span>
        </div>
      )}
    </div>
  );
}
