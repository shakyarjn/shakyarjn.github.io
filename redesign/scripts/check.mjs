import { readdirSync, readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import sharp from "sharp";
const root = "dist";
const pages = readdirSync(root, {
  recursive: true,
  withFileTypes: true,
}).filter((f) => f.isFile());
const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const mountain = await sharp("public/terrain-dark.webp")
  .resize(660)
  .png()
  .toBuffer();
for (const f of pages) {
  const path = join(f.parentPath, f.name);
  if (
    !/\.(?:html|woff2|webp|svg|png|xml|css|js|txt)$/.test(path) ||
    /portfolio-interview|portfolio-rebuild|content-backlog|resume_|\.env/i.test(
      path,
    )
  )
    throw Error("Unexpected output " + path);
  if (!path.endsWith(".html")) continue;
  const html = readFileSync(path, "utf8");
  // Only the homepage contact button may expose the public email address.
  const checkedHtml = path === join(root, "index.html")
    ? html.replace(/<footer\b[^>]*id="contact"[^>]*>.*?<\/footer>/s, (footer) =>
        footer.replace('href="mailto:shakyarujen1@gmail.com"', "").replace("shakyarujen1@gmail.com", ""),
      )
    : html;
  if (
    /mailto:|shakyarujen1@|private working|D:\/Work|approval pending/i.test(
      checkedHtml,
    )
  )
    throw Error("Private material in " + path);
  for (const [, href] of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)) {
    const [local] = href.split(/[?#]/);
    if (!existsSync(join(root, local, local.endsWith("/") ? "index.html" : "")))
      throw Error("Missing " + href);
  }
  const title = html.match(/<title>(.*?)<\/title>/)[1].split(" — ")[0];
  const lines = [""];
  for (const word of title.split(" ")) {
    if (lines.at(-1).length + word.length > 21) lines.push("");
    lines[lines.length - 1] = (lines.at(-1) + " " + word).trim();
  }
  const caption =
    path === join(root, "index.html")
      ? "Product Manager. Researcher. Builder."
      : "Rujen Shakya";
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#080e13"/><text x="62" y="92" font-family="Arial" font-size="28" fill="#44eed1">' +
    caption +
    "</text>" +
    lines
      .map(
        (line, i) =>
          '<text x="60" y="' +
          (235 + i * 80) +
          '" font-family="Georgia" font-size="60" fill="white">' +
          escape(line) +
          "</text>",
      )
      .join("") +
    "</svg>";
  await sharp(Buffer.from(svg))
    .composite([{ input: mountain, left: 540, top: 156 }])
    .png()
    .toFile(join(dirname(path), "share.png"));
}
console.log("Checked public files and generated preview cards.");
