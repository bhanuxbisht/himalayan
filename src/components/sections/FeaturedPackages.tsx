"use client";

/**
 * FeaturedPackages — World-Class Responsive Interactive Carousel & Slider
 * Desktop & Tablet: Floating Side Navigation Arrows centered at card mid-level (Zero Photo Overlap)
 * Mobile (<640px): Mobile Header Navigation Arrows + Touch Swipe
 */

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PackageCard } from "@/components/ui/PackageCard";
import { Button } from "@/components/ui/Button";
import { packages } from "@/data/packages";
import type { PackageCategory } from "@/lib/schemas";

type CategoryFilter = PackageCategory | "all";

const CATEGORY_LABELS: Record<CategoryFilter, string> = {
  all: "All Journeys",
  yatra: "Yatras",
  trek: "Treks",
  "hill-station": "Hill Stations",
  wildlife: "Wildlife",
};

export function FeaturedPackages() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  // Touch swipe states
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  // Filter packages based on active category
  const filteredPackages =
    activeCategory === "all"
      ? packages
      : packages.filter((pkg) => pkg.category === activeCategory);

  // Detect responsive window width to adjust itemsPerPage
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsPerPage(1); // Mobile
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2); // Tablet
      } else {
        setItemsPerPage(3); // Desktop
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Reset slider index when category changes
  const handleCategoryChange = (category: CategoryFilter) => {
    setActiveCategory(category);
    setCurrentIndex(0);
  };

  const maxIndex = Math.max(0, filteredPackages.length - itemsPerPage);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
  };

  // Auto-play timer (Advances every 5 seconds, auto-pauses on hover)
  useEffect(() => {
    if (isPaused || maxIndex <= 0) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex, maxIndex, isPaused]);

  // Touch Handlers for Mobile & Tablet Swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 40;

    if (distance > minSwipeDistance) {
      nextSlide();
    } else if (distance < -minSwipeDistance) {
      prevSlide();
    }
    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  // Item width calculation based on 24px gap
  const getItemWidth = () => {
    if (itemsPerPage === 1) return "100%";
    if (itemsPerPage === 2) return "calc((100% - 24px) / 2)";
    return "calc((100% - 48px) / 3)";
  };

  return (
    <section
      className="section-padding bg-white border-t border-slate-200 overflow-hidden"
      aria-labelledby="packages-heading"
    >
      <Container>
        {/* Header with Title + Top Actions */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
          <div>
            <SectionHeading
              eyebrow="Uttarakhand Journeys"
              heading="Popular Packages"
              subheading="From sacred Char Dham yatras to high-altitude wildflower treks and wildlife safaris — every journey is planned directly from the mountains."
              align="left"
            />
          </div>
          <span id="packages-heading" className="sr-only">
            Popular Packages
          </span>

          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
            <Button variant="secondary" size="md" href="/packages">
              View All Packages →
            </Button>

            {/* Mobile-Only Header Arrow Controls (Hidden on PC/Tablet where Side Floating Arrows exist) */}
            <div className="flex sm:hidden items-center gap-2">
              <button
                onClick={prevSlide}
                aria-label="Previous package"
                className="w-9 h-9 rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-[var(--color-brand-green-700)] hover:text-white hover:border-[var(--color-brand-green-700)] flex items-center justify-center transition-all shadow-xs cursor-pointer active:scale-95"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                </svg>
              </button>
              <button
                onClick={nextSlide}
                aria-label="Next package"
                className="w-9 h-9 rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-[var(--color-brand-green-700)] hover:text-white hover:border-[var(--color-brand-green-700)] flex items-center justify-center transition-all shadow-xs cursor-pointer active:scale-95"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Category Quick Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter packages by category">
          {(["all", "yatra", "trek", "hill-station", "wildlife"] as const).map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                role="tab"
                aria-selected={isActive}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                  isActive
                    ? "bg-[var(--color-brand-green-700)] text-white border-[var(--color-brand-green-700)] shadow-xs"
                    : "bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:text-[var(--color-brand-green-700)]"
                }`}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            );
          })}
        </div>

        {/* Carousel Slider Viewport with Side Flanking Arrows Centered at Card Mid-Level */}
        <div
          className="relative px-0 sm:px-3"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Side Floating Left Arrow (Positioned at mid-card level beside package title, 0% photo overlap) */}
          <button
            onClick={prevSlide}
            aria-label="Previous package"
            className="hidden sm:flex absolute -left-4 md:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-11 md:h-11 rounded-full bg-white text-slate-800 border border-slate-200 shadow-md hover:bg-[var(--color-brand-green-700)] hover:text-white hover:border-[var(--color-brand-green-700)] hover:scale-110 items-center justify-center transition-all cursor-pointer active:scale-95"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
            </svg>
          </button>

          {/* Side Floating Right Arrow (Positioned at mid-card level beside package title, 0% photo overlap) */}
          <button
            onClick={nextSlide}
            aria-label="Next package"
            className="hidden sm:flex absolute -right-4 md:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-11 md:h-11 rounded-full bg-white text-slate-800 border border-slate-200 shadow-md hover:bg-[var(--color-brand-green-700)] hover:text-white hover:border-[var(--color-brand-green-700)] hover:scale-110 items-center justify-center transition-all cursor-pointer active:scale-95"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
            </svg>
          </button>

          {/* Carousel Viewport Container */}
          <div
            className="overflow-hidden py-2"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Carousel Track — Exact Pixel-Perfect Calc */}
            <div
              className="flex transition-transform duration-500 ease-out gap-6"
              style={{
                transform: `translateX(calc(-${currentIndex} * (100% + 24px) / ${itemsPerPage}))`,
              }}
            >
              {filteredPackages.map((pkg) => (
                <div
                  key={pkg.slug}
                  className="shrink-0"
                  style={{
                    width: getItemWidth(),
                  }}
                >
                  <PackageCard pkg={pkg} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
