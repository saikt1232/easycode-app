"use client";

import { useState, useCallback } from "react";

interface CodeStep {
  line: number;
  description: string;
  variables?: Record<string, string | number | string[] | undefined>;
}

interface StepThroughCodeViewerProps {
  code: string;
  steps: CodeStep[];
  title?: string;
}

export default function StepThroughCodeViewer({
  code,
  steps,
  title = "Solution Walkthrough",
}: StepThroughCodeViewerProps) {
  const [currentStep, setCurrentStep] = useState(-1);
  const [copied, setCopied] = useState(false);

  const lines = code.split("\n");
  const currentCodeStep = currentStep >= 0 ? steps[currentStep] : null;

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [code]);

  const handleNext = useCallback(() => {
    setCurrentStep((c) => Math.min(c + 1, steps.length - 1));
  }, [steps.length]);

  const handlePrev = useCallback(() => {
    setCurrentStep((c) => Math.max(c - 1, -1));
  }, []);

  const handleReset = useCallback(() => {
    setCurrentStep(-1);
  }, []);

  return (
    <div className="w-full overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {title}
        </h3>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="rounded-md px-2 py-1 text-xs font-medium text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 border-b border-zinc-200 bg-zinc-50 px-4 py-2 dark:border-zinc-800 dark:bg-zinc-800/50">
        <button
          onClick={handlePrev}
          disabled={currentStep < 0}
          className="rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-medium disabled:cursor-not-allowed disabled:opacity-50 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          Previous
        </button>
        <button
          onClick={handleReset}
          className="rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          Reset
        </button>
        <button
          onClick={handleNext}
          disabled={currentStep >= steps.length - 1}
          className="rounded-md bg-indigo-600 px-4 py-1.5 text-xs font-medium text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {currentStep >= steps.length - 1 ? "Done" : "Next Step"}
        </button>
        <span className="ml-2 text-xs text-zinc-500">
          {currentStep < 0 ? "Press Next to start" : `${currentStep + 1} / ${steps.length}`}
        </span>
      </div>

      <div className="grid md:grid-cols-2">
        <div className="overflow-x-auto">
          <pre className="p-4 text-sm">
            <code className="text-zinc-300">
              {lines.map((line, i) => {
                const isActive = currentCodeStep?.line === i + 1;
                const isPast = currentStep >= 0 && steps[currentStep]?.line > i + 1;

                return (
                  <div
                    key={i}
                    className={`flex transition-all duration-200 ${
                      isActive
                        ? "bg-indigo-500/20 ring-1 ring-indigo-500"
                        : isPast
                        ? "opacity-60"
                        : ""
                    }`}
                  >
                    <span className="w-10 flex-shrink-0 select-none text-right pr-4 text-zinc-600">
                      {i + 1}
                    </span>
                    <span
                      className={`flex-1 ${
                        isActive ? "text-indigo-300 font-medium" : ""
                      }`}
                    >
                      {line}
                    </span>
                  </div>
                );
              })}
            </code>
          </pre>
        </div>

        <div className="border-t border-l border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-800/50 md:border-t-0">
          {currentCodeStep ? (
            <div className="space-y-4">
              <div className="rounded-lg bg-indigo-100 p-3 dark:bg-indigo-900/30">
                <p className="text-sm font-medium text-indigo-700 dark:text-indigo-300">
                  Line {currentCodeStep.line}
                </p>
                <p className="mt-1 text-sm text-indigo-600 dark:text-indigo-400">
                  {currentCodeStep.description}
                </p>
              </div>

              {currentCodeStep.variables && (
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold uppercase text-zinc-500">
                    Variables
                  </h4>
                  <div className="space-y-1">
                    {Object.entries(currentCodeStep.variables).map(
                      ([key, value]) => (
                        <div
                          key={key}
                          className="flex items-center justify-between rounded bg-white px-3 py-1.5 dark:bg-zinc-900"
                        >
                          <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
                            {key}
                          </span>
                          <span className="font-mono text-sm font-medium text-zinc-900 dark:text-zinc-100">
                            {Array.isArray(value)
                              ? `[${value.join(", ")}]`
                              : String(value)}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <div className="mb-2 text-4xl">👆</div>
                <p className="text-sm text-zinc-500">
                  Click "Next Step" to start the walkthrough
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {currentStep >= steps.length - 1 && (
        <div className="border-t border-zinc-200 bg-green-50 p-4 dark:border-zinc-800 dark:bg-green-950/30">
          <p className="text-center text-sm font-medium text-green-700 dark:text-green-300">
            ✅ Algorithm completed! You&apos;ve stepped through the entire solution.
          </p>
        </div>
      )}
    </div>
  );
}