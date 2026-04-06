"use client";

import { useState, useCallback, useEffect } from "react";

interface SortingStep {
  description: string;
  array: number[];
  comparing?: number[];
  swapping?: number[];
  sorted?: number[];
  pivot?: number;
}

interface SortingVisualizerProps {
  title?: string;
  description?: string;
  initialArray?: number[];
  algorithm?: "bubble" | "selection" | "insertion" | "quick";
}

const algorithms = {
  bubble: {
    name: "Bubble Sort",
    generate: (arr: number[]): SortingStep[] => {
      const steps: SortingStep[] = [];
      const array = [...arr];
      const n = array.length;
      const sorted: number[] = [];

      steps.push({
        description: `Starting with array: [${array.join(", ")}]`,
        array: [...array],
        sorted: [],
      });

      for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
          steps.push({
            description: `Comparing ${array[j]} and ${array[j + 1]}`,
            array: [...array],
            comparing: [j, j + 1],
            sorted: [...sorted],
          });

          if (array[j] > array[j + 1]) {
            [array[j], array[j + 1]] = [array[j + 1], array[j]];
            steps.push({
              description: `${array[j + 1]} > ${array[j]}, swapping!`,
              array: [...array],
              swapping: [j, j + 1],
              sorted: [...sorted],
            });
          }
        }
        sorted.unshift(n - 1 - i);
        steps.push({
          description: `${array[n - 1 - i]} is now in its sorted position`,
          array: [...array],
          sorted: [...sorted],
        });
      }
      sorted.unshift(0);
      steps.push({
        description: `Array is now sorted: [${array.join(", ")}]`,
        array: [...array],
        sorted: [...Array.from({ length: n }, (_, i) => i)],
      });

      return steps;
    },
  },
  selection: {
    name: "Selection Sort",
    generate: (arr: number[]): SortingStep[] => {
      const steps: SortingStep[] = [];
      const array = [...arr];
      const n = array.length;
      const sorted: number[] = [];

      steps.push({
        description: `Starting with array: [${array.join(", ")}]`,
        array: [...array],
        sorted: [],
      });

      for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        steps.push({
          description: `Finding minimum from index ${i}`,
          array: [...array],
          comparing: [i],
          sorted: [...sorted],
          pivot: i,
        });

        for (let j = i + 1; j < n; j++) {
          steps.push({
            description: `Comparing ${array[minIdx]} with ${array[j]}`,
            array: [...array],
            comparing: [minIdx, j],
            sorted: [...sorted],
            pivot: minIdx,
          });

          if (array[j] < array[minIdx]) {
            minIdx = j;
            steps.push({
              description: `New minimum found: ${array[minIdx]}`,
              array: [...array],
              comparing: [minIdx],
              sorted: [...sorted],
              pivot: minIdx,
            });
          }
        }

        if (minIdx !== i) {
          [array[i], array[minIdx]] = [array[minIdx], array[i]];
          steps.push({
            description: `Swapping ${array[minIdx]} to position ${i}`,
            array: [...array],
            swapping: [i, minIdx],
            sorted: [...sorted],
          });
        }

        sorted.push(i);
      }
      sorted.push(n - 1);

      steps.push({
        description: `Array is now sorted: [${array.join(", ")}]`,
        array: [...array],
        sorted: [...Array.from({ length: n }, (_, i) => i)],
      });

      return steps;
    },
  },
  insertion: {
    name: "Insertion Sort",
    generate: (arr: number[]): SortingStep[] => {
      const steps: SortingStep[] = [];
      const array = [...arr];
      const n = array.length;
      const sorted: number[] = [0];

      steps.push({
        description: `Starting with array: [${array.join(", ")}]`,
        array: [...array],
        sorted: [0],
      });

      for (let i = 1; i < n; i++) {
        const key = array[i];
        let j = i - 1;

        steps.push({
          description: `Picking ${key} to insert into sorted portion`,
          array: [...array],
          comparing: [i],
          sorted: [...sorted],
          pivot: i,
        });

        while (j >= 0 && array[j] > key) {
          steps.push({
            description: `${array[j]} > ${key}, shifting right`,
            array: [...array],
            comparing: [j, j + 1],
            sorted: [...sorted],
          });

          array[j + 1] = array[j];
          j--;
        }

        if (j !== i - 1) {
          array[j + 1] = key;
          steps.push({
            description: `Inserting ${key} at position ${j + 1}`,
            array: [...array],
            swapping: [j + 1],
            sorted: [...sorted],
          });
        }

        sorted.push(i);
      }

      steps.push({
        description: `Array is now sorted: [${array.join(", ")}]`,
        array: [...array],
        sorted: [...Array.from({ length: n }, (_, i) => i)],
      });

      return steps;
    },
  },
  quick: {
    name: "Quick Sort",
    generate: (arr: number[]): SortingStep[] => {
      const steps: SortingStep[] = [];
      const array = [...arr];

      steps.push({
        description: `Starting with array: [${array.join(", ")}]`,
        array: [...array],
        sorted: [],
      });

      const partition = (low: number, high: number): number => {
        const pivot = array[high];
        steps.push({
          description: `Choosing pivot: ${pivot} at index ${high}`,
          array: [...array],
          pivot: high,
          sorted: [],
        });

        let i = low - 1;

        for (let j = low; j < high; j++) {
          steps.push({
            description: `Comparing ${array[j]} with pivot ${pivot}`,
            array: [...array],
            comparing: [j, high],
            pivot: high,
            sorted: [],
          });

          if (array[j] < pivot) {
            i++;
            if (i !== j) {
              [array[i], array[j]] = [array[j], array[i]];
              steps.push({
                description: `${array[j]} < ${pivot}, swapping with position ${i}`,
                array: [...array],
                swapping: [i, j],
                pivot: high,
                sorted: [],
              });
            }
          }
        }

        if (i + 1 !== high) {
          [array[i + 1], array[high]] = [array[high], array[i + 1]];
          steps.push({
            description: `Placing pivot in correct position: ${i + 1}`,
            array: [...array],
            swapping: [i + 1, high],
            sorted: [],
          });
        }

        return i + 1;
      };

      const quickSort = (low: number, high: number) => {
        if (low < high) {
          const pi = partition(low, high);
          quickSort(low, pi - 1);
          quickSort(pi + 1, high);
        }
      };

      quickSort(0, array.length - 1);

      steps.push({
        description: `Array is now sorted: [${array.join(", ")}]`,
        array: [...array],
        sorted: [...Array.from({ length: array.length }, (_, i) => i)],
      });

      return steps;
    },
  },
};

