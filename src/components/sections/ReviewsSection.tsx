"use client";

/**
 * ReviewsSection — Continuous Floating Marquee Guest Reviews Showcase
 * Speed: 1.2x-1.3x smooth continuous sliding window, dual-track layout, auto-pauses on hover.
 */

import React, { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";
import type { Testimonial } from "@/lib/schemas";

const PACKAGE_NAMES: Record<string, string> = {
  "char-dham-yatra": "Char Dham Yatra",
  "kedarnath-yatra": "Kedarnath Yatra",
  "chopta-tungnath-chandrashila-trek": "Chopta & Tungnath Trek",
  "valley-of-flowers-trek": "Valley of Flowers Trek",
  "remote-work-stays": "Remote Work Stay",
  "live-local-homestays": "Village Homestay",
  "jim-corbett-national-park": "Jim Corbett Safari",
  "rishikesh-haridwar": "Rishikesh & Haridwar",
};

// Split reviews into 2 balanced rows for the dual-track infinite marquee
const publishedReviews = testimonials.filter((t) => t.status === "published");
const row1 = publishedReviews.slice(0, 4);
const row2 = publishedReviews.slice(4, 8);

function ReviewCard({ review }: { review: Testimonial }) {
  // Get initial for avatar badge
  const initial = review.name.charAt(0);

  return (
    <article className="w-[320px] sm:w-[380px] shrink-0 p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:border-[var(--color-brand-green-300)] transition-all duration-300 flex flex-col justify-between space-y-4 cursor-pointer group select-none">
      {/* Top Bar: Stars + Verified Badge */}
      <div className="flex items-center justify-between">
        {/* 5-Star Rating */}
        <div className="flex items-center gap-1 text-amber-400 text-sm">
          {Array.from({ length: review.rating }).map((_, i) => (
            <span key={i}>★</span>
          ))}
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
          <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
          </svg>
          Verified Guest
        </span>
      </div>

      {/* Quote */}
      <p className="text-sm text-slate-700 leading-relaxed font-normal italic group-hover:text-slate-900 transition-colors">
        "{review.quote}"
      </p>

      {/* Author Footer */}
      <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
        {/* Avatar Circle */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-brand-green-700)] to-[var(--color-brand-green-900)] text-white font-bold flex items-center justify-center text-sm shadow-xs shrink-0">
          {initial}
        </div>

        <div className="flex flex-col leading-tight min-w-0">
          <span className="text-sm font-bold text-slate-900 truncate">
            {review.name}
          </span>
          <span className="text-xs text-slate-500 font-medium truncate">
            {review.location} •{" "}
            <span className="text-[var(--color-brand-green-700)] font-semibold">
              {PACKAGE_NAMES[review.packageSlug ?? ""] ?? "Uttarakhand Experience"}
            </span>
          </span>
        </div>
      </div>
    </article>
  );
}

export function ReviewsSection() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      className="section-padding bg-slate-50 border-t border-slate-200 overflow-hidden"
      aria-labelledby="reviews-heading"
    >
      <Container>
        <SectionHeading
          eyebrow="WHAT TRAVELLERS SAY"
          heading="Guest Stories & Reviews"
          subheading="Real experiences from travellers who explored Uttarakhand with Live Local Himalaya."
          align="center"
        />
        <span id="reviews-heading" className="sr-only">
          Guest Reviews
        </span>
      </Container>

      {/* Dual Continuous Floating Marquee Slider (1.2x - 1.3x Speed, Auto-pauses on Hover) */}
      <div
        className="space-y-6 pt-4 cursor-pointer"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Track 1 — Moving Left */}
        <div className="flex overflow-hidden relative">
          <div
            className={`flex gap-6 shrink-0 ${
              isPaused ? "[animation-play-state:paused]" : ""
            }`}
            style={{
              animation: "marquee-left 32s linear infinite",
            }}
          >
            {[...row1, ...row1, ...row1].map((review, idx) => (
              <ReviewCard key={`${review.id}-t1-${idx}`} review={review} />
            ))}
          </div>
        </div>

        {/* Track 2 — Moving Right */}
        <div className="flex overflow-hidden relative">
          <div
            className={`flex gap-6 shrink-0 ${
              isPaused ? "[animation-play-state:paused]" : ""
            }`}
            style={{
              animation: "marquee-right 36s linear infinite",
            }}
          >
            {[...row2, ...row2, ...row2].map((review, idx) => (
              <ReviewCard key={`${review.id}-t2-${idx}`} review={review} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
