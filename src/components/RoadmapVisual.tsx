import { MapPin, Sparkles, Target } from "lucide-react";

export function RoadmapVisual() {
  return (
    <div className="relative aspect-square w-full max-w-[520px]">
      {/* Mesh background */}
      <div className="absolute inset-0 rounded-[2rem] bg-[image:var(--gradient-mesh)] opacity-60 blur-2xl animate-[spin_22s_linear_infinite]" />
      <div className="absolute inset-4 rounded-[1.75rem] border border-border/60 bg-card/70 backdrop-blur-xl shadow-elegant overflow-hidden">
        {/* Grid */}
        <svg className="absolute inset-0 h-full w-full opacity-40" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-border" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Animated path */}
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 400" fill="none">
          <defs>
            <linearGradient id="pathG" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="oklch(var(--primary))" />
              <stop offset="100%" stopColor="oklch(var(--primary-glow))" />
            </linearGradient>
          </defs>
          <path
            d="M 50 320 Q 130 240 180 260 T 280 160 T 360 70"
            stroke="url(#pathG)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="800"
            strokeDashoffset="800"
            style={{ animation: "draw-path 2.4s ease-out 0.3s forwards" }}
          />
          {/* Stops */}
          {[
            { x: 50, y: 320, d: "0.4s" },
            { x: 180, y: 260, d: "1.0s" },
            { x: 280, y: 160, d: "1.6s" },
            { x: 360, y: 70, d: "2.2s" },
          ].map((p, i) => (
            <g key={i} style={{ opacity: 0, animation: `fade-in 0.5s ease-out ${p.d} forwards` }}>
              <circle cx={p.x} cy={p.y} r="10" className="fill-background" />
              <circle cx={p.x} cy={p.y} r="6" className="fill-primary" />
            </g>
          ))}
        </svg>

        {/* Floating cards */}
        <div className="absolute left-6 top-8 flex items-center gap-2 rounded-xl border border-border bg-background/90 px-3 py-2 text-xs font-medium shadow-soft animate-[float_5s_ease-in-out_infinite]">
          <Target className="h-3.5 w-3.5 text-primary" /> Profile analyzed
        </div>
        <div className="absolute right-6 top-1/3 flex items-center gap-2 rounded-xl border border-border bg-background/90 px-3 py-2 text-xs font-medium shadow-soft animate-[float_6s_ease-in-out_infinite_0.6s]">
          <Sparkles className="h-3.5 w-3.5 text-success" /> Skill gaps identified
        </div>
        <div className="absolute bottom-8 left-1/4 flex items-center gap-2 rounded-xl border border-border bg-background/90 px-3 py-2 text-xs font-medium shadow-soft animate-[float_7s_ease-in-out_infinite_1.2s]">
          <MapPin className="h-3.5 w-3.5 text-primary-glow" /> Career paths generated
        </div>
      </div>

      <style>{`@keyframes fade-in{to{opacity:1}}`}</style>
    </div>
  );
}
