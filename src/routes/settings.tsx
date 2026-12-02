import { createFileRoute } from "@tanstack/react-router";
import { SettingsPage } from "@/features/edushare/settings";
import { pageHead } from "@/features/edushare/data";
export const Route = createFileRoute("/settings")({
  head: () =>
    pageHead(
      "Learning preferences",
      "Personalize your learning preferences, appearance, and browser-local Bookiloo demo.",
    ),
  component: SettingsPage,
});
