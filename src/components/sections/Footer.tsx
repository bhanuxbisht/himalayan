/**
 * Footer — Site-wide footer
 *
 * Includes: logo, nav links grouped by section, contact placeholders,
 * social links (placeholders), legal line.
 * TODO Phase 6: replace all placeholder contact details with real ones.
 * Server component. Named export per RULES.md 3.2.
 */

import Link from "next/link";

const FOOTER_NAV = [
  {
    heading: "Packages",
    links: [
      { label: "Char Dham Yatra",   href: "/packages/char-dham-yatra" },
      { label: "Kedarnath Yatra",   href: "/packages/kedarnath-yatra" },
      { label: "Valley of Flowers", href: "/packages/valley-of-flowers-trek" },
      { label: "Chopta Trek",       href: "/packages/chopta-tungnath-chandrashila-trek" },
      { label: "All Packages →",    href: "/packages" },
    ],
  },
  {
    heading: "Experiences",
    links: [
      { label: "Live Local",   href: "/live-local" },
      { label: "Remote Work",  href: "/remote-work" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us",  href: "/about" },
      { label: "Contact",   href: "/contact" },
    ],
  },
] as const;

// TODO Phase 6: replace with real contact details
const CONTACT_PLACEHOLDER = {
  whatsapp: "https://wa.me/91XXXXXXXXXX",
  phone: "+91 XXXXX XXXXX",
  email: "hello@livelocalhimalaya.com", // placeholder
  location: "Uttarakhand, India",
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{ backgroundColor: "var(--color-brand-earth-900)", color: "var(--color-brand-earth-300)" }}
      role="contentinfo"
    >
      <div className="container-base py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" style={{ textDecoration: "none" }}>
              <p
                className="text-2xl font-bold mb-1"
                style={{ fontFamily: "var(--font-heading)", color: "var(--color-brand-earth-50)" }}
              >
                Live Local Himalaya
              </p>
            </Link>
            <p
              className="text-sm leading-relaxed mb-6 max-w-xs"
              style={{ color: "var(--color-brand-earth-400)" }}
            >
              Uttarakhand-based travel company. Yatra packages, himalayan treks,
              village stays, and remote work in the mountains.
            </p>

            {/* Contact */}
            <div className="space-y-2 text-sm" style={{ color: "var(--color-brand-earth-400)" }}>
              <p>📍 {CONTACT_PLACEHOLDER.location}</p>
              <p>
                📱{" "}
                <a
                  href={CONTACT_PLACEHOLDER.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--color-brand-earth-300)" }}
                >
                  WhatsApp Us
                </a>
              </p>
              <p>
                ✉️{" "}
                <a
                  href={`mailto:${CONTACT_PLACEHOLDER.email}`}
                  style={{ color: "var(--color-brand-earth-300)" }}
                >
                  {CONTACT_PLACEHOLDER.email}
                </a>
              </p>
            </div>
          </div>

          {/* Nav columns */}
          {FOOTER_NAV.map((col) => (
            <div key={col.heading}>
              <h3
                className="text-xs font-semibold tracking-widest uppercase mb-4"
                style={{ color: "var(--color-brand-earth-500)" }}
              >
                {col.heading}
              </h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors"
                      style={{ color: "var(--color-brand-earth-400)", textDecoration: "none" }}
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

      {/* Bottom bar */}
      <div
        className="border-t"
        style={{ borderColor: "var(--color-brand-earth-800)" }}
      >
        <div className="container-base py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs" style={{ color: "var(--color-brand-earth-600)" }}>
          <p>© {year} Live Local Himalaya. All rights reserved.</p>
          <p>Uttarakhand, India</p>
        </div>
      </div>
    </footer>
  );
}
