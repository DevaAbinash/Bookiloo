import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "@/features/edushare/profile";
import { contributors, pageHead } from "@/features/edushare/data";
export const Route = createFileRoute("/contributor/$id")({
  head: ({ params }) =>
    pageHead(
      contributors.find((c) => c.id === params.id)?.name || "Contributor profile",
      "Meet an Bookiloo demo contributor and explore their educational resources and achievements.",
    ),
  component: Page,
});
function Page() {
  const { id } = Route.useParams();
  return <ProfilePage key={id} id={id} />;
}
