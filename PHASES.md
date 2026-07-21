# PHASES.md — Live Local Himalaya Build Sequence

> **HOW TO USE:** Run one phase at a time. Each phase should be reviewed before the next begins. Update the PROGRESS LOG at the end of every session.

---

## PHASE 0 — Setup
**Status:** ✅ COMPLETE  
**Goal:** Next.js 15 + Tailwind + TypeScript project scaffolded, folder structure from RULES.md Section 3.1 created, design token placeholders in globals.css to be filled in Phase 2, project files (RULES.md, PHASES.md) created.  
**Next:** Phase 1

---

## PHASE 1 — Data Layer
**Status:** ✅ COMPLETE  
**Goal:** Build `/data` files for all 10 packages (real names, "content-pending" status, no fake prices), 11 Live Local experiences, 4 remote work plans, empty testimonials array — using the schema in System Design 2.3. This comes before any UI so every later phase renders from real structure, not hardcoded text.  
**Next:** Phase 2

---

## PHASE 2 — Visual Identity
**Status:** ✅ COMPLETE  
**Goal:** Color palette, font pairing, and design tokens defined in `globals.css` + modular UI primitives built (Button, Badge, Card, Container, SectionHeading, ContentPending) + in-browser style-guide page at `/style-guide`.  
**Next:** Phase 3

---

## PHASE 3 — Homepage
**Status:** ✅ COMPLETE  
**Goal:** Content-first modular homepage assembly with 7 dedicated section components (Navbar, Hero, FeaturedPackages, LiveLocalSection, RemoteWorkSection, WhyChooseUs, ReviewsSection, BookingCTA, Footer) rendering cleanly from `/data`.  
**Next:** Phase 4 (or Team Discussion)

---

## PHASE 4 — Packages Listing + Detail Pages
**Status:** NOT STARTED  
**Goal:** `/packages` grid (cards per Project Brief 1.4 spec), `/packages/[slug]` dynamic detail pages, Book Now → WhatsApp/enquiry flow.  
**Next:** Phase 5

---

## PHASE 5 — Live Local + Remote Work Pages
**Status:** NOT STARTED  
**Goal:** Dedicated sections/pages per Project Brief 1.4 and 1.5.  
**Next:** Phase 6

---

## PHASE 6 — About + Contact
**Status:** NOT STARTED  
**Goal:** About page (real brand story — client must provide this, cannot be fabricated per RULES.md 3.5; must frame around supporting local communities per RULES.md 3.7), Contact page with form, WhatsApp, phone, email, Google Map embed, social links.  
**Next:** Phase 7

---

## PHASE 7 — SEO + Performance Pass
**Status:** NOT STARTED  
**Goal:** Metadata on every page, structured data where real data exists, Core Web Vitals check, Search Console + analytics connected.  
**Next:** Launch review

---

## OPEN QUESTIONS (resolve before the listed phase)

| # | Question | Blocks |
|---|---|---|
| 1 | Real photography source (own photos vs. verified-location stock) | Phase 3 Enhancement / Launch |
| 2 | Real pricing/duration/itinerary data per package (even approximate) | Phase 4 |
| 3 | Real brand story/founding story | Phase 6 |
| 4 | Real contact details (WhatsApp Business number, email, physical/registered address) | Phase 6 |
| 5 | Business registration status (proprietorship, LLP, Pvt Ltd, or not yet registered) | Not a blocker but worth settling before taking real payments |

---

## PROGRESS LOG

<!-- Append entries here every session — do not overwrite previous entries -->

[2026-07-21] — Phase: 0 + 1 — Completed: Project scaffolded (Next.js 16/React 19), folder structure created, RULES.md + PHASES.md written, Zod schemas built, all 10 packages + 11 experiences + 4 remote work plans + empty testimonials in data files, validation script added. — Next: Phase 2 (Visual Identity) — Blockers: None for Phase 2. Open questions 1–5 pending client input.

[2026-07-21] — Phase: 2 + 3 — Completed: Design system tokens & modular UI primitives built (Button, Badge, Card, Container, SectionHeading, ContentPending, PackageCard) + `/style-guide` created. Assembled full content-first homepage with 7 modular sections (Navbar, Hero, FeaturedPackages, LiveLocalSection, RemoteWorkSection, WhyChooseUs, ReviewsSection, BookingCTA, Footer) connected to data layer. Verified clean build (20 pages). — Next: Team Discussion / Phase 4 — Blockers: None.
