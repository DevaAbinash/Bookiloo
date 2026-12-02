import { createFileRoute } from "@tanstack/react-router";
import { AuthPage } from "@/features/edushare/public";
import { pageHead } from "@/features/edushare/data";
export const Route = createFileRoute("/register")({
  head: () =>
    pageHead(
      "Join the learning community",
      "Create a simulated student profile and personalize your local Bookiloo demo experience.",
    ),
  component: Page,
});
function Page() {
  return <AuthPage register />;
}
