# /public/images

Place all optimized static images here.

## Naming Convention
- Hero images: `[package-slug]-hero.jpg`
- Gallery images: `[package-slug]-gallery-01.jpg`
- Experience images: `[experience-slug].jpg`
- General: descriptive kebab-case filenames

## Requirements (per RULES.md)
- Verify all Uttarakhand images are actually of correct locations — not generic Himalaya stock
- Use next/image for all images (automatic optimization, lazy loading, WebP conversion)
- Provide width/height props to prevent layout shift (CLS)

## Status
Phase 3 blocker: real or correctly-verified stock photography needed before hero is built.
See PHASES.md Open Questions #1.
