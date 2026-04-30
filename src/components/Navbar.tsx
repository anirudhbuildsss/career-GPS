import { Link } from "@tanstack/react-router";
import { Compass } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-2xl border border-border/60 bg-background/70 px-5 py-3 backdrop-blur-xl shadow-soft">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[image:var(--gradient-primary)] text-primary-foreground shadow-glow">
            <Compass className="h-5 w-5 transition-transform group-hover:rotate-45 duration-500" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            Career<span className="text-primary">GPS</span>
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            to="/onboarding"
            className="hidden sm:inline-flex items-center rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.03] hover:shadow-elegant"
          >
            Get started
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