export default function SortingVisualizer({
  title = "Sorting Algorithm Visualizer",
  description = "Watch how different sorting algorithms work step by step",
  initialArray = [64, 34, 25, 12, 22, 11, 90],
  algorithm: selectedAlgorithm = "bubble",
}: SortingVisualizerProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(800);
  const [currentAlgorithm, setCurrentAlgorithm] = useState(selectedAlgorithm);
  const [array, setArray] = useState(initialArray);

  const algo = algorithms[currentAlgorithm];
  const steps = algo.generate(array);
  const step = steps[currentStep];

  useEffect(() => {
    if (!isPlaying) return;

    const timeout = setTimeout(() => {
      if (currentStep < steps.length - 1) {
        setCurrentStep((c) => c + 1);
      } else {
        setIsPlaying(false);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [isPlaying, currentStep, steps.length, speed]);

  const handleReset = useCallback(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, []);

  const handleAlgorithmChange = useCallback((newAlgo: typeof currentAlgorithm) => {
    setCurrentAlgorithm(newAlgo);
    setCurrentStep(0);
    setIsPlaying(false);
  }, []);

  const maxVal = step?.array ? Math.max(...step.array) : 1;

  return (
    <div className="w-full rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {title}
          </h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(algorithms) as Array<keyof typeof algorithms>).map((key) => (
            <button
              key={key}
              onClick={() => handleAlgorithmChange(key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                currentAlgorithm === key
                  ? "bg-indigo-600 text-white"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
              }`}
            >
              {algorithms[key].name}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4 flex items-center justify-center gap-2">
        <button
          onClick={() => setCurrentStep((c) => Math.max(0, c - 1))}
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
          onClick={() => setCurrentStep((c) => Math.min(steps.length - 1, c + 1))}
          disabled={currentStep >= steps.length - 1}
          className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          Next ⏭
        </button>
      </div>

      <div className="mb-3 flex items-center justify-center gap-2">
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

      <div className="mb-4 flex items-center justify-center gap-1">
        {steps.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setCurrentStep(i);
              setIsPlaying(false);
            }}
            className={`h-2 rounded-full transition-all ${
              i === currentStep
                ? "w-8 bg-indigo-500"
                : i < currentStep
                ? "w-2 bg-indigo-300 dark:bg-indigo-700"
                : "w-2 bg-zinc-200 dark:bg-zinc-700"
            }`}
          />
        ))}
      </div>

      <div className="overflow-hidden rounded-lg bg-zinc-100 p-6 dark:bg-zinc-800">
        <div className="flex items-end justify-center gap-1">
          {step?.array.map((val, i) => {
            const isComparing = step.comparing?.includes(i);
            const isSwapping = step.swapping?.includes(i);
            const isSorted = step.sorted?.includes(i);
            const isPivot = step.pivot === i;

            return (
              <div key={i} className="flex flex-col items-center">
                <div
                  className={`flex w-8 items-center justify-center rounded-t-lg transition-all duration-300 ${
                    isSwapping
                      ? "bg-red-500 scale-110"
                      : isComparing
                      ? "bg-yellow-500 scale-105"
                      : isPivot
                      ? "bg-purple-500 scale-105"
                      : isSorted
                      ? "bg-green-500"
                      : "bg-indigo-500"
                  }`}
                  style={{ height: `${Math.max((val / maxVal) * 100, 20)}px` }}
                >
                  <span className="text-xs font-bold text-white">
                    {val}
                  </span>
                </div>
                <span className="mt-1 text-[10px] text-zinc-500">{i}</span>
              </div>
            );
          })}
        </div>
      </div>

      {step?.description && (
        <div className="mt-4 rounded-lg bg-indigo-50 p-4 dark:bg-indigo-950/50">
          <p className="text-sm text-indigo-700 dark:text-indigo-300">
            <span className="font-semibold">Step {currentStep + 1}/{steps.length}:</span> {step.description}
          </p>
        </div>
      )}

      <div className="mt-4 flex flex-wrap justify-center gap-3 text-xs">
        <div className="flex items-center gap-1">
          <div className="h-3 w-3 rounded bg-indigo-500" />
          <span className="text-zinc-600 dark:text-zinc-400">Unsorted</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="h-3 w-3 rounded bg-yellow-500" />
          <span className="text-zinc-600 dark:text-zinc-400">Comparing</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="h-3 w-3 rounded bg-red-500" />
          <span className="text-zinc-600 dark:text-zinc-400">Swapping</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="h-3 w-3 rounded bg-purple-500" />
          <span className="text-zinc-600 dark:text-zinc-400">Pivot</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="h-3 w-3 rounded bg-green-500" />
          <span className="text-zinc-600 dark:text-zinc-400">Sorted</span>
        </div>
      </div>
    </div>
  );
}