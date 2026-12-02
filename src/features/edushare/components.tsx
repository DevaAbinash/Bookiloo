import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  BookOpen,
  House,
  Compass,
  Upload,
  Bookmark,
  Trophy,
  UserRound,
  Settings,
  Search,
  Plus,
  Sun,
  Moon,
  ChevronDown,
  ArrowUpRight,
  ArrowRight,
  Download,
  Eye,
  BadgeCheck,
  ThumbsUp,
  GraduationCap,
  Sparkles,
  ShieldCheck,
  Leaf,
  FileText,
  MoreHorizontal,
  Flag,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useEdu } from "./store";
import type { Contributor, Resource } from "./data";
export function Brand() {
  return (
    <Link to="/" className="brand">
      <span className="brand-mark">
        <img src="/bookiloo-mark.png" alt="" width={40} height={36} />
      </span>
      <span>
        bookiloo<span className="text-primary">.</span>
      </span>
    </Link>
  );
}
export function Avatar({
  person,
  size = "normal",
}: {
  person: Contributor;
  size?: "normal" | "small" | "large";
}) {
  return (
    <span
      className={`avatar tone-${person.color} ${size === "normal" ? "" : size}`}
      aria-label={person.name}
    >
      {person.initials}
    </span>
  );
}
export function SearchBox({
  value,
  onChange,
  placeholder = "Search papers, notes, subjects...",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="search-box">
      <Search />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
    </div>
  );
}
const nav = [
  { to: "/" as const, label: "Home", icon: House },
  { to: "/explore" as const, label: "Explore", icon: Compass },
  { to: "/upload" as const, label: "Upload Resource", icon: Upload },
  { to: "/saved" as const, label: "Saved Resources", icon: Bookmark },
  { to: "/leaderboard" as const, label: "Leaderboard", icon: Trophy },
  { to: "/profile" as const, label: "My Profile", icon: UserRound },
  { to: "/settings" as const, label: "Settings", icon: Settings },
];
export function AppShell({ children }: { children: ReactNode }) {
  const store = useEdu();
  const location = useLocation();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const person = store.contributors.find((c) => c.id === "c10");
  if (!person) return children;
  const publicPage = ["/welcome", "/login", "/register", "/onboarding"].includes(location.pathname);
  if (publicPage) return <>{children}</>;
  return (
    <>
      <aside className="sidebar">
        <Brand />
        <nav>
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`nav-link ${location.pathname === item.to ? "active" : ""}`}
            >
              <item.icon />
              {item.label}
              {item.to === "/saved" && store.actions.saved.length > 0 && (
                <span className="ml-auto text-[10px]">{store.actions.saved.length}</span>
              )}
            </Link>
          ))}
        </nav>
        <Button asChild className="mt-7 h-10 text-xs">
          <Link to="/upload">
            <Plus />
            Upload a resource
          </Link>
        </Button>
        <div className="mt-auto">
          <div className="mb-5 rounded-lg bg-background p-4">
            <div className="flex items-center gap-2 text-xs font-bold">
              <Leaf className="size-4 text-success" />A little help. A big impact.
            </div>
            <p className="mt-2 text-[10px] leading-5 text-muted-foreground">
              Your notes could be someone’s
              <br />
              next breakthrough.
            </p>
            <Button asChild variant="link" className="mt-1 h-7 px-0 text-[10px]">
              <Link to="/upload">
                Share what you know <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="border-t border-border pt-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-auto w-full justify-start px-1">
                  <Avatar person={person} />
                  <span className="text-left">
                    <span className="block text-[11px] font-bold">
                      {store.student.name.split(" ")[0]} Senanayake
                    </span>
                    <span className="mt-1 block text-[9px] font-normal text-muted-foreground">
                      Demo student account
                    </span>
                  </span>
                  <ChevronDown className="ml-auto size-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem onClick={() => navigate({ to: "/profile" })}>
                  <UserRound />
                  My profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate({ to: "/admin" })}>
                  <ShieldCheck />
                  Demo moderation
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate({ to: "/welcome" })}>
                  <LogOut />
                  Public welcome page
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </aside>
      <div className="app-body">
        <header className="topbar">
          <Link to="/" className="mobile-brand" aria-label="Bookiloo home">
            <img src="/bookiloo-mark.png" alt="" width={28} height={28} />
          </Link>
          <form
            className="w-full max-w-[520px]"
            onSubmit={(e) => {
              e.preventDefault();
              navigate({ to: "/explore", search: { q: search } });
            }}
          >
            <div className="search-box">
              <Search />
              <input
                placeholder="Search papers, notes, subjects..."
                aria-label="Global search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <span className="search-key">Search ↵</span>
            </div>
          </form>
          <div className="flex shrink-0 items-center gap-3">
            <span className="demo-pill desktop-only">
              <span className="size-1.5 rounded-full bg-success" />
              Demo version
            </span>
            <Button
              variant="ghost"
              size="icon"
              aria-label={store.dark ? "Switch to light mode" : "Switch to dark mode"}
              title={store.dark ? "Light mode" : "Dark mode"}
              onClick={store.toggleTheme}
            >
              {store.dark ? <Sun /> : <Moon />}
            </Button>
            <Button asChild size="sm" className="desktop-only text-[11px]">
              <Link to="/upload">
                <Plus />
                Upload
              </Link>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Account menu">
                  <Avatar person={person} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => navigate({ to: "/profile" })}>
                  My profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate({ to: "/settings" })}>
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate({ to: "/admin" })}>
                  Demo moderation
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate({ to: "/welcome" })}>
                  Welcome page
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <main className="page-container">{children}</main>
      </div>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        {nav
          .filter((n) => ["/", "/explore", "/upload", "/saved", "/profile"].includes(n.to))
          .map((n) => (
            <Link key={n.to} to={n.to} className={location.pathname === n.to ? "active" : ""}>
              {n.to === "/upload" ? (
                <span className="upload-nav">
                  <Plus />
                </span>
              ) : (
                <n.icon />
              )}
              <span>
                {n.to === "/saved"
                  ? "Saved"
                  : n.to === "/upload"
                    ? "Upload"
                    : n.to === "/profile"
                      ? "Profile"
                      : n.label}
              </span>
            </Link>
          ))}
      </nav>
    </>
  );
}
export function DocumentCover({
  resource,
  saveButton = true,
}: {
  resource: Resource;
  saveButton?: boolean;
}) {
  const store = useEdu();
  const variant = ["r2", "r4", "r6", "r8"].includes(resource.id);
  return (
    <div className={`cover tone-${resource.color}`}>
      <Link
        to="/resource/$id"
        params={{ id: resource.id }}
        className={`document ${variant ? "alt" : ""}`}
        aria-label={`Preview ${resource.title}`}
      >
        <div className="document-brand">
          BOOKILOO <BookOpen className="size-2" />
        </div>
        <div className="document-level">
          {resource.level} · {resource.medium} Medium
        </div>
        <div className="document-title">{resource.subject}</div>
        <div className="document-type">
          {resource.type.replace(/s$/, "")}
          <br />
          {resource.year}
        </div>
        <div className="document-rule" />
        {resource.subject.includes("Mathematics") ? (
          <div className="document-formula">∫ f(x) dx</div>
        ) : resource.subject === "Physics" ? (
          <div className="document-formula">F = ma</div>
        ) : resource.subject === "Chemistry" ? (
          <div className="document-formula">H₂O + science</div>
        ) : null}
        <div className="document-lines">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="mt-3 text-[5px] font-semibold text-muted-foreground">
          ORIGINAL DEMONSTRATION MATERIAL
        </div>
      </Link>
      <span className="cover-tag">
        <FileText className="size-2.5" />
        {resource.fileName?.split(".").pop()?.toUpperCase() || "PDF"} · {resource.pages} pages
      </span>
      {saveButton && (
        <Button
          variant="ghost"
          size="icon"
          className={`cover-save ${store.actions.saved.includes(resource.id) ? "is-saved" : ""}`}
          onClick={() => store.save(resource.id)}
          aria-label={`${store.actions.saved.includes(resource.id) ? "Unsave" : "Save"} ${resource.title}`}
          title="Save to library"
        >
          <Bookmark fill={store.actions.saved.includes(resource.id) ? "currentColor" : "none"} />
        </Button>
      )}
    </div>
  );
}
export function ReportDialog({
  resource,
  open,
  onOpenChange,
}: {
  resource: Resource;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const store = useEdu();
  const [reason, setReason] = useState("Incorrect or misleading content");
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Report resource</DialogTitle>
          <DialogDescription>
            Reports are stored only in this browser’s demo moderation queue.
          </DialogDescription>
        </DialogHeader>
        <label className="field">
          Reason
          <select value={reason} onChange={(e) => setReason(e.target.value)}>
            <option>Incorrect or misleading content</option>
            <option>Missing source attribution</option>
            <option>Copyright or sharing permission</option>
            <option>Inappropriate content</option>
          </select>
        </label>
        <Button
          onClick={() => {
            store.report(resource.id, reason);
            onOpenChange(false);
          }}
        >
          Submit report
        </Button>
      </DialogContent>
    </Dialog>
  );
}
export function ResourceCard({ resource }: { resource: Resource }) {
  const store = useEdu();
  const [reportOpen, setReportOpen] = useState(false);
  const person = store.contributors.find((c) => c.id === resource.contributorId);
  if (!person) return null;
  return (
    <article className={`resource-card tone-${resource.color}`}>
      <DocumentCover resource={resource} />
      <div className="resource-content">
        <div className="resource-meta">
          <span className="subject-label">
            {resource.subject === "Combined Mathematics" ? "Combined Maths" : resource.subject}
          </span>
          <span>
            {resource.level} · {resource.medium}
          </span>
        </div>
        <Link to="/resource/$id" params={{ id: resource.id }} className="resource-title">
          {resource.title}
        </Link>
        <div className="resource-author">
          <Link to="/contributor/$id" params={{ id: person.id }}>
            <Avatar person={person} size="small" />
          </Link>
          <Link to="/contributor/$id" params={{ id: person.id }} className="truncate">
            {person.name}
          </Link>
          {resource.verified && (
            <BadgeCheck className="verified" aria-label="Verified demo resource" />
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="ml-auto h-5 w-5 p-0"
                aria-label={`Options for ${resource.title}`}
              >
                <MoreHorizontal className="size-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setReportOpen(true)}>
                <Flag />
                Report resource
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="resource-stats">
          <span>
            <Eye />
            {(resource.views + Number(store.actions.views.includes(resource.id))).toLocaleString()}
          </span>
          <span>
            <Download />
            {resource.downloads + Number(store.actions.downloads.includes(resource.id))}
          </span>
          <span>
            <ThumbsUp />
            {resource.helpful + Number(store.actions.helpful.includes(resource.id))}
          </span>
        </div>
        <div className="card-actions">
          <Button asChild variant="outline">
            <Link to="/resource/$id" params={{ id: resource.id }}>
              <Eye />
              Preview
            </Link>
          </Button>
          <Button variant="secondary" onClick={() => store.download(resource)}>
            <Download />
            Download
          </Button>
        </div>
      </div>
      <ReportDialog resource={resource} open={reportOpen} onOpenChange={setReportOpen} />
    </article>
  );
}
export function ResourceGrid({ resources }: { resources: Resource[] }) {
  return resources.length ? (
    <div className="resource-grid">
      {resources.map((r) => (
        <ResourceCard key={r.id} resource={r} />
      ))}
    </div>
  ) : (
    <EmptyState
      title="No resources found"
      description="Try a different search or reset your filters."
    />
  );
}
export function EmptyState({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="empty-state">
      <BookOpen />
      <h3>{title}</h3>
      <p>{description}</p>
      {children}
    </div>
  );
}
export function PageHeading({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="page-title">{title}</h1>
        <p className="page-subtitle">{description}</p>
      </div>
      {children}
    </div>
  );
}
export function RightSidebar() {
  const store = useEdu();
  return (
    <aside className="right-sidebar">
      <section className="aside-section">
        <div className="aside-heading">
          <span className="flex items-center gap-2">
            <Trophy className="size-4 text-primary" />
            Top contributors
          </span>
          <Link to="/leaderboard" title="View leaderboard">
            <ArrowUpRight className="size-4 text-muted-foreground" />
          </Link>
        </div>
        {store.contributors.slice(0, 4).map((c, i) => (
          <Link key={c.id} to="/contributor/$id" params={{ id: c.id }} className="contributor-row">
            <span className="w-3 text-[10px] text-muted-foreground">{i + 1}</span>
            <Avatar person={c} />
            <span className="min-w-0 flex-1">
              <span className="name flex items-center gap-1">
                {c.name}
                <BadgeCheck className="size-3 text-success" />
              </span>
              <span className="detail block">{c.resources} resources shared</span>
            </span>
            <span className="text-[10px] font-bold text-primary">
              {(store.points(c.id) / 1000).toFixed(1)}k
            </span>
          </Link>
        ))}
      </section>
      <section className="aside-section">
        <div className="aside-heading">
          <span className="flex items-center gap-2">
            <Sparkles className="size-4 text-primary" />
            Trending subjects
          </span>
        </div>
        {[
          ["Combined Mathematics", "124 resources", "lavender"],
          ["Physics", "98 resources", "sky"],
          ["Chemistry", "86 resources", "mint"],
          ["Biology", "72 resources", "peach"],
        ].map(([subject, count, color]) => (
          <Link key={subject} to="/explore" search={{ subject }} className="contributor-row">
            <span className={`avatar tone-${color}`}>
              <BookOpen className="size-4" />
            </span>
            <span className="flex-1">
              <span className="name block">{subject}</span>
              <span className="detail block">{count} · demo</span>
            </span>
            <ArrowRight className="size-3 text-muted-foreground" />
          </Link>
        ))}
      </section>
      <section className="aside-section">
        <div className="aside-heading">
          <span className="flex items-center gap-2">
            <GraduationCap className="size-4 text-primary" />
            Learning, together
          </span>
          <span className="demo-pill">Demo</span>
        </div>
        <div className="grid grid-cols-2 gap-y-5">
          <div>
            <div className="stat-number">{store.resources.length}</div>
            <div className="stat-label">Study resources</div>
          </div>
          <div>
            <div className="stat-number">10</div>
            <div className="stat-label">Contributors</div>
          </div>
          <div>
            <div className="stat-number">6.3k</div>
            <div className="stat-label">Sample downloads</div>
          </div>
          <div>
            <div className="stat-number">3</div>
            <div className="stat-label">Language mediums</div>
          </div>
        </div>
      </section>
      <section className="month-contributor">
        <h3 className="flex items-center justify-center gap-1.5 text-success">
          <Trophy className="size-3.5" />
          Contributor of the month
        </h3>
        {store.contributors[0] && (
          <>
            <Avatar person={store.contributors[0]} />
            <div className="text-xs font-bold">{store.contributors[0].name}</div>
            <p>
              Helping the next generation
              <br />
              find their next breakthrough.
            </p>
            <Button variant="link" asChild className="mt-2 h-7 text-[10px]">
              <Link to="/contributor/$id" params={{ id: store.contributors[0].id }}>
                Meet Nethmi <ArrowRight />
              </Link>
            </Button>
          </>
        )}
      </section>
      <p className="mt-6 text-[9px] leading-5 text-muted-foreground">
        Educational demo · All people and activity are fictional.
        <br />
        <Link to="/welcome" className="hover:text-primary">
          About Bookiloo
        </Link>{" "}
        ·{" "}
        <Link to="/admin" className="hover:text-primary">
          Demo moderation
        </Link>
        <br />© 2026 Bookiloo. Learn. Share. Grow.
      </p>
    </aside>
  );
}
