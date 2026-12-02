export type Medium = "English" | "Tamil" | "Sinhala";
export type Level = "A/L" | "O/L";
export interface Contributor {
  id: string;
  name: string;
  handle: string;
  initials: string;
  stream: string;
  bio: string;
  color: string;
  verified: boolean;
  points: number;
  resources: number;
  downloads: number;
}
export interface Resource {
  id: string;
  title: string;
  description: string;
  subject: string;
  year: string;
  level: Level;
  medium: Medium;
  type: string;
  stream: string;
  contributorId: string;
  verified: boolean;
  views: number;
  downloads: number;
  helpful: number;
  pages: number;
  color: string;
  created: string;
  localFile?: string;
  fileName?: string;
  source?: string;
}
export const subjects = [
  "Combined Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "ICT",
  "Mathematics",
  "English",
  "Accounting",
  "Economics",
  "Engineering Technology",
  "Biosystems Technology",
  "History",
];
export const streams = [
  "Physical Science",
  "Biological Science",
  "Commerce",
  "Arts",
  "Engineering Technology",
  "Biosystems Technology",
];
export const resourceTypes = [
  "Past Papers",
  "Model Papers",
  "Marking Schemes",
  "Short Notes",
  "Revision Notes",
  "Provincial Papers",
  "School Term Test Papers",
];
export const contributors: Contributor[] = [
  {
    id: "c1",
    name: "Nethmi Perera",
    handle: "nethmiperera",
    initials: "NP",
    stream: "Physical Science",
    bio: "Making complicated concepts a little simpler. A/L educator and lifelong learner.",
    color: "mint",
    verified: true,
    points: 2840,
    resources: 24,
    downloads: 12480,
  },
  {
    id: "c2",
    name: "Kavin Thiruchelvam",
    handle: "kavinthiru",
    initials: "KT",
    stream: "Physical Science",
    bio: "Physics enthusiast. Sharing the notes I wish I had when I started.",
    color: "lavender",
    verified: true,
    points: 2615,
    resources: 19,
    downloads: 10820,
  },
  {
    id: "c3",
    name: "Dinithi Jayasinghe",
    handle: "dinithij",
    initials: "DJ",
    stream: "Biological Science",
    bio: "Small notes, big understanding. Here to make science accessible to everyone.",
    color: "peach",
    verified: true,
    points: 2380,
    resources: 21,
    downloads: 9640,
  },
  {
    id: "c4",
    name: "Arjun Sivakumar",
    handle: "arjunsiva",
    initials: "AS",
    stream: "Physical Science",
    bio: "A little practice every day goes a long way. Tamil and English medium resources.",
    color: "sky",
    verified: false,
    points: 1920,
    resources: 16,
    downloads: 7800,
  },
  {
    id: "c5",
    name: "Tharushi Fernando",
    handle: "tharushif",
    initials: "TF",
    stream: "Commerce",
    bio: "Accounting, economics, and good study habits.",
    color: "rose",
    verified: true,
    points: 1785,
    resources: 15,
    downloads: 6920,
  },
  {
    id: "c6",
    name: "Ashan Wijesinghe",
    handle: "ashanw",
    initials: "AW",
    stream: "Engineering Technology",
    bio: "Learning by doing. Technology resources for curious minds.",
    color: "amber",
    verified: false,
    points: 1510,
    resources: 12,
    downloads: 5200,
  },
  {
    id: "c7",
    name: "Fathima Rizna",
    handle: "fathimar",
    initials: "FR",
    stream: "Arts",
    bio: "English and humanities, one resource at a time.",
    color: "mint",
    verified: true,
    points: 1320,
    resources: 11,
    downloads: 4800,
  },
  {
    id: "c8",
    name: "Sahan Dissanayake",
    handle: "sahand",
    initials: "SD",
    stream: "Biosystems Technology",
    bio: "Exploring sustainable science and sharing what I learn.",
    color: "sky",
    verified: false,
    points: 980,
    resources: 9,
    downloads: 3200,
  },
  {
    id: "c9",
    name: "Shalini Rajendran",
    handle: "shalinir",
    initials: "SR",
    stream: "Physical Science",
    bio: "Helping fellow students build confidence in mathematics.",
    color: "lavender",
    verified: false,
    points: 810,
    resources: 8,
    downloads: 2900,
  },
  {
    id: "c10",
    name: "Kavindu Senanayake",
    handle: "kavindus",
    initials: "KS",
    stream: "Physical Science",
    bio: "A/L student. Learning together, one resource at a time. 📚",
    color: "peach",
    verified: false,
    points: 425,
    resources: 6,
    downloads: 1240,
  },
];
const seeds: [string, string, string, Level, Medium, string, string, string, number][] = [
  [
    "A/L Combined Mathematics Model Paper 2025",
    "Combined Mathematics",
    "Model Papers",
    "A/L",
    "English",
    "Physical Science",
    "c1",
    "lavender",
    12,
  ],
  [
    "A/L Physics Revision Notes",
    "Physics",
    "Revision Notes",
    "A/L",
    "English",
    "Physical Science",
    "c2",
    "sky",
    24,
  ],
  [
    "A/L Chemistry Revision Notes",
    "Chemistry",
    "Revision Notes",
    "A/L",
    "English",
    "Biological Science",
    "c3",
    "mint",
    18,
  ],
  [
    "A/L ICT Model Paper 2025",
    "ICT",
    "Model Papers",
    "A/L",
    "English",
    "Physical Science",
    "c4",
    "peach",
    8,
  ],
  [
    "O/L Mathematics Practice Paper",
    "Mathematics",
    "Past Papers",
    "O/L",
    "Sinhala",
    "Physical Science",
    "c9",
    "rose",
    10,
  ],
  [
    "A/L Biology Essential Short Notes",
    "Biology",
    "Short Notes",
    "A/L",
    "English",
    "Biological Science",
    "c3",
    "amber",
    16,
  ],
  [
    "Engineering Technology Model Paper",
    "Engineering Technology",
    "Model Papers",
    "A/L",
    "Sinhala",
    "Engineering Technology",
    "c6",
    "sky",
    12,
  ],
  [
    "Biosystems Technology Study Guide",
    "Biosystems Technology",
    "Revision Notes",
    "A/L",
    "Sinhala",
    "Biosystems Technology",
    "c8",
    "mint",
    20,
  ],
  [
    "O/L English Revision Notes",
    "English",
    "Revision Notes",
    "O/L",
    "English",
    "Arts",
    "c7",
    "peach",
    14,
  ],
  [
    "A/L Accounting Practice Questions",
    "Accounting",
    "School Term Test Papers",
    "A/L",
    "English",
    "Commerce",
    "c5",
    "lavender",
    9,
  ],
  [
    "A/L Economics Model Paper",
    "Economics",
    "Model Papers",
    "A/L",
    "Sinhala",
    "Commerce",
    "c5",
    "rose",
    8,
  ],
  [
    "Tamil Medium Physics Short Notes",
    "Physics",
    "Short Notes",
    "A/L",
    "Tamil",
    "Physical Science",
    "c4",
    "sky",
    15,
  ],
  [
    "Sinhala Medium Mathematics Practice Paper",
    "Mathematics",
    "Provincial Papers",
    "O/L",
    "Sinhala",
    "Physical Science",
    "c9",
    "amber",
    10,
  ],
  [
    "Combined Mathematics Marking Guide",
    "Combined Mathematics",
    "Marking Schemes",
    "A/L",
    "English",
    "Physical Science",
    "c1",
    "mint",
    12,
  ],
  [
    "O/L Science Revision Collection",
    "Chemistry",
    "Revision Notes",
    "O/L",
    "Tamil",
    "Biological Science",
    "c3",
    "lavender",
    22,
  ],
  [
    "A/L Chemistry Model Questions",
    "Chemistry",
    "Model Papers",
    "A/L",
    "Tamil",
    "Biological Science",
    "c4",
    "peach",
    8,
  ],
  [
    "O/L History Term Test Practice",
    "History",
    "School Term Test Papers",
    "O/L",
    "Sinhala",
    "Arts",
    "c7",
    "rose",
    10,
  ],
  [
    "A/L Physics Provincial Practice",
    "Physics",
    "Provincial Papers",
    "A/L",
    "Sinhala",
    "Physical Science",
    "c2",
    "amber",
    12,
  ],
  [
    "Vectors & Mechanics Study Notes",
    "Combined Mathematics",
    "Short Notes",
    "A/L",
    "English",
    "Physical Science",
    "c10",
    "sky",
    14,
  ],
  [
    "Organic Chemistry Quick Revision",
    "Chemistry",
    "Short Notes",
    "A/L",
    "English",
    "Biological Science",
    "c10",
    "mint",
    12,
  ],
];
export const initialResources: Resource[] = seeds.map((s, i) => ({
  id: `r${i + 1}`,
  title: s[0],
  subject: s[1],
  type: s[2],
  level: s[3],
  medium: s[4],
  stream: s[5],
  contributorId: s[6],
  color: s[7],
  pages: s[8],
  year: i % 5 === 0 ? "2024" : "2025",
  description: `A carefully organized ${s[1].toLowerCase()} resource for ${s[3]} students. Build your understanding with focused practice, key concepts, and useful revision prompts. This is original Bookiloo demonstration material, not an official examination paper.`,
  verified: i % 4 !== 3,
  views: 1240 - i * 37,
  downloads: 428 - i * 13,
  helpful: 86 - i * 3,
  created: `2026-11-${String(30 - i).padStart(2, "0")}`,
  source: "Original Bookiloo demo material",
}));
export interface Actions {
  saved: string[];
  saveCredits: string[];
  helpful: string[];
  downloads: string[];
  views: string[];
  teacherVerified: string[];
}
export const emptyActions: Actions = {
  saved: [],
  saveCredits: [],
  helpful: [],
  downloads: [],
  views: [],
  teacherVerified: [],
};
export function reachPoints(
  actions: Actions,
  resources: Resource[],
  contributorId: string,
): number {
  const ids = new Set(resources.filter((r) => r.contributorId === contributorId).map((r) => r.id));
  const count = (items: string[]) => new Set(items.filter((id) => ids.has(id))).size;
  return (
    count(actions.downloads) * 5 +
    count(actions.saveCredits) * 3 +
    count(actions.helpful) * 2 +
    Math.floor(count(actions.views) / 10) +
    (actions.teacherVerified.includes(contributorId) ? 50 : 0)
  );
}
export interface ResourceFilters {
  search?: string;
  level?: string;
  stream?: string;
  subject?: string;
  year?: string;
  medium?: string;
  type?: string;
  verified?: boolean;
  sort?: string;
}
export function filterResources(resources: Resource[], filters: ResourceFilters): Resource[] {
  return resources
    .filter(
      (r) =>
        (!filters.search ||
          `${r.title} ${r.subject} ${r.description}`
            .toLowerCase()
            .includes(filters.search.toLowerCase())) &&
        (!filters.level || r.level === filters.level) &&
        (!filters.stream || r.stream === filters.stream) &&
        (!filters.subject || r.subject === filters.subject) &&
        (!filters.year || r.year === filters.year) &&
        (!filters.medium || r.medium === filters.medium) &&
        (!filters.type || r.type === filters.type) &&
        (!filters.verified || r.verified),
    )
    .sort((a, b) =>
      filters.sort === "Most downloaded" || filters.sort === "Trending"
        ? b.downloads - a.downloads
        : filters.sort === "Most helpful"
          ? b.helpful - a.helpful
          : b.created.localeCompare(a.created),
    );
}
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Bookiloo` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Bookiloo` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
