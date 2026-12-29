import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { basename } from "node:path";
// Accept only an explicitly selected Markdown export, never an entire Notion workspace.
const [source, key] = process.argv.slice(2);
if (
  !source?.endsWith(".md") ||
  !key?.match(/^(?:(work|research|writing)\/[a-z0-9-]+|profile\/(about|now))$/)
) {
  throw Error(
    'Usage: npm run import -- "path/to/export.md" writing/my-article',
  );
}
const input = readFileSync(source, "utf8")
  .replace(/^\uFEFF/, "")
  .trim();
const title = input.match(/^# (.+)/)?.[1].trim() || basename(source, ".md");
const body = input.replace(/^# [^\n]+\n?/, "").trim();
if (!body || /^---|<\/?[a-z!]|javascript:|data:text\/html|!\[/im.test(body))
  throw Error(
    "Remove front matter, HTML and embedded assets before import. Review links manually.",
  );
const target = "imports/" + key + ".md";
mkdirSync(target.slice(0, target.lastIndexOf("/")), { recursive: true });
if (existsSync(target))
  throw Error(
    "An import is already staged. Review or move it before reimporting.",
  );
const header = key.startsWith("profile/")
  ? ""
  : "---\npublished: false\norder: 10\ntitle: " +
    JSON.stringify(title) +
    '\nsummary: ""\ntag: ""\nyear: ""\n---\n';
writeFileSync(target, header + body + "\n", { flag: "wx" });
console.log(
  "Staged " + target + ". Review and merge manually. No website files changed.",
);
