# CampusHub

A small, production-style **Next.js 16 (App Router)** application built for the
*Advance Web Technologies* course — Assignment 3.

CampusHub keeps a student's tasks and course library in one dashboard.

## Features

- **Landing page** rendered as a React Server Component.
- **Task board** (`/tasks`) with add / complete / delete, priority, search and
  filters. State is persisted in `localStorage`, so no account is needed.
- **Course library** (`/courses`) rendered on the server from typed data.
- **Dynamic route** (`/courses/[code]`) with `generateStaticParams` and
  `generateMetadata`, plus a custom 404 for unknown course codes.
- **Route handler** (`/api/health`) returning a JSON status payload.
- **Security headers** (CSP, HSTS, `X-Frame-Options`, `Referrer-Policy`,
  `Permissions-Policy`) configured in `next.config.ts`.
- Fully responsive layout with a custom dark theme (no UI library).

## Tech stack

| Layer      | Choice                          |
| ---------- | ------------------------------- |
| Framework  | Next.js 16 (App Router)         |
| Language   | TypeScript (strict)             |
| UI         | React 19 + hand-written CSS     |
| Data       | Typed local data + localStorage |
| Deployment | Vercel                          |

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Production build

```bash
npm run build
npm start
```

## Project structure

```
app/
├─ layout.tsx            # Root layout + metadata
├─ page.tsx              # Landing page
├─ tasks/page.tsx        # Task board
├─ courses/
│  ├─ page.tsx           # Course grid
│  └─ [code]/page.tsx    # Dynamic course detail
├─ about/page.tsx
├─ not-found.tsx
└─ api/health/route.ts
components/
├─ Navbar.tsx
├─ Footer.tsx
└─ TaskBoard.tsx
lib/courses.ts
next.config.ts
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Sign in at <https://vercel.com> with GitHub.
3. **Add New → Project**, import the repository.
4. Framework preset: **Next.js** (auto-detected). Build command `next build`,
   output `.next`. No environment variables are required.
5. Click **Deploy** and wait for the build to finish.
