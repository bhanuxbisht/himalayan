/**
 * BookingCTA — Full-width call to action strip above the footer
 *
 * Encourages users to take action — WhatsApp or browse packages.
 * Server component. Named export per RULES.md 3.2.
 */

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

// TODO Phase 6: replace with real WhatsApp number
const WHATSAPP_URL =
  "https://wa.me/91XXXXXXXXXX?text=Hi%2C%20I%27d%20like%20to%20plan%20a%20trip%20to%20Uttarakhand%20with%20Live%20Local%20Himalaya.";

export function BookingCTA() {
  return (
    <section
      className="section-padding"
      style={{ backgroundColor: "var(--color-brand-green-800)" }}
      aria-labelledby="booking-cta-heading"
    >
      <Container size="narrow">
        <div className="text-center">
          <p
            className="text-xs font-semibold tracking-[0.2em] uppercase mb-4"
            style={{ color: "var(--color-brand-accent-300)" }}
          >
            Ready to Plan Your Trip?
          </p>
          <h2
            id="booking-cta-heading"
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Let&rsquo;s Build Your Himalayan Experience
          </h2>
          <p
            className="text-base text-white/80 mb-8 max-w-lg mx-auto leading-relaxed"
          >
            Tell us what you&rsquo;re looking for — yatra, trek, village stay, or remote work —
            and we&rsquo;ll plan it around you. WhatsApp is the fastest way to reach us.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              variant="primary"
              size="lg"
              href={WHATSAPP_URL}
              external
            >
              WhatsApp Us Now
            </Button>
            <Button
              variant="ghost"
              size="lg"
              href="/contact"
              className="text-white border-white/30 hover:bg-white/10"
            >
              Send an Enquiry
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
