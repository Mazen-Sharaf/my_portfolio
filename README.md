# MS Portfolio

**Live site:** [mazen-sharaf.github.io/my_portfolio](https://mazen-sharaf.github.io/my_portfolio/)

My personal portfolio — Fullstack Software Engineer / student at VIA University College.

A static single-page application built with React, TypeScript and Vite.

## Tech stack

| Concern            | Choice                                                                           |
| ------------------ | -------------------------------------------------------------------------------- |
| UI                 | React 19 (function components + hooks)                                           |
| Language           | TypeScript (strict, `noUncheckedIndexedAccess`)                                  |
| Build / dev server | Vite 7                                                                           |
| Routing            | React Router 7 (`/`, `/projects/:slug`, 404)                                     |
| Styling            | Plain CSS — global design tokens in `theme.css`, one CSS file per component/page |
| Icons              | lucide-react                                                                     |
| Fonts              | Self-hosted via `@fontsource` (Inter, JetBrains Mono) — no requests to Google    |
| Tests              | Vitest + Testing Library (jsdom)                                                 |
| Linting            | ESLint 9 (typescript-eslint strict, react-hooks, jsx-a11y)                       |

## Folder structure

```
MS-Portfolio/
├── index.html                 # HTML shell + static meta for non-JS crawlers
├── public/                    # favicon, robots.txt
├── src/
│   ├── main.tsx               # entry: fonts, global CSS, router
│   ├── router.tsx             # route table
│   ├── config/env.ts          # validated environment variables
│   ├── data/                  # ALL content (profile, experience, education, skills, projects, …)
│   ├── types/                 # shared content types
│   ├── utils/                 # pure helpers (calculateAge, formatDateRange) + tests
│   ├── hooks/                 # useToday, useRevealOnScroll, useActiveSection, …
│   ├── layouts/MainLayout/    # skip link, navbar, <main>, footer
│   ├── components/            # reusable UI (Button, Section, Timeline, ProjectCard, Navbar, …)
│   ├── sections/              # homepage sections (Hero, About, Skills, …, MSStackPromo)
│   ├── pages/                 # Home, ProjectDetail, NotFound
│   ├── styles/                # reset.css, theme.css (design tokens), global.css
│   └── test/                  # test setup + helpers
└── eslint.config.js · vite.config.ts · tsconfig*.json
```

**Content vs. presentation:** every piece of text lives in `src/data/`. Updating the CV, adding a job or a skill never requires touching a component.

## Getting started

Requirements: **Node.js ≥ 20.19** (22 LTS recommended) and npm.

```bash
npm install
npm run dev          # http://localhost:5173
```

## Environment variables

Copy `.env.example` → `.env.development` and `.env.production.example` → `.env.production` before a production build.

| Variable           | Required   | Description                                                                                                                     |
| ------------------ | ---------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `VITE_MSSTACK_URL` | no           | Absolute URL of the separately hosted MSStack website. Its navbar, mobile menu, footer and promo links stay hidden until configured. |
| `VITE_SITE_URL`    | yes (prod) | Public URL of the portfolio, used for canonical / Open Graph URLs.                                                              |

Values are validated in `src/config/env.ts`. In development they fall back to `http://localhost:5174` / `http://localhost:5173`; **a production build fails** if they are missing or invalid.

> `VITE_*` variables are embedded into the client bundle at build time. Never put secrets in them. The GitHub Pages workflow sets `VITE_SITE_URL` directly; when MSStack is ready, add `VITE_MSSTACK_URL` as a repository variable.

## Scripts

| Command             | Purpose                                             |
| ------------------- | --------------------------------------------------- |
| `npm run dev`       | Start the dev server                                |
| `npm run build`     | Type-check and build to `dist/`                     |
| `npm run preview`   | Serve the production build on http://localhost:4173 |
| `npm run typecheck` | TypeScript only                                     |
| `npm run lint`      | ESLint                                              |
| `npm test`          | Unit and component tests                            |

## Notable implementation details

0

- **MSStack link** — always a plain `<a target="_blank" rel="noopener noreferrer">` to `VITE_MSSTACK_URL`; it never creates a route inside the portfolio.
- **MSStack availability** — the external links and homepage promo are omitted until `VITE_MSSTACK_URL` is configured.
- **Projects** — `src/data/projects.ts` holds the four projects. Only names/categories have been provided, so summaries are neutral placeholders and `details` is undefined; `/projects/:slug` then shows a "case study coming soon" state. To publish a case study, fill in `details` (overview, sections, optional repository URL) and `technologies` for that project — no component changes needed.
- **Animations** — CSS transitions triggered by a small `IntersectionObserver` hook; everything is disabled under `prefers-reduced-motion`.
- **Accessibility** — skip link, semantic landmarks, `aria-current` on the active nav item, native `<dialog>` mobile menu (focus trap + Esc), visible focus rings, AA colour contrast (verified with axe-core: 0 violations).

## Production build & deployment

```bash
cp .env.production.example .env.production   # then set the real URLs
npm run build                                # outputs dist/
```

`dist/` is a static site and can be hosted on Netlify, Vercel, Cloudflare Pages, GitHub Pages, Nginx, etc. Because it is a client-side routed SPA, configure the host to **serve `index.html` for unknown paths** so `/projects/...` works on refresh:

- **Netlify:** already handled by `public/_redirects`
- **Vercel:** add `vercel.json` with `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`
- **Nginx:** `try_files $uri /index.html;`
- **GitHub Pages:** Vite assets and React Router use the `/my_portfolio/` base path. Use GitHub Actions to build and deploy `dist/`; project pages do not provide SPA rewrites for refreshing nested routes.
