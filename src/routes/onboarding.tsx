import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Github, Loader2, Search, Upload } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Slider } from "@/components/ui/slider";

export const Route = createFileRoute("/onboarding")({
  head: () => ({
    meta: [
      { title: "Onboarding · CareerGPS" },
      { name: "description", content: "Tell CareerGPS about your goal, background, work, and skills." },
    ],
  }),
  component: Onboarding,
});

const STORAGE_KEY = "careergps-onboarding";

type Form = {
  goal: string;
  degree: string;
  college: string;
  tier: string;
  experience: string;
  github: string;
  resumeName: string;
  skills: Record<string, number>;
};

const ROLE_SUGGESTIONS = [
  "Backend Engineer",
  "Frontend Engineer",
  "Data Analyst",
  "Data Scientist",
  "Product Manager",
  "ML Engineer",
  "DevOps Engineer",
  "Mobile Developer",
  "UX Designer",
];

const DEGREES = ["B.Tech / BE", "B.Sc", "BCA", "M.Tech / ME", "M.Sc", "MBA", "Other"];
const TIERS = ["Tier 1 (IIT/NIT/IIIT)", "Tier 2", "Tier 3", "Other / Self-taught"];
const EXPERIENCE = ["Student", "0–1 yrs", "1–3 yrs", "3–5 yrs", "5+ yrs"];

const DEFAULT_SKILLS = ["Python", "DSA", "System Design", "Web Dev", "SQL"];

const initialForm: Form = {
  goal: "",
  degree: "",
  college: "",
  tier: "",
  experience: "",
  github: "",
  resumeName: "",
  skills: Object.fromEntries(DEFAULT_SKILLS.map((s) => [s, 2])),
};

const STEPS = ["Goal", "Background", "Upload", "Skills"] as const;

function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Form>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const hydrated = useRef(false);

  // Load
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setForm({ ...initialForm, ...JSON.parse(raw) });
    } catch {}
    hydrated.current = true;
  }, []);

  // Save
  useEffect(() => {
    if (!hydrated.current) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
  }, [form]);

  const canNext = useMemo(() => {
    if (step === 0) return form.goal.trim().length > 1;
    return true;
  }, [step, form]);

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const submit = () => {
    setSubmitting(true);
    setTimeout(() => navigate({ to: "/analyzing" }), 400);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="relative mx-auto flex max-w-3xl flex-col px-6 pt-32 pb-20">
        {/* Stepper */}
        <Stepper step={step} />

        <div className="mt-10 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-10">
          <div key={step} className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            {step === 0 && <StepGoal form={form} setForm={setForm} onAdvance={next} />}
            {step === 1 && <StepBackground form={form} setForm={setForm} />}
            {step === 2 && <StepUpload form={form} setForm={setForm} />}
            {step === 3 && <StepSkills form={form} setForm={setForm} />}
          </div>

          <div className="mt-10 flex items-center justify-between">
            <button
              onClick={back}
              disabled={step === 0}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium transition-all hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>

            {step < STEPS.length - 1 ? (
              <button
                onClick={next}
                disabled={!canNext}
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.03] hover:shadow-elegant disabled:cursor-not-allowed disabled:opacity-50"
              >
                Continue
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            ) : (
              <button
                onClick={submit}
                disabled={submitting}
                className="group inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-primary)] px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-elegant transition-all hover:scale-[1.03] hover:shadow-glow disabled:opacity-70"
              >
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Analyze My Profile
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            )}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Progress is saved automatically · You can come back anytime
        </p>
      </main>
    </div>
  );
}

