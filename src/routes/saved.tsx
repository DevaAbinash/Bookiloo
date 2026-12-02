import { createFileRoute } from "@tanstack/react-router";
import { SavedPage } from "@/features/edushare/library";
import { pageHead } from "@/features/edushare/data";
export const Route = createFileRoute("/saved")({
  head: () =>
    pageHead(
      "Your study library",
      "Keep your favorite papers, notes, and marking guides together in your personal study library.",
    ),
  component: SavedPage,
});
