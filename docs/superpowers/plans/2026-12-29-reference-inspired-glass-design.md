# Reference-Inspired Glass Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Unify the portfolio's existing sections with the supplied reference video's cinematic red, slate, and cyan glass system.

**Architecture:** Refine the incumbent React components and shared stylesheet rather than replacing page structure or content. The plan changes the navigation and hero first, then propagates a consistent glass elevation recipe across the remaining surfaces and verifies desktop/mobile renders.

**Tech Stack:** React 18, Tailwind CSS 4, GSAP, Framer Motion, Three.js, Vite

**Spec:** `docs/superpowers/specs/2026-12-29-reference-inspired-glass-design.md`

## Global Constraints

- Keep every existing portfolio anchor, resume link, project fact, and form behavior.
- Use existing red/near-black identity plus restrained cyan/blue edge lighting.
- Support desktop and 390px mobile viewports.
- Respect `prefers-reduced-motion`.
- Do not invent or replace factual copy.

## Review Focus

- **Desktop hero copy and portrait collision:** the layout must keep the name, role, support copy, and actions separated from the portrait; test at 1440px.
- **Mobile menu and hero overflow:** the menu button must remain reachable and the hero must not clip text or actions; test at 390px.
- **Reduced motion:** the reference-inspired lighting and interactions must remain static and usable when motion is reduced.
- **Keyboard focus:** links and buttons must retain visible focus states.
- **Stats and card resizing:** 3-column data must collapse cleanly without overflow or lost labels.

---

### Task 1: Refine the fixed navigation and shared glass tokens

**Files:**
- Modify: `frontend/src/components/Navbar.tsx`
- Modify: `frontend/src/index.css`

- [ ] **Step 1: Update the navbar shell**

Keep the existing nav links and `Let's Talk` CTA. Set the bar to a 64px fixed height, 16px radius, narrow 1px border, and restrained cyan/red edge highlights rather than a heavy shadow.

- [ ] **Step 2: Define one shared elevated-glass recipe**

Add/revise reusable CSS for:
- 1px translucent border
- one inner highlight
- 12-16px radius
- backdrop blur
- shallow elevation
- cyan/red edge tint in pseudo-elements only where the shell needs it

- [ ] **Step 3: Verify 1440px and 390px nav states**

Run the Vite app and capture desktop and mobile screenshots.
Expected: no overlap, active nav remains readable, mobile menu opens in the expected place.

### Task 2: Recompose the hero and highlight slab

**Files:**
- Modify: `frontend/src/components/Hero.tsx`
- Modify: `frontend/src/index.css`

- [ ] **Step 1: Retain the existing hero content and actions**

Do not change the supplied headline, role, support copy, CTA labels, or resume behavior.

- [ ] **Step 2: Tune the hero composition**

Make the panel a split glass stage:
- copy occupies the left half
- portrait/image occupies the right side
- red glow remains concentrated behind the subject
- cyan and white edge reflections remain thin and directional
- the existing shard and mouse-tilt effects remain functional

- [ ] **Step 3: Tune the highlights strip**

Keep the replayable counters and existing labels, but align the slab with the reference's compact 3-column presentation and consistent glass elevation.

- [ ] **Step 4: Verify desktop and mobile hero renders**

Expected: copy and portrait do not collide at 1440px or 390px; primary CTAs remain visible in the first viewport.

### Task 3: Harmonize the remaining section surfaces

**Files:**
- Modify: `frontend/src/components/Projects.tsx`
- Modify: `frontend/src/components/About.tsx`
- Modify: `frontend/src/components/Services.tsx`
- Modify: `frontend/src/components/Skills.tsx`
- Modify: `frontend/src/components/Contact.tsx`
- Modify: `frontend/src/index.css`

- [ ] **Step 1: Apply the shared glass recipe only to incumbent surfaces**

Use the shared border/highlight/elevation language on project summaries and supporting panels. Do not convert every text block into a card.

- [ ] **Step 2: Preserve existing 3D ring, counters, accordions, forms, and links**

No behavior or factual content should be removed.

- [ ] **Step 3: Remove decorative color leakage**

Ensure cyan/red lighting is edge or ambient treatment rather than a background across all section copy.

- [ ] **Step 4: Build and inspect all representative viewports**

Run `npm run build`.
Expected: the build completes without errors.

### Task 4: Final capture and quality pass

**Files:**
- Modify only if captures reveal a defect: `frontend/src/index.css` and directly affected components
- Test: browser screenshots and build output

- [ ] **Step 1: Capture desktop and mobile renderings**

Use 1440x900 and 390x844 captures after motion settles.

- [ ] **Step 2: Check representative states**

Verify hover/focus, mobile menu open, project ring, and contact form layout where visible.

- [ ] **Step 3: Run the frontend detector**

Run `impeccable detect --json` against the portfolio source and fix mechanical findings.

- [ ] **Step 4: Run final production build**

Run `npm run build`.
Expected: PASS.
