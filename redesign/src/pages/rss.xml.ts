import rss from "@astrojs/rss";
import { entries, origin } from "../library";
export function GET() {
  return rss({
    title: "Rujen Shakya",
    description: "Writing and research",
    site: origin,
    items: entries
      .filter((e) => ["research", "writing"].includes(e.group))
      .map((e) => ({
        title: e.title,
        link: e.url,
        description: e.summary,
        ...(e.date ? { pubDate: new Date(e.date) } : {}),
      })),
  });
}
