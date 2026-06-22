---
name: Shoba website design language
description: The restrained visual system that must match shobarao.com — palette, type, chrome, and what NOT to add.
---

# Shoba website — match shobarao.com's restrained design language

The original site (shobarao.com) is a plain, restrained Elementor build. To stay visually consistent, every section must follow its system. Do NOT reintroduce "agency-designed" flourishes.

## Rules
- **Section backgrounds: only white, `#F1F1F1`, or black.** Hero is dark (TEDx stage image), footer is black, everything else alternates white / `#F1F1F1`. No cream (`#faf9f7`), no tinted blue (`#F4F8FF`), no navy/gradient section backgrounds, no skews/blobs.
- **Headings:** plain navy (`text-secondary`, #234C74), bold, Helvetica. No `font-serif` (serif is mapped to Helvetica in index.css anyway, but don't use it). Use the section's real name ("News & Events", "Keynotes", "Download Speaker Sheet") — do NOT invent creative renames ("Stay in the Loop", "Latest Book").
- **No decorative eyebrow pill badges** above headings (the small uppercase teal/`bg-primary/10` pills). No rotated/floating badges ("Available Now", "Free to Use"), no decorative blur blobs, no floating role cards.
- **Body text:** gray (`text-gray-600`). **Buttons:** teal (`bg-primary`, #74B8B9) rounded-full, or outline navy.
- **Navbar:** solid navy in all scroll states (`bg-secondary shadow-lg`), white logo + links, thin black social strip on top, teal "Book Shoba" CTA. NOT transparent over the hero.
- **News & Events:** vertical left tab list (Videos/Posts/Podcasts/Events) on lg, content area to the right; on mobile tabs collapse to a horizontal scroll row.

**Why:** User repeatedly asked for an EXACT visual replica of shobarao.com while keeping the extra Resources + Vaani sections. The site had drifted into a more polished modern redesign that the user flagged as inconsistent.

**How to apply:** When editing/adding any section, restyle it into this system rather than the prior decorative style. Keep Resources + Vaani (Shoba's additions) but style them in the same restrained language (light bg, navy headings, teal buttons).
