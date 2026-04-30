import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, AlertTriangle, XCircle, Clock, X, Lightbulb } from "lucide-react";
import { Navbar } from "@/components/Navbar";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Your Assessment · CareerGPS" },
      { name: "description", content: "An honest verdict on where you stand for your target role." },
    ],
  }),
  component: Dashboard,
});

type Skill = { name: string; you: number; market: number };

const skills: Skill[] = [
  { name: "Python", you: 2, market: 4 },
  { name: "System Design", you: 0, market: 3 },
  { name: "Databases (SQL)", you: 2, market: 4 },
  { name: "DSA", you: 2, market: 4 },
  { name: "APIs & Frameworks", you: 1, market: 4 },
  { name: "Git & Deployment", you: 3, market: 3 },
];

type Reason = {
  title: string;
  detail: string;
  explanation: string;
  tips: string[];
};

const reasons: Reason[] = [
  {
    title: "Projects don't show real-world backend systems",
    detail: "Tutorials and clones don't signal production thinking.",
    explanation:
      "Recruiters scan for systems built under realistic constraints — auth, persistence, error handling, deploys. Cloned tutorials look identical across thousands of resumes and signal that you can follow steps, not design them.",
    tips: [
      "Build one project with real users (even 5) and write down the decisions you made.",
      "Add auth, a database, background jobs, and a deployed URL — not just a localhost demo.",
      "Document trade-offs in the README: what you tried, what failed, what you'd change.",
    ],
  },
  {
    title: "No use of frameworks",
    detail: "Django, Express, or Spring are expected baseline tools.",
    explanation:
      "Frameworks are the assumed starting point in almost every backend job posting. Without one in your stack, your resume gets filtered out before a human reads it.",
    tips: [
      "Pick one framework that matches your target stack and ship a project end-to-end.",
      "Learn the framework's auth, ORM, middleware, and testing conventions.",
      "List the framework version and what you built with it on your resume.",
    ],
  },
  {
    title: "Resume lacks impact-based descriptions",
    detail: "Replace responsibilities with measurable outcomes.",
    explanation:
      "\"Worked on backend APIs\" tells a recruiter nothing. They're scanning for numbers, scope, and outcomes that prove you understand what 'good' looks like.",
    tips: [
      "Rewrite each bullet as: action → tool → measurable outcome.",
      "Add numbers wherever possible: users, requests/sec, latency, cost saved.",
      "Cut anything that sounds like a job description instead of a result.",
    ],
  },
  {
    title: "Weak proof of problem-solving",
    detail: "No DSA portfolio, contest history, or system breakdowns.",
    explanation:
      "Backend interviews lean heavily on DSA and system design. Without visible practice or written breakdowns, recruiters assume you'll fail the technical loop.",
    tips: [
      "Solve 3–5 problems a week on LeetCode and track them publicly.",
      "Write one system design breakdown per month on a blog or GitHub repo.",
      "Add a 'Problem Solving' section to your resume linking to your work.",
    ],
  },
];

function gapState(you: number, market: number) {
  const gap = market - you;
  if (gap <= 0) return { label: "Strong", color: "success", bar: "bg-success" };
  if (gap <= 1) return { label: "Close", color: "warning", bar: "bg-yellow-500" };
  return { label: "Gap", color: "destructive", bar: "bg-destructive" };
}

