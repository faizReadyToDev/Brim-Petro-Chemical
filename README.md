# Brim Petro Chemical website

Next.js (App Router) marketing site for Brim Petro Chemical. Frontend only, no animations, exported as static files.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site written to ./out
```

Upload the contents of `out/` to any static host (Vercel, Netlify, cPanel, S3 and so on).

## Before going live

1. Open `lib/site.js` and replace the placeholder company details: address, phone, email, hours and trade licence number. On the site these show with a yellow dashed highlight until you change them.
2. Review the product list in the same file. Remove anything you do not trade and add what you do.
3. The quotation form prepares an enquiry the visitor can copy or open in their email app. It does not send anything yet; connect a backend or form service when you are ready.

## Structure

- `app/layout.js` fonts and page metadata
- `app/page.js` all page sections (header, hero, about, products, industries, process, quality, FAQ, contact, footer)
- `app/globals.css` the full design system
- `components/` the refinery illustration, logo, product catalogue (filter and search) and enquiry form
- `lib/site.js` every piece of company content
- `.claude/skills/brim-frontend/SKILL.md` design and code rules for future changes
