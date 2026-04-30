import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Check, Sparkles, Zap, Compass, PenTool } from "lucide-react";
import { Navbar } from "@/components/Navbar";

export const Route = createFileRoute("/paths")({
  head: () => ({
    meta: [
      { title: "Choose your path · CareerGPS" },
      { name: "description", content: "Realistic career paths based on where you actually stand." },
    ],
  }),
  component: PathsPage,
});

type Path = {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  timeline: string;
  difficulty: "Low" | "Medium" | "High";
  bullets: string[];
  icon: typeof Zap;
  recommended?: boolean;
};

const paths: Path[] = [
  {
    id: "dream",
    tag: "Dream path",
    title: "Backend Engineer",
    subtitle: "Direct path to your stated goal.",
    timeline: "8–10 weeks",
    difficulty: "High",
    icon: Zap,
    bullets: [
      "Requires strong improvement across 3 core skills",
      "Daily 3–4 hours of focused work",
      "Highest payoff if you commit fully",
    ],
  },
  {
    id: "realistic",
    tag: "Realistic path",
    title: "QA Automation → Backend Transition",
    subtitle: "Use what you already know to get inside, then pivot.",
    timeline: "12–16 weeks",
    difficulty: "Medium",
    icon: Compass,
    recommended: true,
    bullets: [
      "Leverages your current strengths",
      "Faster first job, then internal transfer",
      "Lower risk, slightly longer total runway",
    ],
  },
  {
    id: "alt",
    tag: "Alternative path",
    title: "Technical Writing / DevRel",
    subtitle: "Built around your communication strengths.",
    timeline: "6–8 weeks",
    difficulty: "Medium",
    icon: PenTool,
    bullets: [
      "Less code-heavy, more writing and demos",
      "Strong demand, smaller candidate pool",
      "Good base to move back into engineering later",
    ],
  },
];

function PathsPage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string>("realistic");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 pt-24 pb-24">
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" /> Three paths, ranked for you
          </div>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Pick a path. Then we'll build the plan.
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            One direct, one realistic, one alternative. Choose what matches the
            life you can actually live for the next 3 months.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {paths.map((p) => {
            const isSelected = selected === p.id;
            const Icon = p.icon;
            return (
              <button
                key={p.id}
                onClick={() => setSelected(p.id)}
                className={`group relative flex flex-col rounded-3xl border bg-card p-6 text-left transition-all hover:-translate-y-1 ${
                  isSelected
                    ? "border-primary shadow-elegant ring-2 ring-primary/30"
                    : "border-border hover:border-primary/40"
                }`}
              >
                {p.recommended && (
                  <span className="absolute -top-3 left-6 rounded-full bg-[image:var(--gradient-primary)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary-foreground shadow-glow">
                    Recommended
                  </span>
                )}
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      isSelected
                        ? "bg-[image:var(--gradient-primary)] text-primary-foreground"
                        : "bg-primary/10 text-primary"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {p.tag}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold leading-snug">
                  {p.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {p.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full bg-muted px-2.5 py-1 font-medium">
                    ⏱ {p.timeline}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 font-medium ${
                      p.difficulty === "High"
                        ? "bg-destructive/10 text-destructive"
                        : p.difficulty === "Medium"
                        ? "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400"
                        : "bg-success/15 text-success"
                    }`}
                  >
                    {p.difficulty} difficulty
                  </span>
                </div>

                <ul className="mt-5 space-y-2 text-sm">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-muted-foreground">{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-sm">
                  <span
                    className={`font-semibold ${
                      isSelected ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {isSelected ? "Selected" : "Tap to select"}
                  </span>
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all ${
                      isSelected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border"
                    }`}
                  >
                    {isSelected && <Check className="h-3 w-3" />}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col-reverse items-center justify-between gap-4 rounded-3xl border border-border bg-card p-6 sm:flex-row">
          <Link
            to="/dashboard"
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            ← Back to assessment
          </Link>
          <button
            onClick={() => navigate({ to: "/roadmap" })}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-elegant"
          >
            Select path <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </main>
    </div>
  );
}
