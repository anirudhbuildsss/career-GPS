import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  Mail,
  Search,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Slider } from "@/components/ui/slider";

export const Route = createFileRoute("/onboarding")({
  head: () => ({
    meta: [
      { title: "Onboarding · CareerGPS" },
      {
        name: "description",
        content: "Tell CareerGPS about your goal, background, work, and skills.",
      },
    ],
  }),
  component: Onboarding,
});

const STORAGE_KEY = "careergps-onboarding";

type Category = "Tech" | "Business" | "Creative" | "Operations";

type Form = {
  category: Category | "";
  goal: string;
  degree: string;
  college: string;
  tier: string;
  experience: string;
  github: string;
  resumeName: string;
  skills: Record<string, number>;
};

const CATEGORIES: { key: Category; emoji: string; blurb: string }[] = [
  { key: "Tech", emoji: "💻", blurb: "Engineering, data, AI" },
  { key: "Business", emoji: "📊", blurb: "Product, marketing, sales" },
  { key: "Creative", emoji: "🎨", blurb: "Design, writing, content" },
  { key: "Operations", emoji: "⚙️", blurb: "PM, analyst, support" },
];

const ROLES_BY_CATEGORY: Record<Category, string[]> = {
  Tech: [
    "Backend Engineer",
    "Frontend Engineer",
    "Full Stack Engineer",
    "Data Analyst",
    "Data Scientist",
    "ML Engineer",
    "Mobile Developer",
    "DevOps Engineer",
  ],
  Business: [
    "Product Manager",
    "Marketing Manager",
    "Sales Associate",
    "Business Analyst",
    "Growth Manager",
    "Strategy Consultant",
  ],
  Creative: [
    "UI/UX Designer",
    "Graphic Designer",
    "Product Designer",
    "Content Writer",
    "Video Editor",
    "Brand Designer",
  ],
  Operations: [
    "Operations Analyst",
    "Project Manager",
    "Customer Success",
    "HR Associate",
    "Supply Chain Analyst",
  ],
};

const DEGREES = ["B.Tech / BE", "B.Sc", "B.Com", "BBA", "BCA", "BA", "M.Tech / ME", "M.Sc", "MBA", "Other"];
const TIERS = ["Tier 1", "Tier 2", "Tier 3", "Unknown"];
const EXPERIENCE = [
  "No experience yet",
  "Internship experience",
  "Built projects / freelance work",
];

const DEFAULT_SKILLS = ["Communication", "Problem Solving", "Domain Knowledge", "Teamwork"];

// Skills mapped per role — load only after role is selected
const SKILLS_BY_ROLE: Record<string, string[]> = {
  "Backend Engineer": ["DSA", "APIs", "Databases", "System Design"],
  "Frontend Engineer": ["HTML/CSS", "JavaScript", "React", "UI Fundamentals"],
  "Full Stack Engineer": ["Frontend Basics", "Backend Basics", "Databases", "Deployment"],
  "Data Analyst": ["SQL", "Excel", "Data Visualization", "Statistics"],
  "Data Scientist": ["Python", "Statistics", "Machine Learning", "SQL"],
  "ML Engineer": ["Python", "ML Algorithms", "Deep Learning", "MLOps"],
  "Mobile Developer": ["Mobile Frameworks", "UI Design", "APIs", "App Deployment"],
  "DevOps Engineer": ["Linux", "CI/CD", "Cloud (AWS/GCP)", "Docker/Kubernetes"],

  "Product Manager": ["Product Sense", "User Research", "Analytics", "Communication"],
  "Marketing Manager": ["Brand Strategy", "Content", "SEO/SEM", "Analytics"],
  "Sales Associate": ["Outreach", "Negotiation", "CRM Tools", "Communication"],
  "Business Analyst": ["Excel", "SQL", "Data Visualization", "Requirements Gathering"],
  "Growth Manager": ["Funnel Analysis", "Experimentation", "SEO", "Analytics"],
  "Strategy Consultant": ["Problem Structuring", "Market Research", "Excel", "Storytelling"],

  "UI/UX Designer": ["UI Design", "UX Research", "Figma / Tools", "Portfolio Quality"],
  "Graphic Designer": ["Typography", "Layout", "Adobe Suite", "Portfolio Quality"],
  "Product Designer": ["UI Design", "UX Research", "Prototyping", "Design Systems"],
  "Content Writer": ["Writing Quality", "SEO Basics", "Research", "Editing"],
  "Video Editor": ["Editing Tools", "Storytelling", "Motion Basics", "Portfolio"],
  "Brand Designer": ["Identity Design", "Typography", "Adobe Suite", "Portfolio"],

  "Operations Analyst": ["Excel", "SQL", "Process Mapping", "Communication"],
  "Project Manager": ["Planning", "Stakeholder Mgmt", "Tools (Jira/Asana)", "Communication"],
  "Customer Success": ["Communication", "CRM Tools", "Problem Solving", "Empathy"],
  "HR Associate": ["Communication", "Recruiting Basics", "HR Tools", "Empathy"],
  "Supply Chain Analyst": ["Excel", "SQL", "Logistics Basics", "Process Analysis"],
};

