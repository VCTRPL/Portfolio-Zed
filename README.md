# zed — portfolio

The portfolio site of Victor Paula (zed): websites for local businesses, designed in Figma and built in Next.js.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4
- Motion for animation, Lenis for smooth scrolling
- A small WebGL shader for the hero light, with a CSS fallback
- EmailJS for the contact form (falls back to the visitor's email app when no keys are set)

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Contact form

Copy `.env.example` to `.env.local` and fill in the three EmailJS values:

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

On Vercel, add the same three variables in the project settings.

## Editing content

All text, projects, services and links live in `src/lib/content.ts`. Project screenshots are in `public/work/`.
