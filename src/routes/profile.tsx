import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "@/features/edushare/profile";
import { pageHead } from "@/features/edushare/data";
export const Route = createFileRoute("/profile")({
  head: () =>
    pageHead(
      "Your contributor profile",
      "Your Bookiloo demo profile, uploaded resources, achievements, and learning activity.",
    ),
  component: ProfilePage,
});