function Dashboard() {
  const [activeReason, setActiveReason] = useState<Reason | null>(null);

  useEffect(() => {
    if (!activeReason) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActiveReason(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeReason]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 pt-24 pb-24">
        {/* Verdict */}
        <section className="animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="inline-flex items-center gap-2 rounded-full border border-destructive/30 bg-destructive/10 px-3 py-1 text-xs font-semibold text-destructive">
            <AlertTriangle className="h-3.5 w-3.5" /> Honest verdict
          </div>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            You are currently{" "}
            <span className="text-destructive">not competitive</span> for{" "}
            Backend Engineer roles.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            You are close in some areas, but key gaps are holding you back.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <Stat label="Profile fit" value="34%" tone="bad" />
            <Stat label="Critical gaps" value="3" tone="warn" />
            <Stat label="Time to job-ready" value="8–10 wks" tone="good" />
          </div>
        </section>

        {/* Skills */}
        <section className="mt-14 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-100">
          <h2 className="font-display text-2xl font-semibold">Skill gap breakdown</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Your level vs what the market actually expects.
          </p>
          <div className="mt-6 space-y-5 rounded-3xl border border-border bg-card p-6 sm:p-8">
            {skills.map((s) => {
              const state = gapState(s.you, s.market);
              return (
                <div key={s.name}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium">{s.name}</span>
                    <span className="flex items-center gap-3 text-xs">
                      <span className="text-muted-foreground">
                        You {s.you}/5 · Market {s.market}/5
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 font-semibold ${
                          state.color === "success"
                            ? "bg-success/15 text-success"
                            : state.color === "warning"
                            ? "bg-yellow-500/15 text-yellow-600 dark:text-yellow-400"
                            : "bg-destructive/15 text-destructive"
                        }`}
                      >
                        {state.label}
                      </span>
                    </span>
                  </div>
                  <div className="relative h-2.5 overflow-hidden rounded-full bg-muted">
                    {/* market line */}
                    <div
                      className="absolute inset-y-0 w-0.5 bg-foreground/50"
                      style={{ left: `${(s.market / 5) * 100}%` }}
                    />
                    <div
                      className={`absolute inset-y-0 left-0 rounded-full transition-all ${state.bar}`}
                      style={{ width: `${(s.you / 5) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
            <div className="flex items-center gap-4 pt-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-destructive" /> Gap
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-yellow-500" /> Close
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-success" /> Strong
              </span>
              <span className="ml-auto flex items-center gap-1.5">
                <span className="h-3 w-0.5 bg-foreground/50" /> Market bar
              </span>
            </div>
          </div>
        </section>

        {/* Why rejected */}
        <section className="mt-14 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-200">
          <h2 className="font-display text-2xl font-semibold">
            Why you're getting rejected
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            The patterns recruiters notice in 30 seconds.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {reasons.map((r) => (
              <button
                key={r.title}
                type="button"
                onClick={() => setActiveReason(r)}
                className="group rounded-2xl border border-border bg-card p-5 text-left transition-all hover:-translate-y-0.5 hover:border-destructive/40 hover:shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                    <XCircle className="h-4 w-4" />
                  </span>
                  <div className="flex-1">
                    <div className="font-semibold leading-snug">{r.title}</div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      {r.detail}
                    </div>
                    <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                      See how to fix this <ArrowRight className="h-3 w-3" />
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Path forward */}
        <section className="mt-14 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-300">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-[image:var(--gradient-mesh)]/20 bg-card p-8 sm:p-10">
            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary/20 blur-3xl" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <Clock className="h-3.5 w-3.5" /> Path forward
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight">
                You can become job-ready in about 8 to 10 weeks
                <span className="text-muted-foreground"> — with a focused plan.</span>
              </h2>
              <p className="mt-3 max-w-xl text-muted-foreground">
                No fluff. No 50-hour courses. A weekly system built around the
                gaps above.
              </p>
              <Link
                to="/paths"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-elegant"
              >
                View my career paths <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {activeReason && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/40 p-4 backdrop-blur-sm animate-in fade-in duration-200 sm:items-center"
          onClick={() => setActiveReason(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl border border-border bg-card p-7 shadow-elegant animate-in zoom-in-95 slide-in-from-bottom-4 duration-300"
          >
            <button
              onClick={() => setActiveReason(null)}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
              <XCircle className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold tracking-tight">
              {activeReason.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {activeReason.explanation}
            </p>

            <div className="mt-6">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-primary">
                <Lightbulb className="h-3.5 w-3.5" /> How to fix it
              </div>
              <ul className="space-y-2.5">
                {activeReason.tips.map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-sm">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span className="text-foreground/90">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "good" | "warn" | "bad";
}) {
  const toneCls =
    tone === "good"
      ? "text-success"
      : tone === "warn"
      ? "text-yellow-600 dark:text-yellow-400"
      : "text-destructive";
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
      <div className={`mt-1 font-display text-2xl font-semibold ${toneCls}`}>
        {value}
      </div>
    </div>
  );
}
