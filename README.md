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

The form sends through EmailJS (service `service_qjpp6jl`, template `template_7v6iisu`), delivered to the Gmail account connected in EmailJS. The IDs are set in `src/components/Contact.tsx`; to use another account, set the three `NEXT_PUBLIC_EMAILJS_*` variables from `.env.example`.

## Editing content

All text, projects, services and links live in `src/lib/content.ts`. Project screenshots are in `public/work/`.
