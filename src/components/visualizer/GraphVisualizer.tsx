"use client";

import { useState, useCallback } from "react";

interface GraphVisualizerProps {
  title?: string;
  description?: string;
}

type GraphType = "bfs" | "dfs" | "topological";

interface GraphStep {
  description: string;
  visited: number[];
  current?: number;
  queue?: number[];
  stack?: number[];
  edges?: [number, number][];
}

const sampleGraph: Record<number, number[]> = {
  0: [1, 2],
  1: [2],
  2: [0, 3],
  3: [3],
};

export default function GraphVisualizer({
  title = "Graph Algorithm Visualizer",
  description = "Visualize BFS and DFS traversal on a graph",
}: GraphVisualizerProps) {
  const [graphType, setGraphType] = useState<GraphType>("bfs");
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(800);
  const [steps, setSteps] = useState<GraphStep[]>([]);

  const generateBFSSteps = useCallback((): GraphStep[] => {
    const graph = sampleGraph;
    const result: GraphStep[] = [];
    const visited = new Set<number>();
    const queue: number[] = [0];

    result.push({
      description: "Starting BFS from node 0",
      visited: [],
      queue: [0],
    });

    visited.add(0);

    while (queue.length > 0) {
      const node = queue.shift()!;
      result.push({
        description: `Dequeued node ${node}, marking as current`,
        visited: [...visited],
        current: node,
        queue: [...queue],
      });

      for (const neighbor of graph[node] || []) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
          result.push({
            description: `Found unvisited neighbor ${neighbor}, enqueue it`,
            visited: [...visited],
            current: node,
            queue: [...queue],
            edges: [[node, neighbor]],
          });
        }
      }
    }

    result.push({
      description: `BFS Complete! Visited order: [${[...visited].join(" → ")}]`,
      visited: [...visited],
    });

    return result;
  }, []);

  const generateDFSSteps = useCallback((): GraphStep[] => {
    const graph = sampleGraph;
    const result: GraphStep[] = [];
    const visited = new Set<number>();
    const stack: number[] = [0];

    result.push({
      description: "Starting DFS from node 0",
      visited: [],
      stack: [0],
    });

    while (stack.length > 0) {
      const node = stack.pop()!;
      
      if (visited.has(node)) {
        result.push({
          description: `Node ${node} already visited, skip`,
          visited: [...visited],
          stack: [...stack],
        });
        continue;
      }

      visited.add(node);
      result.push({
        description: `Popped ${node}, mark as visited`,
        visited: [...visited],
        current: node,
        stack: [...stack],
      });

      const neighbors = (graph[node] || []).slice().reverse();
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          stack.push(neighbor);
          result.push({
            description: `Push unvisited neighbor ${neighbor} to stack`,
            visited: [...visited],
            current: node,
            stack: [...stack],
            edges: [[node, neighbor]],
          });
        }
      }
    }

    result.push({
      description: `DFS Complete! Visited order: [${[...visited].join(" → ")}]`,
      visited: [...visited],
    });

    return result;
  }, []);

  const generateTopoSteps = useCallback((): GraphStep[] => {
    const graph: Record<number, number[]> = {
      0: [1, 2],
      1: [3],
      2: [3],
      3: [],
    };
    const result: GraphStep[] = [];
    const inDegree: Record<number, number> = { 0: 0, 1: 1, 2: 1, 3: 2 };
    const queue: number[] = [];
    const visited: number[] = [];

    for (const [node, degree] of Object.entries(inDegree)) {
      if (degree === 0) queue.push(parseInt(node));
    }

    result.push({
      description: "Starting Topological Sort. Nodes with in-degree 0: [0, 2]",
      visited: [],
      queue: [...queue],
    });

    while (queue.length > 0) {
      const node = queue.shift()!;
      visited.push(node);
      result.push({
        description: `Process node ${node}, add to result`,
        visited: [...visited],
        current: node,
        queue: [...queue],
      });

      for (const neighbor of graph[node] || []) {
        inDegree[neighbor]--;
        if (inDegree[neighbor] === 0) {
          queue.push(neighbor);
          result.push({
            description: `Decreased in-degree of ${neighbor} to 0, enqueue`,
            visited: [...visited],
            current: node,
            queue: [...queue],
            edges: [[node, neighbor]],
          });
        }
      }
    }

    result.push({
      description: `Topological Sort Complete! Order: [${visited.join(" → ")}]`,
      visited,
    });

    return result;
  }, []);

  const handleGraphTypeChange = useCallback((type: GraphType) => {
    setGraphType(type);
    setCurrentStep(0);
    setIsPlaying(false);
    
    if (type === "bfs") {
      setSteps(generateBFSSteps());
    } else if (type === "dfs") {
      setSteps(generateDFSSteps());
    } else {
      setSteps(generateTopoSteps());
    }
  }, [generateBFSSteps, generateDFSSteps, generateTopoSteps]);

  const step = steps[currentStep];

  const nodePositions: Record<number, { x: number; y: number }> = {
    0: { x: 50, y: 10 },
    1: { x: 20, y: 50 },
    2: { x: 80, y: 50 },
    3: { x: 50, y: 90 },
  };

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
        {(["bfs", "dfs", "topological"] as GraphType[]).map((type) => (
          <button
            key={type}
            onClick={() => handleGraphTypeChange(type)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-all ${
              graphType === type
                ? "bg-indigo-600 text-white"
                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
            }`}
          >
            {type === "topological" ? "Topological Sort" : type === "bfs" ? "BFS (Queue)" : "DFS (Stack)"}
          </button>
        ))}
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
          onClick={() => {
            if (steps.length === 0) handleGraphTypeChange(graphType);
            setCurrentStep(0);
          }}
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
        <svg viewBox="0 0 100 100" className="mx-auto" style={{ width: "300px", height: "300px" }}>
          {step?.edges?.map(([from, to], i) => (
            <line
              key={i}
              x1={`${nodePositions[from].x}%`}
              y1={`${nodePositions[from].y}%`}
              x2={`${nodePositions[to].x}%`}
              y2={`${nodePositions[to].y}%`}
              stroke="#6366f1"
              strokeWidth="2"
              markerEnd="url(#arrowhead)"
            />
          ))}
          
          <defs>
            <marker id="arrowhead" markerWidth="5" markerHeight="5" refX="5" refY="2.5" orient="auto">
              <polygon points="0 0, 5 2.5, 0 5" fill="#6366f1" />
            </marker>
          </defs>

          {Object.entries(nodePositions).map(([node, pos]) => {
            const isVisited = step?.visited.includes(parseInt(node));
            const isCurrent = step?.current === parseInt(node);

            return (
              <g key={node}>
                <circle
                  cx={`${pos.x}%`}
                  cy={`${pos.y}%`}
                  r="12"
                  fill={isCurrent ? "#f59e0b" : isVisited ? "#22c55e" : "#6366f1"}
                  stroke={isCurrent ? "#d97706" : isVisited ? "#16a34a" : "#4f46e5"}
                  strokeWidth="2"
                  className="transition-all duration-300"
                />
                <text
                  x={`${pos.x}%`}
                  y={`${pos.y}%`}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="white"
                  fontSize="10"
                  fontWeight="bold"
                >
                  {node}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 flex justify-center gap-4 text-sm">
        {step?.queue && step.queue.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-zinc-500">Queue:</span>
            <div className="flex gap-1">
              {step.queue.map((n, i) => (
                <span key={i} className="rounded bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                  {n}
                </span>
              ))}
            </div>
          </div>
        )}
        {step?.stack && step.stack.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-zinc-500">Stack:</span>
            <div className="flex gap-1">
              {step.stack.map((n, i) => (
                <span key={i} className="rounded bg-orange-100 px-2 py-0.5 text-xs font-medium text-orange-700 dark:bg-orange-900/30 dark:text-orange-300">
                  {n}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {step?.description && (
        <div className="mt-4 rounded-lg bg-indigo-50 p-4 dark:bg-indigo-950/50">
          <p className="text-sm text-indigo-700 dark:text-indigo-300">
            <span className="font-semibold">Step {currentStep + 1}/{steps.length}:</span>{" "}
            {step.description}
          </p>
        </div>
      )}

      <div className="mt-4 flex flex-wrap justify-center gap-3 text-xs">
        <div className="flex items-center gap-1">
          <div className="h-4 w-4 rounded-full bg-indigo-500" />
          <span className="text-zinc-600 dark:text-zinc-400">Unvisited</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="h-4 w-4 rounded-full bg-yellow-500" />
          <span className="text-zinc-600 dark:text-zinc-400">Current</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="h-4 w-4 rounded-full bg-green-500" />
          <span className="text-zinc-600 dark:text-zinc-400">Visited</span>
        </div>
      </div>
    </div>
  );
}