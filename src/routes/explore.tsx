import { createFileRoute } from "@tanstack/react-router";
import { ExplorePage } from "@/features/edushare/explore";
import { pageHead } from "@/features/edushare/data";
export const Route = createFileRoute("/explore")({
  validateSearch: (search: Record<string, unknown>): { q?: string; subject?: string } => ({
    ...(typeof search["q"] === "string" ? { q: search["q"] } : {}),
    ...(typeof search["subject"] === "string" ? { subject: search["subject"] } : {}),
  }),
  head: () =>
    pageHead(
      "Explore resources",
      "Find study resources by subject, education level, year, medium, and resource type.",
    ),
  component: Page,
});
function Page() {
  const search = Route.useSearch();
  return (
    <ExplorePage
      key={`${search.q || ""}-${search.subject || ""}`}
      initialSearch={search.q || ""}
      initialSubject={search.subject || ""}
    />
  );
}
