import { createFileRoute } from "@tanstack/react-router";
import { ResourceDetails } from "@/features/edushare/details";
import { initialResources, pageHead } from "@/features/edushare/data";
export const Route = createFileRoute("/resource/$id")({
  head: ({ params }) =>
    pageHead(
      initialResources.find((r) => r.id === params.id)?.title || "Educational resource",
      "Preview, save, and download an educational document in the Bookiloo prototype.",
    ),
  component: Page,
});
function Page() {
  const { id } = Route.useParams();
  return <ResourceDetails key={id} id={id} />;
}
