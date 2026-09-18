import { pageMetadata } from "../lib/seo";
import { assetPath } from "../lib/content";
import { unrealSkills } from "../lib/unreal";
import { unrealTasks } from "../lib/unreal-reading";
export const metadata = pageMetadata("Unreal Engine 5.8 guides", "Practical tasks and troubleshooting for Unreal Engine 5.8.", "/unreal/");
export default function UnrealPage() {
  const categories = [...new Set(unrealSkills.map(s => s.category))];
  return <div className="shell directory-page"><header><p className="kicker">Practical engine work · Unreal Engine 5.8</p><h1>What are you building or fixing?</h1><p className="lede">Start with a task, or browse the system you are working in. 30 skills and 272 focused references, with their sources.</p><form className="field-search" action={assetPath("/search")}><input type="hidden" name="scope" value="unreal" /><label className="sr-only" htmlFor="unreal-query">Search Unreal guides</label><input id="unreal-query" type="search" name="q" placeholder="Try “IK retargeter”, “foot sliding”, or “lighting noise”" /><button className="button button--ink">Search</button></form></header>
    {["Build something", "Fix a problem"].map(kind => <section key={kind}><h2>{kind}</h2><div className="task-directory">{unrealTasks.filter(t => t.kind === kind).map(t => <a href={assetPath(t.href)} key={t.href}><h3>{t.title}</h3><p>{t.copy}</p><span>Open task →</span></a>)}</div></section>)}
    <section id="skills"><h2>Browse all systems</h2>{categories.map(category => <section className="system-group" key={category}><h3>{category}</h3><div className="system-links">{unrealSkills.filter(s => s.category === category).map(s => <a href={assetPath("/unreal/" + s.slug)} key={s.slug}>{s.title.replace(/^Unreal 5\.8\s+/, "")}<span>{s.referenceCount} references</span></a>)}</div></section>)}</section>
    <section className="takeaway"><h2>Use the library offline</h2><p>The ZIP preserves all skill folders, source trails, and AI routing instructions.</p><a className="button button--ink" href={assetPath("/downloads/unreal-engine-5.8-ai-skills.zip")}>Download all Unreal skills</a> <a href={assetPath("/for-ai")}>AI setup guide →</a></section>
    <p className="quiet">Independent educational guidance, not official Epic Games documentation. Version labels identify the documentation target, not a guarantee of practical testing. Verify against your installed build. <a href={assetPath("/unreal/legal")}>Publication and trademark notice</a>.</p>
  </div>;
}
