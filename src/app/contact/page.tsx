/**
 * CONTACT PAGE — /contact
 */

import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContactInfo } from "@/components/sections/ContactInfo";

export const metadata: Metadata = {
  title: "Contact Us | Live Local Himalaya",
  description:
    "Get in touch with Live Local Himalaya. Book Char Dham Yatra, treks, village homestays, or remote work stays. Reach us on WhatsApp, Phone, or Enquiry Form.",
};

export default function ContactPage() {
  return (
    <main id="main-content" className="section-padding bg-[var(--color-brand-earth-50)]">
      <Container size="default">
        <SectionHeading
          eyebrow="Get In Touch"
          heading="Start Your Himalayan Journey"
          subheading="We are based in Uttarakhand. Reach out directly for tour advice, custom pricing, or village stay availability."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          {/* Form on left (7 cols) */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Contact info & WhatsApp card on right (5 cols) */}
          <div className="lg:col-span-5">
            <ContactInfo />
          </div>
        </div>
      </Container>
    </main>
  );
}
