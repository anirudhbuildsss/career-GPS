import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, LineChart, MapPinned, Target } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { RoadmapVisual } from "@/components/RoadmapVisual";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CareerGPS — Figure out your career path with data, not guesswork" },
      {
        name: "description",
        content:
          "CareerGPS maps realistic career paths from your real skills and background. No astrology. No vibes. Just signals.",
      },
      { property: "og:title", content: "CareerGPS — Career navigation, powered by data" },
      {
        property: "og:description",
        content: "Know where you stand, see realistic paths, get weekly action plans.",
      },
    ],
  }),
  component: Index,
});

const features = [
  {
    icon: Target,
    emoji: "🎯",
    title: "Know where you stand",
    body: "An honest readout of your skills vs the market — no inflated scores.",
  },
  {
    icon: MapPinned,
    emoji: "🧭",
    title: "See realistic career paths",
    body: "Multiple routes, each with the actual jobs and salaries they lead to.",
  },
  {
    icon: LineChart,
    emoji: "📈",
    title: "Get weekly action plans",
    body: "Small, doable steps. Less overwhelm, more compounding progress.",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-24">
        <div className="absolute inset-0 bg-[image:var(--gradient-hero)]" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-primary/20 blur-[120px]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
              <Compass className="h-3.5 w-3.5 text-primary" />
              Career navigation system · v1.0
            </div>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
              Figure out your career path using{" "}
              <span className="bg-[image:var(--gradient-primary)] bg-clip-text text-transparent">
                data
              </span>
              , not guesswork.
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              Fun fact: this is not AstroTalk or astrology predictions. No luck. No vibes.
              Just real signals from your skills, your background, and the market.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/onboarding"
                className="group inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-primary)] px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-elegant transition-all hover:scale-[1.03] hover:shadow-glow"
              >
                Get started
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <span className="text-xs text-muted-foreground">~2 min · no signup needed</span>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <RoadmapVisual />
          </div>
        </div>
      </section>

      {/* Trust builder */}
      <section className="relative border-t border-border/60 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">
              Built like a system. Not a guru.
            </h2>
            <p className="mt-3 text-muted-foreground">
              Three things CareerGPS actually does — and three things it refuses to do.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-elegant"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex items-center gap-3">
                  <span className="text-2xl">{f.emoji}</span>
                  <f.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="relative mt-4 font-display text-xl font-semibold">{f.title}</h3>
                <p className="relative mt-2 text-sm text-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-center gap-4 rounded-3xl border border-border bg-[image:var(--gradient-mesh)]/30 bg-card/40 p-10 text-center backdrop-blur">
            <h3 className="font-display text-2xl font-semibold sm:text-3xl">
              Ready to see where you actually stand?
            </h3>
            <p className="max-w-lg text-sm text-muted-foreground">
              Four short steps. Honest answers. A real map at the end.
            </p>
            <Link
              to="/onboarding"
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.03] hover:shadow-glow"
            >
              Start the assessment <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-border/60 py-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} CareerGPS · Built for people who'd rather know than guess.
      </footer>
    </div>
  );
}
