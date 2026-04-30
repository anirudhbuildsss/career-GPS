import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Sparkles, TrendingUp, Target, MapPinned } from "lucide-react";
import { Navbar } from "@/components/Navbar";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Your Assessment · CareerGPS" },
      { name: "description", content: "Here's where you stand and where you can go next." },
    ],
  }),
  component: Dashboard,
});

const skillData = [
  { name: "Python", you: 60, market: 75 },
  { name: "DSA", you: 45, market: 70 },
  { name: "System Design", you: 30, market: 65 },
  { name: "SQL", you: 70, market: 60 },
  { name: "Web Dev", you: 80, market: 72 },
];

const paths = [
  { title: "Backend Engineer", match: 78, salary: "₹8–14 LPA", roles: 1240 },
  { title: "Data Analyst", match: 64, salary: "₹6–11 LPA", roles: 980 },
  { title: "Full Stack Engineer", match: 71, salary: "₹7–13 LPA", roles: 1560 },
];

function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 pt-28 pb-20">
        <div className="flex items-center gap-2 text-xs font-medium text-primary">
          <Sparkles className="h-3.5 w-3.5" /> Assessment complete
        </div>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Here's where you stand
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          A snapshot based on what you told us. Not a verdict — a starting point.
        </p>

        {/* Stats */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { icon: Target, label: "Profile strength", value: "62/100", hint: "Solid base" },
            { icon: TrendingUp, label: "Market fit", value: "Backend", hint: "Best match" },
            { icon: MapPinned, label: "Realistic paths", value: "3", hint: "Ranked for you" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-soft"
            >
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                <s.icon className="h-4 w-4 text-primary" /> {s.label}
              </div>
              <div className="mt-2 font-display text-2xl font-semibold">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.hint}</div>
            </div>
          ))}
        </div>

        {/* Skills vs market */}
        <section className="mt-10 rounded-3xl border border-border bg-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold">Your skills vs the market</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Where you're ahead, where you need to catch up.
          </p>
          <div className="mt-6 space-y-5">
            {skillData.map((s) => (
              <div key={s.name}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium">{s.name}</span>
                  <span className="text-xs text-muted-foreground">
                    You {s.you}% · Market {s.market}%
                  </span>
                </div>
                <div className="relative h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-muted-foreground/30"
                    style={{ width: `${s.market}%` }}
                  />
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-[image:var(--gradient-primary)]"
                    style={{ width: `${s.you}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Paths */}
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">Realistic paths for you</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {paths.map((p) => (
              <div
                key={p.title}
                className="group rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-elegant"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                    {p.match}% match
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold">{p.title}</h3>
                <div className="mt-2 text-sm text-muted-foreground">{p.salary}</div>
                <div className="text-xs text-muted-foreground">{p.roles} open roles</div>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-12 flex flex-wrap items-center gap-3 rounded-3xl border border-border bg-[image:var(--gradient-mesh)]/30 bg-card/40 p-6 backdrop-blur">
          <div className="flex-1">
            <h3 className="font-display text-lg font-semibold">This is a sample view</h3>
            <p className="text-sm text-muted-foreground">
              Real assessments will be personalized once backend is connected.
            </p>
          </div>
          <Link
            to="/onboarding"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.03]"
          >
            Refine my profile
          </Link>
        </div>
      </main>
    </div>
  );
}
