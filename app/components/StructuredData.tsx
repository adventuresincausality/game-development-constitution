export function StructuredData({ data }: { data: Record<string, unknown> }) {
  // Escape markup delimiters even when a future title contains HTML-like text.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
