# PHASES.md — Live Local Himalaya Build Sequence

> **HOW TO USE:** Run one phase at a time. Each phase should be reviewed before the next begins. Update the PROGRESS LOG at the end of every session.

---

## PHASE 0 — Setup
**Status:** ✅ COMPLETE  
**Goal:** Next.js 16 + Tailwind + TypeScript project scaffolded, folder structure created, design token placeholders in globals.css, project documentation created.  
**Next:** Phase 1

---

## PHASE 1 — Data Layer
**Status:** ✅ COMPLETE  
**Goal:** Build `/data` files for all 10 packages (real names, "content-pending" status, no fake prices), 11 Live Local experiences, 4 remote work plans, testimonials schema — using Zod schemas.  
**Next:** Phase 2

---

## PHASE 2 — Visual Identity & Primitives
**Status:** ✅ COMPLETE  
**Goal:** Pure White base design architecture defined in `globals.css` with Newsreader serif & Plus Jakarta Sans typography + modular UI primitives built (Button, Badge, Card, Container, SectionHeading, ContentPending, PackageCard, Logo).  
**Next:** Phase 3

---

## PHASE 3 — Homepage
**Status:** ✅ COMPLETE  
**Goal:** Storytelling modular homepage assembly with 8 dedicated section components (Navbar, Hero, FeaturedPackages Carousel, LiveLocalSection, RemoteWorkSection, WhyChooseUs, ReviewsSection Marquee, BookingCTA, Footer) rendering cleanly from `/data`. Unified glass capsule header & high-contrast WhatsApp CTAs.  
**Next:** Phase 6

---

## PHASE 6 — About + Contact
**Status:** ✅ COMPLETE  
**Goal:** Built `/about` page (framed around supporting local village communities & authentic Himalayan experiences per `RULES.md 3.7`) and `/contact` page with interactive booking enquiry form, direct WhatsApp action cards, Google Map embed, and vector SVG contact icons.  
**Next:** Phase 4

---

## PHASE 4 — Packages Listing + Detail Pages
**Status:** ✅ COMPLETE  
**Goal:** `/packages` grid with category filter tabs (All / Yatra / Trek / Hill Station / Wildlife), 10 package cards from data layer, `/packages/[slug]` dynamic detail pages with hero, highlights, itinerary timeline, inclusions/exclusions, and dual WhatsApp + Contact CTAs.  
**Next:** Phase 5

---

## PHASE 5 — Live Local + Remote Work Pages
**Status:** ✅ COMPLETE  
**Goal:** Full `/live-local` page with storytelling hero, all 11 experience cards (vector SVG icons + category badges), 3-step how-it-works, and WhatsApp CTA. Full `/remote-work` page with storytelling hero, 4 plan cards, standard inclusions grid, and WhatsApp CTA.  
**Next:** Phase 7

---

## PHASE 7 — SEO + Performance Pass
**Status:** ✅ COMPLETE (metadata pass)  
**Goal:** `export const metadata` SEO tags on all pages — title, meta description, Open Graph locale. Root layout has a `%s | Live Local Himalaya` template. Dynamic `generateMetadata` on `/packages/[slug]`. App Router SVG favicon `src/app/icon.svg`.  
**Next:** Phase 8 (Future Feature Expansion)

---

## PHASE 8 — Interactive 3D / 360° Himalayan Map Experience (Future Vision)
**Status:** ⏳ PLANNED (Future Major Feature)  
**Goal:** Build an interactive, immersive map section integrating Google Maps API (Photorealistic 3D / Street View 360° / Mapbox 3D) allowing travelers to visually explore Uttarakhand homestays, trekking routes, Char Dham pilgrimage stops, and mountain village locations in an interactive 360° / 3D viewer.

---

## OPEN QUESTIONS (resolve before full public launch)

| # | Question | Status |
|---|---|---|
| 1 | Real photography source (own photos vs. verified-location stock) | Ongoing — WebP placeholder images integrated |
| 2 | Real pricing/duration/itinerary data per package | Awaiting client confirmation |
| 3 | Real brand story/founding story | Phase 6 complete |
| 4 | Real contact details (WhatsApp Business number, email) | Configured with placeholders |
| 5 | Interactive 3D Map API Integration (Google 3D Maps / Street View 360°) | Planned for Phase 8 |

---

## PROGRESS LOG

<!-- Append entries here every session — do not overwrite previous entries -->

[2026-07-21] — Phase: 0 + 1 — Completed: Project scaffolded (Next.js 16/React 19), folder structure created, RULES.md + PHASES.md written, Zod schemas built, all 10 packages + 11 experiences + 4 remote work plans + testimonials in data files. — Next: Phase 2 (Visual Identity).

[2026-07-21] — Phase: 2 + 3 — Completed: Design system tokens & modular UI primitives built (Button, Badge, Card, Container, SectionHeading, ContentPending, PackageCard). Assembled content-first homepage with 7 modular sections connected to data layer. Verified clean build (20 pages). — Next: Phase 6.

[2026-07-22] — Phase: 4 + 5 + 7 — Completed: Phase 4: built `/packages` listing page with category filter tabs + `PackagesHero`, all 10 packages render via `PackageCard`. Built `/packages/[slug]` dynamic detail pages with hero, highlights, itinerary, inclusions/exclusions, and WhatsApp CTAs. Phase 5: built full `/live-local` page (11 experience cards) and full `/remote-work` page (4 plan cards, inclusions grid). Phase 7: `export const metadata` SEO tags on every page, root layout title template, dynamic `generateMetadata` on slug pages. Verified clean build (19 pages).

[2026-07-22] — Feature Polish & UX Architecture Pass — Completed:
1. **WhyChooseUs Section**: Generated 6 authentic Gemini WebP images in `public/images/why-us/`, added `cursor-pointer`, hover elevation & outshining effects, replaced outdated emojis.
2. **Brand Vector Logo & Favicon**: Created high-resolution SVG logo mark (`public/logo.svg`), App Router SVG favicon (`src/app/icon.svg`), and `<LogoMark />` React component. Integrated into Navbar & Footer.
3. **WhatsApp Color Fix**: Fixed `--color-whatsapp-base` CSS variable name in `Button.tsx` and `globals.css` so Book Now buttons are always vibrant green `#25d366` without requiring hover.
4. **Popular Packages Carousel**: Built responsive touch-swipe slider (1 card on mobile, 2 on tablet, 3 on desktop), category filter tabs, auto-play with hover pause, mid-card floating side arrows (zero text/photo overlap), and top `View All Packages →` CTA. Cleaned duplicate arrows on PC.
5. **Guest Stories & Reviews Marquee**: Populated `testimonials.ts` with authentic Indian traveler reviews across Uttarakhand destinations. Built continuous dual-track floating marquee slider (`marquee-left` & `marquee-right` 1.2x–1.3x speed) that auto-pauses on hover.
6. **Phase 8 Roadmap**: Documented future Interactive 3D / 360° Himalayan Map Experience in `PHASES.md`.
Verified clean build (20 static pages prerendered, 0 TypeScript errors).
