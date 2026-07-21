# RULES.md — Live Local Himalaya Engineering Standards

> This file is the single source of engineering truth. Every AI coding session reads this before writing code.

---

## 3.1 CODE STRUCTURE

```
src/
├── app/                    → Next.js routes (App Router)
├── components/
│   ├── ui/                 → Small reusable primitives (Button, Card, Badge)
│   └── sections/           → Page-specific sections (Hero, PackageGrid, etc.)
├── data/                   → Typed content (packages.ts, experiences.ts, etc.)
├── lib/                    → Utilities, Zod schemas, helpers
└── public/images/          → Optimized static images
```

**Rule:** A component is "dynamic" if it renders from `/data` and props — never hardcode a package name, price, or image path directly inside a component file. If you catch yourself typing "Kedarnath" inside a `.tsx` file outside `/data`, stop and move it to data.

---

## 3.2 NAMING & SYNTAX

- **Components:** PascalCase, one component per file, filename matches component name (`PackageCard.tsx` exports `PackageCard`).
- **No default exports** for components except `page.tsx` files (Next.js requires this) — named exports everywhere else for clean imports.
- **Tailwind:** No arbitrary magic hex colors in `className` — all colors come from the design tokens defined in CSS custom properties in `globals.css`. If a color isn't in the token list, it doesn't ship.
- **TypeScript strict mode on.** No `any` unless explicitly justified with a comment explaining why.

---

## 3.3 MOTION RULES

- All animation is **progressive enhancement** — page must be fully readable and functional with animation disabled (also required for accessibility / `prefers-reduced-motion` support — must be respected site-wide, not optional).
- **No animation delays content visibility or button interactivity.**
- No animation on every scroll-up/down repeat — trigger once per section unless it's the persistent hero parallax.
- No WebGL/Three.js — 2.5D CSS scroll-driven parallax + Framer Motion only.

---

## 3.4 SEO & PROGRAMMATIC SEO RULES

- Every page: **unique title, meta description, OG image** — set via Next.js `metadata` API, not hardcoded per page (pull from `/data` where content is data-driven).
- Package pages use dynamic routes (`/packages/[slug]`) so adding a new package is a **data entry, not a new page build.**
- Structured data (`schema.org TouristTrip / Product` markup) on package pages **once real pricing exists** — do not add fake schema markup with placeholder prices.
- **Real, unique copy per package** — no duplicated boilerplate paragraph with the location name swapped.
- Core Web Vitals matter: image-heavy homepage + parallax must still hit good LCP/CLS scores.

---

## 3.5 NO-FABRICATION RULE ⚠️

**No AI coding session may invent:**
- Prices or price ranges
- Testimonials, reviewer names, review counts
- "X happy travelers" stats or star ratings
- Itinerary specifics not provided by the client

**Use visibly-labeled `"content-pending"` states instead.** This is a **hard rule, not a style preference** — violating it creates real legal/trust risk once the site is live and someone checks a quoted price or reads a testimonial from a person who doesn't exist.

In the data schema: `priceFrom: null` = display "Price on Request". `status: "content-pending"` = show styled placeholder, not fabricated content.

---

## 3.6 PHASE-LOG RULE

At the end of every work session, update `PHASES.md` under the current phase: what was completed, what's next, any open questions or blockers. This is the session log — do not overwrite previous entries, only append.

---

## 3.7 ABOUT PAGE — MISSION FRAMING

The About page must frame the brand mission around **supporting local communities + authentic Himalayan experiences** — not just generic brand story copy. This is the core differentiator from the original brief and must survive into the final copy.
