import { pageMetadata } from "../lib/seo";
import { Reader } from "../components/Reader";
import { assetPath } from "../lib/content";
import { guides, guideLinks } from "../lib/guides";
export const metadata = pageMetadata("Start here", "Practical game-development learning paths: prototype an idea, control scope, run a playtest, and build a playable level.", "/guide/");
export default function GuidePage() {
  return <Reader title="A handbook you can enter anywhere." intro="Start with your current question. These short paths connect useful principles without turning game development into a mandatory sequence." current="/guide" chapter={{ title: "Guide", href: "/guide" }} links={guideLinks} toc={[{ id: "paths", title: "Choose a path" }, { id: "use", title: "Read with context" }]}>
    <section id="paths"><h2>Choose a path</h2><div className="reading-list">{guides.map(g => <a href={assetPath("/guide/" + g.slug)} key={g.slug}><h3>{g.title}</h3><p>{g.description}</p><span>Open guide →</span></a>)}</div></section>
    <section id="use"><h2>Read with context</h2><p>Begin with the recommendation, then check when it applies and what would make it a bad fit. A principle is a starting point for judgment, not a substitute for evidence from your game.</p><p>Planning, prototyping, testing, accessibility, and performance overlap. Return to an earlier question whenever your work reveals a new uncertainty.</p><p>Already know what you need? <a href={assetPath("/topics")}>Browse a topic</a>, <a href={assetPath("/search")}>search the library</a>, or <a href={assetPath("/unreal")}>open a practical Unreal task</a>.</p></section>
  </Reader>;
}
