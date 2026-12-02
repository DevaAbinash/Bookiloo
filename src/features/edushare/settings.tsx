import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Moon, Sun, ShieldCheck, RotateCcw, ArrowRight, Monitor, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { useEdu } from "./store";
import { PageHeading } from "./components";
import { streams, subjects } from "./data";
export function SettingsPage() {
  const store = useEdu();
  const [resetOpen, setResetOpen] = useState(false);
  return (
    <>
      <PageHeading
        title="A space that feels like you."
        description="Fine-tune your learning preferences and demo experience."
      />
      <div className="mt-8 max-w-3xl">
        <section className="border-b border-border pb-7">
          <h2 className="section-title">Appearance</h2>
          <div className="mt-5 flex items-center justify-between">
            <div>
              <h3 className="text-xs font-semibold">Color theme</h3>
              <p className="mt-2 text-[11px] text-muted-foreground">
                A comfortable view for every study session.
              </p>
            </div>
            <Button variant="outline" onClick={store.toggleTheme}>
              {store.dark ? <Sun /> : <Moon />}
              {store.dark ? "Switch to light" : "Switch to dark"}
            </Button>
          </div>
        </section>
        <section className="border-b border-border py-7">
          <h2 className="section-title">Learning preferences</h2>
          <div className="form-grid mt-5">
            {[
              { label: "Education level", key: "level" as const, values: ["A/L", "O/L"] },
              {
                label: "Preferred medium",
                key: "medium" as const,
                values: ["English", "Tamil", "Sinhala"],
              },
              { label: "Academic stream", key: "stream" as const, values: streams },
              {
                label: "Examination year",
                key: "year" as const,
                values: ["2027", "2026", "2025", "2028"],
              },
            ].map((f) => (
              <label key={f.key} className="field">
                {f.label}
                <select
                  value={store.student[f.key]}
                  onChange={(e) => {
                    store.updateStudent({ ...store.student, [f.key]: e.target.value });
                    toast.success("Learning preference updated");
                  }}
                >
                  {f.values.map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          <h3 className="mt-5 text-xs font-semibold">Interested subjects</h3>
          <div className="category-row">
            {subjects.map((s) => (
              <Button
                key={s}
                variant={store.student.subjects.includes(s) ? "secondary" : "outline"}
                className="category-chip"
                onClick={() =>
                  store.updateStudent({
                    ...store.student,
                    subjects: store.student.subjects.includes(s)
                      ? store.student.subjects.filter((x) => x !== s)
                      : [...store.student.subjects, s],
                  })
                }
              >
                {s}
              </Button>
            ))}
          </div>
          <Button asChild variant="link" className="px-0 text-xs">
            <Link to="/onboarding">
              Revisit student onboarding <ArrowRight />
            </Link>
          </Button>
        </section>
        <section className="border-b border-border py-7">
          <h2 className="section-title">Prototype tools</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild variant="outline">
              <Link to="/admin">
                <ShieldCheck />
                Simulated moderation
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/welcome">
                <BookOpen />
                Public welcome page
              </Link>
            </Button>
            <Button variant="outline" onClick={() => setResetOpen(true)}>
              <RotateCcw />
              Reset demo data
            </Button>
          </div>
          <p className="mt-4 text-[11px] leading-6 text-muted-foreground">
            No real authentication or cloud storage. Your preferences, interactions, and uploads are
            stored in this browser. Clearing browser data will remove them.
          </p>
        </section>
      </div>
      <Dialog open={resetOpen} onOpenChange={setResetOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Start a fresh demo?</DialogTitle>
            <DialogDescription>
              This removes your local saves, votes, profile changes, uploaded files, and moderation
              actions. Sample resources will be restored.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setResetOpen(false)}>
              Keep my data
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                store.reset();
                setResetOpen(false);
              }}
            >
              Reset demo
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
