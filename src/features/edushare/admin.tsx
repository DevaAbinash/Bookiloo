import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ShieldCheck, Check, X, Trash2, Flag, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEdu } from "./store";
import { PageHeading, Avatar, EmptyState } from "./components";
export function AdminPage() {
  const store = useEdu();
  const [tab, setTab] = useState("Verification queue");
  const [removeId, setRemoveId] = useState("");
  return (
    <>
      <PageHeading
        title="Keep the community learning."
        description="Simulated moderation dashboard. All actions affect this browser’s demo only."
      >
        <span className="demo-pill">
          <ShieldCheck className="size-3" />
          Not secure production administration
        </span>
      </PageHeading>
      <div className="mt-7 grid grid-cols-2 gap-5 md:grid-cols-4">
        {[
          ["Demo users", store.contributors.length],
          ["Resources", store.resources.length],
          [
            "Demo downloads",
            store.resources.reduce((s, r) => s + r.downloads, 0) + store.actions.downloads.length,
          ],
          ["Pending reports", store.reports.filter((r) => r.status === "pending").length],
        ].map(([label, value]) => (
          <div key={label} className="border-b border-border py-4">
            <div className="stat-label">{label}</div>
            <div className="stat-number mt-2">{Number(value ?? 0).toLocaleString()}</div>
          </div>
        ))}
      </div>
      <div className="feed-tabs mt-8">
        {["Verification queue", "Reports", "All resources", "Teacher verification"].map((t) => (
          <Button
            key={t}
            variant="ghost"
            className={`feed-tab ${tab === t ? "selected" : ""} !text-[11px]`}
            onClick={() => setTab(t)}
          >
            {t}
          </Button>
        ))}
      </div>
      {tab === "Reports" ? (
        store.reports.length ? (
          store.reports.map((report) => (
            <div
              key={report.id}
              className="flex flex-wrap items-center justify-between gap-4 border-b border-border py-5"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-bold">
                  <Flag className="size-4 text-destructive" />
                  {store.resources.find((r) => r.id === report.resourceId)?.title ||
                    "Removed resource"}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{report.reason}</p>
                <span className="mt-2 block text-[10px] text-primary">{report.status}</span>
              </div>
              <Button
                variant="outline"
                disabled={report.status === "reviewed"}
                onClick={() => store.reviewReport(report.id)}
              >
                <Check />
                {report.status === "reviewed" ? "Reviewed" : "Review report"}
              </Button>
            </div>
          ))
        ) : (
          <EmptyState title="All clear" description="There are no reports in this local demo." />
        )
      ) : tab === "Teacher verification" ? (
        store.contributors
          .filter((c) => !c.verified)
          .map((c) => (
            <div
              key={c.id}
              className="flex items-center justify-between border-b border-border py-5"
            >
              <div className="contributor-row !mb-0">
                <Avatar person={c} />
                <div>
                  <div className="name">{c.name}</div>
                  <div className="detail">Simulated teacher identity review</div>
                </div>
              </div>
              <Button
                variant="outline"
                className="text-xs"
                onClick={() => store.verifyTeacher(c.id)}
              >
                <ShieldCheck />
                Verify · +50 pts
              </Button>
            </div>
          ))
      ) : (
        <div>
          {store.resources
            .filter((r) => tab === "All resources" || !r.verified)
            .map((r) => (
              <div
                key={r.id}
                className="flex flex-wrap items-center justify-between gap-3 border-b border-border py-5"
              >
                <div className="min-w-0">
                  <Link to="/resource/$id" params={{ id: r.id }} className="text-xs font-semibold">
                    {r.title}
                  </Link>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    {r.medium} · {r.level} · {r.verified ? "Demo verified" : "Pending review"}
                  </p>
                </div>
                <div className="flex gap-2">
                  {!r.verified && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => store.moderate(r.id, "verify")}
                      >
                        <ShieldCheck />
                        Verify
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => store.moderate(r.id, "approve")}
                      >
                        <Check />
                        Approve
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Reject resource"
                        aria-label={`Reject ${r.title}`}
                        onClick={() => store.moderate(r.id, "reject")}
                      >
                        <X />
                      </Button>
                    </>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    title="Remove resource"
                    aria-label={`Remove ${r.title}`}
                    onClick={() => setRemoveId(r.id)}
                  >
                    <Trash2 className="text-destructive" />
                  </Button>
                  {removeId === r.id && (
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => {
                        store.moderate(r.id, "remove");
                        setRemoveId("");
                      }}
                    >
                      Confirm removal
                    </Button>
                  )}
                </div>
              </div>
            ))}
          {tab === "Verification queue" && store.resources.every((r) => r.verified) && (
            <EmptyState
              title="Queue complete"
              description="Every demo resource has been reviewed."
            />
          )}
        </div>
      )}
      <p className="mt-7 flex gap-2 text-[10px] leading-6 text-muted-foreground">
        <Info className="mt-1 size-3 shrink-0" />
        Demo-only controls are open to every visitor. They do not grant real moderation permissions
        or verify actual identities.
      </p>
    </>
  );
}
