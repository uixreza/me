# Reza Kamali — Cinematic Developer Portfolio

A Next.js 15 / React 19 / TypeScript portfolio built with Tailwind CSS v4 and the existing App Router structure.

## Design

- Dark theme: green `#B5F23B` on near-black `#070A08`, with `public/assets/img/background.webp` as the hero artwork.
- Light theme: high-contrast white `#FFFFFF` and black `#000000`, using the same hero artwork with a grayscale filter.
- Theme state is managed by `next-themes` through `data-theme` on `<html>`.
- Hero, About, Experience, Work, Tech Stack, and Contact sections live in `src/components/sections`.
- Editable content lives in `src/data` (`about.ts`, `experience.ts`, `technologies.ts`, `navigation.ts`, `contact.ts`).
- Project details come from the existing `public/dt.ts` file.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

- `/` — landing page
- `/about`
- `/experience`
- `/tech-stack`
- `/contact`
- `/resume`
- `/companies/[name]`

## Contact form delivery

The contact form posts to `POST /api/contact`. The route uses Nodemailer and requires these server environment variables:

```env
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
RECEIVER_EMAIL=
```

If these are missing, the API returns `503` and the form shows an error instead of pretending the message was sent. Replace the placeholder LinkedIn URL in `src/data/contact.ts` with your profile link.

## Checks

```bash
npx tsc --noEmit
npx eslint src
npm run build
```
