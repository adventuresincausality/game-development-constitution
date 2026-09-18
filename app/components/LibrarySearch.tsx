"use client";
import { useMemo, useState, useSyncExternalStore } from "react";
import { searchLibrary, type SearchRecord } from "../lib/search-core";
const subscribe = (callback: () => void) => {
  window.addEventListener("popstate", callback); window.addEventListener("handbook-search", callback);
  return () => { window.removeEventListener("popstate", callback); window.removeEventListener("handbook-search", callback); };
};
export function LibrarySearch({ records, basePath }: { records: SearchRecord[]; basePath: string }) {
  const search = useSyncExternalStore(subscribe, () => window.location.search, () => "");
  const params = new URLSearchParams(search);
  const query = params.get("q") ?? "";
  const scope = ["general", "unreal"].includes(params.get("scope") ?? "") ? params.get("scope")! : "all";
  const [visible, setVisible] = useState(20);
  const results = useMemo(() => searchLibrary(records, query, scope), [records, query, scope]);
  function update(key: string, value: string) {
    const next = new URLSearchParams(window.location.search);
    if (value && value !== "all") next.set(key, value); else next.delete(key);
    window.history.replaceState(null, "", window.location.pathname + (next.size ? "?" + next.toString() : ""));
    window.dispatchEvent(new Event("handbook-search")); setVisible(20);
  }
  return <div className="library-search">
    <form className="field-search" action={basePath + "/search"} onSubmit={event => event.preventDefault()}><label className="sr-only" htmlFor="library-query">Search the handbook</label><input id="library-query" name="q" type="search" maxLength={160} autoComplete="off" value={query} onChange={e => update("q", e.target.value)} placeholder="What are you trying to learn, build, or fix?" /><button className="button button--ink" type="submit">Search</button></form>
    <div className="search-controls"><label htmlFor="search-scope">Search in</label><select id="search-scope" name="scope" value={scope} onChange={e => update("scope", e.target.value)}><option value="all">The whole handbook</option><option value="general">Engine-independent guidance</option><option value="unreal">Unreal Engine 5.8</option></select>{(query || scope !== "all") && <a href={basePath + "/search"}>Clear search</a>}</div>
    {!query && <p className="search-suggestions">Try: {["prototype", "scope creep", "IK retargeter", "foot sliding", "lighting noise"].map(q => <button key={q} onClick={() => update("q", q)} type="button">{q}</button>)}</p>}
    <p className="search-count" role="status">{results.length} {results.length === 1 ? "result" : "results"}{query ? " for “" + query + "”" : " across the library"}</p>
    {results.length ? <><ol className="search-results">{results.slice(0,visible).map(r => <li key={r.id}><p className="result-meta">{r.kind} · {r.scope === "unreal" ? "Unreal 5.8" : "Engine independent"}</p><h2><a href={basePath + r.resultHref}>{r.title}</a></h2><p>{r.excerpt}</p><span className="quiet">{r.topic}{r.matchedHeading ? " / " + r.matchedHeading : ""}</span></li>)}</ol>{results.length > visible && <button className="button button--outline" onClick={() => setVisible(v => v+20)}>Show more results</button>}</> : <section className="search-empty"><h2>No matching article found.</h2><p>Try fewer words, a system name, or a visible symptom. The library may not cover this question yet.</p>{scope !== "all" && <button className="button button--outline" onClick={() => update("scope","all")}>Search the whole handbook</button>}<p><a href={basePath + "/topics"}>Browse general topics</a> or <a href={basePath + "/unreal"}>browse Unreal tasks</a>.</p></section>}
  </div>;
}
