"use client";

import { useEffect, useMemo, useState } from "react";

type Priority = "low" | "medium" | "high";

type Task = {
  id: string;
  title: string;
  priority: Priority;
  done: boolean;
  createdAt: number;
};

type Filter = "all" | "active" | "done";

const STORAGE_KEY = "campushub.tasks.v1";

const seedTasks: Task[] = [
  {
    id: "seed-1",
    title: "Finish AWT Assignment 3 report",
    priority: "high",
    done: false,
    createdAt: 1,
  },
  {
    id: "seed-2",
    title: "Revise graph traversal for DSA quiz",
    priority: "medium",
    done: false,
    createdAt: 2,
  },
  {
    id: "seed-3",
    title: "Push CampusHub to GitHub",
    priority: "high",
    done: true,
    createdAt: 3,
  },
  {
    id: "seed-4",
    title: "Read OS chapter on virtual memory",
    priority: "low",
    done: false,
    createdAt: 4,
  },
];

const priorityLabel: Record<Priority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

export default function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [ready, setReady] = useState(false);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  // Load once on the client so the server-rendered HTML stays deterministic.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? (JSON.parse(raw) as Task[]) : null;
      setTasks(Array.isArray(parsed) && parsed.length > 0 ? parsed : seedTasks);
    } catch {
      setTasks(seedTasks);
    }
    setReady(true);
  }, []);

  // Persist after every mutation, but never before the first load.
  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Storage can be disabled (private mode); the UI keeps working in memory.
    }
  }, [tasks, ready]);

  const visibleTasks = useMemo(() => {
    const search = query.trim().toLowerCase();

    return tasks
      .filter((task) => {
        if (filter === "active" && task.done) return false;
        if (filter === "done" && !task.done) return false;
        if (search && !task.title.toLowerCase().includes(search)) return false;
        return true;
      })
      .sort((a, b) => Number(a.done) - Number(b.done) || b.createdAt - a.createdAt);
  }, [tasks, filter, query]);

  const total = tasks.length;
  const completed = tasks.filter((task) => task.done).length;
  const remaining = total - completed;
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  function addTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const clean = title.trim().replace(/\s+/g, " ").slice(0, 120);
    if (!clean) return;

    setTasks((current) => [
      {
        id: crypto.randomUUID(),
        title: clean,
        priority,
        done: false,
        createdAt: Date.now(),
      },
      ...current,
    ]);
    setTitle("");
    setPriority("medium");
  }

  function toggleTask(id: string) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }

  function removeTask(id: string) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function clearCompleted() {
    setTasks((current) => current.filter((task) => !task.done));
  }

  return (
    <div className="board">
      <section className="board-stats" aria-label="Task statistics">
        <div className="board-stat">
          <span className="board-stat-label">Total</span>
          <b>{total}</b>
        </div>
        <div className="board-stat">
          <span className="board-stat-label">Completed</span>
          <b className="ok">{completed}</b>
        </div>
        <div className="board-stat">
          <span className="board-stat-label">Remaining</span>
          <b className="warn">{remaining}</b>
        </div>
        <div className="board-stat grow">
          <div className="board-stat-row">
            <span className="board-stat-label">Progress</span>
            <b>{progress}%</b>
          </div>
          <div
            className="progress"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>
      </section>

      <form className="task-form" onSubmit={addTask}>
        <input
          className="input"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="What needs to get done?"
          maxLength={120}
          aria-label="Task title"
        />
        <select
          className="select"
          value={priority}
          onChange={(event) => setPriority(event.target.value as Priority)}
          aria-label="Task priority"
        >
          <option value="low">Low priority</option>
          <option value="medium">Medium priority</option>
          <option value="high">High priority</option>
        </select>
        <button className="btn btn-primary" type="submit">
          Add task
        </button>
      </form>

      <div className="toolbar">
        <div className="tabs" role="tablist" aria-label="Filter tasks">
          {(["all", "active", "done"] as Filter[]).map((value) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={filter === value}
              className={filter === value ? "tab active" : "tab"}
              onClick={() => setFilter(value)}
            >
              {value === "all" ? "All" : value === "active" ? "Active" : "Completed"}
            </button>
          ))}
        </div>

        <input
          className="input search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search tasks…"
          aria-label="Search tasks"
        />
      </div>

      <ul className="task-list">
        {!ready && <li className="empty">Loading your board…</li>}

        {ready && visibleTasks.length === 0 && (
          <li className="empty">
            <b>Nothing here yet.</b>
            <span>Add a task above or switch the filter.</span>
          </li>
        )}

        {visibleTasks.map((task) => (
          <li key={task.id} className={task.done ? "task done" : "task"}>
            <button
              type="button"
              className="checkbox"
              aria-pressed={task.done}
              aria-label={task.done ? `Mark ${task.title} as active` : `Complete ${task.title}`}
              onClick={() => toggleTask(task.id)}
            >
              {task.done ? "✓" : ""}
            </button>

            <span className="task-title">{task.title}</span>

            <span className={`pill ${task.priority}`}>{priorityLabel[task.priority]}</span>

            <button
              type="button"
              className="icon-btn"
              aria-label={`Delete ${task.title}`}
              onClick={() => removeTask(task.id)}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      <div className="board-foot">
        <p className="muted small">
          {completed} of {total} tasks complete · saved in this browser
        </p>
        {completed > 0 && (
          <button type="button" className="link-btn" onClick={clearCompleted}>
            Clear completed
          </button>
        )}
      </div>
    </div>
  );
}
