export type SearchRecord = {
  id: string; title: string; href: string; topic: string; keywords?: string; scope: "general" | "unreal"; kind: string;
  sections: { heading: string; anchor: string; text: string }[];
};
export function normalizeSearch(value: string) {
  return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
const synonymGroups = [
  ["noise", "noisy", "grain", "grainy"], ["lighting", "light", "lights", "illumination"],
  ["foot", "feet"], ["slide", "sliding", "slippage"], ["retarget", "retargeting", "retargeter"],
  ["animation", "animations", "anim"], ["prototype", "prototyping", "prototypes"],
  ["playtest", "playtesting", "playtests"], ["scope", "scoping"], ["splines", "spline"],
  ["stutter", "stuttering", "hitch", "hitches"], ["package", "packaging", "packaged"],
];
const ignored = new Set(["how", "do", "i", "the", "a", "an", "to", "is", "my", "in", "and", "for", "with"]);
function variants(term: string) { return synonymGroups.find(g => g.includes(term)) ?? [term]; }
function includesTerm(text: string, term: string) { return (" " + text + " ").includes(" " + term + " "); }
export function searchLibrary(records: SearchRecord[], query: string, scope = "all") {
  const normalized = normalizeSearch(query);
  const terms = normalized.split(" ").filter(t => t && !ignored.has(t));
  return records.filter(r => scope === "all" || r.scope === scope).flatMap(record => {
    const title = normalizeSearch(record.title), topic = normalizeSearch(record.topic);
    let best: { score: number; section: SearchRecord["sections"][number] } | undefined;
    for (const section of record.sections) {
      const heading = normalizeSearch(section.heading), text = normalizeSearch(section.text);
      const haystack = title + " " + topic + " " + heading + " " + text + " " + normalizeSearch(record.keywords ?? "");
      if (!terms.every(t => variants(t).some(v => includesTerm(haystack, v)))) continue;
      const score = (terms.length && title.includes(normalized) ? 60 : 0) + (normalized === normalizeSearch(record.id) ? 100 : 0)
        + terms.reduce((n, t) => n + (includesTerm(title, t) ? 18 : variants(t).some(v => includesTerm(title, v)) ? 12 : 0)
          + (variants(t).some(v => includesTerm(heading, v)) ? 8 : 0)
          + (variants(t).some(v => includesTerm(topic, v)) ? 3 : 0), 0)
        + (record.kind === "Guide" ? 3 : 0);
      if (!best || score > best.score) best = { score, section };
    }
    if (!best) return [];
    const matching = best.section;
    const lower = normalizeSearch(matching.text);
    const firstMatch = terms.flatMap(t => variants(t)).map(t => lower.indexOf(t)).filter(i => i >= 0).sort((a,b) => a-b)[0] ?? 0;
    // Normalization may shorten punctuation; the snippet is contextual, not an exact character highlight.
    const start = Math.max(0, firstMatch - 65);
    const excerpt = (start ? "…" : "") + matching.text.slice(start, start + 240) + (matching.text.length > start + 240 ? "…" : "");
    return [{ ...record, score: best.score, resultHref: record.href + (terms.length && matching.anchor ? "#" + matching.anchor : ""), excerpt, matchedHeading: matching.heading }];
  }).sort((a,b) => b.score - a.score || a.title.localeCompare(b.title));
}
