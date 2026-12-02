# Mashabe Ventures — Company Website

Marketing site for **Mashabe Ventures Proprietary Limited**.

**Stack:** Next.js 16 (App Router, static export) · React 19 · TypeScript (strict) · Tailwind CSS 4 · Geist fonts

## Editing the content
All text lives in **`src/content/site.ts`**: company details, products, projects, principles and stack.
Set `email` and `phone` there; anything left as `""` is hidden from the site.

To add a project to *Our work*, put its icon in `public/work/` and add an entry to `projects`.

## Develop
```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # TypeScript check
npm run build      # static site written to out/
```

## Project layout
```
src/
  app/          layout.tsx, page.tsx (all sections), globals.css (theme tokens), icon.svg
  components/   Header, DotField (hero animation), ContactForm, RevealOnScroll, Icon, BrandMark
  content/      site.ts — the site's content
public/work/    project icons
```

## Contact form
The form opens the visitor's email app addressed to `site.email`, so no server is needed.
Set the email before going live.

## Deploy
- **Vercel:** import the repository. It is detected as Next.js automatically.
- **Anywhere else** (GitHub Pages, Netlify, cPanel): run `npm run build` and upload the `out/` folder.
