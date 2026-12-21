# Duibits — Two-Developer Web Studio Website

A 3D-powered, heavily animated agency website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Three.js (custom GLSL shaders + `InstancedMesh`)**, **Framer Motion**, **GSAP + ScrollTrigger**, and **Lenis**.

## Routes
- `/` — Full agency showcase (Hero, Services, Projects Gateway Banner, Equal Two-Developer Team Section, Process Timeline, Pricing Tiers, Social Proof, Contact Form)
- `/projects` — Dedicated completed projects archive with animated category filters, 3D tilt cards, and spring-animated case-study modals

## Quick Start
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Where to Edit Content
- **Agency name, email, booking link, co-founders, services, process, pricing tiers, metrics, testimonials:** `data/siteConfig.ts`
- **Completed projects, live demo links, screenshots & categories:** `data/projects.ts` (drop screenshots into `public/projects/` and set `image: "/projects/filename.jpg"`)
- **Privacy Policy & Terms of Service modal content:** `data/legal.ts`
- **Contact form endpoint:** `.env.local` (`NEXT_PUBLIC_FORMSPREE_ENDPOINT`, `NEXT_PUBLIC_WEB3FORMS_KEY`, or `NEXT_PUBLIC_CONTACT_ENDPOINT`)

## Scripts
- `npm run dev` — Local development server
- `npm run typecheck` — TypeScript check
- `npm run lint` — ESLint check
- `npm run build` — Production build for Vercel
