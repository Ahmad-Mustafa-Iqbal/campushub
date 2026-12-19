import Link from "next/link";
import { courses } from "@/lib/courses";

const features = [
  {
    icon: "◈",
    title: "A task board that remembers",
    body: "Add, prioritise and complete work. Every change is persisted in your browser, so a refresh never loses your plan.",
  },
  {
    icon: "▤",
    title: "A course library with detail pages",
    body: "Six courses rendered on the server, each with its own dynamic route, metadata and weekly module breakdown.",
  },
  {
    icon: "▲",
    title: "Deploy-ready by design",
    body: "Typed routes, security headers, an API route and a production build that ships straight to Vercel.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <span className="badge">
          <span className="dot" /> Next.js 16 · App Router · TypeScript
        </span>

        <h1>
          One calm place for <span className="grad">everything campus.</span>
        </h1>

        <p className="lead">
          CampusHub keeps your assignments, priorities and course library in a single,
          fast dashboard. Built as a production-style Next.js application with server
          components, dynamic routes and a real API endpoint.
        </p>

        <div className="actions">
          <Link href="/tasks" className="btn btn-primary">
            Open the task board <span aria-hidden="true">→</span>
          </Link>
          <Link href="/courses" className="btn btn-ghost">
            Browse courses
          </Link>
        </div>
      </section>

      <section className="stats" aria-label="Application highlights">
        <div className="stat">
          <b>{courses.length}</b>
          <span>Courses catalogued</span>
        </div>
        <div className="stat">
          <b>6</b>
          <span>App Router routes</span>
        </div>
        <div className="stat">
          <b>1</b>
          <span>API endpoint</span>
        </div>
        <div className="stat">
          <b>100%</b>
          <span>Responsive layout</span>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow">Why CampusHub</p>
            <h2>Small app, real engineering</h2>
          </div>
          <p className="section-note">
            Every screen is built with the same patterns used in production Next.js
            projects.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article className="card feature" key={feature.title}>
              <span className="feature-icon" aria-hidden="true">
                {feature.icon}
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow">Under the hood</p>
            <h2>Built with a modern stack</h2>
          </div>
        </div>

        <div className="chips">
          {[
            "Next.js App Router",
            "React Server Components",
            "TypeScript",
            "Dynamic routes",
            "Route Handlers",
            "Security headers",
            "CSS Modules-free global theme",
            "Vercel ready",
          ].map((chip) => (
            <span className="chip" key={chip}>
              {chip}
            </span>
          ))}
        </div>
      </section>

      <section className="cta">
        <div>
          <h2>Your semester, minus the chaos.</h2>
          <p className="muted">
            Open the board, add your first task and watch the progress bar move.
          </p>
        </div>
        <Link href="/tasks" className="btn btn-primary">
          Start planning
        </Link>
      </section>
    </>
  );
}