function skillsForRole(role: string): string[] {
  return SKILLS_BY_ROLE[role] ?? DEFAULT_SKILLS;
}

const initialForm: Form = {
  category: "",
  goal: "",
  degree: "",
  college: "",
  tier: "",
  experience: "",
  github: "",
  resumeName: "",
  skills: {},
};

const STEPS = ["Goal", "Background", "Work", "Skills"] as const;

function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Form>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const hydrated = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setForm({ ...initialForm, ...JSON.parse(raw) });
    } catch {}
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
  }, [form]);

  // Load skills when role is selected (and not yet populated for that role)
  useEffect(() => {
    if (!form.goal) return;
    const expected = skillsForRole(form.goal);
    const current = Object.keys(form.skills);
    const sameSet =
      current.length === expected.length &&
      expected.every((s) => current.includes(s));
    if (!sameSet) {
      setForm((f) => ({
        ...f,
        skills: Object.fromEntries(expected.map((s) => [s, f.skills[s] ?? 2])),
      }));
    }
  }, [form.goal]);

  const [analyzeError, setAnalyzeError] = useState("");

  const canNext = useMemo(() => {
    if (step === 0) return form.category !== "" && form.goal.trim().length > 1;
    if (step === 1)
      return (
        form.degree.trim() !== "" &&
        form.college.trim() !== "" &&
        form.tier !== "" &&
        form.experience !== ""
      );
    if (step === 2) return form.resumeName.trim() !== "" && form.github.trim() !== "";
    if (step === 3) return Object.keys(form.skills).length > 0;
    return true;
  }, [step, form]);

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const submit = () => {
    // Prevent empty analysis
    if (!form.goal || Object.keys(form.skills).length === 0) {
      setAnalyzeError("Please complete required fields: role and at least one skill rating.");
      return;
    }
    setAnalyzeError("");
    setShowAuth(true);
  };

  const proceedToAnalysis = () => {
    setSubmitting(true);
    setTimeout(() => navigate({ to: "/analyzing" }), 300);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="relative mx-auto flex max-w-3xl flex-col px-6 pt-24 pb-20">
        <Stepper step={step} />

        <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-10">
          <div key={step} className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            {step === 0 && <StepGoal form={form} setForm={setForm} />}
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
                disabled={submitting || !canNext}
                className="group inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-primary)] px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-elegant transition-all hover:scale-[1.03] hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Analyze My Profile
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            )}
          </div>

          {step === STEPS.length - 1 && analyzeError && (
            <p className="mt-4 text-sm font-medium text-destructive animate-in fade-in slide-in-from-bottom-1 duration-300">
              {analyzeError}
            </p>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Progress is saved automatically · You can come back anytime
        </p>
      </main>

      {showAuth && (
        <AuthModal
          onClose={() => setShowAuth(false)}
          onContinue={proceedToAnalysis}
          loading={submitting}
        />
      )}
    </div>
  );
}

