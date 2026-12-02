import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Bookmark, Search, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEdu } from "./store";
import { PageHeading, ResourceGrid, SearchBox, EmptyState } from "./components";
export function SavedPage() {
  const store = useEdu();
  const [search, setSearch] = useState("");
  const [collection, setCollection] = useState("All saved");
  const resources = store.resources.filter(
    (r) =>
      store.actions.saved.includes(r.id) &&
      r.title.toLowerCase().includes(search.toLowerCase()) &&
      (collection === "All saved" ||
        (collection === "Notes" && r.type.includes("Notes")) ||
        (collection === "Past papers" && r.type === "Past Papers") ||
        (collection === "Model papers" && r.type === "Model Papers") ||
        (collection === "Marking schemes" && r.type === "Marking Schemes")),
  );
  return (
    <>
      <PageHeading
        title="Your personal study library."
        description="Good resources, kept close. Pick up right where you left off."
      >
        <span className="demo-pill">
          <Bookmark className="size-3" />
          {store.actions.saved.length} saved resources
        </span>
      </PageHeading>
      <div className="mt-7 max-w-xl">
        <SearchBox
          value={search}
          onChange={setSearch}
          placeholder="Search your saved resources..."
        />
      </div>
      <div className="category-row">
        {["All saved", "Past papers", "Model papers", "Notes", "Marking schemes"].map((c) => (
          <Button
            key={c}
            variant={c === collection ? "default" : "outline"}
            className="category-chip"
            onClick={() => setCollection(c)}
          >
            {c}
          </Button>
        ))}
      </div>
      {resources.length ? (
        <ResourceGrid resources={resources} />
      ) : (
        <EmptyState
          title={
            store.actions.saved.length
              ? "Nothing in this collection yet"
              : "Build your own little library"
          }
          description="Save useful resources and they’ll be waiting for your next study session."
        >
          <Button asChild>
            <Link to="/explore">
              Discover resources <ArrowRight />
            </Link>
          </Button>
        </EmptyState>
      )}
    </>
  );
}
