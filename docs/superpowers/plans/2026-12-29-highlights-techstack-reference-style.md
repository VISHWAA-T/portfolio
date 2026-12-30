# Highlights and Tech Stack Reference Style Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Match the supplied counter and technology-card styling in the Highlights and Tech Stack sections without changing portfolio facts.

**Architecture:** Retain the current General Sans site font and data. Style the existing highlights and tech stack locally, mapping current technology names to Simple Icons SVG data with an accessible text fallback.

**Tech Stack:** React, TypeScript, Tailwind CSS 4, GSAP, Simple Icons.

**Spec:** `docs/superpowers/specs/2026-12-29-highlights-techstack-reference-style.md`

## Global Constraints

- Apply typography changes only to Highlights and Tech Stack.
- Keep all current highlight values, labels, technology names, and ordering unchanged.
- Use local SVG logo data rather than remote image requests.
- Preserve responsive behavior and text alternatives.
- If a brand icon is unavailable, use a readable text mark for that item.

## Review Focus

- **Facts:** no reference-only numbers or technologies appear; verify the existing 3 highlight values/labels and 10 tech names in the rendered page.
- **Icon coverage:** unsupported logo mappings render a text mark rather than an empty tile; check each of the 10 cards.
- **Accessibility:** every icon is decorative and each technology name remains visible text; inspect the accessibility snapshot.
- **Small screens:** the logo cards wrap without horizontal overflow at 390px.
- **Section scope:** body, hero, and other section typography remains unchanged; compare computed font family before/after outside the two target sections.

---

### Task 1: Style Highlights and Tech Stack

**Files:**
- Modify: `frontend/src/components/Hero.tsx` — existing three-counter Highlights strip.
- Modify: `frontend/src/components/Skills.tsx` — existing Tech Stack cards and icon mapping.
- Modify: `frontend/src/index.css` — target-section typography and card presentation.
- Modify: `frontend/package.json` and `frontend/package-lock.json` — add local `simple-icons` dependency.
- Test: browser assertions for the current counter and technology content, SVG/fallback coverage, and responsive overflow.

**Interfaces:**
- Consumes: `portfolioData.highlights` and `portfolioData.skills.techStack`; preserve both data shapes.
- Produces: each Tech Stack card renders its existing name plus one decorative brand SVG or readable mark fallback.

- [x] **Step 1: Check the failing icon-rendering behavior**

  In the browser, assert the Tech Stack renders one visible text label and one SVG/fallback mark for every current `techStack` item. Confirm the current text-only cards fail the mark assertion before implementation.

- [x] **Step 2: Add local brand icon data**

  Add `simple-icons` to the frontend dependencies and define a typed map in `Skills.tsx` for the current technology names only. Keep the existing name visible; mark SVGs `aria-hidden="true"` and use the plan's text fallback for unsupported icons.

- [x] **Step 3: Restyle the two reference sections**

  In `Hero.tsx`, increase the counter scale and weight and strengthen uppercase label spacing without changing values or labels. In `Skills.tsx` and `index.css`, turn the existing Tech Stack list into responsive logo cards and apply the reference's bold heading treatment only in that subsection.

- [x] **Step 4: Verify the browser assertions**

  Confirm all 3 highlight values/labels and 10 tech names remain unchanged; each tech card has a mark; no horizontal overflow occurs at 390px; typography outside the target sections is unchanged.

- [x] **Step 5: Run the production build**

  Run `npm run build` from the project root.
  Expected: Vite build completes with exit code 0.
