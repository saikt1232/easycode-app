"use client";

import { useState, useCallback } from "react";

interface Step {
  description: string;
  highlight?: number[];
  swap?: number[];
  result?: number[];
  codeLine?: number;
}

interface InteractiveArrayVisualizerProps {
  title: string;
  description?: string;
  steps: Step[];
  initialData?: number[];
}

export default function InteractiveArrayVisualizer({
  title,
  description,
  steps,
  initialData = [64, 34, 25, 12, 22, 11, 90],
}: InteractiveArrayVisualizerProps) {
  const [data, setData] = useState<number[]>(initialData);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(800);

  const step = steps[currentStep];
  const highlightedIndices = step?.highlight || [];
  const swapping = step?.swap;

  const handleStep = useCallback(
    (direction: "next" | "prev") => {
      if (direction === "next" && currentStep < steps.length - 1) {
        const nextStep = steps[currentStep + 1];
        if (nextStep.result) {
          setData(nextStep.result);
        }
        setCurrentStep((c) => c + 1);
      } else if (direction === "prev" && currentStep > 0) {
        setCurrentStep((c) => c - 1);
        const prevStep = steps[currentStep - 1];
        if (prevStep.result) {
          setData(prevStep.result);
        }
      }
      setIsPlaying(false);
    },
    [currentStep, steps]
  );

  const handleReset = useCallback(() => {
    setData(initialData);
    setCurrentStep(0);
    setIsPlaying(false);
  }, [initialData]);

  const handlePlay = useCallback(() => {
    if (currentStep >= steps.length - 1) {
      handleReset();
    }
    setIsPlaying(true);
  }, [currentStep, steps.length, handleReset]);

  return (
    <div className="w-full rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          {title}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-500">Speed:</span>
          <input
            type="range"
            min="200"
            max="1500"
            value={1600 - speed}
            onChange={(e) => setSpeed(1600 - parseInt(e.target.value))}
            className="h-1 w-20 rounded-full bg-zinc-200 dark:bg-zinc-700"
          />
        </div>
      </div>

      {description && (
        <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      )}

      <div className="mb-4 flex items-center justify-center gap-2">
        <button
          onClick={() => handleStep("prev")}
          disabled={currentStep === 0}
          className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          Previous
        </button>
        <button
          onClick={handleReset}
          className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          Reset
        </button>
        <button
          onClick={handlePlay}
          className="rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-indigo-500"
        >
          {isPlaying ? "Playing..." : currentStep >= steps.length - 1 ? "Replay" : "Play"}
        </button>
        <button
          onClick={() => handleStep("next")}
          disabled={currentStep >= steps.length - 1}
          className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          Next
        </button>
      </div>

      <div className="mb-4 flex items-center justify-center gap-2">
        <div className="flex items-center gap-1">
          {steps.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setCurrentStep(i);
                setIsPlaying(false);
              }}
              className={`h-2 w-8 rounded-full transition-all ${
                i === currentStep
                  ? "bg-indigo-500"
                  : i < currentStep
                  ? "bg-indigo-300 dark:bg-indigo-700"
                  : "bg-zinc-200 dark:bg-zinc-700"
              }`}
            />
          ))}
        </div>
        <span className="ml-2 text-xs text-zinc-500">
          {currentStep + 1} / {steps.length}
        </span>
      </div>

      <div className="overflow-hidden rounded-lg bg-zinc-100 p-6 dark:bg-zinc-800">
        <div className="flex items-end justify-center gap-2">
          {data.map((val, i) => {
            const isSwapping = swapping?.includes(i);
            const isHighlighted = highlightedIndices.includes(i);

            return (
              <div key={i} className="flex flex-col items-center">
                <div
                  className={`flex w-10 items-center justify-center rounded-t-lg transition-all duration-300 ${
                    isSwapping
                      ? "bg-red-500 scale-110"
                      : isHighlighted
                      ? "bg-indigo-500 scale-105"
                      : "bg-zinc-300 dark:bg-zinc-600"
                  }`}
                  style={{ height: `${Math.max((val / Math.max(...data, 1)) * 100, 20)}px` }}
                >
                  <span className="text-sm font-bold text-zinc-700 dark:text-zinc-200">
                    {val}
                  </span>
                </div>
                <span className="mt-1 text-xs text-zinc-500">{i}</span>
              </div>
            );
          })}
        </div>
      </div>

      {step?.description && (
        <div className="mt-4 rounded-lg bg-indigo-50 p-4 dark:bg-indigo-950/50">
          <p className="text-sm text-indigo-700 dark:text-indigo-300">
            <span className="font-semibold">Step {currentStep + 1}:</span> {step.description}
          </p>
        </div>
      )}
    </div>
  );
}