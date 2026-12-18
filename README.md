# NOVACORE: SaaS Landing Page

A responsive SaaS landing page built with **Next.js**, **TypeScript** and **Tailwind CSS**.
It is a practice project I built to revise my React fundamentals (components, props, state and hooks) after a long stretch of backend work.
All content (brand name, numbers, company names, photos) is placeholder.

**Live demo:** <!-- paste your Vercel link here -->

**Code review:** feedback is very welcome. See [What I would like feedback on](#what-i-would-like-feedback-on).

<!-- Add two screenshots (one desktop, one mobile) into a screenshots/ folder, then remove these comment marks:
![Desktop view](./screenshots/desktop.png)
![Mobile view](./screenshots/mobile.png)
-->

## Tech stack

- Next.js (App Router) and React
- TypeScript
- Tailwind CSS v4 (design tokens defined in `@theme`)
- lucide-react for icons

## Sections

Navbar, Hero, About, Stats (with a moving company-logos row), Solutions, Case Studies and a final call to action (CTA).

<!-- When you add Pricing, FAQ and Footer, list them here. -->

## Getting started

Requires Node.js 20 or newer.

```bash
git clone https://github.com/BJ-DEVS/Saas-landing-page.git
cd Saas-landing-page
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

```text
app/
  layout.tsx
  page.tsx           # puts all sections together, in order
  globals.css        # Tailwind import and theme colours
Components/
  Navbar.tsx  Logo.tsx  Hero.tsx  Hcard.tsx  About.tsx
  StatsSection.tsx  Solution.tsx  CaseStudies.tsx  Cta.tsx
public/              # images
```

## Problems I ran into and how I solved them

- **Responsive layout.** I wrote mobile-first: base classes are for phones, and `sm:`, `md:`, `lg:` and `xl:` add layout for bigger screens. I checked every section from 320px to 1920px for horizontal overflow, clipped text and overlaps.
- **Floating navbar.** On desktop it is a three-column header (logo, links, button). On mobile it becomes a top header plus a bottom navigation pill. It is the only component that needs `"use client"`; the other sections are server components.
- **Hero image was cropped.** The cut-out photo lost its right arm with `object-cover`. I fixed it with `next/image` using `fill` and `object-contain`, and trimmed the transparent padding from the PNG.
- **Case-sensitive imports.** `Herocard` and `HeroCard` are different names, and the build failed. Import names must match file names exactly.
- **Grid bug.** `col-span-2` inside a one-column grid created an extra implicit column. I apply it only at the breakpoint where the grid really has more columns.
- **Moving logos row.** It is pure CSS: the list is duplicated and the track animates by -50%, so the loop has no jump. It pauses on hover and stops when the user prefers reduced motion.
- **One colour system.** A small palette (ink, muted, primary, accent, mist) is defined once in `@theme` and reused everywhere.

## About AI assistance

I used AI tools to help with parts of this code. I am going through each component so that I can explain it myself, and I would like feedback on where my understanding is still weak.

## What I would like feedback on

1. Component structure and naming. For example, `Hcard`, `StatsSection` and `Solution` are not named in one consistent style.
2. Is my Tailwind responsive approach clean, or is there repeated code I should extract into small components (for example the small section labels)?
3. Server and client components: is `"use client"` used only where it is needed?
4. Accessibility: alt text, aria labels, keyboard navigation and colour contrast (lime on light backgrounds).
5. Images and performance: `next/image` usage, `sizes` and loading.
6. Any bad practice or mistake I should fix first.

## Known limitations and next steps

- Content is sample data, and some links are `#` placeholders.
- Company logos and avatars are placeholders, not real clients.
- It is a static UI with no backend. My next projects will be full-stack web applications.

## Author

Bahawal Jahangir. GitHub: [BJ-DEVS](https://github.com/BJ-DEVS). LinkedIn: <!-- add your profile link -->