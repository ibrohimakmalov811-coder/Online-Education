// components/CodeBlock.jsx
"use client";

import { useState } from "react";

export default function CodeBlock({ code, lang = "text" }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  return (
    <div className="relative rounded-xl bg-black/80 border border-white/10 overflow-hidden my-3">
      <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10">
        <span className="text-xs text-muted uppercase tracking-wide">{lang}</span>
        <button
          onClick={handleCopy}
          className="text-xs font-medium px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white"
        >
          {copied ? "Nusxalandi ✓" : "Copy"}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-sm text-white/90 leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}