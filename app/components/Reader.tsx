import { StructuredData } from "./StructuredData";
import { canonicalUrl } from "../lib/seo";
import type { ReactNode } from "react";
import { assetPath } from "../lib/content";

export type ReadingLink = { title: string; href: string };
export function Reader({ title, intro, eyebrow = "Engine-independent guidance", current, chapter, links, toc = [], children }: {
  title: string; intro?: string; eyebrow?: string; current: string; chapter: ReadingLink;
  links: ReadingLink[]; toc?: { title: string; id: string }[]; children: ReactNode;
}) {
  const contents = <nav aria-label="Chapter contents"><a className="chapter-parent" href={assetPath(chapter.href)}>{chapter.title}</a>{links.map(link => <a key={link.href} href={assetPath(link.href)} aria-current={current === link.href ? "page" : undefined}>{link.title}</a>)}</nav>;
  const onPage = <nav aria-label="On this page">{toc.map(link => <a key={link.id} href={"#" + link.id}>{link.title}</a>)}</nav>;
  const trail = [{ title: "Handbook", href: "/" }, ...(chapter.href !== current ? [chapter] : []), { title, href: current }];
  return <div className="reader-shell">
    <StructuredData data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: trail.map((entry, index) => ({ "@type": "ListItem", position: index + 1, name: entry.title, item: canonicalUrl(entry.href) })) }} />
    <aside className="reader-chapters"><p className="rail-title">Contents</p>{contents}<a className="rail-search" href={assetPath("/search")}>Search the whole handbook →</a></aside>
    <article className="reader-article">
      <details className="mobile-contents"><summary>Contents</summary>{contents}</details>
      <nav className="reader-breadcrumb" aria-label="Breadcrumb"><a href={assetPath("/")}>Handbook</a><span>/</span><a href={assetPath(chapter.href)}>{chapter.title}</a>{chapter.href !== current && <><span>/</span><span aria-current="page">{title}</span></>}</nav>
      <header className="reader-heading"><p className="kicker">{eyebrow}</p><h1>{title}</h1>{intro && <p className="lede">{intro}</p>}</header>
      {toc.length > 0 && <details className="mobile-toc"><summary>On this page</summary>{onPage}</details>}
      {children}
      <footer className="reader-feedback"><p>Something unclear or out of date?</p><a href={"https://github.com/adventuresincausality/game-development-constitution/issues/new?title=" + encodeURIComponent("Feedback: " + title) + "&body=" + encodeURIComponent("Page: https://adventuresincausality.com" + current + "/\n\nWhat needs attention:\n")}>Suggest a correction on GitHub ↗</a></footer>
    </article>
    <aside className="reader-toc"><p className="rail-title">On this page</p>{onPage}<a className="rail-search" href={assetPath("/downloads")}>Download for offline use</a></aside>
  </div>;
}
