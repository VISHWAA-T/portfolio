# Reference-Inspired Glass Portfolio Design

## Intent

Unify the portfolio with the supplied reference video while preserving the current names, roles, project details, navigation, links, resume download, and interaction behavior.

## Goals

- Create a cinematic near-black and red portfolio world with restrained cyan edge lighting.
- Keep the first viewport immediately recognizable: compact glass navigation, one large split hero panel, portrait-led right side, and real actions on the left.
- Reuse one glass, border, highlight, and elevation language across the hero, highlights, project cards, and supporting sections.
- Preserve responsive behavior and reduce motion support.

## Non-goals

- Replace the portfolio's factual content or add invented project claims.
- Copy the reference person's name or substitute reference-specific copy.
- Replace the existing project, about, services, skills, or contact functions.

## Anti-goals

- Glass surfaces used without clear hierarchy or over every element.
- A generic neon card grid disconnected from the existing 3D interactions.
- Layout shifts or hidden controls on mobile.

## Constraints

- React, Tailwind, GSAP, Framer Motion, and Three.js remain the implementation stack.
- Preserve existing routes and anchors.
- Preserve the existing resume file and image assets.
- Desktop and mobile content must remain readable and keyboard accessible.

## Approaches

1. **Faithful adaptation:** replicate the reference composition and motion more closely. Rejected because it would require replacing the portfolio's established section structure and factual content.
2. **Reference-inspired:** keep the existing content and sections, derive a shared visual system from the reference, and refine each surface. Selected because it honors both the supplied reference and the real portfolio.

## Parts of the How

- Navigation: slim, fixed, translucent bar with a single accent CTA and clear active-link treatment.
- Hero: oversized portrait and copy share one elevated glass panel; portrait remains the visual anchor, while copy stays dominant and readable.
- Reference lighting: red ambient volumes, cyan/blue edge reflections, fine white highlights, and restrained particle depth.
- Glass: crisp 12-16px radii, 1px borders, one internal highlight, and shallow depth rather than decorative blur everywhere.
- Stats: compact three-column slab that uses the same glass language and can be replaced by responsive stacked rows.
- Sections: retain existing 3D ring, about, services, skills, and contact behavior; tune their elevation and lighting instead of replacing their information architecture.

## Left to the Builder

- Exact breakpoint padding and motion timing.
- Fine-tuned desktop and mobile crops of the existing portrait.
- The implementation-specific CSS selectors and component edits.
