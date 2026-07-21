/**
 * BookingCTA — Pure White Editorial Call to Action Section
 */

import { Container } from "@/components/ui/Container";

const WHATSAPP_URL =
  "https://wa.me/91XXXXXXXXXX?text=Hi%20Live%20Local%20Himalaya%2C%20I%20want%20to%20plan%20a%20trip%20to%20Uttarakhand.";

export function BookingCTA() {
  return (
    <section
      className="section-padding bg-white border-t border-slate-200"
      aria-labelledby="booking-cta-heading"
    >
      <Container size="default">
        {/* Pure White Clean Card Container */}
        <div className="relative rounded-3xl overflow-hidden bg-white p-8 sm:p-12 md:p-16 text-slate-900 shadow-xl border border-slate-200">
          
          <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
            
            {/* Headline — Newsreader Serif */}
            <h2
              id="booking-cta-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Let&rsquo;s Plan Your Uttarakhand Journey
            </h2>

            {/* Paragraph Subtitle */}
            <p className="text-base md:text-lg text-slate-600 leading-relaxed font-normal">
              Whether you are planning the sacred Char Dham Yatra, a high-altitude trek, a village homestay, or a 30-day remote work retreat — we design every detail directly from Uttarakhand.
            </p>

            {/* Dual High-Contrast Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              {/* Official WhatsApp Button */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[var(--color-whatsapp)] text-white text-base font-bold shadow-[0_6px_20px_rgba(37,211,102,0.35)] hover:bg-[var(--color-whatsapp-hover)] hover:scale-[1.02] transition-all w-full sm:w-auto"
                style={{ textDecoration: "none" }}
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.572-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
                <span>Chat on WhatsApp Now</span>
              </a>
              
              {/* Premium Deep Pine Travel Enquiry Button */}
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[var(--color-brand-green-800)] text-white text-base font-bold shadow-md hover:bg-[var(--color-brand-green-900)] hover:scale-[1.02] transition-all w-full sm:w-auto"
                style={{ textDecoration: "none" }}
              >
                Send Travel Enquiry →
              </a>
            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}
