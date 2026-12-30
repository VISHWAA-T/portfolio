# Reference-Informed Portfolio Typography and Layout

## Intent

Bring the portfolio’s typography and section composition closer to the supplied Aswin portfolio reference. The user asked for the whole site’s fonts, sizes, and layouts to be checked and selected a typography-and-layout update.

## Goals

- Keep General Sans; both the reference and the current portfolio already use it.
- Match the reference’s responsive type hierarchy, including its lighter display weight and varied section-heading sizes.
- Review all existing sections on desktop and mobile, and adjust their alignment, spacing, and arrangement where they differ from the reference.
- Preserve the portfolio’s existing information, identity, red glass treatment, and interactions.

## Non-goals

- Do not copy the reference owner’s identity, biography, service prices, project descriptions, or other claims.
- Do not replace the portfolio’s red glass look, portrait, glass-shatter animation, or other existing effects.
- Do not change the order of the portfolio’s existing sections or remove its achievements, technology list, or contact form.

## Constraints

- Use the existing React, Tailwind CSS, and General Sans setup.
- Keep all current factual content, labels, links, and technology names unchanged.
- Preserve semantic headings, visible text labels, keyboard behavior, reduced-motion behavior, and mobile usability.
- The result must not introduce horizontal overflow at phone widths.

## Approaches

1. **Adapt the existing portfolio to the reference’s type hierarchy and layout patterns (selected).** Keep the current font family, data, red glass identity, and effects; retune typography and rearrange only the sections whose composition needs alignment.
2. **Change typography only.** This would leave the About section’s opposite portrait/text order and other layout differences untouched, so it does not fulfill the user’s request to check layouts too.

## Design direction

Use the reference’s General Sans family and its lighter display weights rather than the current synthetic 900-weight headings. Match the reference’s responsive scale by role instead of applying one heading size everywhere. The observed breakpoint values are:

| Viewport range | Hero title | Projects | About | Services | Skills / Contact |
| --- | ---: | ---: | ---: | ---: | ---: |
| Below 640px | 36px | 48px | 48px | 30px | 48px |
| 640–767px | 60px | 48px | 60px | 30px | 48px |
| 768–1023px | 72px | 72px | 96px | 48px | 72px |
| 1024–1279px | 96px | 72px | 96px | 48px | 72px |
| 1280px and wider | 128px in reference | 72px | 96px | 48px | 72px |

Use weight 600 for display headings, with role-appropriate line height and tight tracking. Do not blanket-replace every heavy weight: the reference’s client-result numerals remain about 108px/900, with a roughly 50px/900 suffix; their labels are 14px/600 on phones and 16px/600 on desktop. Keep navigation near the reference’s 14px/700 uppercase treatment. Body copy should remain readable and responsive, with ordinary copy around 16px on phones and larger lead copy where the reference gives it emphasis.

The local hero title is `VISHWAA T`, longer than the reference’s `ASWIN`. At 128px its measured width is about 720px, wider than the existing 53% copy column (about 678px at 1280px). Adapt the 1280px-and-wider local title to 112px (about 630px) so it retains a single line and does not collide with the portrait. At the other measured breakpoints, the reference sizes fit the existing hero copy column.

Keep the current section order and glass panels. On desktop, align the About biography/content before the portrait, as in the reference; stack these cleanly on mobile. Review the project presentation, service rows, skills/tech-stack grids, contact details/form, and footer against the reference and tune only their spacing, alignment, and responsive arrangement. Keep the existing services truthful and unpriced; the reference’s pricing is not portfolio data.

## Left to the builder

- Exact Tailwind utility or small CSS-class changes that implement the responsive typography while staying consistent with the existing code.
- Small per-section spacing and grid adjustments needed to match the reference at desktop and mobile without changing information or interactions.
