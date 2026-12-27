import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CASE_STUDIES_DIR = path.join(process.cwd(), "src", "content", "case-studies");

export interface CaseStudyMeta {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  context: string;
  stack: string;
  repoUrl?: string;
  diagramType: "code-guardian" | "accreditpro";
}

export interface CaseStudy extends CaseStudyMeta {
  content: string;
}

export function getCaseStudySlugs(): string[] {
  if (!fs.existsSync(CASE_STUDIES_DIR)) return [];
  return fs
    .readdirSync(CASE_STUDIES_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getCaseStudyBySlug(slug: string): CaseStudy | null {
  const filePath = path.join(CASE_STUDIES_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: String(data.title ?? slug),
    subtitle: String(data.subtitle ?? ""),
    date: String(data.date ?? ""),
    context: String(data.context ?? ""),
    stack: String(data.stack ?? ""),
    repoUrl: typeof data.repoUrl === "string" && data.repoUrl.length > 0 ? data.repoUrl : undefined,
    diagramType: data.diagramType === "accreditpro" ? "accreditpro" : "code-guardian",
    content,
  };
}