function Stepper({ step }: { step: number }) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between text-xs font-medium">
        <span className="text-muted-foreground">
          Step <span className="text-foreground">{step + 1}</span> of {STEPS.length}
        </span>
        <span className="font-semibold text-primary">{STEPS[step]}</span>
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        {STEPS.map((label, i) => {
          const done = i < step;
          const active = i === step;
          return (
            <div key={label} className="flex flex-1 items-center gap-2 sm:gap-3">
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold transition-all ${
                      done
                        ? "border-success bg-success text-success-foreground"
                        : active
                        ? "border-primary bg-primary text-primary-foreground shadow-glow"
                        : "border-border bg-card text-muted-foreground"
                    }`}
                  >
                    {done ? <Check className="h-3 w-3" /> : i + 1}
                  </span>
                  <span
                    className={`truncate text-xs sm:text-sm transition-colors ${
                      active
                        ? "font-semibold text-foreground"
                        : done
                        ? "font-medium text-foreground/80"
                        : "text-muted-foreground"
                    }`}
                  >
                    {label}
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      done
                        ? "w-full bg-success"
                        : active
                        ? "w-full bg-[image:var(--gradient-primary)]"
                        : "w-0 bg-primary"
                    }`}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- STEP 1: GOAL ---------- */
function StepGoal({ form, setForm }: { form: Form; setForm: (f: Form) => void }) {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const roles = form.category ? ROLES_BY_CATEGORY[form.category] : [];
  const filtered = roles
    .filter((r) => r.toLowerCase().includes(form.goal.toLowerCase()))
    .slice(0, 6);

  const pickCategory = (c: Category) => {
    setForm({ ...form, category: c, goal: "" });
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  return (
    <div>
      <h2 className="font-display text-3xl font-semibold tracking-tight">
        What role are you aiming for?
      </h2>
      <p className="mt-2 text-muted-foreground">
        Pick a field, then a role. Don't overthink it — you can change later.
      </p>

      <div className="mt-8">
        <span className="mb-3 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          1. Pick a field
        </span>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {CATEGORIES.map((c) => {
            const active = form.category === c.key;
            return (
              <button
                key={c.key}
                onClick={() => pickCategory(c.key)}
                className={`group rounded-2xl border p-4 text-left transition-all hover:-translate-y-0.5 ${
                  active
                    ? "border-primary bg-primary/5 shadow-soft"
                    : "border-border bg-background hover:border-primary/40"
                }`}
              >
                <div className="text-2xl">{c.emoji}</div>
                <div className="mt-2 font-display text-sm font-semibold">{c.key}</div>
                <div className="text-[11px] text-muted-foreground">{c.blurb}</div>
              </button>
            );
          })}
        </div>
      </div>

      {form.category && (
        <div className="mt-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <span className="mb-3 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            2. Pick a role
          </span>
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              ref={inputRef}
              value={form.goal}
              onChange={(e) => {
                setForm({ ...form, goal: e.target.value });
                setOpen(true);
              }}
              onFocus={() => setOpen(true)}
              onBlur={() => setTimeout(() => setOpen(false), 150)}
              placeholder={`Search ${form.category.toLowerCase()} roles…`}
              className="w-full rounded-2xl border border-border bg-background py-4 pl-11 pr-4 text-base outline-none ring-primary/30 transition-all focus:ring-4"
            />
            {open && filtered.length > 0 && (
              <div className="absolute z-10 mt-2 w-full overflow-hidden rounded-2xl border border-border bg-popover shadow-elegant animate-in fade-in slide-in-from-top-1">
                {filtered.map((s) => (
                  <button
                    key={s}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      setForm({ ...form, goal: s });
                      setOpen(false);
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
            {roles.slice(0, 6).map((r) => (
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
      )}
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
      <p className="mt-2 text-muted-foreground">
        This helps us understand your starting point.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field label="Degree">
          <Select
            value={form.degree}
            onChange={(v) => setForm({ ...form, degree: v })}
            options={DEGREES}
            placeholder="Select degree"
          />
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
          <Select
            value={form.tier}
            onChange={(v) => setForm({ ...form, tier: v })}
            options={TIERS}
            placeholder="Select tier"
          />
        </Field>
        <Field label="Where are you right now?">
          <Select
            value={form.experience}
            onChange={(v) => setForm({ ...form, experience: v })}
            options={EXPERIENCE}
            placeholder="Select"
          />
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
        Show us your work
      </h2>
      <p className="mt-2 text-muted-foreground">
        Used to evaluate your real skill level.
      </p>

      <div className="mt-8 space-y-5">
        <Field label="Upload Resume / CV">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex w-full items-center justify-between gap-4 rounded-2xl border border-dashed border-border bg-background/60 px-5 py-5 text-left transition-all hover:border-primary hover:bg-primary/5"
          >
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-medium">
                {form.resumeName || "Choose a Resume or CV file"}
              </span>
              <span className="text-xs text-muted-foreground">
                PDF, DOC, or DOCX · either a resume or a CV works
              </span>
            </span>
            <span className="shrink-0 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold">
              Browse
            </span>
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

        <Field label="GitHub / Portfolio link">
          <input
            value={form.github}
            onChange={(e) => setForm({ ...form, github: e.target.value })}
            placeholder="https://github.com/yourname"
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none ring-primary/30 transition-all focus:ring-4"
          />
        </Field>
      </div>
    </div>
  );
}

/* ---------- STEP 4: SKILLS ---------- */
const FEEDBACK = ["Just starting", "Beginner", "Getting there", "Solid", "Strong"];

function StepSkills({ form, setForm }: { form: Form; setForm: (f: Form) => void }) {
  const skills = Object.entries(form.skills);

  return (
    <div>
      <h2 className="font-display text-3xl font-semibold tracking-tight">
        Rate your current level.
      </h2>
      <p className="mt-2 text-muted-foreground">
        We'll compare it with real market expectations for{" "}
        <span className="font-medium text-foreground">{form.goal || "your role"}</span>.
      </p>

      {skills.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-border bg-background/60 p-8 text-center">
          <p className="text-sm font-medium">Pick a role first.</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Skills are tailored to the role you choose in Step 1.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-4">
          {skills.map(([name, value]) => (
            <div
              key={name}
              className="rounded-2xl border border-border bg-background p-5 transition-all hover:border-primary/40 hover:shadow-soft"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-display text-base font-semibold">{name}</span>
                <span className="text-xs font-medium text-muted-foreground">{FEEDBACK[value]}</span>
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
      )}
    </div>
  );
}

/* ---------- AUTH GATE (FULL SCREEN) ---------- */
function AuthModal({
  onClose: _onClose,
  onContinue,
  loading,
}: {
  onClose: () => void;
  onContinue: () => void;
  loading: boolean;
}) {
  // No close, no escape — auth is required to view analysis.
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-background px-6 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-[image:var(--gradient-hero)]" />
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[120px]" />

      <div className="relative w-full max-w-md rounded-3xl border border-border bg-card/90 p-8 text-center shadow-elegant backdrop-blur-xl animate-in zoom-in-95 slide-in-from-bottom-4 duration-500 sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[image:var(--gradient-primary)] text-primary-foreground shadow-glow">
          <Check className="h-6 w-6" />
        </div>

        <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight">
          Create your account to see your analysis
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Your results are ready. Create an account to view and track your progress.
        </p>

        <div className="mt-7 space-y-2.5 text-left">
          <button
            onClick={onContinue}
            disabled={loading}
            className="flex w-full items-center justify-center gap-2.5 rounded-full border border-border bg-background px-4 py-3 text-sm font-semibold transition-all hover:scale-[1.02] hover:bg-accent disabled:opacity-60"
          >
            <GoogleIcon /> Continue with Google
          </button>
          <button
            onClick={onContinue}
            disabled={loading}
            className="flex w-full items-center justify-center gap-2.5 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-elegant disabled:opacity-60"
          >
            <Mail className="h-4 w-4" /> Continue with Email
          </button>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          We use your account to save and sync your roadmap across devices.
        </p>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.5c-.2 1.4-1.7 4.1-5.5 4.1-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.5 14.6 2.5 12 2.5 6.8 2.5 2.6 6.7 2.6 12s4.2 9.5 9.4 9.5c5.4 0 9-3.8 9-9.2 0-.6-.1-1.1-.2-1.6H12z"
      />
    </svg>
  );
}
