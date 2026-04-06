"use client";

import { useState, useCallback } from "react";

interface ListNode {
  val: number;
  next: ListNode | null;
}

interface LinkedListVisualizerProps {
  title?: string;
  description?: string;
  initialList?: number[];
}

interface LLStep {
  description: string;
  list: number[];
  current?: number;
  highlight?: number[];
  result?: number[];
  pointer1?: number;
  pointer2?: number;
}

const defaultSteps: LLStep[] = [
  { description: "Starting linked list", list: [1, 2, 3, 4, 5], highlight: [0] },
  { description: "Head points to node 1 (value: 1)", list: [1, 2, 3, 4, 5], current: 1, highlight: [0] },
  { description: "Traversing: move to node 2 (value: 2)", list: [1, 2, 3, 4, 5], current: 2, highlight: [1] },
  { description: "Traversing: move to node 3 (value: 3)", list: [1, 2, 3, 4, 5], current: 3, highlight: [2] },
  { description: "Traversing: move to node 4 (value: 4)", list: [1, 2, 3, 4, 5], current: 4, highlight: [3] },
  { description: "Traversing: move to node 5 (value: 5)", list: [1, 2, 3, 4, 5], current: 5, highlight: [4] },
  { description: "Reached end (null) - traversal complete!", list: [1, 2, 3, 4, 5], highlight: [] },
];

