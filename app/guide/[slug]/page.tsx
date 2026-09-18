import { pageMetadata } from "../../lib/seo";
import { notFound } from "next/navigation";
import { Reader } from "../../components/Reader";
import { assetPath, principleById } from "../../lib/content";
import { guides, guideLinks } from "../../lib/guides";
export const dynamicParams = false;
export function generateStaticParams() { return guides.map(g => ({ slug: g.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const g = guides.find(g => g.slug === slug);
  return g ? pageMetadata(g.title, g.description, "/guide/" + slug, true) : {};
}
export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const g = guides.find(g => g.slug === slug); if (!g) notFound();
  const toc = [{ id: "before", title: "Before you begin" }, ...g.steps.map((s, i) => ({ id: "step-" + (i + 1), title: s.title })), { id: "example", title: "An example" }, { id: "next", title: "Try this next" }];
  return <Reader title={g.title} intro={g.description} current={"/guide/" + slug} chapter={{ title: "Guide", href: "/guide" }} links={guideLinks} toc={toc}>
    <section id="before"><div className="takeaway"><p><strong>Use this when:</strong> {g.audience}</p><p><strong>You will leave with:</strong> {g.outcome}</p></div><p className="boundary"><strong>Keep in mind:</strong> {g.caveat}</p></section>
    {slug === "level-blockout" && <p className="quiet">Further reading: <a href="https://book.leveldesignbook.com/">The Level Design Book</a>, whose practical chapters informed the linked principles. See each principle’s source trail for specific pages.</p>}
    {slug === "prototype" && <figure className="learning-loop"><ol><li>Ask a question</li><li>Build a test</li><li>Observe</li><li>Revise</li></ol><figcaption>The loop repeats as evidence changes the question. It is not a one-way production schedule.</figcaption></figure>}
    {g.steps.map((s,i) => <section id={"step-" + (i + 1)} key={s.id}><p className="kicker">Step {i + 1}</p><h2>{s.title}</h2><p>{s.action}</p><a className="source-reading" href={assetPath("/principles/" + s.id + "?path=" + slug)}>Read the full principle and its exceptions: {principleById.get(s.id)?.title} →</a></section>)}
    <section id="example"><h2>An example</h2><p>{g.example}</p><p className="quiet">Illustrative scenario, not a report of a tested project.</p></section>
    <section id="next" className="takeaway"><h2>Try this next</h2><p>{g.next}</p><a href={assetPath(slug === "prototype" ? "/guide/playtest" : "/topics")}>{slug === "prototype" ? "Continue: learn from a playtest" : "Explore the wider handbook"} →</a></section>
    <p className="quiet">This guide is an editorial companion to the linked principles. Their full conditions, disagreements, and source trails remain authoritative.</p>
  </Reader>;
}
