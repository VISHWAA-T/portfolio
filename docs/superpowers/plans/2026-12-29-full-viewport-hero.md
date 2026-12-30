# Full-Viewport Hero Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Match the reference’s first-screen hero framing so the next section does not appear within the desktop viewport.

**Architecture:** Change only the desktop sizing and vertical spacing on the existing hero section in `Hero.tsx`. Keep the inner panel, copy, portrait, animation, and following Highlights section structure intact.

**Tech Stack:** React, Tailwind CSS v4, existing Vite app, browser-based Playwright checks.

**Spec:** `docs/superpowers/specs/2026-12-29-full-viewport-hero-design.md`

## Global Constraints

- At desktop widths, make the hero section `100svh` tall.
- At a 1080×768 viewport, keep the glass portrait panel near the reference's 602px height by using approximately 104px top spacing and 62px bottom spacing.
- Preserve the current headline, copy, portrait, CTAs, glass-break animation, and section order.
- Keep existing small-screen height behavior unchanged.
- Retain the current minimum height safeguard for shorter desktop viewports; remove any maximum height that prevents matching the viewport.

## Review Focus

- **1080×768 desktop:** the hero must fill the viewport and Highlights must start below the fold.
- **Panel bounds:** the panel must be fully visible with roughly 104px top and 62px bottom spacing at 768px viewport height.
- **Taller desktop viewport (1080×900):** the hero must continue to fill the viewport rather than stop at a fixed maximum.
- **Short desktop viewport:** retain the 600px minimum so hero content is not compressed below its existing safeguard.
- **Mobile viewport (390×844):** retain the existing 680px hero sizing and avoid horizontal overflow.

---

### Task 1: Matching the desktop hero height to the reference

**Files:**
- Modify: `frontend/src/components/Hero.tsx` — desktop section height and panel spacing.

**Interfaces:**
- Consumes: the existing `Hero` component, its section ref, panel sizing, and the following Highlights section.
- Produces: a full-viewport desktop hero with the same content and animations.

- [ ] **Step 1: Capture the failing desktop sizing check**

At 1080×768, use Playwright to inspect `#hero`, `#hero .hero-panel`, and `#hero + section`. Confirm the current hero height is 668px and the next section starts at y=668, rather than the required 768px.

- [ ] **Step 2: Apply the full-viewport sizing**

In `Hero.tsx`, replace the desktop `calc(100vh - 100px)` height with `100svh`, keep the 600px minimum, remove the 760px maximum, and set desktop top/bottom spacing to 104px/62px.

- [ ] **Step 3: Verify desktop and mobile geometry**

Use Playwright at 1080×768, 1080×900, 1024×600, and 390×844. At 1080×768, confirm `#hero` is 768px tall, the panel spans approximately y=104–706, and the Highlights section starts at y=768. At 1080×900, confirm the hero fills 900px. Confirm the 600px minimum remains at 1024×600, mobile `#hero` remains 680px at 390px width, and no viewport has horizontal overflow.

- [ ] **Step 4: Run TypeScript and production build checks**

From `frontend`, run `npx tsc --noEmit -p tsconfig.json` and `npm run build`. Both must complete successfully.
