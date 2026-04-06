"use client";

import { useState } from "react";

interface CodeViewerProps {
  code: string;
  language?: string;
  title?: string;
}

export default function CodeViewer({ code, language = "typescript", title }: CodeViewerProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = code.split("\n");

  return (
    <div className="w-full">
      {title && (
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{title}</h3>
          <button
            onClick={handleCopy}
            className="rounded-md px-2 py-1 text-xs font-medium text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      )}
      <div className="overflow-hidden rounded-lg border border-zinc-200 bg-zinc-950 dark:border-zinc-700">
        <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2">
          <span className="text-xs font-medium text-zinc-400">{language}</span>
        </div>
        <pre className="overflow-x-auto p-4 text-sm">
          <code className="text-zinc-300">
            {lines.map((line, i) => (
              <div key={i} className="flex">
                <span className="w-8 flex-shrink-0 select-none text-right pr-4 text-zinc-600">
                  {i + 1}
                </span>
                <span className="flex-1">{line}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
