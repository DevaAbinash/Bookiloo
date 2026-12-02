import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Download,
  Bookmark,
  ThumbsUp,
  Share2,
  Flag,
  BadgeCheck,
  Eye,
  FileText,
  ExternalLink,
  Info,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useEdu, readFile } from "./store";
import { Avatar, ResourceGrid, EmptyState, ReportDialog } from "./components";
export function ResourceDetails({ id }: { id: string }) {
  const store = useEdu();
  const r = store.resources.find((r) => r.id === id);
  const person = store.contributors.find((c) => c.id === r?.contributorId);
  const [fileUrl, setFileUrl] = useState("");
  const [isImage, setIsImage] = useState(false);
  const [fileError, setFileError] = useState("");
  const [reportOpen, setReportOpen] = useState(false);
  useEffect(() => {
    if (!r || !store.ready) return;
    store.view(r.id);
    let url = "";
    let cancelled = false;
    setFileError("");
    setIsImage(false);
    if (r.localFile) {
      readFile(r.localFile)
        .then((blob) => {
          if (cancelled) return;
          if (!blob) {
            setFileError("This local file is no longer available. Please upload it again.");
            return;
          }
          url = URL.createObjectURL(blob);
          setFileUrl(url);
          setIsImage(blob.type.startsWith("image/"));
        })
        .catch(() => setFileError("Your browser could not open this local file."));
    } else setFileUrl(`/demo/${r.id}.pdf`);
    return () => {
      cancelled = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [r?.id, store.ready]);
  if (!r || !person)
    return (
      <EmptyState
        title="Resource unavailable"
        description="This resource may have been removed in the demo moderation panel."
      >
        <Button asChild>
          <Link to="/explore">Back to resources</Link>
        </Button>
      </EmptyState>
    );
  async function share() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/resource/${id}`);
      toast.success(
        r?.localFile
          ? "Local-only resource link copied. The file is available in this browser only."
          : "Resource link copied",
      );
    } catch {
      toast.error("Could not copy the link. You can copy this page’s address instead.");
    }
  }
  return (
    <>
      <Link to="/explore" className="flex items-center gap-2 text-xs text-muted-foreground">
        <ArrowLeft className="size-4" />
        Back to discovery
      </Link>
      <div className="details-grid">
        <div>
          <div className="preview-frame">
            <div className="preview-toolbar">
              <span className="flex items-center gap-2">
                <FileText className="size-4 text-primary" />
                {r.localFile ? "Local document" : "Sample study document"}
              </span>
              {fileUrl && (
                <Button asChild variant="ghost" size="icon" title="Open document in a new tab">
                  <a href={fileUrl} target="_blank" rel="noreferrer">
                    <ExternalLink />
                  </a>
                </Button>
              )}
            </div>
            {fileError ? (
              <EmptyState title="Preview unavailable" description={fileError} />
            ) : fileUrl ? (
              isImage ? (
                <img src={fileUrl} alt={r.title} />
              ) : (
                <iframe
                  title={`Document preview: ${r.title}`}
                  src={`${fileUrl}#toolbar=0&navpanes=0`}
                />
              )
            ) : (
              <div className="h-[480px] animate-pulse bg-muted" />
            )}
          </div>
          <p className="mt-3 flex items-start gap-2 text-[10px] leading-5 text-muted-foreground">
            <Info className="mt-1 size-3 shrink-0" />
            {r.localFile
              ? "Your uploaded file is saved only in this browser."
              : "Original demonstration document. Not an authentic official examination paper. Cover page count represents mock resource metadata."}
          </p>
        </div>
        <div>
          <div className="flex flex-wrap gap-2">
            <span className={`subject-label tone-${r.color} text-xs`}>{r.subject}</span>
            {r.verified && (
              <span className="flex items-center gap-1 text-xs text-success">
                <BadgeCheck className="size-4" />
                Demo verified
              </span>
            )}
          </div>
          <h1 className="mt-4 text-[28px] font-bold leading-[1.45]">{r.title}</h1>
          <p className="mt-4 text-xs leading-7 text-muted-foreground">{r.description}</p>
          <div className="my-6 grid grid-cols-2 gap-5 border-y border-border py-5">
            {[
              ["Education level", r.level],
              ["Medium", r.medium],
              ["Resource type", r.type],
              ["Year", r.year],
              ["Academic stream", r.stream],
              ["Source", r.source || "Original demo material"],
            ].map(([k, v]) => (
              <div key={k}>
                <div className="text-[10px] text-muted-foreground">{k}</div>
                <div className="mt-1.5 text-xs font-semibold">{v}</div>
              </div>
            ))}
          </div>
          <Link to="/contributor/$id" params={{ id: person.id }} className="contributor-row">
            <Avatar person={person} />
            <span>
              <span className="name block">{person.name}</span>
              <span className="detail block">View contributor profile →</span>
            </span>
          </Link>
          <div className="my-6 flex gap-6 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Eye className="size-4" />
              {r.views + Number(store.actions.views.includes(id))} views
            </span>
            <span className="flex items-center gap-1.5">
              <Download className="size-4" />
              {r.downloads + Number(store.actions.downloads.includes(id))} downloads
            </span>
          </div>
          <Button className="h-11 w-full" onClick={() => store.download(r)}>
            <Download />
            Download {r.localFile ? "document" : "sample PDF"}
          </Button>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Button
              variant={store.actions.saved.includes(id) ? "secondary" : "outline"}
              onClick={() => store.save(id)}
            >
              <Bookmark fill={store.actions.saved.includes(id) ? "currentColor" : "none"} />
              {store.actions.saved.includes(id) ? "Saved" : "Save resource"}
            </Button>
            <Button
              variant={store.actions.helpful.includes(id) ? "secondary" : "outline"}
              onClick={() => store.vote(id)}
            >
              <ThumbsUp />
              {store.actions.helpful.includes(id) ? "Helpful ✓" : "Helpful"} ·{" "}
              {r.helpful + Number(store.actions.helpful.includes(id))}
            </Button>
          </div>
          <div className="mt-4 flex justify-between">
            <Button variant="ghost" onClick={share} className="text-xs">
              <Share2 />
              Share link
            </Button>
            <Button
              variant="ghost"
              onClick={() => setReportOpen(true)}
              className="text-xs text-muted-foreground"
            >
              <Flag />
              Report
            </Button>
          </div>
        </div>
      </div>
      <section className="mt-10">
        <h2 className="section-title mb-5">Keep your curiosity going</h2>
        <ResourceGrid
          resources={store.resources
            .filter(
              (other) =>
                other.id !== id && (other.subject === r.subject || other.stream === r.stream),
            )
            .slice(0, 4)}
        />
      </section>
      <ReportDialog resource={r} open={reportOpen} onOpenChange={setReportOpen} />
    </>
  );
}
