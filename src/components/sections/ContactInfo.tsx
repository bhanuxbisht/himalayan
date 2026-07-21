/**
 * ContactInfo — Direct contact options, WhatsApp Business Card, Google Map embed.
 */

import { Button } from "@/components/ui/Button";

// TODO Phase 6: Replace placeholders with real registered business details when confirmed
const CONTACT_DETAILS = {
  whatsapp: "https://wa.me/91XXXXXXXXXX?text=Hi%20Live%20Local%20Himalaya%2C%20I%20want%20to%20know%20more%20about%20your%20packages.",
  phone: "+91 XXXXX XXXXX",
  email: "hello@livelocalhimalaya.com",
  location: "Dehradun / Rishikesh, Uttarakhand, India",
} as const;

export function ContactInfo() {
  return (
    <div className="space-y-6">
      {/* WhatsApp Quick Action Card */}
      <div className="p-6 rounded-[var(--radius-card)] bg-[var(--color-brand-green-800)] text-white shadow-[var(--shadow-card)]">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-3xl">💬</span>
          <div>
            <h3
              className="text-xl font-bold text-white"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Instant WhatsApp Support
            </h3>
            <p className="text-xs text-white/80">
              Fastest response for pricing, availability & custom plans.
            </p>
          </div>
        </div>
        <p className="text-sm text-white/90 leading-relaxed mb-4">
          Chat directly with our Uttarakhand team. We speak English and Hindi, and can instantly answer route or weather questions.
        </p>
        <Button
          variant="primary"
          size="md"
          href={CONTACT_DETAILS.whatsapp}
          external
          className="w-full justify-center"
        >
          Chat on WhatsApp Now 💬
        </Button>
      </div>

      {/* Direct Info List */}
      <div className="p-6 rounded-[var(--radius-card)] bg-[var(--color-brand-earth-50)] border border-[var(--color-brand-earth-200)] space-y-4">
        <h3
          className="text-lg font-bold text-[var(--color-brand-earth-900)] border-b border-[var(--color-brand-earth-200)] pb-2"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Direct Contact Details
        </h3>

        <div className="space-y-3 text-sm text-[var(--color-brand-earth-700)]">
          <div className="flex items-start gap-3">
            <span className="text-lg">📍</span>
            <div>
              <strong className="block text-[var(--color-brand-earth-900)]">Base Location</strong>
              <span>{CONTACT_DETAILS.location}</span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-lg">📞</span>
            <div>
              <strong className="block text-[var(--color-brand-earth-900)]">Phone Number</strong>
              <span>{CONTACT_DETAILS.phone}</span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-lg">✉️</span>
            <div>
              <strong className="block text-[var(--color-brand-earth-900)]">Email Address</strong>
              <span>{CONTACT_DETAILS.email}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Google Map Frame */}
      <div className="p-4 rounded-[var(--radius-card)] bg-[var(--color-brand-earth-50)] border border-[var(--color-brand-earth-200)] overflow-hidden">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-brand-earth-500)] mb-3">
          Location Map — Uttarakhand Region
        </h4>
        <div className="w-full h-48 rounded-lg overflow-hidden border border-[var(--color-brand-earth-200)] relative bg-[var(--color-brand-earth-100)] flex items-center justify-center">
          <iframe
            title="Uttarakhand Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1767670.364440049!2d78.00000000000003!3d30.250000000000007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3909d5c2826866b1%3A0xb3514757c9a9244d!2sUttarakhand!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
