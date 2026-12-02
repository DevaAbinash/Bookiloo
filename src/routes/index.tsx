import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/features/edushare/home";
import { pageHead } from "@/features/edushare/data";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Your study space",
      "Discover personalized O/L and A/L study resources in the EduShare demo community.",
    ),
  component: HomePage,
});
