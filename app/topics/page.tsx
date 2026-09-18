import { pageMetadata } from "../lib/seo";
import { assetPath, domainInfo, domainOrder, domainCounts } from "../lib/content";
export const metadata = pageMetadata("Browse topics", "Browse 24 game-development topics, from level design and game feel to programming, production, playtesting, and shipping.", "/topics/");
export default function TopicsPage() {
  const groups = [...new Set(domainOrder.map(c => domainInfo[c].group))];
  return <div className="shell directory-page"><header><p className="kicker">Engine-independent guidance</p><h1>Explore the craft.</h1><p className="lede">Browse by subject, or <a href={assetPath("/guide")}>follow a short guided path</a> if you are not sure where to begin.</p></header>
    {groups.map(group => <section key={group}><h2>{group}</h2><div className="topic-directory">{domainOrder.filter(c => domainInfo[c].group === group).map(c => <a key={c} href={assetPath("/topics/" + c.toLowerCase())}><h3>{domainInfo[c].name}</h3><p>{domainInfo[c].description}</p><span>{domainCounts[c]} principles →</span></a>)}</div></section>)}
    <p><a href={assetPath("/explore")}>Open the complete principle index with evidence and type filters →</a></p>
  </div>;
}
