/**
 * Footer — World-Class Site-Wide Footer
 */

import Link from "next/link";

const FOOTER_NAV = [
  {
    heading: "Packages",
    links: [
      { label: "Char Dham Yatra", href: "/packages/char-dham-yatra" },
      { label: "Kedarnath Yatra", href: "/packages/kedarnath-yatra" },
      { label: "Valley of Flowers Trek", href: "/packages/valley-of-flowers-trek" },
      { label: "Chopta – Tungnath Trek", href: "/packages/chopta-tungnath-chandrashila-trek" },
      { label: "Browse All Packages →", href: "/packages" },
    ],
  },
  {
    heading: "Experiences",
    links: [
      { label: "Live Local Homestays", href: "/live-local" },
      { label: "Remote Work Stays", href: "/remote-work" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
] as const;

const CONTACT_DETAILS = {
  whatsapp: "https://wa.me/91XXXXXXXXXX?text=Hi%20Live%20Local%20Himalaya%2C%20I%20want%20to%20know%20more%20about%20your%20packages.",
  email: "hello@livelocalhimalaya.com",
  location: "Dehradun / Rishikesh, Uttarakhand, India",
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="bg-white text-slate-800 border-t border-slate-200"
      role="contentinfo"
    >
      <div className="container-base py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">

          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="flex items-center gap-3 group" style={{ textDecoration: "none" }}>
              <div className="w-10 h-10 rounded-full bg-[var(--color-brand-green-700)] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                <svg className="w-5 h-5 fill-current text-white" viewBox="0 0 24 24">
                  <path d="M14 6l-3.8 5.7L8 9 2 18h20L14 6z" />
                </svg>
              </div>
              <div className="flex flex-col leading-tight">
                <span
                  className="text-xl md:text-2xl font-bold text-[var(--color-brand-green-900)] tracking-tight"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Live Local Himalaya
                </span>
                <span className="text-[10px] font-bold tracking-widest uppercase text-slate-500">
                  Uttarakhand, India
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-600 leading-relaxed max-w-sm font-normal">
              Uttarakhand travel company bridging visitors directly with mountain village families. Specializing in Char Dham Yatras, treks, village homestays, and digital nomad retreats.
            </p>

            {/* Vector Icon Contact Info */}
            <div className="space-y-3.5 text-sm text-slate-700 pt-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[var(--color-brand-green-700)] border border-slate-200 flex-shrink-0">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
                <span className="font-medium">{CONTACT_DETAILS.location}</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[var(--color-whatsapp)] text-white flex items-center justify-center flex-shrink-0 shadow-2xs">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.572-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                  </svg>
                </div>
                <a
                  href={CONTACT_DETAILS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--color-brand-green-700)] transition-colors font-semibold"
                >
                  WhatsApp Direct Inquiry
                </a>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[var(--color-brand-green-700)] border border-slate-200 flex-shrink-0">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </div>
                <a
                  href={`mailto:${CONTACT_DETAILS.email}`}
                  className="hover:text-[var(--color-brand-green-700)] transition-colors font-medium"
                >
                  {CONTACT_DETAILS.email}
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Columns — Prominent Font Sizes */}
          {FOOTER_NAV.map((col) => (
            <div key={col.heading} className="space-y-4">
              <h3 className="text-sm font-bold tracking-[0.12em] uppercase text-[var(--color-brand-green-800)]">
                {col.heading}
              </h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-700 hover:text-[var(--color-brand-green-700)] transition-colors font-medium"
                      style={{ textDecoration: "none" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-200 bg-slate-50">
        <div className="container-base py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-600">
          <p>© {year} Live Local Himalaya. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span>Authentic Mountain Travel</span>
            <span>•</span>
            <span>Uttarakhand, India</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
