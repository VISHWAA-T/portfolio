# Exact Glass Shatter Motion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Match the hero's glass break sequence to the user's supplied reference code without replacing portfolio content or other sections.

**Architecture:** Keep the existing React hero, GSAP ScrollTrigger, and CSS shard layers. Match the provided animation's desktop shatter timing, mobile fade, temporary crack visibility, portrait parallax, and edge lighting while preserving portfolio content.

**Tech Stack:** React, TypeScript, GSAP, Tailwind CSS 4, Vite

**Spec:** `docs/superpowers/specs/2026-12-29-reference-inspired-glass-design.md`

## Global Constraints

- Keep existing portfolio facts, navigation, links, resume, and sections.
- Preserve responsive behavior and `prefers-reduced-motion` support.
- Use existing React and GSAP dependencies; add no packages.
- Do not reintroduce a long blank project-scroll stage.

## Review Focus

- Reverse scrolling reassembles the hero and restores crack visibility correctly.
- Viewports below 701px and reduced-motion users retain a visible, usable hero without a pinned shatter sequence.
- Mouse tilt and portrait parallax do not create horizontal overflow or interfere with the scroll animation.

---

### Task 1: Match the hero glass shatter motion

**Files:**
- Modify: `frontend/src/components/Hero.tsx`
- Modify: `frontend/src/index.css`
- Verify: production build and desktop/mobile browser behavior

**Interfaces:**
- Consumes: existing `shards` geometry, hero refs, and `prefers-reduced-motion` guard.
- Produces: the same React hero with the source's desktop-only 70%-viewport shatter, mobile scroll fade, temporary cracks, portrait parallax, and cyan/red edge lighting.

- [ ] **Step 1: Match the source's responsive shatter timeline**

At widths of 701px and above, set the hero ScrollTrigger end to `+=70%` and fade `.crack` opacity back to zero at timeline progress `0.3`; keep the existing shard travel and copy fade reversible by scroll. Below 701px, skip the pin/shatter and use the source's scrubbed hero opacity/y fade.

- [ ] **Step 2: Add the portrait parallax and reference edge treatment**

On desktop, add a mousemove tween for `.hero-base img, .shard img` with the supplied code's `-18px` horizontal and `-10px` vertical maximum offset, alongside the existing slab tilt. Allow shards to fly beyond the panel while remaining clipped by the hero section. Match the source's cyan/red image and slab edge shadows without changing content or section layout.

- [ ] **Step 3: Verify**

Run `npm run build`. In browser, confirm the hero starts intact, cracks appear only during the shatter, shards fly outward and reassemble on reverse scroll, portrait parallax responds on desktop, and mobile/reduced-motion retain a usable static hero.
