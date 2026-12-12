// Checks the built site in docs/. Run after `npm run build`: `npm run check`.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const nav = JSON.parse(readFileSync("src/_data/nav.json", "utf8"));
const pages = [
  { path: "", url: "/", title: "Evan Tey" },
  { path: "projects/", url: "/projects/", title: "Projects · Evan Tey" },
  { path: "teaching/", url: "/teaching/", title: "Teaching · Evan Tey" },
  { path: "research/", url: "/research/", title: "Research · Evan Tey" },
];

assert.deepEqual(
  nav.map((n) => n.label),
  ["Home", "Projects", "Teaching", "Research"],
  "nav.json should list exactly Home, Projects, Teaching, Research"
);

const html = {};
for (const p of pages) {
  html[p.url] = readFileSync(`docs/${p.path}index.html`, "utf8");
}

for (const p of pages) {
  const doc = html[p.url];
  const where = `on ${p.url}`;

  const current = [...doc.matchAll(/<a [^>]*aria-current="page"[^>]*>/g)];
  assert.equal(current.length, 1, `exactly one aria-current link ${where}`);
  assert.match(current[0][0], new RegExp(`href="${p.url}"`), `current tab should be ${p.url} ${where}`);

  assert.match(doc, new RegExp(`<title>${p.title}</title>`), `title ${where}`);
  const bio = doc.match(/<p class="sidebar-bio">([\s\S]*?)<\/p>/);
  assert.ok(bio, `sidebar bio ${where}`);
  assert.equal(bio[1].replace(/<[^>]+>/g, ""), "Product and engineering at Schoolhouse.world. Formerly exoplanets at MIT.", `bio text ${where}`);
  assert.match(bio[1], /<a href="https:\/\/schoolhouse\.world"[^>]*>Schoolhouse\.world<\/a>/, `bio links Schoolhouse ${where}`);
  assert.match(bio[1], /<a href="https:\/\/tess\.mit\.edu"[^>]*>exoplanets at MIT<\/a>/, `bio links TESS ${where}`);
  assert.equal((doc.match(/<h1[\s>]/g) || []).length, 1, `exactly one <h1> ${where}`);
  assert.ok(!doc.includes("<script"), `no <script> ${where}`);
  const css = doc.match(/<link rel="stylesheet" href="\/css\/style\.css\?v=([0-9a-f]{8})">/);
  assert.ok(css, `stylesheet link carries a ?v= content hash ${where}`);
  const { createHash } = await import("node:crypto");
  const want = createHash("sha256").update(readFileSync("src/css/style.css")).digest("hex").slice(0, 8);
  assert.equal(css[1], want, `?v= matches current style.css ${where}`);

  const tabs = doc.match(/<nav class="tabs"[\s\S]*?<\/nav>/);
  assert.ok(tabs, `nav.tabs present ${where}`);
  const labels = [...tabs[0].matchAll(/<a [^>]*>([^<]+)<\/a>/g)].map((m) => m[1].trim());
  assert.deepEqual(labels, ["Home", "Projects", "Teaching", "Research"], `tab labels ${where}`);
  assert.ok(!/target=/.test(tabs[0]), `internal tab links have no target ${where}`);
}

const home = html["/"];
assert.ok(home.includes('id="hi-heading"'), "Say Hi on home");
for (const id of ["teaching-heading", "research-heading", "projects-heading"]) {
  assert.ok(!home.includes(id), `${id} should not be on home`);
}
assert.ok(home.includes("&#104;&#105;&#64;"), "email stays encoded");
assert.ok(!home.includes("hi@evantey.com"), "no plain-text email");

assert.ok(html["/projects/"].includes("Model Golf"), "projects lists Model Golf");
assert.ok(!html["/projects/"].includes("ESPider"), "hidden project stays hidden");
assert.ok(html["/research/"].includes("All papers on Google Scholar"), "scholar link on research");
assert.ok(html["/teaching/"].includes("MIT Spokes"), "teaching lists MIT Spokes");

console.log("ok");
