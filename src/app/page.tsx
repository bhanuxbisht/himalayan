/**
 * HOMEPAGE — /
 *
 * Phase 3: Content-first. All data from /data layer, no hardcoded text.
 * Motion/animation pass comes in Phase 3 enhancement.
 *
 * Section order (per Founding Document 1.5 + Phase 3 spec):
 *   1. Hero
 *   2. Featured Packages
 *   3. Live Local Experiences
 *   4. Remote Work Section
 *   5. Why Choose Us
 *   6. Reviews
 *   7. Booking CTA
 *   (Navbar + Footer in layout.tsx)
 */

import type { Metadata } from "next";
import { Hero }             from "@/components/sections/Hero";
import { FeaturedPackages } from "@/components/sections/FeaturedPackages";
import { LiveLocalSection } from "@/components/sections/LiveLocalSection";
import { RemoteWorkSection } from "@/components/sections/RemoteWorkSection";
import { WhyChooseUs }      from "@/components/sections/WhyChooseUs";
import { ReviewsSection }   from "@/components/sections/ReviewsSection";
import { BookingCTA }       from "@/components/sections/BookingCTA";

export const metadata: Metadata = {
  title: "Live Local Himalaya — Uttarakhand Travel & Village Experiences",
  description:
    "Char Dham Yatra, Kedarnath packages, Himalayan village homestays, and remote work in the mountains. Uttarakhand with Live Local Himalaya.",
};

export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <FeaturedPackages />
      <LiveLocalSection />
      <RemoteWorkSection />
      <WhyChooseUs />
      <ReviewsSection />
      <BookingCTA />
    </main>
  );
}
