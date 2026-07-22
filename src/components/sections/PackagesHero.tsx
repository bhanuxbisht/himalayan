/**
 * PackagesHero — Editorial Page Banner for /packages
 * World-Class Typography, Pure White Design System
 */

export function PackagesHero() {
  return (
    <section className="bg-white pt-10 pb-8 border-b border-slate-200">
      <div className="container-base">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-6" aria-label="Breadcrumb">
          <a href="/" className="hover:text-[var(--color-brand-green-700)] transition-colors">Home</a>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Tour Packages</span>
        </nav>

        <div className="max-w-3xl space-y-4">
          <span className="inline-block text-xs font-bold tracking-[0.18em] uppercase text-[var(--color-brand-accent-500)]">
            UTTARAKHAND JOURNEYS
          </span>

          <h1
            className="text-4xl sm:text-5xl font-bold text-slate-900 leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Tour Packages
          </h1>

          <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl font-normal">
            10 handpicked Uttarakhand journeys — from the sacred Char Dham circuit to high-altitude wildflower treks, hill station escapes, and Bengal tiger safaris. Operated directly from the mountains.
          </p>
        </div>

        {/* Trust Ribbon */}
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-xs sm:text-sm text-slate-700 font-semibold">
          {[
            "10 Curated Packages",
            "Uttarakhand Local Operators",
            "Price on Request — No Hidden Fees",
            "WhatsApp Direct Booking",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[var(--color-brand-green-100)] text-[var(--color-brand-green-700)] flex items-center justify-center text-[10px] font-bold">
                ✓
              </div>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
