import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Upload,
  Bookmark,
  Download,
  Check,
  GraduationCap,
  Eye,
  EyeOff,
  Sparkles,
  ShieldCheck,
  Globe,
  ChevronLeft,
  Heart,
  Trophy,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Brand, ResourceGrid, Avatar } from "./components";
import { useEdu } from "./store";
import { subjects, streams } from "./data";
export function WelcomePage() {
  const store = useEdu();
  return (
    <>
      <header className="public-nav">
        <Brand />
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" className="hidden sm:inline-flex">
            <Link to="/login">Log in</Link>
          </Button>
          <Button asChild>
            <Link to="/">
              Try Demo <ArrowRight />
            </Link>
          </Button>
        </div>
      </header>
      <section className="landing-hero">
        <span className="demo-pill">
          <Sparkles className="size-3 text-primary" />
          The Bookiloo prototype · Made for curious minds
        </span>
        <h1>
          Your next exam
          <br />
          starts here<span className="text-primary">.</span>
        </h1>
        <p>
          Discover study resources shared by students and educators. Find past papers, model papers,
          marking schemes, and revision notes in one organized platform.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link to="/explore">
              Explore Resources <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/register">Join Bookiloo</Link>
          </Button>
        </div>
        <div className="mt-7 flex flex-wrap justify-center gap-5 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <Check className="size-3 text-success" />
            O/L & A/L resources
          </span>
          <span className="flex items-center gap-1">
            <Check className="size-3 text-success" />
            English, Tamil & Sinhala
          </span>
          <span className="flex items-center gap-1">
            <Check className="size-3 text-success" />A focused learning community
          </span>
        </div>
        <div className="landing-preview">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold">Your daily dose of discovery</h2>
              <p className="mt-1 text-[10px] text-muted-foreground">
                A glimpse into your next study space.
              </p>
            </div>
            <span className="demo-pill">Sample content</span>
          </div>
          <ResourceGrid resources={store.resources.slice(0, 3)} />
        </div>
      </section>
      <section className="public-section">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold text-primary">Share. Discover. Download. Study.</p>
            <h2>A better way to learn, together.</h2>
          </div>
          <Link to="/" className="mb-6 flex items-center gap-2 text-xs text-primary">
            Enter the demo <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid gap-7 md:grid-cols-3">
          {[
            [
              BookOpen,
              "Find your focus",
              "Browse by subject, level, medium, and the resources you need.",
            ],
            [Bookmark, "Make it yours", "Save the useful ones in your own personal study library."],
            [
              Upload,
              "Pass it forward",
              "Share your original notes and make another student’s day.",
            ],
          ].map(([Icon, title, description]) => {
            const I = Icon as typeof BookOpen;
            return (
              <div key={String(title)} className="border-t border-border pt-6">
                <I className="size-7 text-primary" />
                <h3 className="mt-4 text-base font-bold">{String(title)}</h3>
                <p className="mt-3 text-xs leading-7 text-muted-foreground">
                  {String(description)}
                </p>
              </div>
            );
          })}
        </div>
      </section>
      <section className="border-y border-border bg-card py-12">
        <div className="public-section !my-0">
          <h2>A resource for every kind of study session.</h2>
          <div className="flex flex-wrap gap-3">
            {[
              "Past Papers",
              "Model Papers",
              "Revision Notes",
              "Marking Schemes",
              "Short Notes",
            ].map((type) => (
              <Button key={type} variant="outline" asChild>
                <Link to="/explore">
                  <FileIcon type={type} />
                  {type}
                </Link>
              </Button>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-8 text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <Globe className="size-4 text-success" />
              Three language mediums
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-success" />
              Respect for original creators
            </span>
            <span className="flex items-center gap-2">
              <Heart className="size-4 text-success" />
              Learning without distractions
            </span>
          </div>
        </div>
      </section>
      <section className="public-section">
        <h2>Meet the people behind the possibilities.</h2>
        <p className="-mt-3 mb-7 text-xs text-muted-foreground">
          Fictional contributors. Real inspiration for a better educational community.
        </p>
        <div className="grid gap-6 sm:grid-cols-3">
          {store.contributors.slice(0, 3).map((c) => (
            <Link
              to="/contributor/$id"
              params={{ id: c.id }}
              key={c.id}
              className="flex items-center gap-4 border-t border-border pt-6"
            >
              <Avatar person={c} />
              <div>
                <div className="text-sm font-bold">{c.name}</div>
                <div className="mt-1 text-[10px] text-muted-foreground">{c.stream}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="bg-banner px-6 py-12 text-center">
        <h2 className="text-3xl font-bold text-banner-foreground">
          Your next breakthrough is a click away.
        </h2>
        <p className="mt-3 text-xs text-muted-foreground">
          No account required. Explore the complete Bookiloo demo.
        </p>
        <Button asChild className="mt-6">
          <Link to="/">
            Try Demo <ArrowRight />
          </Link>
        </Button>
      </section>
      <footer className="public-nav flex-wrap gap-4">
        <Brand />
        <p className="text-[10px] leading-6 text-muted-foreground">
          © 2026 Bookiloo · Educational prototype
          <br />
          All resources, people, and statistics are fictional demo content.
        </p>
        <div className="flex gap-4 text-xs">
          <Link to="/explore">Explore</Link>
          <Link to="/leaderboard">Leaderboard</Link>
          <Link to="/admin">Demo moderation</Link>
        </div>
      </footer>
    </>
  );
}
function FileIcon({ type }: { type: string }) {
  return type.includes("Notes") ? <BookOpen /> : <Download />;
}
export function AuthPage({ register = false }: { register?: boolean }) {
  const store = useEdu();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  return (
    <div className="auth-layout">
      <section className="auth-story">
        <Brand />
        <div>
          <span className="text-xs font-bold text-primary">LESS SEARCHING. MORE LEARNING.</span>
          <h1 className="mt-4">
            Good things happen
            <br />
            when knowledge
            <br />
            is shared.
          </h1>
          <p>
            A focused learning community for Sri Lankan students. Your next favorite resource is
            waiting to be discovered.
          </p>
          <div className="mt-8 flex items-center gap-3">
            <GraduationCap className="size-8 text-primary" />
            <span className="text-xs leading-6 text-banner-foreground">
              O/L & A/L · English, Tamil & Sinhala
              <br />
              Share. Discover. Download. Study.
            </span>
          </div>
        </div>
        <span className="demo-pill self-start">Bookiloo prototype · No real authentication</span>
      </section>
      <section className="auth-form">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (register && name.trim())
              store.updateStudent({ ...store.student, name: name.trim() });
            toast.success(
              register
                ? "Demo profile created — let’s personalize your feed"
                : "Welcome to the demo student account",
            );
            navigate({ to: register ? "/onboarding" : "/" });
          }}
        >
          <div className="mb-8 sm:hidden">
            <Brand />
          </div>
          <Link
            to="/welcome"
            className="mb-6 flex items-center gap-2 text-xs text-muted-foreground"
          >
            <ChevronLeft className="size-4" />
            Back to Bookiloo
          </Link>
          <h1 className="text-3xl font-bold">
            {register ? "Start your next chapter." : "Welcome back, learner."}
          </h1>
          <p className="mb-7 mt-3 text-xs leading-6 text-muted-foreground">
            {register
              ? "Join the demo educational community."
              : "A little progress starts with showing up."}
          </p>
          {register && (
            <label className="field mb-5">
              Display name
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                autoComplete="name"
              />
            </label>
          )}
          <label className="field mb-5">
            Email address
            <input required type="email" placeholder="you@example.com" autoComplete="email" />
          </label>
          <label className="field mb-6">
            Password
            <div className="relative">
              <input
                required
                minLength={6}
                type={showPassword ? "text" : "password"}
                placeholder="At least 6 characters"
                autoComplete={register ? "new-password" : "current-password"}
                className="!pr-11"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </Button>
            </div>
          </label>
          <p className="mb-5 rounded-md bg-accent p-3 text-[10px] leading-6 text-secondary-foreground">
            Authentication is simulated. Do not use a real password. Nothing you enter is sent to a
            server.
          </p>
          <Button type="submit" className="w-full">
            {register ? "Create demo account" : "Log in to demo"}
            <ArrowRight />
          </Button>
          <div className="my-5 flex items-center gap-4 text-[10px] text-muted-foreground">
            <div className="h-px flex-1 bg-border" />
            or skip the form
            <div className="h-px flex-1 bg-border" />
          </div>
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={() => navigate({ to: "/" })}
          >
            <GraduationCap />
            Continue as Demo Student
          </Button>
          <p className="mt-6 text-center text-xs text-muted-foreground">
            {register ? "Already have a demo profile?" : "New to Bookiloo?"}{" "}
            <Link to={register ? "/login" : "/register"} className="font-semibold text-primary">
              {register ? "Log in" : "Create account"}
            </Link>
          </p>
        </form>
      </section>
    </div>
  );
}
export function OnboardingPage() {
  const store = useEdu();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [student, setStudent] = useState(store.student);
  const update = (key: "name" | "level" | "year" | "medium" | "stream", value: string) =>
    setStudent((s) => ({ ...s, [key]: value }));
  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <div className="flex items-center justify-between">
        <Brand />
        <Button asChild variant="ghost">
          <Link to="/">Skip for now</Link>
        </Button>
      </div>
      <div className="mt-12 flex gap-2">
        {[1, 2, 3].map((s) => (
          <span
            key={s}
            className={`h-1.5 flex-1 rounded-full ${s <= step ? "bg-primary" : "bg-border"}`}
          />
        ))}
      </div>
      <p className="mt-7 text-xs font-semibold text-primary">STEP {step} OF 3</p>
      <h1 className="mt-3 text-3xl font-bold">
        {step === 1
          ? "A little about your learning journey."
          : step === 2
            ? "Learn in the language you love."
            : "What sparks your curiosity?"}
      </h1>
      <p className="mt-3 text-xs leading-6 text-muted-foreground">
        Your choices personalize this demo and are saved in this browser.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (step < 3) setStep(step + 1);
          else {
            store.updateStudent(student);
            toast.success("Your study space is ready");
            navigate({ to: "/" });
          }
        }}
        className="mt-8"
      >
        {step === 1 ? (
          <div className="space-y-5">
            <label className="field">
              Display name
              <input
                required
                value={student.name}
                onChange={(e) => update("name", e.target.value)}
              />
            </label>
            <label className="field">
              Education level
              <select value={student.level} onChange={(e) => update("level", e.target.value)}>
                <option>A/L</option>
                <option>O/L</option>
              </select>
            </label>
            <label className="field">
              Grade or examination year
              <input
                required
                value={student.year}
                onChange={(e) => update("year", e.target.value)}
                placeholder="e.g. Grade 11 or 2027"
              />
            </label>
          </div>
        ) : step === 2 ? (
          <div className="space-y-5">
            <label className="field">
              Preferred medium
              <select value={student.medium} onChange={(e) => update("medium", e.target.value)}>
                <option>English</option>
                <option>Tamil</option>
                <option>Sinhala</option>
              </select>
            </label>
            <label className="field">
              Academic stream
              <select value={student.stream} onChange={(e) => update("stream", e.target.value)}>
                {streams.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          </div>
        ) : (
          <div className="flex flex-wrap gap-3">
            {subjects.map((subject) => (
              <Button
                type="button"
                key={subject}
                variant={student.subjects.includes(subject) ? "default" : "outline"}
                onClick={() =>
                  setStudent((s) => ({
                    ...s,
                    subjects: s.subjects.includes(subject)
                      ? s.subjects.filter((x) => x !== subject)
                      : [...s.subjects, subject],
                  }))
                }
              >
                {student.subjects.includes(subject) && <Check />}
                {subject}
              </Button>
            ))}
          </div>
        )}
        <div className="mt-10 flex justify-between">
          <Button
            type="button"
            variant="ghost"
            disabled={step === 1}
            onClick={() => setStep(step - 1)}
          >
            <ChevronLeft />
            Back
          </Button>
          <Button type="submit">
            {step === 3 ? "Make it my study space" : "Continue"}
            <ArrowRight />
          </Button>
        </div>
      </form>
    </div>
  );
}
