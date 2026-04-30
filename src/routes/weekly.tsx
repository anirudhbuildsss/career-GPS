import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, AlertCircle, ArrowRight, Calendar } from "lucide-react";
import { Navbar } from "@/components/Navbar";

export const Route = createFileRoute("/weekly")({
  head: () => ({
    meta: [
      { title: "Week 1 plan · CareerGPS" },
      { name: "description", content: "Your weekly execution dashboard." },
    ],
  }),
  component: WeeklyPage,
});

// Week 1 sits inside Phase 1 (Foundation) of the roadmap.
// Tasks here mirror that phase so the system feels consistent.
const initialTasks = [
  { id: "t1", title: "Learn fundamentals", detail: "HTTP, REST, auth basics", done: false },
  { id: "t2", title: "Practice basics", detail: "Arrays, strings, hashmaps — 10 problems", done: false },
  { id: "t3", title: "Start small project", detail: "Scaffold a notes API or URL shortener", done: false },
];

function WeeklyPage() {
  const [tasks, setTasks] = useState(initialTasks);
  const completed = tasks.filter((t) => t.done).length;
  const pct = Math.round((completed / tasks.length) * 100);

  const toggle = (id: string) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 pt-24 pb-24">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <Calendar className="h-3.5 w-3.5" /> Week 1 of 8 · Phase 1 — Foundation
            </div>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              This week's plan.
            </h1>
            <p className="mt-2 text-muted-foreground">
              Three things. Build the muscle. No shortcuts.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card px-5 py-3 text-right">
            <div className="text-xs uppercase tracking-wide text-muted-foreground">
              Progress
            </div>
            <div className="font-display text-2xl font-semibold">
              {completed}/{tasks.length}
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-6">
          <div className="relative h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-[image:var(--gradient-primary)] transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="mt-1.5 text-xs font-medium text-muted-foreground">
            {pct}% complete
          </div>
        </div>

        {/* Tasks */}
        <section className="mt-10 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-100">
          <h2 className="font-display text-lg font-semibold">Weekly focus</h2>
          <ul className="mt-3 space-y-3">
            {tasks.map((t) => (
              <li key={t.id}>
                <button
                  onClick={() => toggle(t.id)}
                  className={`group flex w-full items-center gap-4 rounded-2xl border bg-card p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-soft ${
                    t.done ? "border-success/40" : "border-border hover:border-primary/40"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                      t.done
                        ? "border-success bg-success text-success-foreground scale-100"
                        : "border-border group-hover:border-primary"
                    }`}
                  >
                    {t.done && (
                      <Check className="h-4 w-4 animate-in zoom-in duration-200" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div
                      className={`font-medium transition-all ${
                        t.done ? "text-muted-foreground line-through" : ""
                      }`}
                    >
                      {t.title}
                    </div>
                    <div className="text-xs text-muted-foreground">{t.detail}</div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* Smart nudge */}
        <section className="mt-10 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-200">
          <div className="relative overflow-hidden rounded-3xl border border-yellow-500/30 bg-yellow-500/5 p-6">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-yellow-500/15 text-yellow-600 dark:text-yellow-400">
                <AlertCircle className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-yellow-700 dark:text-yellow-400">
                  Smart nudge
                </div>
                <h3 className="mt-1 font-display text-lg font-semibold">
                  You're learning, but not building enough.
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  DSA progress is on track. Project work is slipping. Recruiters
                  read projects first — flip the priority this week.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Next action */}
        <section className="mt-10 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-300">
          <div className="flex flex-col-reverse items-center justify-between gap-4 rounded-3xl border border-border bg-card p-6 sm:flex-row">
            <Link
              to="/roadmap"
              className="text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              ← View full roadmap
            </Link>
            <button className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-elegant">
              Update progress <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
