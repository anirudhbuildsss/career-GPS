import { Link, useLocation } from "@tanstack/react-router";
import { Compass, User } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // Hide "Get Started" once user has entered the flow
  const inFlow =
    pathname.startsWith("/onboarding") ||
    pathname.startsWith("/analyzing") ||
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/paths") ||
    pathname.startsWith("/roadmap") ||
    pathname.startsWith("/weekly");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={`mx-auto flex h-16 max-w-6xl items-center justify-between border-b px-5 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${
          scrolled
            ? "border-border/80 bg-background/80 shadow-soft backdrop-blur-xl"
            : "border-transparent bg-background/60 backdrop-blur-md"
        }`}
      >
        <Link to="/" className="flex items-center gap-2 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[image:var(--gradient-primary)] text-primary-foreground shadow-glow">
            <Compass className="h-5 w-5 transition-transform group-hover:rotate-45 duration-500" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            Career<span className="text-primary">GPS</span>
          </span>
        </Link>
        <div className="flex items-center gap-3">
          {!inFlow && (
            <Link
              to="/onboarding"
              className="hidden sm:inline-flex items-center rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.03] hover:shadow-elegant"
            >
              Get Started
            </Link>
          )}
          {inFlow && (
            <button
              type="button"
              aria-label="Profile"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all hover:scale-[1.05] hover:text-foreground"
            >
              <User className="h-4 w-4" />
            </button>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
