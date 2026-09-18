import { principles, domainInfo } from "./content";
import { unrealSkills } from "./unreal";
import { guides } from "./guides";
import { headings, plainText, withoutTitle } from "./reading";
import type { SearchRecord } from "./search-core";

function markdownSections(markdown: string) {
  const titles = headings(markdown);
  const parts = markdown.split(/(?=^#{1,6} )/m);
  let index = 0;
  return parts.filter(p => p.trim()).map(part => {
    const hasHeading = /^#{1,6} /.test(part);
    const h = hasHeading ? titles[index++] : undefined;
    return { heading: h?.title ?? "", anchor: h?.id ?? "", text: plainText(part) };
  });
}
export const searchRecords: SearchRecord[] = [
  ...guides.map(g => ({ id: "guide-" + g.slug, title: g.title, href: "/guide/" + g.slug, topic: "Guided learning", scope: "general" as const, kind: "Guide", sections: [{ heading: "", anchor: "", text: g.description + " " + g.audience + " " + g.caveat }, ...g.steps.map((s,i) => ({ heading: s.title, anchor: "step-" + (i+1), text: s.action }))] })),
  ...principles.map(p => ({ id: p.id, title: p.title, href: "/principles/" + p.id, topic: domainInfo[p.domain].name, keywords: p.tags.join(" ") + " " + p.id, scope: "general" as const, kind: "Principle", sections: Object.entries(p.sections).map(([heading,text]) => ({ heading, anchor: heading.toLowerCase().replace(/[^a-z0-9]+/g, "-"), text: plainText(text) })) })),
  ...unrealSkills.flatMap(s => s.references.map(r => ({ id: s.slug + "/" + r.slug, title: r.title, href: "/unreal/" + s.slug + "/" + r.slug, topic: s.title.replace(/^Unreal 5\.8\s+/, ""), scope: "unreal" as const, kind: r.slug === "sources" ? "Sources" : "Unreal task", sections: markdownSections(withoutTitle(r.webMarkdown)) }))),
];
