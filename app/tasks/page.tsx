import type { Metadata } from "next";
import TaskBoard from "@/components/TaskBoard";

export const metadata: Metadata = {
  title: "Task Board",
  description:
    "Plan your semester with a prioritised task board that persists in your browser.",
};

export default function TasksPage() {
  return (
    <>
      <div className="page-head">
        <p className="eyebrow">Workspace</p>
        <h1>Task board</h1>
        <p className="lead small">
          Capture what matters, set a priority and tick things off. Tasks are stored
          locally in your browser — no account required.
        </p>
      </div>

      <TaskBoard />
    </>
  );
}
