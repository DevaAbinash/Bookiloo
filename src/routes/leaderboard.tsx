import { createFileRoute } from "@tanstack/react-router";
import { LeaderboardPage } from "@/features/edushare/leaderboard";
import { pageHead } from "@/features/edushare/data";
export const Route = createFileRoute("/leaderboard")({
  head: () =>
    pageHead(
      "Contributor leaderboard",
      "Celebrate fictional demo contributors who help students learn through high-impact educational resources.",
    ),
  component: LeaderboardPage,
});
