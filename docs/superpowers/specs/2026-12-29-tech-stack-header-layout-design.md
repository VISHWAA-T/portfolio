# Tech Stack and Header Layout

## Goal

Bring the header and Tech Stack presentation closer to the supplied Aswin portfolio reference. When a desktop visitor scrolls to Tech Stack, its heading and all ten existing technology cards should fit together in one viewport.

## Design

- Keep all ten technology names, their current order, labels, icons, and glass styling.
- Change the Tech Stack cards from a five-column grid to a centered, wrapping row layout. At a 1366px desktop viewport, show six cards on the first row and four centered beneath them.
- Use reference-like tall cards (up to 224px) with a 24px row/column gap. Scale card height down at narrower widths; allow rows to wrap naturally so the layout remains usable without horizontal scrolling.
- Keep the change scoped to the Tech Stack card area; do not restructure the other Skills content.
- Match the reference header proportions: 1280px maximum width, approximately 56px height, 24px bold brand, and 14px navigation with more open tracking. Preserve the existing dark glass treatment, links, CTA, active-link behavior, and mobile menu; keep the full navigation visible at the reference's 768px viewport.

## Acceptance Criteria

- At 1366×768, scrolling to the Tech Stack heading shows that heading and all ten cards in the same viewport.
- At smaller widths, cards wrap without horizontal overflow or overlapping content.
- All ten items remain in their current order with their existing names and icon behavior.
- The header remains usable at 768px and below, with the mobile menu retained for narrow screens.

## Implementation Scope

- `frontend/src/components/Skills.tsx`
- `frontend/src/components/Navbar.tsx`
- `frontend/src/index.css`
