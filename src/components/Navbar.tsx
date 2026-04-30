import { Link } from "@tanstack/react-router";
import { Compass } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border bg-background/70 backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? "mt-2 px-4 py-2 border-border shadow-soft"
            : "mt-4 px-5 py-3 border-border/60"
        }`}
      >
        <Link to="/" className="flex items-center gap-2 group">
          <span
            className={`flex items-center justify-center rounded-xl bg-[image:var(--gradient-primary)] text-primary-foreground shadow-glow transition-all ${
              scrolled ? "h-8 w-8" : "h-9 w-9"
            }`}
          >
            <Compass className="h-5 w-5 transition-transform group-hover:rotate-45 duration-500" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            Career<span className="text-primary">GPS</span>
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            to="/onboarding"
            className={`hidden sm:inline-flex items-center rounded-full bg-primary font-medium text-primary-foreground transition-all hover:scale-[1.03] hover:shadow-elegant ${
              scrolled ? "px-3.5 py-1.5 text-xs" : "px-4 py-2 text-sm"
            }`}
          >
            Get Started
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
