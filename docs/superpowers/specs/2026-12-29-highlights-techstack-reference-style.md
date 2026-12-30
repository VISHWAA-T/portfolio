# Highlights and Tech Stack Reference Style

## Intent

Match the supplied counter and technology-card references in the Highlights and Tech Stack sections while keeping the portfolio's real information intact.

## Goals

- Give the existing highlight values oversized, heavy General Sans typography and stronger uppercase labels.
- Present the existing ten technology names as responsive, logo-led cards with accessible labels.
- Keep all current highlight values, labels, technology names, and ordering unchanged.

## Non-goals

- Do not change the font or styling across the rest of the site.
- Do not add technologies, claims, or content from the reference screenshots.
- Do not replace the site's existing red glass visual identity.

## Constraints

- Keep the React, Tailwind, and existing Fontshare General Sans setup.
- Use local SVG logo data rather than remote image requests.
- Preserve responsive behavior and text alternatives.

## Approaches

1. **Keep General Sans and add local brand SVGs:** tune only these sections' typography, and map existing technologies to locally bundled Simple Icons. This is the recommended/default approach because it matches the supplied examples without changing the site's typeface or introducing remote image dependencies.
2. **Use initials in place of logos:** style the same cards with text marks and add no icon dependency. This is lighter but does not match the requested logo imagery as closely.

The local-logo approach is proposed; if a brand icon is unavailable, use a readable text mark for that item.

## Left to the Builder

- Exact font sizing and card spacing at desktop and mobile breakpoints.
- Accessible logo sizing and the visual fallback for any unsupported technology.
