/**
 * ABOUT US PAGE — /about
 *
 * Implements RULES.md 3.7: Frames mission around supporting local communities
 * and authentic Himalayan experiences.
 */

import type { Metadata } from "next";
import { AboutMission } from "@/components/sections/AboutMission";
import { AboutValues } from "@/components/sections/AboutValues";
import { BookingCTA } from "@/components/sections/BookingCTA";

export const metadata: Metadata = {
  title: "About Us | Live Local Himalaya",
  description:
    "Learn about Live Local Himalaya — supporting Uttarakhand village communities while offering authentic homestays, Yatra packages, and mountain remote work stays.",
};

export default function AboutPage() {
  return (
    <main id="main-content">
      <AboutMission />
      <AboutValues />
      <BookingCTA />
    </main>
  );
}
