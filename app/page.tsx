import { assetPath, domainInfo, domainOrder } from "./lib/content";

const paths = [
  ["level-blockout", "01", "Design a playable level", "Test layout, scale, and route choices before committing to detail."],
  ["prototype", "02", "Turn an idea into a prototype", "Find the question worth testing, then build just enough to answer it."],
  ["scope", "03", "Keep a project within reach", "Choose what matters, account for hidden work, and leave room to learn."],
  ["playtest", "04", "Learn from a playtest", "Observe what players do and turn the evidence into your next experiment."],
];
export default function Home() {
  return <div className="field-home shell">
    <header className="field-intro">
      <p className="kicker">An open handbook for making games</p>
      <h1>Good questions.<br /><em>Better game decisions.</em></h1>
      <p className="lede">Practical principles, their exceptions, and the steps to put them to work. Read a guide, explore a subject, or find an answer for the task in front of you.</p>
      <form className="field-search" action={assetPath("/search")}>
        <label className="sr-only" htmlFor="home-search">Search the handbook</label>
        <input id="home-search" name="q" type="search" placeholder="Try “prototype”, “foot sliding”, or “lighting noise”" />
        <button className="button button--ink" type="submit">Search</button>
      </form>
      <p className="quiet">Free to read. No account. <a href={assetPath("/downloads")}>Take it offline.</a></p>
    </header>
    <section className="home-paths" aria-labelledby="start-heading">
      <div className="section-line"><div><p className="kicker">Start with a question</p><h2 id="start-heading">What are you working on?</h2></div><a href={assetPath("/guide")}>New here? Start here →</a></div>
      <div className="path-grid">{paths.map(([slug, n, title, description]) => <a className="path-card" href={assetPath("/guide/" + slug)} key={slug}><span className="path-number">{n}</span><h3>{title}</h3><p>{description}</p><span className="card-action">Read the guide →</span></a>)}</div>
    </section>
    <section className="home-shelves" aria-labelledby="topics-heading">
      <div><p className="kicker">The wider craft</p><h2 id="topics-heading">Find your subject.</h2><p>146 engine-independent principles, organized into 24 areas of development. Each includes conditions, exceptions, and a source trail.</p><a className="text-link" href={assetPath("/topics")}>Browse all topics →</a></div>
      <div className="topic-shortlist">{domainOrder.filter(c => ["DESIGN", "FEEL", "LEVEL", "PROTO", "PROD", "PLAYTEST"].includes(c)).map(c => <a href={assetPath("/topics/" + c.toLowerCase())} key={c}>{domainInfo[c].name}<span aria-hidden="true">↗</span></a>)}</div>
    </section>
    <section className="home-engine"><div><p className="kicker">Practical engine work</p><h2>Build it. Test it. Find out why it broke.</h2><p>Unreal Engine 5.8 tasks and troubleshooting, from animation retargeting to lighting and performance.</p></div><a className="button button--ink" href={assetPath("/unreal")}>Open the Unreal guides →</a></section>
    <section className="home-bottom"><div><h2>A guide, not a rulebook.</h2><p>Advice is useful when you know its limits. Read the exceptions, follow the sources, and let evidence from your own work change the decision.</p><a href={assetPath("/about")}>How to use the evidence →</a></div><div><h2>Bring your AI along.</h2><p>The same library is available as structured records and portable skills. Download it once and retrieve only what a task needs.</p><a href={assetPath("/for-ai")}>Set up local AI access →</a></div></section>
  </div>;
}
