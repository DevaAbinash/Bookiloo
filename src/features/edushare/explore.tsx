import { useState } from "react";
import { Search, SlidersHorizontal, X, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEdu } from "./store";
import { PageHeading, ResourceGrid, SearchBox } from "./components";
import { filterResources, subjects, streams, resourceTypes } from "./data";
export function ExplorePage({
  initialSearch = "",
  initialSubject = "",
}: {
  initialSearch?: string;
  initialSubject?: string;
}) {
  const store = useEdu();
  const [search, setSearch] = useState(initialSearch);
  const [level, setLevel] = useState("");
  const [stream, setStream] = useState("");
  const [subject, setSubject] = useState(initialSubject);
  const [medium, setMedium] = useState("");
  const [year, setYear] = useState("");
  const [type, setType] = useState("");
  const [verified, setVerified] = useState(false);
  const [sort, setSort] = useState("Latest");
  const [filtersOpen, setFiltersOpen] = useState(true);
  const resources = filterResources(store.resources, {
    search,
    level,
    stream,
    subject,
    medium,
    year,
    type,
    verified,
    sort,
  });
  const reset = () => {
    setSearch("");
    setLevel("");
    setStream("");
    setSubject("");
    setMedium("");
    setYear("");
    setType("");
    setVerified(false);
    setSort("Latest");
  };
  return (
    <>
      <PageHeading
        title="Find your next breakthrough."
        description="The right resources, for the way you learn."
      >
        <span className="demo-pill">Demo resource library</span>
      </PageHeading>
      <div className="mt-7 flex gap-3">
        <SearchBox
          value={search}
          onChange={setSearch}
          placeholder="Search by title, subject, or keyword..."
        />
        <Button variant="outline" onClick={() => setFiltersOpen(!filtersOpen)}>
          <SlidersHorizontal />
          Filters
        </Button>
      </div>
      {filtersOpen && (
        <section className="mt-5 border-b border-border pb-6">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-7">
            {[
              { label: "Education level", value: level, set: setLevel, options: ["A/L", "O/L"] },
              { label: "Academic stream", value: stream, set: setStream, options: streams },
              { label: "Subject", value: subject, set: setSubject, options: subjects },
              {
                label: "Year",
                value: year,
                set: setYear,
                options: ["2027", "2026", "2025", "2024", "2023"],
              },
              {
                label: "Medium",
                value: medium,
                set: setMedium,
                options: ["English", "Tamil", "Sinhala"],
              },
              { label: "Resource type", value: type, set: setType, options: resourceTypes },
            ].map((f) => (
              <label key={f.label} className="field">
                {f.label}
                <select
                  aria-label={f.label}
                  value={f.value}
                  onChange={(e) => f.set(e.target.value)}
                >
                  <option value="">
                    All{" "}
                    {f.label.toLowerCase() === "medium"
                      ? "mediums"
                      : f.label.toLowerCase() === "subject"
                        ? "subjects"
                        : "options"}
                  </option>
                  {f.options.map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
            ))}
            <div className="flex flex-col justify-end">
              <Button variant="ghost" onClick={reset} className="h-10 text-xs">
                <RotateCcw />
                Reset filters
              </Button>
            </div>
          </div>
          <label className="mt-5 flex items-center gap-2 text-xs">
            <input
              className="accent-primary"
              type="checkbox"
              checked={verified}
              onChange={(e) => setVerified(e.target.checked)}
            />
            Verified resources only
          </label>
        </section>
      )}
      <div className="my-6 flex items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">
          <strong className="text-foreground">{resources.length}</strong> resources found
          {subject && ` for ${subject}`}
          {medium && ` · ${medium} medium`}
        </p>
        <label className="flex items-center gap-2 text-[11px] text-muted-foreground">
          Sort by
          <select
            className="select-control !w-auto !py-2"
            aria-label="Sort resources"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            {["Latest", "Most downloaded", "Most helpful", "Trending"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      </div>
      <ResourceGrid resources={resources} />
    </>
  );
}
