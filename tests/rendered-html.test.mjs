import assert from "node:assert/strict";
import crypto from "node:crypto";
import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { searchLibrary } from "../app/lib/search-core.ts";
import { headings, plainText, withoutTitle } from "../app/lib/reading.ts";
import { guides } from "../app/lib/guides.ts";

const root = path.resolve(import.meta.dirname, "..");
const output = path.join(root, "dist", "client");
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? "https://adventuresincausality.com";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const readOutput = (...parts) => readFile(path.join(output, ...parts), "utf8");

test("publishes the designed static site with correct canonical metadata", async () => {
  const html = await readOutput("index.html");
  assert.match(html, /<title>The Game Development Constitution<\/title>/);
  assert.match(html, /146 engine-independent principles/);
  assert.match(html, /Good questions/);
  assert.match(html, /What are you working on/);
  assert.match(html, new RegExp(`rel="canonical" href="${siteUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\/?"`));
  assert.ok(html.includes('action="' + basePath + '/search"'));
  assert.doesNotMatch(html, /vinext-starter|Codex is working|Your site is taking shape/);
});

test("exports every principle and the complete machine-readable corpus", async () => {
  const [principlesText, sourcesText, manifestText, unrealSkillsText, markdownFiles] = await Promise.all([
    readFile(path.join(root, "public", "data", "principles.json"), "utf8"),
    readFile(path.join(root, "public", "data", "sources.json"), "utf8"),
    readFile(path.join(root, "public", "data", "manifest.json"), "utf8"),
    readFile(path.join(root, "public", "data", "unreal-skills.json"), "utf8"),
    readdir(path.join(root, "public", "data", "principles")),
  ]);
  const principles = JSON.parse(principlesText);
  const sources = JSON.parse(sourcesText);
  const manifest = JSON.parse(manifestText);
  const unrealSkills = JSON.parse(unrealSkillsText);

  assert.equal(principles.length, 146);
  assert.equal(markdownFiles.filter((name) => name.endsWith(".md")).length, 146);
  assert.equal(sources.length, 55);
  assert.ok(sources.every((source) => source.verification === "verified"));
  assert.ok(sources.every((source) => /^https:\/\//.test(source.url)));
  assert.equal(manifest.principleCount, 146);
  assert.equal(manifest.sourceCount, 55);
  assert.equal(manifest.unrealEngineVersion, "5.8");
  assert.equal(manifest.unrealSkillCount, 30);
  assert.equal(manifest.unrealReferenceCount, 272);
  assert.equal(unrealSkills.length, 30);
  assert.equal(unrealSkills.reduce((total, skill) => total + skill.referenceCount, 0), 272);
  assert.ok(unrealSkills.every((skill) => skill.slug.startsWith("unreal-") && skill.rawMarkdown.includes("---")));
  assert.equal(
    manifest.unrealContentSha256,
    crypto.createHash("sha256").update(unrealSkillsText).digest("hex"),
  );
  assert.equal(
    manifest.contentSha256,
    crypto.createHash("sha256").update(principlesText).digest("hex"),
  );

  assert.ok(principles.every((principle) => principle.layer === "L1"));
});

test("exports stable routes, discovery files, and downloads", async () => {
  const [principleHtml, unrealHtml, ikHtml, sitemap, robots] = await Promise.all([
    readOutput("principles", "GDC-L1-DESIGN-0001", "index.html"),
    readOutput("unreal", "index.html"),
    readOutput("unreal", "unreal-control-rig-ik", "ik-retargeter-setup", "index.html"),
    readOutput("sitemap.xml"),
    readOutput("robots.txt"),
  ]);
  assert.match(principleHtml, /Design for the player/);
  assert.match(unrealHtml, /What are you building or fixing/);
  assert.match(unrealHtml, /30 skills and 272 focused references/);
  assert.match(ikHtml, /IK Rig and Retargeter setup/);
  assert.match(ikHtml, /ik-retargeter-setup\.md/);
  assert.match(principleHtml, new RegExp(`${siteUrl}/principles/GDC-L1-DESIGN-0001/`));
  assert.equal((sitemap.match(/<url>/g) ?? []).length, 486);
  assert.match(robots, new RegExp(`${siteUrl}/sitemap.xml`));

  await Promise.all([
    access(path.join(output, "downloads", "game-development-field-guide.pdf")),
    access(path.join(output, "downloads", "game-development-field-guide.docx")),
    access(path.join(output, "data", "principles.jsonl")),
    access(path.join(output, "data", "manifest.json")),
    access(path.join(output, "data", "unreal-skills.json")),
    access(path.join(output, "data", "unreal-skills.jsonl")),
    access(path.join(output, "downloads", "unreal-engine-5.8-ai-skills.zip")),
  ]);
});

test("public Unreal corpus contains no private project or studio markers", async () => {
  const blocked = [
    /GDC-L[3-9]/i,
    /principles[\\/]L3/i,
    /L3-studio/i,
    /private L3/i,
    /(?:this|our) studio/i,
    /studio-specific/i,
    /internal (?:game|project|studio) source/i,
  ];
  const pending = [path.join(root, "skills")];
  const files = [];
  while (pending.length) {
    const current = pending.pop();
    for (const entry of await readdir(current, { withFileTypes: true })) {
      const target = path.join(current, entry.name);
      if (entry.isDirectory()) pending.push(target);
      else if (/\.(?:md|yaml)$/.test(entry.name)) files.push(target);
    }
  }
  for (const file of files) {
    const text = await readFile(file, "utf8");
    for (const pattern of blocked) assert.doesNotMatch(text, pattern, `${file} contains ${pattern}`);
  }
});

test("human companions require re-review when a linked source changes", async () => {
  const review = JSON.parse(await readFile(path.join(root, "content", "guide-source-review.json"), "utf8"));
  for (const guide of guides) {
    for (const step of guide.steps) {
      const text = await readFile(path.join(root, "content", "principles", step.id + ".md"), "utf8");
      const hash = crypto.createHash("sha256").update(text.replace(/\r\n/g, "\n")).digest("hex");
      assert.equal(hash, review.sources[step.id], "Review the human guide against updated source " + step.id);
    }
  }
});

test("plain-language search reaches real focused references", async () => {
  const skills = JSON.parse(await readFile(path.join(root, "app", "data", "unreal-skills.json"), "utf8"));
  const records = skills.flatMap(skill => skill.references.map(ref => {
    const markdown = withoutTitle(ref.webMarkdown), titles = headings(markdown);
    let index = 0;
    return {
      id: skill.slug + "/" + ref.slug, title: ref.title, topic: skill.title, href: "/unreal/" + skill.slug + "/" + ref.slug,
      kind: "Unreal task", scope: "unreal",
      sections: markdown.split(/(?=^#{1,6} )/m).filter(p => p.trim()).map(part => {
        const h = /^#{1,6} /.test(part) ? titles[index++] : undefined;
        return { heading: h?.title ?? "", anchor: h?.id ?? "", text: plainText(part) };
      }),
    };
  }));
  for (const [query, expected] of [
    ["lighting noise", "/unreal-lighting/diagnostics"],
    ["noisy lights", "/unreal-lighting/diagnostics"],
    ["IK retargeter", "/unreal-control-rig-ik/ik-retargeter-setup"],
    ["foot sliding", "/unreal-control-rig-ik/symptom-diagnostics"],
    ["missing packaged asset", "/unreal-packaging-deployment/"],
  ]) {
    const results = searchLibrary(records, query, "unreal");
    assert.ok(results.slice(0, 5).some(r => r.href.includes(expected)), query + " must reach a useful reference in the first five results");
    assert.equal(new Set(results.map(r => r.id)).size, results.length);
    for (const result of results.slice(0, 5)) {
      const [route, anchor] = result.resultHref.split("#");
      const html = await readOutput(route.slice(1), "index.html");
      if (anchor) assert.ok(html.includes('id="' + anchor + '"'), "Missing search anchor " + result.resultHref);
    }
  }
  assert.equal(searchLibrary(records, "zzuncoveredquestionzz").length, 0);
  assert.equal(searchLibrary(records, "lighting", "general").length, 0);
});

test("every local navigation destination exists in the static export", async () => {
  const pending = [output], pages = [], known = new Set();
  while (pending.length) {
    const directory = pending.pop();
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const target = path.join(directory, entry.name);
      if (entry.isDirectory()) pending.push(target);
      else { known.add(target); if (entry.name === "index.html") pages.push(target); }
    }
  }
  for (const page of pages) {
    const html = await readFile(page, "utf8");
    for (const match of html.matchAll(/href="([^"]+)"/g)) {
      const href = match[1].replaceAll("&amp;", "&");
      if (!href.startsWith("/") || href.startsWith("//")) continue;
      const pathname = decodeURIComponent(href.split(/[?#]/)[0]).replace(new RegExp("^" + basePath), "");
      const target = path.join(output, pathname);
      assert.ok(known.has(target) || known.has(path.join(target, "index.html")), page + " links to missing " + href);
    }
  }
});

test("reading templates retain boundaries, chapter maps, and human-oriented overviews", async () => {
  const principle = await readOutput("principles", "GDC-L1-PROTO-0001", "index.html");
  assert.ok(principle.indexOf('id="does-not-apply-exceptions"') < principle.indexOf('id="rationale"'));
  assert.match(principle, /Some experiences aren/);
  const skill = await readOutput("unreal", "unreal-control-rig-ik", "index.html");
  assert.doesNotMatch(skill, /<h[1-6][^>]*>Required answer format<\/h/);
  assert.match(skill, /Choose a task/);
  const ref = await readOutput("unreal", "unreal-control-rig-ik", "symptom-diagnostics", "index.html");
  assert.match(ref, /diagnostic-ladder/);
  assert.match(ref, /aria-current="page"/);
  assert.match(ref, /mobile-contents/);
  assert.match(ref, /Sources and version/);
});
