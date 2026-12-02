import { createFileRoute } from "@tanstack/react-router";
import { AdminPage } from "@/features/edushare/admin";
import { pageHead } from "@/features/edushare/data";
export const Route = createFileRoute("/admin")({
  head: () =>
    pageHead(
      "Simulated moderation",
      "Demo-only resource verification, report review, and educational community moderation.",
    ),
  component: AdminPage,
});
