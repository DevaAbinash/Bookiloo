import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import {
  contributors,
  emptyActions,
  initialResources,
  reachPoints,
  type Actions,
  type Contributor,
  type Resource,
} from "./data";
export interface Student {
  name: string;
  level: string;
  year: string;
  medium: string;
  stream: string;
  subjects: string[];
  bio: string;
}
interface Report {
  id: string;
  resourceId: string;
  reason: string;
  status: "pending" | "reviewed";
}
interface State {
  resources: Resource[];
  contributors: Contributor[];
  actions: Actions;
  student: Student;
  reports: Report[];
  dark: boolean;
  onboarded: boolean;
}
const initialState: State = {
  resources: initialResources,
  contributors,
  actions: emptyActions,
  student: {
    name: "Kavindu Senanayake",
    level: "A/L",
    year: "2027",
    medium: "English",
    stream: "Physical Science",
    subjects: ["Combined Mathematics", "Physics", "Chemistry"],
    bio: "A/L student. Learning together, one resource at a time. 📚",
  },
  reports: [
    {
      id: "report-demo",
      resourceId: "r4",
      reason: "Source attribution needs review (sample report)",
      status: "pending",
    },
  ],
  dark: true,
  onboarded: false,
};
interface Store extends State {
  ready: boolean;
  toggleTheme: () => void;
  save: (id: string) => void;
  vote: (id: string) => void;
  download: (r: Resource) => Promise<void>;
  view: (id: string) => void;
  upload: (resource: Resource, file: File) => Promise<void>;
  updateStudent: (student: Student) => void;
  report: (id: string, reason: string) => void;
  moderate: (id: string, action: "verify" | "approve" | "reject" | "remove") => void;
  reviewReport: (id: string) => void;
  verifyTeacher: (id: string) => void;
  points: (id: string) => number;
  reset: () => void;
}
const StoreContext = createContext<Store | null>(null);
const uniqueAdd = (items: string[], id: string) => (items.includes(id) ? items : [...items, id]);
function fileDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("edushare-documents", 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore("files");
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
export async function storeFile(id: string, file: File): Promise<void> {
  const db = await fileDatabase();
  await new Promise<void>((resolve, reject) => {
    const transaction = db.transaction("files", "readwrite");
    transaction.objectStore("files").put(file, id);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
  db.close();
}
export async function readFile(id: string): Promise<Blob | undefined> {
  const db = await fileDatabase();
  const file = await new Promise<Blob | undefined>((resolve, reject) => {
    const request = db.transaction("files").objectStore("files").get(id);
    request.onsuccess = () => resolve(request.result as Blob | undefined);
    request.onerror = () => reject(request.error);
  });
  db.close();
  return file;
}
export function EduProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(initialState);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem("edushare-demo-v1");
      if (raw) {
        const parsed = JSON.parse(raw) as State;
        if (Array.isArray(parsed.resources) && parsed.actions && parsed.student)
          setState({ ...initialState, ...parsed, dark: localStorage.getItem("bookiloo-theme-v2") ? parsed.dark : true });
      }
    } catch {
      toast.error("Could not restore your demo. Starting with fresh sample data.");
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem("edushare-demo-v1", JSON.stringify(state));
      localStorage.setItem("bookiloo-theme-v2", "1");
    } catch {
      toast.error("Your browser could not save this change.");
    }
    document.documentElement.classList.toggle("dark", state.dark);
  }, [state, ready]);
  const save = (id: string) => {
    const wasSaved = state.actions.saved.includes(id);
    setState((s) => ({
      ...s,
      actions: {
        ...s.actions,
        saved: wasSaved ? s.actions.saved.filter((x) => x !== id) : uniqueAdd(s.actions.saved, id),
        saveCredits: uniqueAdd(s.actions.saveCredits, id),
      },
    }));
    toast.success(wasSaved ? "Removed from your study library" : "Saved to your study library");
  };
  const vote = (id: string) => {
    if (state.actions.helpful.includes(id)) {
      toast("You already marked this resource helpful");
      return;
    }
    setState((s) => ({
      ...s,
      actions: { ...s.actions, helpful: uniqueAdd(s.actions.helpful, id) },
    }));
    toast.success("Thanks! Your helpful vote supports the contributor.");
  };
  const download = async (r: Resource) => {
    try {
      let url = r.localFile ? "" : `/demo/${r.id}.pdf`;
      let blob: Blob | undefined;
      if (r.localFile) {
        blob = await readFile(r.localFile);
        if (!blob) throw new Error("The local document is no longer available in this browser.");
        url = URL.createObjectURL(blob);
      } else {
        const response = await fetch(url);
        if (!response.ok) throw new Error("The sample document could not be downloaded.");
        blob = await response.blob();
        url = URL.createObjectURL(blob);
      }
      const link = document.createElement("a");
      link.href = url;
      link.download = r.fileName || `${r.title}.pdf`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setState((s) => ({
        ...s,
        actions: { ...s.actions, downloads: uniqueAdd(s.actions.downloads, r.id) },
      }));
      toast.success(
        r.localFile ? "Your local document is ready" : "Demo study document downloaded",
      );
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Download failed");
    }
  };
  const view = (id: string) =>
    setState((s) =>
      s.actions.views.includes(id)
        ? s
        : { ...s, actions: { ...s.actions, views: uniqueAdd(s.actions.views, id) } },
    );
  const upload = async (resource: Resource, file: File) => {
    await storeFile(resource.id, file);
    setState((s) => ({ ...s, resources: [resource, ...s.resources] }));
  };
  const updateStudent = (student: Student) => {
    setState((s) => ({
      ...s,
      student,
      onboarded: true,
      contributors: s.contributors.map((c) =>
        c.id === "c10"
          ? {
              ...c,
              name: student.name,
              initials: student.name
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join(""),
              bio: student.bio,
              stream: student.stream,
            }
          : c,
      ),
    }));
  };
  const moderate = (id: string, action: "verify" | "approve" | "reject" | "remove") => {
    setState((s) => ({
      ...s,
      resources:
        action === "remove" || action === "reject"
          ? s.resources.filter((r) => r.id !== id)
          : s.resources.map((r) => (r.id === id ? { ...r, verified: true } : r)),
    }));
    toast.success(
      `Resource ${action === "verify" ? "verified" : action === "approve" ? "approved" : action === "reject" ? "rejected" : "removed"} in this local demo`,
    );
  };
  const store: Store = {
    ...state,
    ready,
    toggleTheme: () => setState((s) => ({ ...s, dark: !s.dark })),
    save,
    vote,
    download,
    view,
    upload,
    updateStudent,
    report: (resourceId, reason) => {
      setState((s) => ({
        ...s,
        reports: [
          ...s.reports,
          { id: `report-${Date.now()}`, resourceId, reason, status: "pending" },
        ],
      }));
      toast.success("Report added to the simulated moderation queue");
    },
    moderate,
    reviewReport: (id) => {
      setState((s) => ({
        ...s,
        reports: s.reports.map((r) => (r.id === id ? { ...r, status: "reviewed" } : r)),
      }));
      toast.success("Report reviewed");
    },
    verifyTeacher: (id) => {
      setState((s) => ({
        ...s,
        actions: { ...s.actions, teacherVerified: uniqueAdd(s.actions.teacherVerified, id) },
        contributors: s.contributors.map((c) => (c.id === id ? { ...c, verified: true } : c)),
      }));
      toast.success("Demo teacher verified: +50 contributor points");
    },
    points: (id) =>
      (state.contributors.find((c) => c.id === id)?.points || 0) +
      reachPoints(state.actions, state.resources, id),
    reset: () => {
      setState(initialState);
      const request = indexedDB.deleteDatabase("edushare-documents");
      request.onerror = () => {};
      toast.success("Demo data reset");
    },
  };
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}
export function useEdu() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("Bookiloo provider missing");
  return store;
}
