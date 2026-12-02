import { createFileRoute } from "@tanstack/react-router";
import { UploadPage } from "@/features/edushare/upload";
import { pageHead } from "@/features/edushare/data";
export const Route = createFileRoute("/upload")({
  head: () =>
    pageHead(
      "Share a resource",
      "Share an original educational document with the EduShare demo community, saved only in your browser.",
    ),
  component: UploadPage,
});
