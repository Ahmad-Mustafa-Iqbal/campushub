import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "How CampusHub is structured and which Next.js features it demonstrates.",
};

const structure = `campushub/
├─ app/
│  ├─ layout.tsx          # Root layout + metadata
│  ├─ page.tsx            # Landing page (server component)
│  ├─ tasks/page.tsx      # Task board route
│  ├─ courses/
│  │  ├─ page.tsx         # Course grid (server component)
│  │  └─ [code]/page.tsx  # Dynamic course detail route
│  ├─ about/page.tsx      # This page
│  ├─ not-found.tsx       # Custom 404
│  └─ api/health/route.ts # Route handler (JSON API)
├─ components/
│  ├─ Navbar.tsx          # Client component (usePathname)
│  ├─ Footer.tsx
│  └─ TaskBoard.tsx       # Client state + localStorage
├─ lib/courses.ts         # Typed course data
├─ next.config.ts         # Security headers
└─ package.json`;

const facts = [
  ["Framework", "Next.js 16 (App Router, Turbopack)"],
  ["Language", "TypeScript, strict mode"],
  ["Rendering", "Server Components + one client island"],
  ["Data", "Typed local data + browser storage"],
  ["API", "Route Handler at /api/health"],
  ["Deployment", "Vercel (zero-config)"],
];

export default function AboutPage() {
  return (
    <>
      <div className="page-head">
        <p className="eyebrow">About</p>
        <h1>How CampusHub is built</h1>
        <p className="lead small">
          A deliberately small product used to demonstrate the patterns that matter in
          a real Next.js codebase: routing, server and client boundaries, metadata,
          typed data and deployment.
        </p>
      </div>

      <section className="section">
        <h2>Project facts</h2>
        <div className="facts">
          {facts.map(([label, value]) => (
            <div className="fact" key={label}>
              <span>{label}</span>
              <b>{value}</b>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Folder structure</h2>
        <pre className="code">{structure}</pre>
      </section>

      <section className="section">
        <h2>What each route demonstrates</h2>
        <ul className="checklist">
          <li>
            <b>Static rendering</b> — the landing page and course grid are rendered on
            the server and served as HTML.
          </li>
          <li>
            <b>Dynamic routes</b> — <code>/courses/[code]</code> uses{" "}
            <code>generateStaticParams</code> and <code>generateMetadata</code>.
          </li>
          <li>
            <b>Client interactivity</b> — the task board is the only client component
            with state, and it hydrates without layout shift.
          </li>
          <li>
            <b>Route handlers</b> — <code>/api/health</code> returns a JSON status
            payload used for uptime checks.
          </li>
          <li>
            <b>Security headers</b> — CSP, HSTS, frame protection and a disabled{" "}
            <code>X-Powered-By</code> header are configured in{" "}
            <code>next.config.ts</code>.
          </li>
        </ul>
      </section>

      <section className="cta">
        <div>
          <h2>Check the live API</h2>
          <p className="muted">
            The health endpoint is a real Route Handler, not a mock.
          </p>
        </div>
        <Link href="/api/health" className="btn btn-ghost">
          Open /api/health
        </Link>
      </section>
    </>
  );
}
