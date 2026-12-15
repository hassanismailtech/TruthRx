import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = join(root, "dist");
const pages = JSON.parse(await readFile(join(root, "src/lib/site-pages.json"), "utf8"));

function escapeAttribute(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

function setMeta(html, selector, attribute, value) {
  const escapedValue = escapeAttribute(value);
  if (selector.startsWith("meta[name=")) {
    const name = selector.slice(11, -2);
    const pattern = new RegExp(`<meta\\s+name="${name}"[^>]*>`, "i");
    const tag = `<meta name="${name}" ${attribute}="${escapedValue}" />`;
    return pattern.test(html) ? html.replace(pattern, tag) : html.replace("</head>", `  ${tag}\n  </head>`);
  }
  const property = selector.slice(15, -2);
  const pattern = new RegExp(`<meta\\s+property="${property}"[^>]*>`, "i");
  const tag = `<meta property="${property}" ${attribute}="${escapedValue}" />`;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace("</head>", `  ${tag}\n  </head>`);
}

function htmlForPage(template, page) {
  const canonical = `https://www.truthrx.tech${page.path === "/" ? "/" : page.path}`;
  let html = template.replace(/<title>.*?<\/title>/i, `<title>${escapeAttribute(page.title)}</title>`);
  html = setMeta(html, 'meta[name="description"]', "content", page.description);
  html = setMeta(html, 'meta[property="og:title"]', "content", page.title);
  html = setMeta(html, 'meta[property="og:description"]', "content", page.description);
  html = setMeta(html, 'meta[property="og:url"]', "content", canonical);
  html = setMeta(html, 'meta[name="twitter:title"]', "content", page.title);
  html = setMeta(html, 'meta[name="twitter:description"]', "content", page.description);
  html = setMeta(html, 'meta[name="robots"]', "content", page.index ? "index,follow" : "noindex,follow");

  const canonicalPattern = /<link\s+rel="canonical"[^>]*>/i;
  const canonicalTag = `<link rel="canonical" href="${canonical}" />`;
  html = canonicalPattern.test(html) ? html.replace(canonicalPattern, canonicalTag) : html.replace("</head>", `  ${canonicalTag}\n  </head>`);
  return html;
}

const template = await readFile(join(dist, "index.html"), "utf8");
for (const page of pages) {
  const output = page.path === "/" ? join(dist, "index.html") : join(dist, page.path.slice(1), "index.html");
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, htmlForPage(template, page));
}

console.log(`Generated route metadata for ${pages.length} public pages.`);
