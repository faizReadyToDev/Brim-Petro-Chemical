---
name: brim-frontend
description: Design and code rules for the Brim Petro Chemical Next.js website. Use before adding or changing any page, section, component or style in this project.
---

# Brim Petro Chemical frontend rules

Follow these whenever you touch this site. They keep new work consistent with what is already built.

## Hard rules
- **No animation of any kind.** No CSS transitions, keyframes, scroll effects, sliders, carousels, parallax or hover motion. `globals.css` forces `animation: none` and `transition: none` on every element; never remove that.
- **Frontend only.** No API routes, server actions, databases or form submission yet. The site builds as a static export (`output: 'export'` in `next.config.mjs`).
- **One source of truth for content.** Company details and lists (products, industries, steps, documents, packaging, FAQs) live in `lib/site.js`. Components render from it; do not hard-code copy that belongs there.
- **Placeholders stay visible.** Wrap any detail the owner has not supplied (address, phone, email, licence, hours) in the `Ph` component so it shows the dashed highlight until replaced.
- **No invented claims.** No fake certifications, years in business, client logos, testimonials or volumes.

## Visual system
- Colours: deep teal `#0f3b44` (bands, header, footer), deeper teal `#0a2a31`, warm paper `#f3eee4` and white grounds, ink `#0f1d29`, steel `#9fb4c3`, copper `#b8521c` only for primary actions and required markers.
- Type: Fraunces (headings) and IBM Plex Sans (body) via `next/font`. Headings weight 600, h3 600. Body 16 to 17px. Sentence case everywhere; no all-caps eyebrow labels.
- Sections alternate `band-white`, `band-stone` and `band-petrol`. Content width is `.wrap` (max 1240px).
- Structure is ruled lines and tables, not floating cards with shadows. Border radius stays at 4px.
- The hero picture is the static SVG in `components/RefineryScene.js`. Extend it rather than adding photos or stock imagery.
- Numbered markers are only for real sequences (the five-step process).

## Quality floor
- Works from 360px wide upward; check 390px, 1000px and 1366px.
- Visible focus (`:focus-visible` flare outline), 44px minimum tap targets, labelled form fields, inline error messages.
- Light and dark colour schemes both read well (`light-dark()` variables in `:root`).
- Run `npm run build` and confirm it passes before handing work back.
