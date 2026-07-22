/**
 * WhyChooseUs — Trust signals section
 *
 * Upgraded with custom WebP images & interactive hover dynamics per user feedback.
 * Static content — factual differentiators, no fabricated stats (RULES.md 3.5).
 */

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Differentiators with dedicated WebP image assets
const REASONS = [
  {
    image: "/images/why-us/locally-operated.webp",
    alt: "Authentic Himalayan village homestay in Uttarakhand",
    title: "Uttarakhand-Based & Locally Operated",
    description:
      "We live here. Our team is from Garhwal and Kumaon — not a travel agency that visits once a year and sells packages.",
  },
  {
    image: "/images/why-us/direct-relationships.webp",
    alt: "Local Uttarakhand village host family smiling outside homestay",
    title: "Direct Relationships with Village Families",
    description:
      "Every homestay host is someone we know personally. No middlemen, no hotel chains — the money goes to the families you stay with.",
  },
  {
    image: "/images/why-us/honest-offer.webp",
    alt: "Navigation compass on mountain trail map in Uttarakhand",
    title: "Honest About What We Offer",
    description:
      "We won't quote you a price we can't honour, or promise Wi-Fi we can't guarantee. What we say is what you get.",
  },
  {
    image: "/images/why-us/accessible-whatsapp.webp",
    alt: "Accessible via WhatsApp with scenic Himalayan background",
    title: "Accessible via WhatsApp, Always",
    description:
      "No automated responses. You'll talk to a real person who knows the route, the season, and the conditions.",
  },
  {
    image: "/images/why-us/community-first.webp",
    alt: "Uttarakhand village community and travelers working in mountain fields",
    title: "Community-First Travel",
    description:
      "Our mission is authentic experiences that support local families and help sustain Himalayan villages — not just sightseeing.",
  },
  {
    image: "/images/why-us/every-route-season.webp",
    alt: "Panoramic Himalayan mountain peak in snow and seasonal trails",
    title: "Every Route, Every Season",
    description:
      "From Char Dham in May to Chopta in March snowfall — we know what's open, accessible, and worth it at every time of year.",
  },
] as const;

export function WhyChooseUs() {
  return (
    <section
      className="section-padding bg-white border-t border-slate-200"
      aria-labelledby="why-choose-heading"
    >
      <Container>
        <SectionHeading
          eyebrow="Why Live Local Himalaya"
          heading="The Company That Lives Here"
          subheading="What makes us different isn't a tagline — it's how we operate day to day."
          align="center"
        />
        <span id="why-choose-heading" className="sr-only">
          Why Live Local Himalaya
        </span>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {REASONS.map((reason) => (
            <article
              key={reason.title}
              className="group cursor-pointer flex flex-col rounded-3xl border border-slate-200 bg-white shadow-sm hover:shadow-xl hover:border-[var(--color-brand-green-400)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
            >
              {/* Feature Image Header in WebP */}
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100">
                <Image
                  src={reason.image}
                  alt={reason.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <h3
                  className="text-lg font-bold text-slate-900 group-hover:text-[var(--color-brand-green-700)] transition-colors leading-snug"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {reason.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 font-normal">
                  {reason.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
