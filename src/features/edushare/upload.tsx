import { useRef, useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { UploadCloud, FileText, X, CheckCircle2, Info, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useEdu } from "./store";
import { PageHeading } from "./components";
import { subjects, streams, resourceTypes, type Resource, type Level, type Medium } from "./data";
export function UploadPage() {
  const store = useEdu();
  const navigate = useNavigate();
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [busy, setBusy] = useState(false);
  const [permission, setPermission] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [level, setLevel] = useState<Level>("A/L");
  const [stream, setStream] = useState(store.student.stream);
  const [subject, setSubject] = useState("");
  const [year, setYear] = useState("2025");
  const [medium, setMedium] = useState<Medium>("English");
  const [type, setType] = useState("");
  const [source, setSource] = useState("");
  function choose(f: File | undefined) {
    if (!f) return;
    if (!["application/pdf", "image/png", "image/jpeg", "image/webp"].includes(f.type)) {
      toast.error("Choose a PDF, PNG, JPEG, or WebP document.");
      return;
    }
    setFile(f);
    if (!title) setTitle(f.name.replace(/\.[^.]+$/, ""));
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!file) {
      toast.error("Please select a document first.");
      return;
    }
    if (!permission) {
      toast.error("Please confirm you have permission to share this document.");
      return;
    }
    if (!title.trim() || !description.trim() || !subject || !type || !source.trim()) {
      toast.error("Complete all required resource details.");
      return;
    }
    setBusy(true);
    setProgress(15);
    try {
      const id = `local-${Date.now()}`;
      const resource: Resource = {
        id,
        title,
        description,
        level,
        stream,
        subject,
        year,
        medium,
        type,
        source,
        contributorId: "c10",
        verified: false,
        views: 0,
        downloads: 0,
        helpful: 0,
        pages: 1,
        color: ["lavender", "sky", "mint", "peach"][store.resources.length % 4] || "lavender",
        created: new Date().toISOString(),
        localFile: id,
        fileName: file.name,
      };
      setProgress(55);
      await store.upload(resource, file);
      setProgress(100);
      toast.success("Resource saved locally! It’s now in your feed and profile.");
      navigate({ to: "/resource/$id", params: { id } });
    } catch {
      toast.error("Could not save the document in this browser. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <PageHeading
        title="Share a little. Help a lot."
        description="Your knowledge could make someone’s next study session better."
      />
      <form onSubmit={submit} className="form-section">
        <div className="mb-6 flex items-start gap-3 rounded-md bg-accent p-4 text-[11px] leading-6 text-secondary-foreground">
          <Info className="mt-1 size-4 shrink-0" />
          <p>
            This is a local demo. Your document stays in this browser — nothing is uploaded to a
            cloud server. Only share materials you created or have permission to distribute.
          </p>
        </div>
        <input
          ref={input}
          type="file"
          accept="application/pdf,image/png,image/jpeg,image/webp"
          className="hidden"
          aria-label="Select resource file"
          onChange={(e) => choose(e.target.files?.[0])}
        />
        <div
          className={`upload-drop ${dragging ? "dragging" : ""}`}
          role="button"
          tabIndex={0}
          aria-label="Choose or drop a document"
          onClick={() => input.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") input.current?.click();
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            choose(e.dataTransfer.files[0]);
          }}
        >
          {file ? (
            <>
              <FileText />
              <h3>{file.name}</h3>
              <p>{(file.size / 1024).toFixed(1)} KB · Ready to save locally</p>
              <Button
                type="button"
                variant="link"
                onClick={(e) => {
                  e.stopPropagation();
                  setFile(null);
                }}
              >
                Remove file
              </Button>
            </>
          ) : (
            <>
              <UploadCloud />
              <h3>Drop your document here</h3>
              <p>or click to browse · PDF, PNG, JPEG, WebP</p>
              <span className="mt-4 inline-block text-xs font-bold text-primary">
                Choose a file
              </span>
            </>
          )}
        </div>
        <h2 className="form-section-title">Resource details</h2>
        <div className="form-grid">
          <label className="field col-span-full">
            Resource title *
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. A/L Physics — Mechanics Revision Notes"
            />
          </label>
          <label className="field col-span-full">
            Description *
            <textarea
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What will students learn from this resource?"
            />
          </label>
          <label className="field">
            Education level *
            <select value={level} onChange={(e) => setLevel(e.target.value as Level)}>
              <option>A/L</option>
              <option>O/L</option>
            </select>
          </label>
          <label className="field">
            Academic stream *
            <select value={stream} onChange={(e) => setStream(e.target.value)}>
              {streams.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="field">
            Subject *
            <select required value={subject} onChange={(e) => setSubject(e.target.value)}>
              <option value="">Choose subject</option>
              {subjects.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="field">
            Examination year *
            <input
              required
              type="number"
              min="2000"
              max="2100"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            />
          </label>
          <label className="field">
            Language medium *
            <select value={medium} onChange={(e) => setMedium(e.target.value as Medium)}>
              <option>English</option>
              <option>Tamil</option>
              <option>Sinhala</option>
            </select>
          </label>
          <label className="field">
            Resource type *
            <select required value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">Choose resource type</option>
              {resourceTypes.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="field col-span-full">
            Source attribution *
            <input
              required
              value={source}
              onChange={(e) => setSource(e.target.value)}
              placeholder="e.g. My original notes, or author name and permission"
            />
          </label>
        </div>
        <label className="mt-6 flex items-start gap-3 text-xs leading-6">
          <input
            type="checkbox"
            required
            checked={permission}
            onChange={(e) => setPermission(e.target.checked)}
            className="mt-1 accent-primary"
          />
          I created this resource or have permission to share it.
        </label>
        {busy && (
          <div className="mt-4">
            <progress value={progress} max={100} className="w-full accent-primary" />
            <p className="text-xs text-muted-foreground">Saving to this browser… {progress}%</p>
          </div>
        )}
        <div className="mt-7 flex items-center justify-between border-t border-border pt-6">
          <p className="text-[10px] text-muted-foreground">
            Uploads earn 0 points. Your impact earns the recognition.
          </p>
          <Button disabled={busy} type="submit">
            <Upload />
            {busy ? "Saving locally…" : "Publish demo resource"}
          </Button>
        </div>
      </form>
    </>
  );
}
