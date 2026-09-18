import { pageMetadata } from "../../lib/seo";
import { Reader } from "../../components/Reader";
import { orderedReferences, referenceRole } from "../../lib/unreal-reading";
import { humanSkillMarkdown } from "../../lib/reading";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CopyForAi } from "../../components/CopyForAi";
import { MarkdownBlock } from "../../components/MarkdownBlock";
import { assetPath } from "../../lib/content";
import { unrealSkillBySlug, unrealSkills } from "../../lib/unreal";

export const dynamicParams = false;

export function generateStaticParams() {
  return unrealSkills.map((skill) => ({ slug: skill.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const skill = unrealSkillBySlug.get(slug);
  if (!skill) return {};
  return pageMetadata(skill.title, skill.shortDescription, `/unreal/${skill.slug}/`);
}

export default async function UnrealSkillPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const skill = unrealSkillBySlug.get(slug); if (!skill) notFound();
  const refs = orderedReferences(skill);
  const workflow = humanSkillMarkdown(skill.webMarkdown);
  const current = "/unreal/" + skill.slug;
  return <Reader title={skill.title.replace(/^Unreal 5\.8\s+/, "")} intro={skill.shortDescription} eyebrow="Unreal Engine 5.8 · System guide" current={current} chapter={{ title: "Unreal", href: "/unreal" }}
    links={[{ title: "Overview", href: current }, ...refs.map(r => ({ title: r.title, href: current + "/" + r.slug }))]} toc={[{ id: "tasks", title: "Choose a task" }, { id: "workflow", title: "Workflow and boundaries" }, { id: "evidence", title: "Version and evidence" }]}>
    {skill.slug === "unreal-control-rig-ik" && <div className="takeaway"><h2>Transfer, correction, or authoring?</h2><p>Use the IK Retargeter to reuse animation across skeletons. Use focused IK or Control Rig for pose correction and authoring. If a pose is already wrong before an IK stage, start at that earlier stage.</p><a href={assetPath(current + "/symptom-diagnostics")}>Animation looks wrong? Follow the isolation ladder →</a></div>}
    <section id="tasks"><h2>Choose a task</h2>{["Choose an approach", "Build and understand", "Troubleshoot", "Sources"].map(role => <div className="task-group" key={role}><h3>{role}</h3><div className="reading-list">{refs.filter(r => referenceRole(r.slug) === role).map(r => <a key={r.slug} href={assetPath(current + "/" + r.slug)}>{r.title}<span>Open reference →</span></a>)}</div></div>)}</section>
    <section id="workflow"><h2>Workflow and boundaries</h2><p>Use these checks when a task crosses several systems. The focused references above contain the specific actions.</p><MarkdownBlock>{workflow}</MarkdownBlock></section>
    <section id="evidence"><h2>Version and evidence</h2><p>Targets Unreal Engine 5.8 documentation. This label does not establish that every procedure was tested in an editor or packaged build.</p><p><a href={assetPath(current + "/sources")}>Read the documentation sources and verification notes →</a></p><details className="record-details"><summary>Original AI skill and source files</summary><CopyForAi content={skill.rawMarkdown} /><p><a href={"https://github.com/adventuresincausality/game-development-constitution/tree/main/skills/" + skill.slug}>Open the complete skill on GitHub</a></p></details></section>
  </Reader>;
}
