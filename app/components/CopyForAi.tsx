"use client";

import { useState } from "react";

export function CopyForAi({ content }: { content: string }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true); setFailed(false);
      window.setTimeout(() => setCopied(false), 1800);
    } catch { setFailed(true); }
  }

  return (
    <><button className="button button--outline button--small" type="button" onClick={copy}>
      {copied ? "Copied" : "Copy for AI"}
    </button>{failed && <p role="status">Clipboard access was unavailable. Use the source file or downloads instead.</p>}</>
  );
}
