import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { courses, getCourse } from "@/lib/courses";

type Params = { code: string };

export function generateStaticParams() {
  return courses.map((course) => ({ code: course.code.toLowerCase() }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { code } = await params;
  const course = getCourse(code);

  if (!course) {
    return { title: "Course not found" };
  }

  return {
    title: course.title,
    description: course.summary,
    openGraph: {
      title: `${course.code} — ${course.title}`,
      description: course.summary,
    },
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { code } = await params;
  const course = getCourse(code);

  if (!course) {
    notFound();
  }

  return (
    <>
      <Link href="/courses" className="back-link">
        ← All courses
      </Link>

      <header className="detail-head">
        <span
          className="course-code"
          style={{ background: `${course.accent}22`, color: course.accent }}
        >
          {course.code}
        </span>
        <h1>{course.title}</h1>
        <p className="lead small">{course.summary}</p>

        <div className="detail-meta">
          <div>
            <span>Instructor</span>
            <b>{course.instructor}</b>
          </div>
          <div>
            <span>Credit hours</span>
            <b>{course.credits}</b>
          </div>
          <div>
            <span>Offered in</span>
            <b>{course.semester}</b>
          </div>
        </div>
      </header>

      <section className="section">
        <h2>Weekly modules</h2>
        <div className="module-list">
          {course.modules.map((module) => (
            <article className="module" key={module.week}>
              <span className="module-week">{module.week}</span>
              <div>
                <h3>{module.topic}</h3>
                <p>{module.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cta">
        <div>
          <h2>Keep the semester moving</h2>
          <p className="muted">Turn this week&apos;s module into a task on your board.</p>
        </div>
        <Link href="/tasks" className="btn btn-primary">
          Go to task board
        </Link>
      </section>
    </>
  );
}
