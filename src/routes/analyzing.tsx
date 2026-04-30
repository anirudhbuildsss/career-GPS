import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, Compass } from "lucide-react";

export const Route = createFileRoute("/analyzing")({
  head: () => ({
    meta: [{ title: "Analyzing your profile · CareerGPS" }],
  }),
  component: Analyzing,
});

const PHASES = [
  "Reading your background...",
  "Checking your skill gaps...",
  "Comparing with market data...",
  "Mapping your career paths...",
  "Drafting weekly action plans...",
];

function Analyzing() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const total = 6000;
    const id = setInterval(() => {
      const elapsed = Date.now() - start;
      const p = Math.min(100, (elapsed / total) * 100);
      setProgress(p);
      setPhase(Math.min(PHASES.length - 1, Math.floor((p / 100) * PHASES.length)));
      if (elapsed >= total) {
        clearInterval(id);
        setDone(true);
        setTimeout(() => navigate({ to: "/dashboard" }), 900);
      }
    }, 80);
    return () => clearInterval(id);
  }, [navigate]);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6">
      <div className="absolute inset-0 bg-[image:var(--gradient-hero)]" />
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[120px] animate-pulse" />

      <div className="relative w-full max-w-md rounded-3xl border border-border bg-card/80 p-10 text-center shadow-elegant backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[image:var(--gradient-primary)] text-primary-foreground shadow-glow">
          <Compass className={`h-7 w-7 ${done ? "" : "animate-[spin_3s_linear_infinite]"}`} />
        </div>

        <h1 className="mt-6 font-display text-2xl font-semibold tracking-tight">
          {done ? "Map ready." : "Analyzing your profile..."}
        </h1>
        <div className="mt-2 h-5 text-sm text-muted-foreground">
          <span key={phase} className="inline-block animate-in fade-in slide-in-from-bottom-1 duration-500">
            {done ? "Your career map is ready to view." : PHASES[phase]}
          </span>
        </div>

        <div className="relative mt-8 h-2 overflow-hidden rounded-full bg-muted">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-[image:var(--gradient-primary)] transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
          <div
            className="absolute inset-y-0 -left-1/3 w-1/3 rounded-full bg-white/30"
            style={{ animation: "shimmer 1.4s linear infinite", backgroundSize: "200% 100%" }}
          />
        </div>
        <div className="mt-2 text-xs font-medium text-muted-foreground">{Math.round(progress)}%</div>

        <ul className="mt-8 space-y-2 text-left text-sm">
          {PHASES.map((p, i) => (
            <li
              key={p}
              className={`flex items-center gap-2 transition-all ${
                i <= phase ? "text-foreground" : "text-muted-foreground/50"
              }`}
            >
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                  i < phase || done
                    ? "border-success bg-success text-success-foreground"
                    : i === phase
                    ? "border-primary"
                    : "border-border"
                }`}
              >
                {(i < phase || done) && <Check className="h-2.5 w-2.5" />}
              </span>
              {p}
            </li>
          ))}
        </ul>

        {done && (
          <Link
            to="/dashboard"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.03] hover:shadow-glow animate-in fade-in slide-in-from-bottom-2 duration-500"
          >
            View my assessment →
          </Link>
        )}
      </div>
    </div>
  );
}
