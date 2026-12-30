# Reference Portfolio Typography and Layout Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Match the supplied portfolio reference’s responsive typography and align the existing About layout while preserving the portfolio’s content and red glass identity.

**Architecture:** Keep the existing General Sans font and retune Tailwind typography utilities across the current components. Reorder the About content and portrait to match the reference on desktop, with the content first on mobile; leave sections whose layout already matches structurally intact.

**Tech Stack:** React, TypeScript, Tailwind CSS 4, General Sans, integrated Playwright browser.

**Spec:** `docs\superpowers\specs\2026-12-29-reference-portfolio-typography-layout-design.md`

## Global Constraints

- Use the existing React, Tailwind CSS, and General Sans setup.
- Keep all current factual content, labels, links, and technology names unchanged.
- Preserve semantic headings, visible text labels, keyboard behavior, reduced-motion behavior, and mobile usability.
- The result must not introduce horizontal overflow at phone widths.

## Review Focus

- **Long hero name:** At 640, 768, 1024, and 1280px, `VISHWAA T` stays within the copy column and does not collide with the portrait; cover in Task 1’s browser matrix.
- **Expanded mobile navigation:** At 390px, menu labels remain legible and fit when opened; cover in Task 1’s browser check.
- **Dense skill and achievement text:** At 390px, long technology names and achievement copy wrap without horizontal overflow; cover in Task 1’s section-wide overflow check.
- **Contact controls:** At 390px, the 20px inputs and textarea remain readable, with placeholders and labels not clipped; cover in Task 1’s Contact assertions.
- **Font request fallback:** If Fontshare is unavailable, the declared system fallback remains readable and does not cause overflow; cover in Task 1’s fallback-font browser check.

---

### Task 1: Match the Reference Typography

**Files:**
- Modify: `frontend\src\components\Navbar.tsx` — brand and primary/mobile navigation.
- Modify: `frontend\src\components\Hero.tsx` — hero, highlight numbers, and labels.
- Modify: `frontend\src\components\OpeningLoader.tsx` — opening message typography.
- Modify: `frontend\src\components\Projects.tsx` — section heading, project titles, and summaries.
- Modify: `frontend\src\components\About.tsx` — section heading, biography, labels, and journey text.
- Modify: `frontend\src\components\Services.tsx` — section heading and service rows.
- Modify: `frontend\src\components\Skills.tsx` — section heading, category titles, and tech-stack heading/cards.
- Modify: `frontend\src\components\Contact.tsx` — section heading, labels, fields, and actions.
- Modify: `frontend\src\components\Footer.tsx` — brand, links, and supporting text.
- Modify: `frontend\src\App.tsx` — skip-link typography.
- Modify: `frontend\src\index.css` — existing custom highlight and tech-stack typography only where utility classes do not apply.
- Test: integrated browser assertions at 390, 640, 768, 1024, and 1280px; TypeScript check and production build.

**Interfaces:**
- Consumes: General Sans weights 400, 500, 600, and 700 already loaded from `frontend\index.html`.
- Produces: the responsive type values below; keep all current portfolio text and the font-family declaration unchanged.

- [ ] **Step 1: Run failing baseline browser assertions**

  At 390px, assert the hero title is 36px/600, Projects is 48px/600, and the About biography is 16px/400. At 1280px, assert the adapted hero title is 112px/600, Projects is 72px/600, About is 96px/600, and Services is 48px/600. Also assert the stat numerals are 108px/900, desktop navigation is 14px/700, and Contact inputs are 20px/500. Run the same assertions before changing code; current values such as the 48px/900 mobile hero and 72px/900 Projects heading must fail.

- [ ] **Step 2: Retune typography by role, not with one global size**

  Keep the reference’s General Sans family. Apply these heading sizes and weight 600:

  | Viewport | Hero | Projects | About | Services | Skills / Contact |
  | --- | ---: | ---: | ---: | ---: | ---: |
  | `<640px` | 36px | 48px | 48px | 30px | 48px |
  | `640–767px` | 60px | 48px | 60px | 30px | 48px |
  | `768–1023px` | 72px | 72px | 96px | 48px | 72px |
  | `1024–1279px` | 96px | 72px | 96px | 48px | 72px |
  | `>=1280px` | 112px | 72px | 96px | 48px | 72px |

  Keep the reference-specific exceptions: highlight numerals 108px/900, suffixes about 50px/900, their labels 14px/600 on phones and 16px/600 on desktop, and navigation 14px/700 uppercase on desktop. Set the Tech Stack heading to 36px on phones and 60px on desktop, skill-category headings to 18px/600 on phones and 24px/600 on desktop, tech-stack labels to 12px/600 on phones and 14px/600 on desktop, and service-row headings to 14px/600 on phones and 20px/600 on desktop. Set the About lead copy to 16px on phones and 24px on desktop, and hero supporting copy to 12px on phones and 18px on desktop. Set Contact labels to 14px on phones and 16px on desktop, Contact fields to 20px/500, and the submit action to 16px. Use 12px minimum for small supporting labels; retain each role’s text transform and tracking where the reference uses them.

- [ ] **Step 3: Verify the full typography matrix and edge cases**

  Re-run the same browser assertions at 390, 640, 768, 1024, and 1280px. Confirm the hero name fits its copy column, the mobile menu remains readable when opened, Contact placeholders fit, General Sans is still declared with the system fallback, and `document.documentElement.scrollWidth <= document.documentElement.clientWidth` at every width. Check long skill/achievement entries at 390px.

- [ ] **Step 4: Run static checks**

  Run `& .\frontend\node_modules\.bin\tsc.cmd --noEmit -p frontend\tsconfig.json` and `npm run build` from the project root.
  Expected: both commands exit 0.

---

### Task 2: Align the About Layout

**Files:**
- Modify: `frontend\src\components\About.tsx` — put About content before the portrait in the DOM and reverse the desktop grid proportions.
- Test: integrated browser assertions for desktop column order, mobile stacking, and preservation of the swing-frame target.

**Interfaces:**
- Consumes: the existing `about`, `hero`, and `journey` data and the `#frame` target used by the swing animation.
- Produces: About content to the left of the portrait on desktop; content followed by portrait on mobile; `#frame` remains present.

- [ ] **Step 1: Run the failing About layout assertions**

  At 1280px, assert the About content’s right edge is left of the portrait’s left edge. At 390px, assert the content precedes the portrait and both fit the viewport. Assert `#frame` still exists. The current desktop layout puts the portrait first and must fail the left/right assertion.

- [ ] **Step 2: Reorder the About content and portrait**

  Move the existing content wrapper before the portrait wrapper in the grid. Set the desktop columns to `lg:grid-cols-[1.18fr_0.82fr]` so the wider copy column is first; keep one column below `lg`. Preserve the existing `id="frame"` and all text/data.

- [ ] **Step 3: Verify About and page-wide layout**

  Re-run the assertions at 1280px and 390px. Check section order, portrait swing target, no horizontal overflow, and that Projects, Services, Skills, Contact, and Footer retain their existing content and responsive structure.

- [ ] **Step 4: Run final checks**

  Run `& .\frontend\node_modules\.bin\tsc.cmd --noEmit -p frontend\tsconfig.json` and `npm run build` from the project root.
  Expected: both commands exit 0.

## Execution Notes

The workspace has no Git metadata, so this plan does not include branch or commit steps. No browser-test framework is configured; use the existing integrated browser for the specified DOM/computed-style assertions rather than adding test dependencies.
