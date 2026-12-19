import type { Metadata } from "next";
import Link from "next/link";
import { courses } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Browse the CampusHub course library with credits, instructors and weekly modules.",
};

export default function CoursesPage() {
  return (
    <>
      <div className="page-head">
        <p className="eyebrow">Library</p>
        <h1>Your courses</h1>
        <p className="lead small">
          Six courses, rendered on the server and cached as static pages. Open any
          course to see its weekly module breakdown.
        </p>
      </div>

      <div className="course-grid">
        {courses.map((course) => (
          <Link
            key={course.code}
            href={`/courses/${course.code.toLowerCase()}`}
            className="card course-card"
          >
            <div className="course-top">
              <span
                className="course-code"
                style={{ background: `${course.accent}22`, color: course.accent }}
              >
                {course.code}
              </span>
              <span className="course-credits">{course.credits} credits</span>
            </div>

            <h3>{course.title}</h3>
            <p>{course.summary}</p>

            <div className="course-meta">
              <span>{course.instructor}</span>
              <span>{course.semester}</span>
            </div>

            <span className="course-link">View course →</span>
          </Link>
        ))}
      </div>
    </>
  );
}
