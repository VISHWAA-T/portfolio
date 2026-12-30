# Tech Stack and Header Layout Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Match the header and Tech Stack card proportions to the reference while keeping the Tech Stack heading and all ten cards visible in one desktop viewport.

**Architecture:** Keep the existing Skills data and card markup; change only the card list layout and card sizing. Adjust existing Navbar utility classes for reference-like proportions without changing its links, behavior, or dark glass treatment.

**Tech Stack:** React, TypeScript, Tailwind CSS v4, existing global CSS, browser-based Playwright checks.

**Spec:** `docs/superpowers/specs/2026-12-29-tech-stack-header-layout-design.md`

## Global Constraints

- Keep all ten technology names, their current order, labels, icons, and glass styling.
- At a 1366px desktop viewport, show six cards on the first row and four centered beneath them.
- Use reference-like tall cards (up to 224px) with a 24px row/column gap.
- Scale card height down at narrower widths; allow rows to wrap naturally so the layout remains usable without horizontal scrolling.
- Keep the change scoped to the Tech Stack card area; do not restructure the other Skills content.
- Match the reference header proportions: 1280px maximum width, approximately 56px height, 24px bold brand, and 14px navigation with more open tracking.
- Preserve the existing dark glass treatment, links, CTA, active-link behavior, and mobile menu; keep the full navigation visible at the reference's 768px viewport.

## Review Focus

- **1366×768 desktop fit and row balance:** verify the heading and all ten cards fit, with six cards followed by four centered cards.
- **Responsive widths (1024, 768, and 390px):** verify wrapping, card visibility, and no horizontal page overflow.
- **Technology content:** verify all ten original labels remain in the same order and icon/mark rendering remains present.
- **768px navigation:** verify all primary links and the CTA remain visible and usable.
- **390px mobile menu:** verify the menu opens, closes from a nav link and Escape, and does not leave page scrolling locked.

---

### Task 1: Updating the Tech Stack and header layout

**Files:**
- Modify: `frontend/src/components/Skills.tsx` — replace the five-column card grid with a centered, wrapping layout.
- Modify: `frontend/src/index.css` — scale the card minimum height responsively up to 224px.
- Modify: `frontend/src/components/Navbar.tsx` — apply the reference-like maximum width, height, brand size/weight, and nav tracking.

**Interfaces:**
- Consumes: `skills.techStack` from `frontend/src/data/portfolio.ts` and the existing `Navbar` navigation data and interactions.
- Produces: the same ten card list items and existing header behavior, presented with the layout specified in the design doc.

- [x] **Step 1: Capture the failing desktop layout check**

At 1366×768, use the local page in Playwright to inspect `.tech-stack-card` bounds and `h3.tech-stack-heading`. Confirm the current five-column arrangement fails the required six-card first row and four-card centered second row.

- [x] **Step 2: Implement the responsive centered card rows**

In `Skills.tsx`, use a wrapping flex list with centered justification and a 24px gap; give each item a 152px flex basis and 160px maximum width so six fit in the 1152px content area and two fit at 390px. In `index.css`, set the card minimum height to `clamp(9rem, 16.4vw, 14rem)`.

- [x] **Step 3: Match the header proportions**

In `Navbar.tsx`, set the inner bar maximum width to 1280px and height to 56px, increase the brand to 24px and heavy weight, and widen desktop nav tracking while retaining the current link, CTA, active-state, and mobile-menu logic.

- [x] **Step 4: Verify the viewport, responsiveness, and existing behavior**

Use Playwright at 1366×768, 1024×768, 768×768, and 390×844. At 1366px, confirm two card rows of 6 and 4, the second row centered, and the heading plus all cards fit when scrolled to the heading. At 390px, confirm the cards wrap into two columns. At all widths confirm all ten labels remain ordered and there is no horizontal overflow. At 768px confirm primary navigation is visible; at 390px confirm the menu opens/closes and restores body scrolling.

- [x] **Step 5: Run TypeScript and production build checks**

From `frontend`, run `npx tsc --noEmit -p tsconfig.json` and `npm run build`. Both must complete successfully.
