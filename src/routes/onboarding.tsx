import { createFileRoute } from "@tanstack/react-router";
import { OnboardingPage } from "@/features/edushare/public";
import { pageHead } from "@/features/edushare/data";
export const Route = createFileRoute("/onboarding")({
  head: () =>
    pageHead(
      "Make learning your own",
      "Choose your education level, medium, stream, and favorite subjects for a personalized study space.",
    ),
  component: OnboardingPage,
});
