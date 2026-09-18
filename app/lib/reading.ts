export function plainText(markdown: string) {
  return markdown.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*_`>#]/g, "").replace(/\s+/g, " ").trim();
}
export function headingId(text: string) {
  return plainText(text).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section";
}
export function headings(markdown: string) {
  const seen = new Map<string, number>();
  let fenced = false;
  return markdown.split("\n").flatMap(line => {
    if (/^\s*(```|~~~)/.test(line)) { fenced = !fenced; return []; }
    const match = !fenced && line.match(/^(#{1,6})\s+(.+?)(?:\s+#+)?$/);
    if (!match) return [];
    const title = plainText(match[2]);
    const base = headingId(title);
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    return [{ title, id: n ? base + "-" + n : base, level: match[1].length }];
  });
}
export function withoutTitle(markdown: string) { return markdown.replace(/^# [^\n]+\n+/, ""); }
export function humanSkillMarkdown(markdown: string) {
  return withoutTitle(markdown).split(/(?=^## )/m)
    .filter(section => !/^## (?:Required answer format|Answer contract|Output contract|Response format)/i.test(section))
    .join("");
}
