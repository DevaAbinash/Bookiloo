import { createFileRoute } from "@tanstack/react-router";
import { WelcomePage } from "@/features/edushare/public";
import { pageHead } from "@/features/edushare/data";
export const Route = createFileRoute("/welcome")({
  head: () =>
    pageHead(
      "Your next exam starts here",
      "Bookiloo is a focused educational resource-sharing prototype for Sri Lankan O/L and A/L learners.",
    ),
  component: WelcomePage,
});
