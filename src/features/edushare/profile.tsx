import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  BadgeCheck,
  Pencil,
  Trophy,
  Award,
  FileText,
  Clock,
  Download,
  Bookmark,
  ThumbsUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { useEdu } from "./store";
import { Avatar, ResourceGrid, EmptyState } from "./components";
import { streams } from "./data";
export function ProfilePage({ id = "c10" }: { id?: string }) {
  const store = useEdu();
  const person = store.contributors.find((c) => c.id === id);
  const [tab, setTab] = useState("Uploaded resources");
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(store.student.name);
  const [bio, setBio] = useState(store.student.bio);
  const [stream, setStream] = useState(store.student.stream);
  if (!person)
    return (
      <EmptyState
        title="Contributor not found"
        description="Explore our demo community to meet the contributors."
      />
    );
  const resources = store.resources.filter((r) => r.contributorId === id);
  const ranking =
    [...store.contributors]
      .sort((a, b) => store.points(b.id) - store.points(a.id))
      .findIndex((c) => c.id === id) + 1;
  const downloads = resources.reduce(
    (sum, r) => sum + r.downloads + Number(store.actions.downloads.includes(r.id)),
    0,
  );
  const helpful = resources.reduce(
    (sum, r) => sum + r.helpful + Number(store.actions.helpful.includes(r.id)),
    0,
  );
  const reach = resources.reduce(
    (sum, r) => sum + r.views + Number(store.actions.views.includes(r.id)),
    0,
  );
  return (
    <>
      <div className="profile-cover">
        <BookOpen />
        <span className="absolute bottom-4 right-5 text-[10px] font-semibold text-banner-foreground">
          Share. Discover. Download. Study.
        </span>
      </div>
      <section className="profile-info">
        <div className="flex items-end justify-between">
          <Avatar person={person} size="large" />
          {id === "c10" && (
            <Button variant="outline" onClick={() => setEditing(true)}>
              <Pencil />
              Edit profile
            </Button>
          )}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold">{person.name}</h1>
          {person.verified && <BadgeCheck className="size-5 text-success" />}
          <span className="demo-pill">Fictional demo profile</span>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          @{person.handle} · {person.stream}
          {id === "c10" ? ` · ${store.student.level} ${store.student.year}` : ""}
        </p>
        <p className="mt-4 max-w-2xl text-xs leading-7">{person.bio}</p>
        <Link
          to="/leaderboard"
          className="mt-3 inline-flex items-center gap-2 text-[11px] font-semibold text-primary"
        >
          <Trophy className="size-4" />#{ranking} contributor · {store.points(id).toLocaleString()}{" "}
          points
        </Link>
        <div className="profile-metrics">
          {[
            ["Resources", resources.length],
            ["Total reach", reach.toLocaleString()],
            ["Downloads", downloads.toLocaleString()],
            ["Helpful votes", helpful],
            ["Contributor points", store.points(id).toLocaleString()],
          ].map(([label, value]) => (
            <div key={label}>
              <div className="stat-number">{value}</div>
              <div className="stat-label">{label}</div>
            </div>
          ))}
        </div>
        <div className="feed-tabs">
          {["Uploaded resources", "Achievements", "Activity"].map((t) => (
            <Button
              variant="ghost"
              key={t}
              className={`feed-tab ${tab === t ? "selected" : ""}`}
              onClick={() => setTab(t)}
            >
              {t}
            </Button>
          ))}
        </div>
        {tab === "Uploaded resources" ? (
          resources.length ? (
            <ResourceGrid resources={resources} />
          ) : (
            <EmptyState
              title="Your first share starts here"
              description="Share an original educational document with the demo community."
            >
              <Button asChild>
                <Link to="/upload">Upload resource</Link>
              </Button>
            </EmptyState>
          )
        ) : tab === "Achievements" ? (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {[
              ["Rising Contributor", "First 100 reach points", 100],
              ["Paper Champion", "Over 1,000 points", 1000],
              ["Notes Legend", "Over 2,000 points", 2000],
              ["Top Contributor", "Top 3 in the community", ranking <= 3 ? 0 : 10000],
            ].map(([label, description, threshold]) => (
              <div
                key={label}
                className={`rounded-lg border border-border bg-card p-6 text-center ${store.points(id) >= Number(threshold) ? "" : "opacity-45"}`}
              >
                <Award className="mx-auto size-10 text-primary" />
                <h3 className="mt-4 text-xs font-bold">{label}</h3>
                <p className="mt-2 text-[10px] text-muted-foreground">{description}</p>
                <span className="mt-3 block text-[10px] text-success">
                  {store.points(id) >= Number(threshold)
                    ? "Demo achievement earned"
                    : "Keep making an impact"}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div>
            {id === "c10" &&
              [
                ...store.actions.saved.map((resourceId) => ({
                  resourceId,
                  label: "Saved a resource",
                  icon: Bookmark,
                })),
                ...store.actions.downloads.map((resourceId) => ({
                  resourceId,
                  label: "Downloaded a resource",
                  icon: Download,
                })),
                ...store.actions.helpful.map((resourceId) => ({
                  resourceId,
                  label: "Marked a resource helpful",
                  icon: ThumbsUp,
                })),
              ].map((a, i) => (
                <div
                  key={`${a.resourceId}-${i}`}
                  className="flex items-center gap-3 border-b border-border py-4"
                >
                  <a.icon className="size-4 text-primary" />
                  <div>
                    <p className="text-xs font-semibold">{a.label}</p>
                    <Link
                      to="/resource/$id"
                      params={{ id: a.resourceId }}
                      className="mt-1 block text-[10px] text-muted-foreground"
                    >
                      {store.resources.find((r) => r.id === a.resourceId)?.title ||
                        "Removed resource"}
                    </Link>
                  </div>
                </div>
              ))}
            {resources.map((r) => (
              <div key={r.id} className="flex items-center gap-3 border-b border-border py-4">
                <FileText className="size-4 text-primary" />
                <div>
                  <p className="text-xs font-semibold">Shared {r.title}</p>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    {r.localFile ? "Local demo upload" : `Demo activity · ${r.created}`}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
      <Dialog open={editing} onOpenChange={setEditing}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Make it your own</DialogTitle>
            <DialogDescription>
              Your profile changes are saved only in this browser.
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              store.updateStudent({ ...store.student, name: name.trim(), bio, stream });
              setEditing(false);
              toast.success("Profile updated");
            }}
            className="space-y-4"
          >
            <label className="field">
              Display name
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={70}
              />
            </label>
            <label className="field">
              Academic stream
              <select value={stream} onChange={(e) => setStream(e.target.value)}>
                {streams.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label className="field">
              Bio
              <textarea value={bio} onChange={(e) => setBio(e.target.value)} maxLength={500} />
            </label>
            <Button type="submit" className="w-full">
              Save changes
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
