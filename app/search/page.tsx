import { LibrarySearch } from "../components/LibrarySearch";
import { searchRecords } from "../lib/search-index";
import { assetPath, siteUrl } from "../lib/content";
export const metadata = { title: "Search the handbook", description: "Find a principle, learning guide, or Unreal Engine task.", robots: { index: false, follow: true }, alternates: { canonical: siteUrl + "/search/" } };
export default function SearchPage() {
  return <div className="shell directory-page search-page"><header><p className="kicker">Find a useful answer</p><h1>Search the handbook.</h1><p>Guides, principles, and focused Unreal references—in one place.</p></header><LibrarySearch records={searchRecords} basePath={assetPath("")} /><noscript>Interactive search needs JavaScript. You can still browse <a href={assetPath("/topics")}>all topics</a> and <a href={assetPath("/unreal")}>Unreal tasks</a>.</noscript></div>;
}
