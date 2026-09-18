import { pageMetadata } from "../lib/seo";
import { PrincipleExplorer } from "../components/PrincipleExplorer";
import { principles } from "../lib/content";

export const metadata = pageMetadata("Explore principles", "Search and filter 146 engine-agnostic game-development principles by domain, type, and confidence.", "/explore/");

export default function ExplorePage() {
  return (
    <>
      <header className="page-hero page-hero--compact">
        <div className="shell">
          <p className="eyebrow">The complete public corpus</p>
          <h1>Find the principle for the decision in front of you.</h1>
          <p>Search plain language or narrow the corpus by craft, evidence strength, and kind of guidance.</p>
        </div>
      </header>
      <section className="section section--paper section--explore">
        <div className="shell">
          <PrincipleExplorer principles={principles} />
        </div>
      </section>
    </>
  );
}
