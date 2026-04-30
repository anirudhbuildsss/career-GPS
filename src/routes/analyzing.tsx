import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, Compass } from "lucide-react";

export const Route = createFileRoute("/analyzing")({
  head: () => ({
    meta: [{ title: "Analyzing your profile · CareerGPS" }],
  }),
  component: Analyzing,
});

const PHASES = [
  "Analyzing your background",
  "Evaluating your skills",
  "Comparing with market data",
  "Generating career paths",
];

function Analyzing() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const total = 6400;
    const id = setInterval(() => {
      const elapsed = Date.now() - start;
      const p = Math.min(1, elapsed / total);
      setPhase(Math.min(PHASES.length - 1, Math.floor(p * PHASES.length)));
      if (elapsed >= total) {
        clearInterval(id);
        setDone(true);
        setTimeout(() => navigate({ to: "/dashboard" }), 700);
      }
    }, 100);
    return () => clearInterval(id);
  }, [navigate]);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6">
      <div className="absolute inset-0 bg-[image:var(--gradient-hero)]" />
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[120px]" />

      <div className="relative w-full max-w-md rounded-3xl border border-border bg-card/80 p-10 text-center shadow-elegant backdrop-blur-xl">
        {/* Orbit animation */}
        <div className="relative mx-auto h-40 w-40">
          {/* Outer orbit */}
          <div
            className="absolute inset-0 rounded-full border border-dashed border-primary/30"
            style={{ animation: "spin 9s linear infinite" }}
          >
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-primary shadow-glow" />
          </div>
          {/* Middle orbit */}
          <div
            className="absolute inset-4 rounded-full border border-dashed border-primary/40"
            style={{ animation: "spin 6s linear infinite reverse" }}
          >
            <span className="absolute top-1/2 -right-1 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-success" />
          </div>
          {/* Inner orbit */}
          <div
            className="absolute inset-8 rounded-full border border-dashed border-primary/50"
            style={{ animation: "spin 4s linear infinite" }}
          >
            <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-primary-glow" />
          </div>
          {/* Core */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[image:var(--gradient-primary)] text-primary-foreground shadow-glow">
              <Compass className={`h-7 w-7 ${done ? "" : "animate-[spin_3s_linear_infinite]"}`} />
            </div>
          </div>
        </div>

        <h1 className="mt-8 font-display text-2xl font-semibold tracking-tight">
          {done ? "Map ready." : "Analyzing your profile"}
        </h1>
        <div className="mt-2 h-5 text-sm text-muted-foreground">
          <span key={phase} className="inline-block animate-in fade-in slide-in-from-bottom-1 duration-500">
            {done ? "Your career map is ready." : PHASES[phase] + "..."}
          </span>
        </div>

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
      </div>
    </div>
  );
}
