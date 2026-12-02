import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { FaqItem } from "./faq";

/**
 * Guides now live as Markdown files in `content/guides/<slug>.md`,
 * separate from the UI code. Each file has YAML frontmatter for the
 * metadata (title, description, updatedAt, store/category, image,
 * related links, FAQs) and a Markdown body for the article itself:
 * intro paragraphs, `##` sections, lists, tables and links.
 *
 * `src/lib/guides.ts` is only the loader: it reads the files, parses
 * the frontmatter and splits the body into an intro (everything before
 * the first `##` heading, shown above the live codes) and the rest
 * (shown below the live codes). Nothing about a guide's wording lives
 * in TypeScript any more — to write or edit a guide, edit its .md file.
 */
export interface Guide {
  slug: string;
  title: string;
  description: string;
  updatedAt: string;
  /** Store this guide is about (its live coupons are shown on the page). */
  storeSlug?: string;
  /** Pet category whose live coupons are shown under this guide. */
  petCategory?: string;
  /** Illustration image path, e.g. "/guides/dog-and-cat-food-by-age.webp". */
  image?: string;
  /** Slugs of other guides this one genuinely relates to (by content, not by default). */
  relatedGuides?: string[];
  /** Pet category slugs this guide genuinely covers. */
  relatedCategories?: string[];
  /** Store slugs this guide genuinely relates to (shown as Related stores, max 6). */
  relatedStores?: string[];
  faqs: FaqItem[];
  /** Full Markdown body (intro + sections). */
  content: string;
  /** Markdown before the first `##` heading (shown above the live codes). */
  intro: string;
  /** Markdown from the first `##` heading on (shown below the live codes). */
  rest: string;
}

const GUIDES_DIR = path.join(process.cwd(), "content", "guides");

function splitBody(body: string): { intro: string; rest: string } {
  const lines = body.split("\n");
  const idx = lines.findIndex((line) => line.startsWith("## "));
  if (idx === -1) return { intro: body, rest: "" };
  return {
    intro: lines.slice(0, idx).join("\n").trim(),
    rest: lines.slice(idx).join("\n").trim(),
  };
}

export function loadGuide(slug: string): Guide | null {
  const file = path.join(GUIDES_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const { intro, rest } = splitBody(content);
  return {
    slug,
    title: (data.title as string | undefined) ?? "",
    description: (data.description as string | undefined) ?? "",
    updatedAt: (data.updatedAt as string | undefined) ?? "",
    storeSlug: (data.storeSlug as string | undefined) ?? undefined,
    petCategory: (data.petCategory as string | undefined) ?? undefined,
    image: (data.image as string | undefined) ?? undefined,
    relatedGuides: (data.relatedGuides as string[] | undefined) ?? undefined,
    relatedCategories:
      (data.relatedCategories as string[] | undefined) ?? undefined,
    relatedStores: (data.relatedStores as string[] | undefined) ?? undefined,
    faqs: (data.faqs as FaqItem[] | undefined) ?? [],
    content,
    intro,
    rest,
  };
}

export function loadAllGuides(): Guide[] {
  if (!fs.existsSync(GUIDES_DIR)) return [];
  return fs
    .readdirSync(GUIDES_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => loadGuide(file.replace(/\.md$/, "")))
    .filter((g): g is Guide => g !== null)
    .sort((a, b) => a.slug.localeCompare(b.slug));
}
