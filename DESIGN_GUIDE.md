# Design Guide — Quiet Atelier

**Aesthetic:** Quiet luxury, old-money minimalism, editorial magazine poise. Inspired by boutique heritage estates, print monographs, and top Indian design ateliers. Photos and wedding films are the hero; chrome, borders, and surface colors whisper underneath.

## Colour Palette

Old-money restrained palette derived from warm parchment stationery, burnished bronze hardware, botanical olive foliage, and dramatic estate charcoal contrast.

| Role | Token | Hex | Purpose |
| :--- | :--- | :--- | :--- |
| Primary Canvas | `--wf-paper` (`paper`) | `#F5F0E8` | Warm Parchment main canvas |
| Stationery Light | `--wf-stationery` (`stationery`) | `#FAF7F2` | Ivory Linen editorial surfaces & modals |
| Deep Alternate | `--wf-cream` (`cream`) | `#EDE8DF` | Deep Linen alternating bands |
| Estate Ink / Dark | `--wf-ink` (`charcoal` / `ivory`) | `#1C1C1E` | Confident typography & dramatic dark sections |
| Primary Neutral | `--wf-emblem` (`emblem`) | `#2C2C2C` | Editorial headings & crisp navigation ink |
| Secondary Neutral | `--wf-warmgrey` (`warmgrey`) | `#686157` | Stone secondary copy (>= 4.8:1 on parchment) |
| Primary Accent | `--wf-gold` (`gold`) | `#9B8B6E` | Burnished Bronze hairline borders, eyebrow accents |
| Brass Highlight | `--wf-antiquegold` (`antiquegold`) | `#B5A48B` | Champagne Bronze highlights on dark charcoal |
| Soft Blush | `--wf-blush` (`blush`) | `#E8D5CC` | Warm Blush atmospheric washes |
| Heirloom Nude | `--wf-rose` (`rose`) | `#D4B5A9` | Subtle rose editorial tint |
| Botanical Olive | `--wf-sage` (`sage`) | `#6B7C5E` | Aged Olive natural foliage accent |

### Responsive Atmospheric Gradients

Subtle CSS gradients blend old-money hues cleanly across sections without harsh lines or shiny metallics:
- `.atelier-gradient-parchment`: subtle vertical blend from Warm Parchment (`#F5F0E8`) to Ivory Linen (`#FAF7F2`)
- `.atelier-gradient-linen`: quiet diagonal wash pairing Deep Linen (`#EDE8DF`) with soft hints of Warm Blush (`#E8D5CC`) and Aged Olive (`#6B7C5E`)
- `.atelier-gradient-charcoal`: rich Estate Charcoal atmospheric depth (`#1C1C1E` to `#222420`) for testimonials, photo walls, and footer

Rule: 70% parchment/charcoal canvas, 20% photography/typography, 10% bronze/olive focal restraint. Avoid bright yellow gold gradients, glowing buttons, and ornamental star symbols (`✦`).

## Typography

- **Display / Editorial Headings (`--font-display` / `--font-serif`):** Cormorant Garamond (weights `300`, `400`, `500`, normal & italic). Generous air around headlines, crisp mixed-italic focal words, subtle tracking (`0.015em`–`0.025em`).
- **UI & Body (`--font-sans`):** Plus Jakarta Sans (weights `300`, `400`, `500`, `600`), `15px–17px`, line-height `1.75`. Eyebrows use tracked uppercase sans (`0.26em`) in Stone or Burnished Bronze.

| Element | Size (desktop) | Weight |
| :--- | :--- | :--- |
| H1 | `48px` to `68px` | `300–400` |
| H2 | `34px` to `48px` | `400` |
| H3 | `22px` to `28px` | `500` |
| Body | `16px` | `400` |

## Layout and Spacing

- Max content width: `1360px` container for edge-to-edge editorial tension, generous vertical padding (`80px–112px` desktop, `56px` mobile).
- Prefer **asymmetry** over uniform card grids: paired `40/60` and `5/7` splits, staggered portrait video reels, CSS masonry photo walls, and touch-friendly Swiper galleries.
- Replace heavy boxed borders and drop shadows with crisp `1px` hairline dividers (`#9B8B6E` at 20–30% opacity) and whitespace.
- Corners: subtle architectural radius (`2px`). Avoid loud pill bubbles on filter chips and card badges.

## Imagery & Video

- Let raw lighting and natural wedding photography breathe cleanly with minimal overlays.
- Masonry layout on photography archives preserves authentic portrait and landscape aspect ratios.
- Widescreen cinematic framing for films with understated play controls and distraction-free charcoal lightboxes.

## Motion

Subtle and purposeful: Lenis smooth scroll, clean Swiper drag/touch galleries, and restrained Framer Motion fade-ins (`duration: 0.5–0.7s`). No floating particles, animated aurora orbs, magnetic cursor hijacks, or bouncing arrows. Always respect `prefers-reduced-motion`.

## Accessibility

- Contrast ratio >= 4.5:1 across all light parchment and dark estate charcoal pairings.
- Keyboard focus outlines (`ring-1 ring-[#9B8B6E]`), semantic `<main>`/`<nav>`/`<section>`, explicit alt attributes, and >= 44px mobile touch targets.
