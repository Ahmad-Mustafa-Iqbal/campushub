import Link from "next/link";

export default function NotFound() {
  return (
    <div className="not-found">
      <p className="eyebrow">404</p>
      <h1>This page took a different elective.</h1>
      <p className="lead small">
        The route you tried does not exist. Head back to the dashboard and keep going.
      </p>
      <div className="actions">
        <Link href="/" className="btn btn-primary">
          Back home
        </Link>
        <Link href="/courses" className="btn btn-ghost">
          Browse courses
        </Link>
      </div>
    </div>
  );
}
