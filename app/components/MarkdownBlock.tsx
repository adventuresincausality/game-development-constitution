import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { headingId } from "../lib/reading";

type MarkdownNode = { type: string; value?: string; children?: MarkdownNode[]; data?: { hProperties?: Record<string, string> } };
function anchorHeadings() {
  return (tree: MarkdownNode) => {
    const seen = new Map<string, number>();
    const nodeText = (node: MarkdownNode): string => node.value ?? node.children?.map(nodeText).join("") ?? "";
    const visit = (node: MarkdownNode) => {
      if (node.type === "heading") {
        const base = headingId(nodeText(node)); const count = seen.get(base) ?? 0; seen.set(base, count + 1);
        node.data = { ...node.data, hProperties: { ...node.data?.hProperties, id: count ? base + "-" + count : base } };
      }
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}

export function MarkdownBlock({ children, statement = false }: { children: string; statement?: boolean }) {
  return (
    <div className={statement ? "markdown markdown--statement" : "markdown"}>
      <ReactMarkdown remarkPlugins={[remarkGfm, anchorHeadings]} components={{ table: ({ children }) => <div className="table-scroll" tabIndex={0} role="region" aria-label="Scrollable reference table"><table>{children}</table></div> }}>{children}</ReactMarkdown>
    </div>
  );
}
