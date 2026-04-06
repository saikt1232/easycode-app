"use client";

import { useState, useCallback } from "react";

interface PlaygroundProps {
  algorithm: string;
  inputLabel?: string;
  inputPlaceholder?: string;
  runFunction: (input: number[]) => { steps: string[]; result: number };
  description?: string;
}

export default function AlgorithmPlayground({
  algorithm,
  inputLabel = "Enter numbers (comma-separated)",
  inputPlaceholder = "5, 3, 8, 1, 9, 2, 7",
  runFunction,
  description,
}: PlaygroundProps) {
  const [input, setInput] = useState<string>("");
  const [steps, setSteps] = useState<string[]>([]);
  const [result, setResult] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRun = useCallback(() => {
    setError(null);
    setSteps([]);
    setResult(null);

    try {
      const nums = input
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s !== "")
        .map((s) => {
          const num = parseInt(s, 10);
          if (isNaN(num)) throw new Error(`Invalid number: ${s}`);
          return num;
        });

      if (nums.length === 0) {
        setError("Please enter at least one number");
        return;
      }

      setIsRunning(true);
      
      setTimeout(() => {
        const { steps: stepList, result: res } = runFunction(nums);
        setSteps(stepList);
        setResult(res);
        setIsRunning(false);
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      setIsRunning(false);
    }
  }, [input, runFunction]);

  const handleClear = useCallback(() => {
    setInput("");
    setSteps([]);
    setResult(null);
    setError(null);
  }, []);

  return (
    <div className="w-full rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        {algorithm} Playground
      </h3>
      
      {description && (
        <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      )}

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={inputPlaceholder}
          className="flex-1 rounded-lg border border-zinc-300 px-4 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
        />
        <button
          onClick={handleRun}
          disabled={isRunning}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
        >
          {isRunning ? "Running..." : "Run"}
        </button>
        <button
          onClick={handleClear}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          Clear
        </button>
      </div>

      {error && (
        <div className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400">
          {error}
        </div>
      )}

      {steps.length > 0 && (
        <div className="mt-4">
          <h4 className="mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Execution Steps:
          </h4>
          <div className="space-y-1 rounded-lg bg-zinc-100 p-4 dark:bg-zinc-800">
            {steps.map((step, i) => (
              <div
                key={i}
                className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400"
              >
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-medium text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
                  {i + 1}
                </span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {result !== null && (
        <div className="mt-4 rounded-lg bg-green-50 p-4 dark:bg-green-950/30">
          <p className="text-sm font-medium text-green-700 dark:text-green-300">
            Result: <span className="font-mono text-lg">{result}</span>
          </p>
        </div>
      )}
    </div>
  );
}