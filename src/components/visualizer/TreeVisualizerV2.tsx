"use client";

import { useState, useCallback } from "react";

interface TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

interface TreeVisualizerV2Props {
  title?: string;
  description?: string;
  root?: TreeNode;
}

type TraversalType = "inorder" | "preorder" | "postorder" | "levelorder";

const sampleTree: TreeNode = {
  val: 10,
  left: {
    val: 5,
    left: { val: 3, left: null, right: { val: 4, left: null, right: null } },
    right: { val: 7, left: { val: 6, left: null, right: null }, right: { val: 8, left: null, right: null } },
  },
  right: {
    val: 15,
    left: { val: 12, left: { val: 11, left: null, right: null }, right: { val: 13, left: null, right: null } },
    right: { val: 18, left: { val: 17, left: null, right: null }, right: { val: 20, left: null, right: null } },
  },
};

interface TraversalStep {
  description: string;
  current?: number;
  visited: number[];
  queue?: number[];
  stack?: number[];
}

export default function TreeVisualizerV2({
  title = "Binary Tree Visualizer",
  description = "Explore tree traversals step by step",
  root = sampleTree,
}: TreeVisualizerV2Props) {
  const [traversalType, setTraversalType] = useState<TraversalType>("inorder");
  const [currentStep, setCurrentStep] = useState(0);
  const [steps, setSteps] = useState<TraversalStep[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(800);

  const generateTraversalSteps = useCallback((type: TraversalType): TraversalStep[] => {
    const result: TraversalStep[] = [];
    const visited: number[] = [];

    if (type === "inorder") {
      const stack: TreeNode[] = [];
      let node: TreeNode | null = root;
      
      result.push({
        description: "Starting Inorder Traversal: Left → Root → Right",
        visited: [],
        stack: [],
      });

      while (node || stack.length > 0) {
        while (node) {
          stack.push(node);
          result.push({
            description: `Going left from ${node.val}, pushing to stack`,
            current: node.val,
            visited: [...visited],
            stack: stack.map((n) => n.val),
          });
          node = node.left;
        }
        
        node = stack.pop()!;
        visited.push(node.val);
        result.push({
          description: `Popped ${node.val} from stack, visiting it`,
          current: node.val,
          visited: [...visited],
          stack: stack.map((n) => n.val),
        });

        node = node.right;
      }
    } else if (type === "preorder") {
      const stack: TreeNode[] = [root];
      
      result.push({
        description: "Starting Preorder Traversal: Root → Left → Right",
        visited: [],
        stack: [root.val],
      });

      while (stack.length > 0) {
        const node = stack.pop()!;
        visited.push(node.val);
        result.push({
          description: `Visiting ${node.val}`,
          current: node.val,
          visited: [...visited],
          stack: stack.map((n) => n.val),
        });

        if (node.right) stack.push(node.right);
        if (node.left) stack.push(node.left);
        
        if (stack.length > 0) {
          result.push({
            description: `Stack now has: [${stack.map((n) => n.val).join(", ")}]`,
            visited: [...visited],
            stack: stack.map((n) => n.val),
          });
        }
      }
    } else if (type === "postorder") {
      const stack1: TreeNode[] = [root];
      const stack2: TreeNode[] = [];
      
      result.push({
        description: "Starting Postorder Traversal: Left → Right → Root",
        visited: [],
        stack: [root.val],
      });

      while (stack1.length > 0) {
        const node = stack1.pop()!;
        stack2.push(node);
        
        if (node.left) stack1.push(node.left);
        if (node.right) stack1.push(node.right);
      }

      while (stack2.length > 0) {
        const node = stack2.pop()!;
        visited.push(node.val);
        result.push({
          description: `Visiting ${node.val}`,
          current: node.val,
          visited: [...visited],
        });
      }
    } else if (type === "levelorder") {
      const queue: TreeNode[] = [root];
      
      result.push({
        description: "Starting Level Order Traversal (BFS): Level by level",
        visited: [],
        queue: [root.val],
      });

      while (queue.length > 0) {
        const node = queue.shift()!;
        visited.push(node.val);
        result.push({
          description: `Visiting ${node.val} from queue`,
          current: node.val,
          visited: [...visited],
          queue: queue.map((n) => n.val),
        });

        if (node.left) {
          queue.push(node.left);
          result.push({
            description: `Adding left child ${node.left.val} to queue`,
            current: node.val,
            visited: [...visited],
            queue: queue.map((n) => n.val),
          });
        }
        if (node.right) {
          queue.push(node.right);
          result.push({
            description: `Adding right child ${node.right.val} to queue`,
            current: node.val,
            visited: [...visited],
            queue: queue.map((n) => n.val),
          });
        }
      }
    }

    result.push({
      description: `Traversal complete! Order: [${visited.join(" → ")}]`,
      visited: [...visited],
    });

    return result;
  }, [root]);

  const handleTraversalChange = useCallback((type: TraversalType) => {
    setTraversalType(type);
    setSteps(generateTraversalSteps(type));
    setCurrentStep(0);
    setIsPlaying(false);
  }, [generateTraversalSteps]);

  const handleStep = useCallback((direction: "next" | "prev") => {
    if (direction === "next" && currentStep < steps.length - 1) {
      setCurrentStep((c) => c + 1);
    } else if (direction === "prev" && currentStep > 0) {
      setCurrentStep((c) => c - 1);
    }
    setIsPlaying(false);
  }, [currentStep, steps.length]);

  const handleReset = useCallback(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, []);

  const currentStepData = steps[currentStep];

  const renderTree = useCallback(() => {
    const levels: { node: TreeNode | null | undefined; level: number; index: number }[][] = [];
    const queue: { node: TreeNode | null | undefined; level: number; index: number }[] = [
      { node: root, level: 0, index: 0 },
    ];

    while (queue.length > 0) {
      const { node, level, index } = queue.shift()!;
      if (!levels[level]) levels[level] = [];
      levels[level].push({ node, level, index });

      if (node) {
        queue.push({ node: node.left, level: level + 1, index: index * 2 });
        queue.push({ node: node.right, level: level + 1, index: index * 2 + 1 });
      }
    }

    return levels;
  }, [root]);

  const treeLevels = renderTree();
  const maxNodesAtLevel = Math.max(...treeLevels.map((l) => l.length));
  const visited = currentStepData?.visited || [];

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
        {(["inorder", "preorder", "postorder", "levelorder"] as TraversalType[]).map((type) => (
          <button
            key={type}
            onClick={() => handleTraversalChange(type)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-all ${
              traversalType === type
                ? "bg-indigo-600 text-white"
                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
            }`}
          >
            {type === "levelorder" ? "Level Order (BFS)" : type}
          </button>
        ))}
      </div>

      <div className="mb-4 flex items-center justify-center gap-2">
        <button
          onClick={() => handleStep("prev")}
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
          onClick={() => {
            if (steps.length === 0) {
              setSteps(generateTraversalSteps(traversalType));
            }
            setIsPlaying(!isPlaying);
          }}
          className="rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-indigo-500"
        >
          {isPlaying ? "⏸ Pause" : "▶ Play"}
        </button>
        <button
          onClick={() => handleStep("next")}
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

      <div className="overflow-hidden rounded-lg bg-zinc-100 p-6 dark:bg-zinc-800">
        <div className="flex flex-col items-center gap-2">
          {treeLevels.map((level, li) => (
            <div
              key={li}
              className="flex gap-4"
              style={{
                marginLeft: `${(maxNodesAtLevel - level.length) * 2}rem`,
              }}
            >
              {level.map(({ node, index }, ni) => {
                const isVisited = node && visited.includes(node.val);
                const isCurrent = node && currentStepData?.current === node.val;

                return (
                  <div
                    key={`${li}-${ni}-${index}`}
                    className="relative flex flex-col items-center"
                  >
                    {node ? (
                      <>
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold transition-all ${
                            isCurrent
                              ? "scale-125 bg-yellow-500 text-white shadow-lg shadow-yellow-500/50"
                              : isVisited
                              ? "bg-green-500 text-white"
                              : "bg-indigo-500 text-white"
                          }`}
                        >
                          {node.val}
                        </div>
                        {li < treeLevels.length - 1 && (
                          <div className="absolute top-full h-4 w-0.5 bg-zinc-400" />
                        )}
                      </>
                    ) : (
                      <div className="h-12 w-12 rounded-full border-2 border-dashed border-zinc-300 dark:border-zinc-600" />
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {currentStepData?.description && (
        <div className="mt-4 rounded-lg bg-indigo-50 p-4 dark:bg-indigo-950/50">
          <p className="text-sm text-indigo-700 dark:text-indigo-300">
            <span className="font-semibold">Step {currentStep + 1}/{steps.length}:</span>{" "}
            {currentStepData.description}
          </p>
        </div>
      )}

      {currentStepData && currentStepData.visited.length > 0 && (
        <div className="mt-4 rounded-lg bg-zinc-100 p-4 dark:bg-zinc-800">
          <p className="mb-2 text-xs font-medium uppercase text-zinc-500">
            Visited Order:
          </p>
          <div className="flex flex-wrap gap-2">
            {currentStepData.visited.map((val, i) => (
              <span
                key={i}
                className="flex items-center rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300"
              >
                {val}
                {i < currentStepData.visited.length - 1 && (
                  <span className="ml-2 text-zinc-400">→</span>
                )}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}