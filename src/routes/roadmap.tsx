import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, Circle, ArrowRight, Flag } from "lucide-react";
import { Navbar } from "@/components/Navbar";

export const Route = createFileRoute("/roadmap")({
  head: () => ({
    meta: [
      { title: "Your roadmap · CareerGPS" },
      { name: "description", content: "Your weekly plan to become job-ready." },
    ],
  }),
  component: RoadmapPage,
});

type Phase = {
  id: number;
  weeks: string;
  title: string;
  focus: string;
  tasks: string[];
};

const phases: Phase[] = [
  {
    id: 1,
    weeks: "Weeks 1–3",
    title: "Foundation",
    focus: "Build the muscle. No shortcuts.",
    tasks: [
      "Learn backend fundamentals (HTTP, REST, auth basics)",
      "Practice basic DSA — arrays, strings, hashmaps",
      "Start a small project (URL shortener or notes API)",
    ],
  },
  {
    id: 2,
    weeks: "Weeks 4–6",
    title: "Build & Prove",
    focus: "Ship something real. With messy parts.",
    tasks: [
      "Build a real backend project end-to-end",
      "Add authentication and proper APIs",
      "Improve GitHub quality — README, commits, structure",
    ],
  },
  {
    id: 3,
    weeks: "Weeks 7–8",
    title: "Get Hired",
    focus: "Translate work into offers.",
    tasks: [
      "Improve resume with impact-based descriptions",
      "Start applying to 8–12 roles per week",
      "Run mock interviews — DSA + system design basics",
    ],
  },
];

function RoadmapPage() {
  const navigate = useNavigate();
  const [open, setOpen] = useState<number | null>(1);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 pt-24 pb-24">
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Flag className="h-3.5 w-3.5" /> 8-week roadmap
          </div>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Your plan, week by week.
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Three phases. Clear deliverables. Designed so progress compounds.
          </p>
        </div>

        <div className="relative mt-12">
          {/* Timeline spine */}
          <div className="absolute left-5 top-2 bottom-2 w-0.5 bg-border sm:left-6" />

          <div className="space-y-5">
            {phases.map((p, idx) => {
              const isOpen = open === p.id;
              return (
                <div
                  key={p.id}
                  className="relative pl-14 sm:pl-20 animate-in fade-in slide-in-from-bottom-2 duration-500"
                  style={{ animationDelay: `${idx * 80}ms` }}
                >
                  {/* Marker */}
                  <div className="absolute left-0 top-4 flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary bg-background font-display text-sm font-semibold text-primary sm:h-12 sm:w-12 sm:text-base">
                    {p.id}
                  </div>

                  <button
                    onClick={() => setOpen(isOpen ? null : p.id)}
                    className="group w-full rounded-2xl border border-border bg-card p-5 text-left transition-all hover:border-primary/40 hover:shadow-soft"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                          {p.weeks}
                        </div>
                        <h3 className="mt-1 font-display text-xl font-semibold">
                          {p.title}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {p.focus}
                        </p>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </div>

                    <div
                      className={`grid transition-all duration-300 ${
                        isOpen
                          ? "mt-4 grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <ul className="space-y-2.5 overflow-hidden">
                        {p.tasks.map((t) => (
                          <li key={t} className="flex items-start gap-3 text-sm">
                            <Circle className="mt-1 h-3 w-3 shrink-0 text-primary" />
                            <span>{t}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </button>
                </div>
              );
            })}

            {/* End flag */}
            <div className="relative pl-14 sm:pl-20">
              <div className="absolute left-0 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-[image:var(--gradient-primary)] text-primary-foreground shadow-glow sm:h-12 sm:w-12">
                <Flag className="h-4 w-4" />
              </div>
              <div className="rounded-2xl border border-primary/30 bg-primary/5 p-5">
                <div className="font-display text-lg font-semibold">
                  Job-ready checkpoint
                </div>
                <div className="text-sm text-muted-foreground">
                  Resume, portfolio, and interview prep — all in one place.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col-reverse items-center justify-between gap-4 rounded-3xl border border-border bg-card p-6 sm:flex-row">
          <Link
            to="/paths"
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            ← Change path
          </Link>
          <button
            onClick={() => navigate({ to: "/weekly" })}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-elegant"
          >
            Start this plan <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </main>
    </div>
  );
}
