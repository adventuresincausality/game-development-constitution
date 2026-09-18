import { pageMetadata } from "../../lib/seo";
import { notFound } from "next/navigation";
import { Reader } from "../../components/Reader";
import { assetPath, domainInfo, domainOrder, principles } from "../../lib/content";
import { guides } from "../../lib/guides";
export const dynamicParams = false;
export function generateStaticParams() { return domainOrder.map(c => ({ domain: c.toLowerCase() })); }
export async function generateMetadata({ params }: { params: Promise<{ domain: string }> }) {
  const { domain } = await params; const info = domainInfo[domain.toUpperCase()];
  return info ? pageMetadata(info.name + " principles", info.description, "/topics/" + domain) : {};
}
export default async function TopicPage({ params }: { params: Promise<{ domain: string }> }) {
  const { domain } = await params; const code = domain.toUpperCase(); const info = domainInfo[code]; if (!info) notFound();
  const entries = principles.filter(p => p.domain === code);
  const guide = guides.find(g => g.steps.some(s => entries.some(p => p.id === s.id)));
  return <Reader title={info.name} intro={info.description} current={"/topics/" + domain} chapter={{ title: "Topics", href: "/topics" }} links={domainOrder.filter(c => domainInfo[c].group === info.group).map(c => ({ title: domainInfo[c].name, href: "/topics/" + c.toLowerCase() }))} toc={[{ id: "start", title: "Where to begin" }, { id: "principles", title: "All principles" }]}>
    <section id="start"><h2>Where to begin</h2>{guide ? <p><a href={assetPath("/guide/" + guide.slug)}>{guide.title}</a> connects the central ideas into a practical sequence.</p> : <p>Choose the principle closest to your current decision. Start with its recommendation and conditions, then follow connected principles if the decision crosses into another subject.</p>}<p>You do not need to read every entry. The list below keeps the whole topic available when you need a wider view.</p></section>
    <section id="principles"><h2>All principles</h2><div className="reading-list">{entries.map(p => <a key={p.id} href={assetPath("/principles/" + p.id)}><h3>{p.title}</h3><span>{p.type} guidance · Read conditions and exceptions →</span></a>)}</div></section>
  </Reader>;
}