export default function LinkedListVisualizer({
  title = "Linked List Visualizer",
  description = "Visualize linked list operations step by step",
  initialList = [1, 2, 3, 4, 5],
}: LinkedListVisualizerProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(800);
  const [steps, setSteps] = useState<LLStep[]>(defaultSteps);

  const step = steps[currentStep];

  const handleNext = useCallback(() => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((c) => c + 1);
    } else {
      setIsPlaying(false);
    }
  }, [currentStep, steps.length]);

  const handlePrev = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep((c) => c - 1);
    }
  }, [currentStep]);

  const handleReset = useCallback(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, []);

  const generateReverseSteps = useCallback((list: number[]): LLStep[] => {
    const result: LLStep[] = [];
    
    result.push({
      description: `Original list: [${list.join(" → ")} → null]`,
      list,
    });

    let prev: number | null = null;
    let current = list[0];
    let nextVal: number | null = list[1] || null;

    result.push({
      description: `Initialize: prev = null, current = ${current}`,
      list,
      current,
      highlight: [0],
    });

    for (let i = 0; i < list.length; i++) {
      result.push({
        description: `Step ${i + 1}: Save next (${nextVal ?? "null"})`,
        list,
        current,
        pointer1: prev ?? undefined,
        pointer2: nextVal ?? undefined,
        highlight: [i],
      });

      const nextNodeVal = nextVal;
      nextVal = i + 2 < list.length ? list[i + 2] : null;
      
      result.push({
        description: `Reverse: node ${current} now points to ${prev ?? "null"}`,
        list,
        current,
        highlight: [i],
        result: [current, ...(prev !== null ? [prev] : [])],
      });

      prev = current;
      current = nextNodeVal!;
    }

    result.push({
      description: `Reverse complete! New head is ${prev}`,
      list: [...list].reverse(),
      highlight: [],
    });

    return result;
  }, []);

  const generateTwoPointerSteps = useCallback((list: number[], target: number): LLStep[] => {
    const result: LLStep[] = [];
    
    result.push({
      description: `Finding if pair sums to ${target}`,
      list,
    });

    let left = 0;
    let right = list.length - 1;

    result.push({
      description: `Initialize: left at index ${left} (${list[left]}), right at index ${right} (${list[right]})`,
      list,
      pointer1: left,
      pointer2: right,
    });

    while (left < right) {
      const sum = list[left] + list[right];
      result.push({
        description: `${list[left]} + ${list[right]} = ${sum}`,
        list,
        pointer1: left,
        pointer2: right,
        current: sum,
        highlight: [left, right],
      });

      if (sum === target) {
        result.push({
          description: `Found! ${list[left]} + ${list[right]} = ${target}`,
          list,
          pointer1: left,
          pointer2: right,
          highlight: [left, right],
          result: [list[left], list[right]],
        });
        return result;
      } else if (sum < target) {
        result.push({
          description: `${sum} < ${target}, move left pointer right`,
          list,
          pointer1: left,
          pointer2: right,
          highlight: [left, right],
        });
        left++;
      } else {
        result.push({
          description: `${sum} > ${target}, move right pointer left`,
          list,
          pointer1: left,
          pointer2: right,
          highlight: [left, right],
        });
        right--;
      }
    }

    result.push({
      description: `No pair found that sums to ${target}`,
      list,
      highlight: [],
    });

    return result;
  }, []);

  return (
    <div className="w-full rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          {title}
        </h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      </div>

      <div className="mb-4 flex flex-wrap justify-center gap-2">
        <button
          onClick={() => {
            setSteps(defaultSteps);
            setCurrentStep(0);
          }}
          className="rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-medium hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700"
        >
          Traversal
        </button>
        <button
          onClick={() => {
            setSteps(generateTwoPointerSteps(initialList, 9));
            setCurrentStep(0);
          }}
          className="rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-medium hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700"
        >
          Two Pointers
        </button>
      </div>

      <div className="mb-4 flex items-center justify-center gap-2">
        <button
          onClick={handlePrev}
          disabled={currentStep === 0}
          className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          ⏮ Previous
        </button>
        <button
          onClick={handleReset}
          className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          🔄 Reset
        </button>
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-indigo-500"
        >
          {isPlaying ? "⏸ Pause" : "▶ Play"}
        </button>
        <button
          onClick={handleNext}
          disabled={currentStep >= steps.length - 1}
          className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          Next ⏭
        </button>
      </div>

      <div className="mb-4 flex items-center justify-center gap-2">
        <input
          type="range"
          min="200"
          max="1500"
          value={1600 - speed}
          onChange={(e) => setSpeed(1600 - parseInt(e.target.value))}
          className="h-2 w-32 cursor-pointer rounded-lg bg-zinc-200 dark:bg-zinc-700"
        />
        <span className="text-xs text-zinc-500">Speed: {speed}ms</span>
      </div>

      <div className="overflow-hidden rounded-lg bg-zinc-100 p-8 dark:bg-zinc-800">
        <div className="flex items-center justify-center">
          <div className="flex items-center">
            {step?.list.map((val, i) => {
              const isHighlighted = step.highlight?.includes(i);
              const isPointer1 = step.pointer1 === i;
              const isPointer2 = step.pointer2 === i;
              const isCurrent = step.current === val;

              return (
                <div key={i} className="flex items-center">
                  <div
                    className={`relative flex flex-col items-center justify-center rounded-lg border-2 transition-all ${
                      isPointer1
                        ? "border-yellow-500 bg-yellow-50 dark:bg-yellow-950/50"
                        : isPointer2
                        ? "border-blue-500 bg-blue-50 dark:bg-blue-950/50"
                        : isCurrent
                        ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-950/50"
                        : isHighlighted
                        ? "border-green-500 bg-green-50 dark:bg-green-950/50"
                        : "border-zinc-300 dark:border-zinc-600"
                    }`}
                    style={{ minWidth: "60px", height: "50px" }}
                  >
                    <span className={`text-sm font-bold ${
                      isPointer1 || isPointer2 || isCurrent
                        ? "text-indigo-600 dark:text-indigo-400"
                        : "text-zinc-700 dark:text-zinc-300"
                    }`}>
                      {val}
                    </span>
                    {isPointer1 && (
                      <span className="absolute -top-6 text-xs font-medium text-yellow-600 dark:text-yellow-400">← left</span>
                    )}
                    {isPointer2 && (
                      <span className="absolute -bottom-6 text-xs font-medium text-blue-600 dark:text-blue-400">right →</span>
                    )}
                  </div>
                  {i < step.list.length - 1 && (
                    <div className="flex items-center px-2">
                      <div className="h-0.5 w-6 bg-zinc-400" />
                      <span className="text-xs text-zinc-500">→</span>
                    </div>
                  )}
                </div>
              );
            })}
            <div className="flex items-center px-2">
              <div className="h-0.5 w-6 bg-zinc-400" />
              <span className="text-xs text-zinc-500">→</span>
            </div>
            <div className="flex items-center justify-center rounded-lg border-2 border-zinc-300 bg-zinc-200 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-700">
              <span className="text-sm font-bold text-zinc-500">null</span>
            </div>
          </div>
        </div>
      </div>

      {step?.description && (
        <div className="mt-4 rounded-lg bg-indigo-50 p-4 dark:bg-indigo-950/50">
          <p className="text-sm text-indigo-700 dark:text-indigo-300">
            <span className="font-semibold">Step {currentStep + 1}/{steps.length}:</span>{" "}
            {step.description}
          </p>
        </div>
      )}

      {step?.result && (
        <div className="mt-4 rounded-lg bg-green-50 p-4 dark:bg-green-950/50">
          <p className="text-sm font-medium text-green-700 dark:text-green-300">
            Result: [{step.result.join(", ")}]
          </p>
        </div>
      )}

      <div className="mt-4 flex flex-wrap justify-center gap-3 text-xs">
        <div className="flex items-center gap-1">
          <div className="h-3 w-3 rounded border-2 border-yellow-500 bg-yellow-50" />
          <span className="text-zinc-600 dark:text-zinc-400">Left Pointer</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="h-3 w-3 rounded border-2 border-blue-500 bg-blue-50" />
          <span className="text-zinc-600 dark:text-zinc-400">Right Pointer</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="h-3 w-3 rounded border-2 border-indigo-500 bg-indigo-50" />
          <span className="text-zinc-600 dark:text-zinc-400">Current</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="h-3 w-3 rounded border-2 border-green-500 bg-green-50" />
          <span className="text-zinc-600 dark:text-zinc-400">Highlighted</span>
        </div>
      </div>
    </div>
  );
}