# Design Guide — The Wedding Filmer Replica Architecture

## Visual Identity
Crisp off-white editorial gallery canvas (`#FAFAFA`), pure black architectural rail and typography (`#000000`), rounded showcase surfaces (`#F2F2F2`), champagne glow highlight (`#F8E5C1` / `#F7E3B8`), warm stone eyebrows (`#8B8171`), muted captions (`#838383`), and signature focal red CTAs/hearts (`#FF3333`). Cards use uniform `20px` rounding; primary actions use `100px` pill radii.

## Typography
Loaded via `next/font/google`:
- **Display & Editorial Serif (`--font-display`):** Cormorant Garamond (`300`, `400`, `500`, `600`, `700`). Uppercase major section headings (`34px`, light `300`, `tracking-[4px]`); uppercase trailer titles (`23px`, `300`, `tracking-[1px]`).
- **UI & Body (`--font-sans`):** Plus Jakarta Sans (`300`, `400`, `500`, `700`), `14px`, `tracking-[0.03em]`.
- **Calligraphic Script (`--font-script`):** Parisienne (`400`), used for poetic quotes and illuminated video banner wordmarks.

## Persistent Chrome & Homepage Cadence
1. Fixed `#000000` left vertical navigation sidebar (`196px` desktop) with top emblem circle, vertical icon-prefixed links (`#FAFAFA` right flush folder tab on active route), and glowing bottom story card (`Enquire ->` dual-roll pill).
2. Top horizontal utility row (`#E1E1E1` pill search, black `FAQs` pill, red `Enquire ->` pill).
3. Homepage cadence:
   - Full-bleed `20px`-rounded Hero Video Carousel (`590px` desktop)
   - Watch A Celebration (5 pill category tabs + 3 large bottom-scrimmed motion cards + black `view more ->` pill)
   - Interactive 3D Spherical Pale-Grey Globe (`d3-geo` Orthographic) with `#FF3333` Heart Markers, floating `#000000` Sanctuary Drawer, and floating `#FFFFFF` pin popup cards
   - The Wedding Atelier (red heart-line SVG divider, asymmetric story + crest artwork split, 5-column square `20px` rounded showcase grid)
   - Calligraphic `Parisienne` quote + `#F2F2F2` split tabbed showcase + rounded `#000000` multi-panel cinema filmstrip
   - Notes of Gratitude (50/50 split couple testimonial carousel + 3-column vertical portrait craft pillars)
   - Pre-footer `20px`-rounded video montage with script logo, white pill CTA, 3-column translucent studio overlay, and bottom `#FAFAFA` copyright/social strip.
