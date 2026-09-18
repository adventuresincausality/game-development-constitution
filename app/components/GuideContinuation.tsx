"use client";
import { useSyncExternalStore } from "react";
import { guides } from "../lib/guides";
import { assetPath } from "../lib/catalog";
const subscribe = (cb: () => void) => { window.addEventListener("popstate", cb); return () => window.removeEventListener("popstate", cb); };
export function GuideContinuation({ id }: { id: string }) {
  const search = useSyncExternalStore(subscribe, () => window.location.search, () => "");
  const slug = new URLSearchParams(search).get("path");
  const guide = guides.find(g => g.slug === slug && g.steps.some(s => s.id === id));
  if (!guide) return null;
  const next = guide.steps[guide.steps.findIndex(s => s.id === id) + 1];
  return <nav className="path-continuation" aria-label="Continue this guide"><p>Reading path: <a href={assetPath("/guide/" + guide.slug)}>{guide.title}</a></p><a href={assetPath(next ? "/principles/" + next.id + "?path=" + guide.slug : "/guide/" + guide.slug + "#next")}>{next ? "Continue: " + next.title : "Return to the guide: try this next"} →</a></nav>;
}
