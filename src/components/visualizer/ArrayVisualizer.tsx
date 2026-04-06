"use client";

import { useState } from "react";

interface ArrayVisualizerProps {
  data: number[];
  highlight?: number[];
  title?: string;
}

export default function ArrayVisualizer({ data, highlight = [], title }: ArrayVisualizerProps) {
  const maxVal = Math.max(...data, 1);

  return (
    <div className="w-full">
      {title && <h3 className="mb-3 text-sm font-medium text-zinc-700 dark:text-zinc-300">{title}</h3>}
      <div className="flex items-end gap-1 rounded-lg bg-zinc-100 p-4 dark:bg-zinc-800">
        {data.map((val, i) => (
          <div
            key={i}
            className={`flex flex-1 flex-col items-center justify-end rounded-t transition-all duration-300 ${
              highlight.includes(i)
                ? "bg-indigo-500"
                : "bg-zinc-300 dark:bg-zinc-600"
            }`}
            style={{ height: `${Math.max((val / maxVal) * 120, 8)}px` }}
          >
            <span className="mt-1 text-[10px] font-medium text-zinc-600 dark:text-zinc-300">
              {val}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
