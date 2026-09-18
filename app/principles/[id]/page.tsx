import { pageMetadata } from "../../lib/seo";
import { StructuredData } from "../../components/StructuredData";
import { Reader } from "../../components/Reader";
import { GuideContinuation } from "../../components/GuideContinuation";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ConfidenceMeter } from "../../components/ConfidenceMeter";
import { CopyForAi } from "../../components/CopyForAi";
import { MarkdownBlock } from "../../components/MarkdownBlock";
import {
  assetPath,
  domainInfo,
  principleById,
  principles,
  sectionLabels,
  sectionOrder,
  siteUrl,
  sourceByKey,
} from "../../lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return principles.map((principle) => ({ id: principle.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const principle = principleById.get(id);
  if (!principle) return {};
  return pageMetadata(principle.title, principle.statement, `/principles/${principle.id}/`, true);
}

function RelationshipList({ label, ids }: { label: string; ids: string[] }) {
  if (!ids.length) return null;
  return (
    <div className="relationship-group">
      <span>{label}</span>
      <div>{ids.map((id) => {
        const related = principleById.get(id);
        return related ? <a key={id} href={assetPath(`/principles/${id}`)}>{id} · {related.title}</a> : null;
      })}</div>
    </div>
  );
}

export default async function PrinciplePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const principle = principleById.get(id);
  if (!principle) notFound();
  const citedSources = principle.sources.map(key => sourceByKey.get(key)).filter(Boolean);
  const order = ["Statement", "Applies when", "Does not apply / Exceptions", ...sectionOrder.filter(s => !["Statement", "Applies when", "Does not apply / Exceptions"].includes(s))];
  const sections = order.filter(s => principle.sections[s]);
  const siblings = principles.filter(p => p.domain === principle.domain);
  const current = "/principles/" + principle.id;
  return <Reader title={principle.title} current={current} chapter={{ title: domainInfo[principle.domain].name, href: "/topics/" + principle.domain.toLowerCase() }}
    links={siblings.map(p => ({ title: p.title, href: "/principles/" + p.id }))}
    toc={[...sections.map(s => ({ title: sectionLabels[s] ?? s, id: s.toLowerCase().replace(/[^a-z0-9]+/g, "-") })), { title: "Source trail", id: "sources" }]}>
    <StructuredData data={{ "@context": "https://schema.org", "@type": "Article", headline: principle.title, description: principle.statement, mainEntityOfPage: siteUrl + current + "/", citation: citedSources.map(s => s?.url).filter(Boolean), inLanguage: "en", isAccessibleForFree: true }} />
    <GuideContinuation id={principle.id} />
    {sections.map(section => {
      const slug = section.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      return <section id={slug} className={section === "Statement" ? "takeaway" : section === "Does not apply / Exceptions" ? "boundary" : ""} key={section}>
        <h2>{section === "Statement" ? "The principle" : sectionLabels[section] ?? section}</h2>
        <MarkdownBlock>{principle.sections[section]}</MarkdownBlock>
      </section>;
    })}
    <section id="connections"><h2>Connected principles</h2><RelationshipList label="Related" ids={principle.related} /><RelationshipList label="Depends on" ids={principle.depends_on} /><RelationshipList label="In tension with" ids={principle.conflicts_with} /></section>
    <section id="sources"><h2>Source trail</h2><p className="quiet">Evidence strength describes support for this guidance, not a probability that it is right for your situation.</p><ConfidenceMeter value={principle.confidence} />
      {citedSources.map(source => source && <div className="principle-source" key={source.key}><p><a href={source.url}>{source.citation}</a></p><a href={assetPath("/sources#" + source.key)}>Source notes →</a></div>)}
      <details className="record-details"><summary>Citation and record details</summary><p><code>{principle.id}</code> · {principle.type} guidance · {principle.status}</p><p>Recorded verification date: {principle.last_verified}. This is not a claim of an engine test.</p><CopyForAi content={principle.rawMarkdown + "\nCanonical URL: " + siteUrl + current + "/\nPublic edition: v1.2"} /></details>
    </section>
    <GuideContinuation id={principle.id} />
  </Reader>;
}
