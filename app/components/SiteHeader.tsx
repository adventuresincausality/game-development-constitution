"use client";
import { usePathname } from "next/navigation";
import { assetPath } from "../lib/catalog";

const nav = [
  ["Guide", "/guide"],
  ["Topics", "/topics"],
  ["Unreal", "/unreal"],
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="brand" href={assetPath("/")} aria-label="The Game Development Constitution home">
          <span className="brand__mark" aria-hidden="true">GDC</span>
          <span className="brand__name">Game Development Constitution</span>
        </a>
        <nav className="site-nav" aria-label="Primary navigation">
          {nav.map(([label, href]) => <a key={href} href={assetPath(href)} aria-current={pathname?.startsWith(href) ? "page" : undefined}>{label}</a>)}
        </nav>
        <a className="button button--small button--ink header-cta" href={assetPath("/search")}>Search</a>
        <nav className="utility-nav" aria-label="Resources"><a href={assetPath("/downloads")}>Downloads</a><a href={assetPath("/for-ai")}>For AI</a></nav>
      </div>
    </header>
  );
}
