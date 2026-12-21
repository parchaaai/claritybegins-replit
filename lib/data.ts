import careersJson from "@/data/careers.json";
import pathwaysJson from "@/data/pathways.json";

export type Career = {
  id: string;
  name: string;
  category: string;
  sub: string;
  stages: string;
  stream: string;
  subjects: string;
  degree: string;
  exams: string;
  govt: string;
  private: string;
  skills: string;
  remote: string;
  entrepreneurship: string;
  source: string;
  sourceType: string;
  priority: number;
};

export type Pathway = {
  id: string;
  name: string;
  group: string;
  stream: string;
  route: string;
  duration: string;
  institutions: string;
  skills: string;
  myth: string;
  reality: string;
  suits: string;
  notFor: string;
  firstStep: string;
  careers: string[];
  verification: string;
  checked: string;
  sources: string;
};

export const careers = careersJson as Career[];
export const pathways = pathwaysJson as Pathway[];

const byIdMap = new Map(careers.map((c) => [c.id, c]));
export const careerById = (id: string) => byIdMap.get(id);
export const pathwayById = (id: string) => pathways.find((p) => p.id === id);

// Brand hairline colours, used only as small markers per field.
const markers = ["var(--navigate)", "var(--bloom)", "var(--aspire)", "var(--sage)"];
export const categories = Array.from(new Set(careers.map((c) => c.category))).sort();
export const categoryMarker = (cat: string) => markers[Math.max(0, categories.indexOf(cat)) % markers.length];

export const categorySlug = (cat: string) => cat.toLowerCase().replace(/[^a-z]+/g, "-").replace(/(^-|-$)/g, "");

const stop = new Set(["and", "or", "the", "of", "for", "with", "to", "a", "in", "skills", "basic", "knowledge", "understanding"]);
const tokens = (s: string) =>
  s
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter((w) => w.length > 3 && !stop.has(w));

/** Careers in the same field, closest sub-field first. */
export function sameField(c: Career, n = 6) {
  return careers
    .filter((x) => x.id !== c.id && x.category === c.category)
    .sort((a, b) => Number(b.sub === c.sub) - Number(a.sub === c.sub) || a.priority - b.priority)
    .slice(0, n);
}

/** Careers in other fields that share core skills: realistic pivot routes, with the shared skills as the reason. */
export function pivots(c: Career, n = 5) {
  const mine = new Set(tokens(c.skills));
  return careers
    .filter((x) => x.category !== c.category)
    .map((x) => {
      const shared = Array.from(new Set(tokens(x.skills).filter((t) => mine.has(t))));
      return { career: x, shared };
    })
    .filter((x) => x.shared.length > 0)
    .sort((a, b) => b.shared.length - a.shared.length || a.career.priority - b.career.priority)
    .slice(0, n);
}

export const pathwaysFor = (id: string) => pathways.filter((p) => p.careers.includes(id));

/** Student-language search across names, fields, skills, subjects and exams. */
export function search(q: string) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return careers
    .map((c) => {
      const name = c.name.toLowerCase();
      const hay = `${c.category} ${c.sub} ${c.skills} ${c.subjects} ${c.exams} ${c.degree} ${c.stream}`.toLowerCase();
      let score = 0;
      for (const w of words) {
        if (name.includes(w)) score += 5;
        else if (hay.includes(w)) score += 1;
        else return null;
      }
      return { c, score };
    })
    .filter((x): x is { c: Career; score: number } => !!x)
    .sort((a, b) => b.score - a.score || a.c.priority - b.c.priority)
    .map((x) => x.c);
}
