import type { Metadata } from "next";
import { siteUrl } from "./catalog";

export const siteName = "Game Development Constitution";
export function canonicalUrl(path: string) {
  return siteUrl.replace(/\/$/, "") + (path === "/" ? "/" : "/" + path.replace(/^\/+|\/+$/g, "") + "/");
}
export function descriptionText(text: string, limit = 165) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= limit) return clean;
  const head = clean.slice(0, limit - 1);
  return head.slice(0, head.lastIndexOf(" ")) + "…";
}
export function pageMetadata(title: string, description: string, path: string, article = false): Metadata {
  const url = canonicalUrl(path);
  const summary = descriptionText(description);
  const images = [{ url: siteUrl + "/social-preview.png", width: 1536, height: 1024, alt: "Game Development Constitution field guide" }];
  return {
    title, description: summary, alternates: { canonical: url },
    openGraph: { title, description: summary, url, siteName, type: article ? "article" : "website", images },
    twitter: { card: "summary_large_image", title, description: summary, images: images.map(image => image.url) },
  };
}
