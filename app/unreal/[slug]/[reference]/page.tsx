import { pageMetadata } from "../../../lib/seo";
import { Reader } from "../../../components/Reader";
import { RetargetLadder } from "../../../components/RetargetLadder";
import { headings, withoutTitle } from "../../../lib/reading";
import { orderedReferences } from "../../../lib/unreal-reading";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CopyForAi } from "../../../components/CopyForAi";
import { MarkdownBlock } from "../../../components/MarkdownBlock";
import { assetPath } from "../../../lib/content";
import { unrealSkillBySlug } from "../../../lib/unreal";

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { slug: string } }) {
  const skill = unrealSkillBySlug.get(params.slug);
  return skill?.references.map((reference) => ({ reference: reference.slug })) ?? [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; reference: string }> }): Promise<Metadata> {
  const { slug, reference: referenceSlug } = await params;
  const skill = unrealSkillBySlug.get(slug);
  const reference = skill?.references.find((item) => item.slug === referenceSlug);
  if (!skill || !reference) return {};
  const title = `${reference.title} · ${skill.title}`;
  return pageMetadata(title, `Unreal Engine 5.8: ${reference.title}. ${skill.shortDescription}`, `/unreal/${slug}/${referenceSlug}/`, true);
}

export default async function UnrealReferencePage({ params }: { params: Promise<{ slug: string; reference: string }> }) {
  const { slug, reference: referenceSlug } = await params;
  const skill = unrealSkillBySlug.get(slug);
  const reference = skill?.references.find(item => item.slug === referenceSlug);
  if (!skill || !reference) notFound();
  const root = "/unreal/" + skill.slug;
  const markdown = withoutTitle(reference.webMarkdown);
  const refs = orderedReferences(skill);
  return <Reader title={reference.title} eyebrow="Unreal Engine 5.8 · Focused reference" current={root + "/" + reference.slug} chapter={{ title: skill.title.replace(/^Unreal 5\.8\s+/, ""), href: root }}
    links={[{ title: "System overview", href: root }, ...refs.map(r => ({ title: r.title, href: root + "/" + r.slug }))]} toc={[...headings(markdown).filter(h => h.level <= 3), { id: "evidence", title: "Sources and version" }]}>
    {skill.slug === "unreal-control-rig-ik" && reference.slug === "symptom-diagnostics" && <RetargetLadder />}
    <MarkdownBlock>{markdown}</MarkdownBlock>
    <section id="evidence" className="evidence-note"><h2>Sources and version</h2><p>Documentation target: Unreal Engine 5.8. Confirm behavior in your installed engine; no per-procedure test result is implied.</p>{reference.slug !== "sources" && <p><a href={assetPath(root + "/sources")}>Read this system’s sources and verification notes →</a></p>}<details className="record-details"><summary>Canonical reference and AI copy</summary><code>{skill.slug}/references/{reference.file}</code><p><a href={"https://github.com/adventuresincausality/game-development-constitution/blob/main/skills/" + skill.slug + "/references/" + reference.file}>Read the Markdown source</a></p><CopyForAi content={reference.rawMarkdown} /></details></section>
    <nav className="related-tasks" aria-label="Related tasks"><h2>Continue in this system</h2><a href={assetPath(root)}>Choose another task in {skill.title.replace(/^Unreal 5\.8\s+/, "")} →</a>{reference.slug !== "symptom-diagnostics" && refs.some(r => r.slug === "symptom-diagnostics") && <a href={assetPath(root + "/symptom-diagnostics")}>Something looks wrong? Open symptom diagnostics →</a>}</nav>
  </Reader>;
}
