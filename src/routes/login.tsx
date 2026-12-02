import { createFileRoute } from "@tanstack/react-router";
import { AuthPage } from "@/features/edushare/public";
import { pageHead } from "@/features/edushare/data";
export const Route = createFileRoute("/login")({
  head: () =>
    pageHead(
      "Welcome back",
      "Enter Bookiloo instantly as a demo student. No real authentication required.",
    ),
  component: AuthPage,
});
