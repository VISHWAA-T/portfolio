# Full-Viewport Hero

## Intent

Match the reference's first-screen framing: the hero fills the desktop viewport, and the Highlights section starts below the fold instead of peeking into the first screen.

## Design

- At desktop widths, make the hero section `100svh` tall.
- At a 1080×768 viewport, keep the glass portrait panel near the reference's 602px height by using approximately 104px top spacing and 62px bottom spacing.
- Preserve the current headline, copy, portrait, CTAs, glass-break animation, and section order.
- Keep existing small-screen height behavior unchanged.

## Approaches

- **Full-viewport hero with reference-sized panel (chosen):** gives the hero the full first screen, sizes the panel to the reference, and moves Highlights below the fold.
- **Enlarge only the panel:** leaves the hero short, so Highlights still peeks into view or would overlap the hero. This does not meet the requested first-screen composition.

## Goals and Non-Goals

- Goal: at 1080×768, the hero occupies the full viewport and the next section does not appear in that viewport.
- Goal: the inner panel remains fully visible, with its reference-like top and bottom spacing.
- Non-goal: changing hero copy, typography, portrait, animation behavior, navigation, or later sections.

## Constraints

- Scope the change to the hero section sizing and desktop spacing in `frontend/src/components/Hero.tsx`.
- Retain the current minimum height safeguard for shorter desktop viewports; remove any maximum height that prevents matching the viewport.
