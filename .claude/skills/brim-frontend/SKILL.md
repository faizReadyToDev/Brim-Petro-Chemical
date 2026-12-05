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
- Colours: take them from the official logos. Black `#0a0a0a` and charcoal `#141414` for dark bands, header and footer; logo red `#e80808` for accents and rules, deeper red `#b80d12` for buttons; neutral paper `#f2f2f1` and white for light grounds; ink `#0f1d29`; steel grey `#a8a8a8`. The official logo files in `public/brand/` are used as supplied: black-background artwork on dark sections with `mix-blend-mode: screen`, white-background artwork on light sections with `multiply`.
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