function Stepper({ step }: { step: number }) {
  const pct = ((step + 1) / STEPS.length) * 100;
  return (
    <div>
      <div className="flex items-center justify-between text-xs font-medium">
        <span className="text-muted-foreground">
          Step <span className="text-foreground">{step + 1}</span> of {STEPS.length}
        </span>
        <span className="text-primary">{STEPS[step]}</span>
      </div>
      <div className="relative mt-3 h-2 overflow-hidden rounded-full bg-muted">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-[image:var(--gradient-primary)] transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2">
        {STEPS.map((label, i) => {
          const done = i < step;
          const active = i === step;
          return (
            <div key={label} className="flex items-center gap-2 text-[11px]">
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] font-bold transition-all ${
                  done
                    ? "border-success bg-success text-success-foreground"
                    : active
                    ? "border-primary bg-primary text-primary-foreground scale-110"
                    : "border-border bg-card text-muted-foreground"
                }`}
              >
                {done ? <Check className="h-3 w-3" /> : i + 1}
              </span>
              <span className={active ? "text-foreground font-medium" : "text-muted-foreground"}>{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- STEP 1: GOAL ---------- */
function StepGoal({
  form,
  setForm,
  onAdvance,
}: {
  form: Form;
  setForm: (f: Form) => void;
  onAdvance: () => void;
}) {
  const [open, setOpen] = useState(false);
  const filtered = ROLE_SUGGESTIONS.filter((r) =>
    r.toLowerCase().includes(form.goal.toLowerCase()),
  ).slice(0, 6);

  return (
    <div>
      <h2 className="font-display text-3xl font-semibold tracking-tight">
        What role are you aiming for?
      </h2>
      <p className="mt-2 text-muted-foreground">
        Be specific. "Engineer" is a vibe; "Backend Engineer" is a target.
      </p>

      <div className="relative mt-8">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          autoFocus
          value={form.goal}
          onChange={(e) => {
            setForm({ ...form, goal: e.target.value });
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          placeholder="e.g. Backend Engineer, Data Analyst, Product Manager"
          className="w-full rounded-2xl border border-border bg-background py-4 pl-11 pr-4 text-base outline-none ring-primary/30 transition-all focus:ring-4"
        />
        {open && form.goal && filtered.length > 0 && (
          <div className="absolute z-10 mt-2 w-full overflow-hidden rounded-2xl border border-border bg-popover shadow-elegant animate-in fade-in slide-in-from-top-1">
            {filtered.map((s) => (
              <button
                key={s}
                onMouseDown={(e) => {
                  e.preventDefault();
                  setForm({ ...form, goal: s });
                  setOpen(false);
                  setTimeout(onAdvance, 250);
                }}
                className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition-colors hover:bg-accent"
              >
                <Search className="h-3.5 w-3.5 text-muted-foreground" />
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {ROLE_SUGGESTIONS.slice(0, 5).map((r) => (
          <button
            key={r}
            onClick={() => setForm({ ...form, goal: r })}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all hover:scale-[1.04] ${
              form.goal === r
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-card text-muted-foreground"
            }`}
          >
            {r}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- STEP 2: BACKGROUND ---------- */
function StepBackground({ form, setForm }: { form: Form; setForm: (f: Form) => void }) {
  return (
    <div>
      <h2 className="font-display text-3xl font-semibold tracking-tight">
        Tell us about your background
      </h2>
      <p className="mt-2 text-muted-foreground">Quick fire. We don't keep score.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field label="Degree">
          <Select value={form.degree} onChange={(v) => setForm({ ...form, degree: v })} options={DEGREES} placeholder="Select degree" />
        </Field>
        <Field label="College">
          <input
            value={form.college}
            onChange={(e) => setForm({ ...form, college: e.target.value })}
            placeholder="e.g. NIT Trichy"
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none ring-primary/30 transition-all focus:ring-4"
          />
        </Field>
        <Field label="College Tier">
          <Select value={form.tier} onChange={(v) => setForm({ ...form, tier: v })} options={TIERS} placeholder="Select tier" />
        </Field>
        <Field label="Experience">
          <Select value={form.experience} onChange={(v) => setForm({ ...form, experience: v })} options={EXPERIENCE} placeholder="Select experience" />
        </Field>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}

function Select({
  value,
  onChange,
  options,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder: string;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none ring-primary/30 transition-all focus:ring-4"
    >
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

/* ---------- STEP 3: UPLOAD ---------- */
function StepUpload({ form, setForm }: { form: Form; setForm: (f: Form) => void }) {
  const fileRef = useRef<HTMLInputElement>(null);
  return (
    <div>
      <h2 className="font-display text-3xl font-semibold tracking-tight">
        Show us what you've actually done
      </h2>
      <p className="mt-2 text-muted-foreground">
        We use this to understand your real skill level (not just what you say).
      </p>

      <div className="mt-8 space-y-5">
        <Field label="GitHub link">
          <div className="relative">
            <Github className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={form.github}
              onChange={(e) => setForm({ ...form, github: e.target.value })}
              placeholder="https://github.com/yourname"
              className="w-full rounded-xl border border-border bg-background py-3 pl-11 pr-4 text-sm outline-none ring-primary/30 transition-all focus:ring-4"
            />
          </div>
        </Field>

        <Field label="Resume">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="group flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border bg-background/60 px-4 py-10 text-center transition-all hover:border-primary hover:bg-primary/5"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform group-hover:scale-110">
              <Upload className="h-5 w-5" />
            </span>
            <span className="text-sm font-medium">
              {form.resumeName || "Click to upload resume (PDF)"}
            </span>
            <span className="text-xs text-muted-foreground">Optional · helps a lot though</span>
            <input
              ref={fileRef}
              type="file"
              accept=".pdf,.doc,.docx"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) setForm({ ...form, resumeName: f.name });
              }}
            />
          </button>
        </Field>
      </div>
    </div>
  );
}

/* ---------- STEP 4: SKILLS ---------- */
const FEEDBACK = ["Need to start", "Beginner", "Getting there", "Solid", "Strong"];
const EMOJI = ["😬", "🌱", "🙂", "💪", "🔥"];

function StepSkills({ form, setForm }: { form: Form; setForm: (f: Form) => void }) {
  const skills = Object.entries(form.skills);

  return (
    <div>
      <h2 className="font-display text-3xl font-semibold tracking-tight">
        Rate your skills honestly
      </h2>
      <p className="mt-2 text-muted-foreground">
        No right answers. This helps compare your perception vs reality.
      </p>

      <div className="mt-8 grid gap-4">
        {skills.map(([name, value]) => (
          <div
            key={name}
            className="rounded-2xl border border-border bg-background p-5 transition-all hover:border-primary/40 hover:shadow-soft"
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xl transition-transform duration-300" style={{ transform: `scale(${1 + value * 0.05})` }}>
                  {EMOJI[value]}
                </span>
                <span className="font-display text-base font-semibold">{name}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-muted-foreground">{FEEDBACK[value]}</span>
                <Stars value={value + 1} />
              </div>
            </div>
            <Slider
              value={[value]}
              min={0}
              max={4}
              step={1}
              onValueChange={([v]) =>
                setForm({ ...form, skills: { ...form.skills, [name]: v } })
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function Stars({ value }: { value: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= value ? "text-primary" : "text-muted-foreground/30"}>
          ★
        </span>
      ))}
    </div>
  );
}
