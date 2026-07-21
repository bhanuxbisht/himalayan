/**
 * AboutMission — Hero & Mission component for the About page.
 *
 * Rules:
 * - Frames mission around supporting local communities + authentic Himalayan experiences (RULES.md 3.7).
 * - No fake stats or fabricated claims (RULES.md 3.5).
 */

import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";

export function AboutMission() {
  return (
    <section className="section-padding bg-[var(--color-brand-earth-50)] border-b border-[var(--color-brand-earth-200)]">
      <Container size="default">
        <div className="max-w-3xl mx-auto text-center">
          <Badge variant="nature" className="mb-4">
            Our Mission & Story
          </Badge>
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-[var(--color-brand-earth-900)] leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            The company that lets you{" "}
            <span className="text-[var(--color-brand-green-600)]">
              live in the Himalayas
            </span>
            , not just visit them.
          </h1>
          <p className="text-lg md:text-xl text-[var(--color-brand-earth-700)] leading-relaxed mb-8">
            Live Local Himalaya was founded in Uttarakhand with a clear purpose:
            to bridge travellers directly with mountain communities. We create authentic
            experiences, village homestays, and remote work stays that directly benefit local families
            while giving visitors a genuine home in the Himalayas.
          </p>
        </div>

        {/* Highlights banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="p-6 rounded-[var(--radius-card)] bg-[var(--color-brand-earth-100)] border border-[var(--color-brand-earth-200)]">
            <span className="text-3xl mb-3 block">🏡</span>
            <h3
              className="text-xl font-bold mb-2 text-[var(--color-brand-earth-900)]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Village Homestays
            </h3>
            <p className="text-sm text-[var(--color-brand-earth-600)] leading-relaxed">
              Stay in traditional stone-and-timber homes. Eat home-cooked Garhwali & Kumaoni food,
              prepared by families who welcome you as their own guests.
            </p>
          </div>

          <div className="p-6 rounded-[var(--radius-card)] bg-[var(--color-brand-earth-100)] border border-[var(--color-brand-earth-200)]">
            <span className="text-3xl mb-3 block">🌿</span>
            <h3
              className="text-xl font-bold mb-2 text-[var(--color-brand-earth-900)]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Direct Local Empowerment
            </h3>
            <p className="text-sm text-[var(--color-brand-earth-600)] leading-relaxed">
              Tourism income goes directly into local village economies — supporting family livelihoods,
              cultural preservation, and sustainable mountain living.
            </p>
          </div>

          <div className="p-6 rounded-[var(--radius-card)] bg-[var(--color-brand-earth-100)] border border-[var(--color-brand-earth-200)]">
            <span className="text-3xl mb-3 block">💻</span>
            <h3
              className="text-xl font-bold mb-2 text-[var(--color-brand-earth-900)]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Mountain Remote Work
            </h3>
            <p className="text-sm text-[var(--color-brand-earth-600)] leading-relaxed">
              Escape noisy city hubs. Work from quiet mountain homestays with reliable Wi-Fi, home meals,
              and weekend treks right outside your door.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
