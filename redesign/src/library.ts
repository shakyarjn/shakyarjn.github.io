import type { MarkdownInstance } from "astro";
export const groups = ["work", "research", "writing", "lab"];
type Meta = {
  title: string;
  summary: string;
  tag: string;
  year: string;
  order: number;
  published: boolean;
  date?: string;
};
const files = import.meta.glob<MarkdownInstance<Meta>>(
  "./content/*/*.{md,mdx}",
  { eager: true },
);
export const entries = Object.entries(files)
  .filter(([, m]) => m.frontmatter.published === true)
  .map(([path, m]) => {
    const [, , group, name] = path.split("/");
    const slug = name.replace(/\.mdx?$/, "");
    if (!/^[a-z0-9-]+$/.test(slug) || !groups.includes(group))
      throw Error(path);
    return {
      ...m.frontmatter,
      Content: m.Content,
      group,
      slug,
      url: "/" + group + "/" + slug + "/",
      minutes: Math.max(
        1,
        Math.ceil((m.rawContent?.() || "").split(/\s+/).length / 210),
      ),
    };
  })
  .sort((a, b) => a.order - b.order);
export const active = groups.filter((g) => entries.some((p) => p.group === g));
export const display = (s: string) => s[0].toUpperCase() + s.slice(1);
export const profile = import.meta.glob<MarkdownInstance<Meta>>(
  "./profile/*.md",
  { eager: true },
);
export const origin = "https://www.shakyarujen.com.np";
