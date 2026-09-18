import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

const root = path.resolve(import.meta.dirname, "..");
const output = path.join(root, "dist", "client");
const read = file => readFile(path.join(output, file), "utf8");
const value = (html, attr, key) => html.match(new RegExp(`<meta ${attr}="${key}" content="([^"]*)"`))?.[1];

test("every sitemap route has unique canonical, title, description and page-specific share metadata", async () => {
  const sitemap = await read("sitemap.xml");
  assert.ok(!sitemap.includes("/search/"));
  const titles = new Set();
  const descriptions = new Set();
  for (const [, loc] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
    const pathname = new URL(loc).pathname;
    const html = await read(path.join(pathname.replace(/^\//, ""), "index.html"));
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    const description = value(html, "name", "description");
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    assert.ok(title && description, `Missing metadata: ${pathname}`);
    assert.ok(!titles.has(title), `Duplicate title: ${pathname}`);
    assert.ok(!descriptions.has(description), `Duplicate description: ${pathname}`);
    titles.add(title); descriptions.add(description);
    assert.equal(canonical.replace(/\/$/, ""), loc.replace(/\/$/, ""), pathname);
    assert.equal(value(html, "property", "og:url").replace(/\/$/, ""), loc.replace(/\/$/, ""), pathname);
    assert.ok(value(html, "name", "twitter:title"), pathname);
    assert.doesNotMatch(value(html, "name", "robots") ?? "", /noindex/, pathname);
  }
});

test("new learning path has valid breadcrumbs, working source links and noindex search", async () => {
  const html = await read("guide/level-blockout/index.html");
  const data = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
  const breadcrumb = data.find(d => d["@type"] === "BreadcrumbList");
  assert.equal(breadcrumb.itemListElement.length, 3);
  assert.match(breadcrumb.itemListElement[2].item, /\/guide\/level-blockout\/$/);
  assert.match(html, /book.leveldesignbook.com/);
  assert.match(await read("search/index.html"), /name="robots" content="noindex, follow"/);
  const principle = await read("principles/GDC-L1-LEVEL-0010/index.html");
  assert.match(principle, /book.leveldesignbook.com\/process\/blockout\/metrics/);
  assert.match(principle, /"@type":"Article"/);
});

test("new L1 principles remain bounded, public, and reachable in all generated formats", async () => {
  const records = JSON.parse(await read("data/principles.json"));
  const jsonl = (await read("data/principles.jsonl")).trim().split("\n").map(JSON.parse);
  const manifest = JSON.parse(await read("data/manifest.json"));
  assert.equal(manifest.version, "1.2.0");
  for (const suffix of ["0009", "0010", "0011"]) {
    const id = "GDC-L1-LEVEL-" + suffix;
    const record = records.find(r => r.id === id);
    assert.equal(record.confidence, 3);
    assert.equal(record.type, "contextual");
    assert.ok(record.sections["Does not apply / Exceptions"]);
    assert.deepEqual(jsonl.find(r => r.id === id), record);
    assert.equal(await read("data/principles/" + id + ".md"), record.rawMarkdown);
  }
  for (const record of records) assert.doesNotMatch(record.rawMarkdown, /GDC-L[3-9]|L3-studio|(?:our|this) studio|dream game/i, record.id);
  const entry = await readFile(path.join(root, "AI_START_HERE.md"), "utf8");
  assert.doesNotMatch(entry, /tokens truncated|truncated output|GDC-L[3-9]/i);
  assert.match(entry, /substitute for subsystem routing/);
  const archive = await readFile(path.join(output, "downloads/game-development-principles.zip"));
  assert.equal(archive.subarray(0, 2).toString(), "PK");
});
