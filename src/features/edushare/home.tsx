import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Sparkles,
  SlidersHorizontal,
  GraduationCap,
  Globe,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEdu } from "./store";
import { ResourceGrid, RightSidebar, PageHeading } from "./components";
import { filterResources } from "./data";
export function HomePage() {
  const store = useEdu();
  const [tab, setTab] = useState("For You");
  const [category, setCategory] = useState("All resources");
  const [level, setLevel] = useState("");
  const [medium, setMedium] = useState("");
  let resources = filterResources(store.resources, {
    subject: category === "All resources" ? "" : category,
    level,
    medium,
    verified: tab === "Verified",
    sort: tab === "Trending" ? "Trending" : "Latest",
  });
  if (tab === "For You" && category === "All resources")
    resources = [...resources].sort(
      (a, b) =>
        Number(store.student.subjects.includes(b.subject)) -
        Number(store.student.subjects.includes(a.subject)),
    );
  return (
    <div className="feed-layout">
      <div className="min-w-0">
        <PageHeading
          title={`Hey ${store.student.name.split(" ")[0]}, let’s learn something. 👋`}
          description="A little discovery today. A little more confidence tomorrow."
        />
        <section className="study-banner">
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-[9px] font-bold uppercase">
              <Sparkles className="size-3" />
              Your next breakthrough awaits
            </div>
            <h2>
              Good resources.
              <br />
              Great possibilities.
            </h2>
            <p>
              Find the notes, papers, and guidance
              <br />
              to make your next study session count.
            </p>
            <Button asChild variant="link" className="mt-2 h-7 px-0 text-[11px] font-bold">
              <Link to="/explore">
                Explore resources <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="study-emblem" aria-hidden="true">
            <BookOpen />
            <Sparkles className="emblem-star" />
          </div>
        </section>
        <div className="category-row">
          {["All resources", "Combined Mathematics", "Physics", "Chemistry", "Biology", "ICT"].map(
            (c) => (
              <Button
                key={c}
                variant={category === c ? "default" : "outline"}
                className="category-chip"
                onClick={() => setCategory(c)}
              >
                {c === "All resources" && <BookOpen className="size-3" />}
                {c === "Combined Mathematics" ? "Combined Maths" : c}
              </Button>
            ),
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="section-title">Your daily dose of discovery</h2>
          <div className="flex gap-2">
            <label className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <GraduationCap className="size-3.5" />
              <select
                aria-label="Feed education level"
                className="bg-transparent outline-none"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
              >
                <option value="">All levels</option>
                <option>A/L</option>
                <option>O/L</option>
              </select>
            </label>
            <label className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <Globe className="size-3.5" />
              <select
                aria-label="Feed medium"
                className="bg-transparent outline-none"
                value={medium}
                onChange={(e) => setMedium(e.target.value)}
              >
                <option value="">All mediums</option>
                <option>English</option>
                <option>Tamil</option>
                <option>Sinhala</option>
              </select>
            </label>
            <Button asChild variant="ghost" size="icon" className="h-7 w-7" title="All filters">
              <Link to="/explore">
                <SlidersHorizontal className="size-3.5" />
              </Link>
            </Button>
          </div>
        </div>
        <div className="feed-tabs mt-5">
          {["For You", "Latest", "Trending", "Verified"].map((t) => (
            <Button
              key={t}
              variant="ghost"
              className={`feed-tab ${tab === t ? "selected" : ""}`}
              onClick={() => setTab(t)}
            >
              {t === "For You" && <Sparkles className="size-3.5" />}
              {t}
            </Button>
          ))}
        </div>
        <ResourceGrid resources={resources} />
        <div className="mt-7 flex items-center justify-between text-[10px] text-muted-foreground">
          <span>All resources and activity are demonstration data.</span>
          <Link to="/explore" className="flex items-center gap-1 text-primary">
            Keep exploring <ArrowRight className="size-3" />
          </Link>
        </div>
      </div>
      <RightSidebar />
    </div>
  );
}
