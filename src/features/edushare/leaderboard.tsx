import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Trophy, Crown, ArrowRight, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEdu } from "./store";
import { PageHeading, Avatar } from "./components";
export function LeaderboardPage() {
  const store = useEdu();
  const [period, setPeriod] = useState("This month");
  const ranked = [...store.contributors].sort((a, b) => store.points(b.id) - store.points(a.id));
  const score = (id: string) =>
    period === "This month"
      ? Math.floor((store.contributors.find((c) => c.id === id)?.points || 0) * 0.45) +
        (store.points(id) - (store.contributors.find((c) => c.id === id)?.points || 0))
      : store.points(id);
  return (
    <>
      <PageHeading
        title="Big hearts. Bigger impact."
        description="Celebrating the people who make learning a little easier for everyone."
      >
        <span className="demo-pill">Simulated rankings</span>
      </PageHeading>
      <div className="mt-7 flex gap-2">
        {["This month", "All time"].map((p) => (
          <Button
            key={p}
            variant={p === period ? "default" : "outline"}
            onClick={() => setPeriod(p)}
          >
            {p}
          </Button>
        ))}
      </div>
      <div className="podium">
        {[ranked[1], ranked[0], ranked[2]].map(
          (c, i) =>
            c && (
              <Link
                to="/contributor/$id"
                params={{ id: c.id }}
                key={c.id}
                className={`podium-item ${i === 1 ? "first" : ""}`}
              >
                {i === 1 ? (
                  <Crown className="mx-auto size-6 text-primary" />
                ) : (
                  <Trophy className="mx-auto size-5 text-muted-foreground" />
                )}
                <Avatar person={c} />
                <div className="text-xs font-bold">{c.name}</div>
                <div className="mt-1 text-[10px] text-muted-foreground">{c.stream}</div>
                <div className="mt-4 text-2xl font-extrabold text-primary">
                  {score(c.id).toLocaleString()}
                </div>
                <div className="mt-1 text-[10px] text-muted-foreground">
                  impact points · #{i === 0 ? 2 : i === 1 ? 1 : 3}
                </div>
              </Link>
            ),
        )}
      </div>
      <h2 className="section-title mb-4">The community’s top contributors</h2>
      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="ranking-row header">
          <span>Rank</span>
          <span>Contributor</span>
          <span className="ranking-resources">Resources</span>
          <span className="ranking-downloads">Downloads</span>
          <span>Points</span>
        </div>
        {ranked.map((c, i) => (
          <Link
            key={c.id}
            to="/contributor/$id"
            params={{ id: c.id }}
            className={`ranking-row ${c.id === "c10" ? "me" : ""}`}
          >
            <span className="font-semibold text-muted-foreground">{i + 1}</span>
            <div className="contributor-row !mb-0">
              <Avatar person={c} />
              <div className="min-w-0">
                <span className="name block truncate">
                  {c.name} {c.id === "c10" && <span className="text-primary">(You)</span>}
                </span>
                <span className="detail block truncate">{c.stream}</span>
              </div>
            </div>
            <span className="ranking-resources">
              {c.resources +
                store.resources.filter((r) => r.contributorId === c.id && r.localFile).length}
            </span>
            <span className="ranking-downloads">{c.downloads.toLocaleString()}</span>
            <span className="font-bold text-primary">{score(c.id).toLocaleString()}</span>
          </Link>
        ))}
      </div>
      <section className="mt-8 border-t border-border pt-6">
        <h2 className="text-sm font-bold">Recognition for reach, not volume.</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 text-xs md:grid-cols-3">
          {[
            ["Upload", "0 points"],
            ["Unique download", "+5 points"],
            ["Unique save", "+3 points"],
            ["Helpful vote", "+2 points"],
            ["10 qualified unique views", "+1 point"],
            ["Teacher verification", "+50 points"],
          ].map(([a, b]) => (
            <div key={a} className="flex justify-between gap-2 border-b border-border py-3">
              <span className="text-muted-foreground">{a}</span>
              <span className="font-bold text-primary">{b}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 flex items-start gap-2 text-[10px] leading-6 text-muted-foreground">
          <Info className="mt-1 size-3 shrink-0" />
          Fictional baseline points with your local interactions added. Each action is credited once
          in this browser. This demonstration does not provide production anti-fraud protection.
        </p>
      </section>
    </>
  );
}
