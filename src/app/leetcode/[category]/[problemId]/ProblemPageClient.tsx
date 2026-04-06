"use client";

import Link from "next/link";
import { useState, useCallback } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { leetCodeProblems } from "@/data/leetcode-problems";
import StepThroughCodeViewer from "@/components/visualizer/StepThroughCodeViewer";
import SortingVisualizer from "@/components/visualizer/SortingVisualizer";
import TreeVisualizerV2 from "@/components/visualizer/TreeVisualizerV2";
import LinkedListVisualizer from "@/components/visualizer/LinkedListVisualizer";
import GraphVisualizer from "@/components/visualizer/GraphVisualizer";
import InteractiveArrayVisualizer from "@/components/visualizer/InteractiveArrayVisualizer";

interface ProblemPageClientProps {
  problemId: string;
  category: string;
}

export default function ProblemPageClient({ problemId, category }: ProblemPageClientProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "visualize" | "practice">("overview");
  const [customInput, setCustomInput] = useState<string>("");
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);

  const id = parseInt(problemId);
  const problem = leetCodeProblems.find(p => p.id === id);

  if (!problem) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Problem not found</h1>
          <Link href="/leetcode" className="mt-4 text-indigo-600 hover:underline">Back to LeetCode</Link>
        </div>
      </div>
    );
  }

  const getCategoryVisualizer = () => {
    const cat = problem.category;
    
    if (cat === "Binary Tree" || cat === "Binary Search") {
      return <TreeVisualizerV2 />;
    }
    if (cat === "Linked Lists") {
      return <LinkedListVisualizer />;
    }
    if (cat === "Graph") {
      return <GraphVisualizer />;
    }
    if (cat === "Sorting" || cat === "Misc") {
      return <SortingVisualizer />;
    }
    if (cat === "Two Pointers" || cat === "Sliding Window" || cat === "Hashing") {
      return <InteractiveArrayVisualizer
        title="Array Visualization"
        description="Visualize how the algorithm processes the array"
        steps={getArraySteps()}
        initialData={[2, 7, 11, 15]}
      />;
    }
    if (cat === "Dynamic Programming") {
      return <InteractiveArrayVisualizer
        title="DP Table Visualization"
        description="Watch how we build up the solution using dynamic programming"
        steps={getDPSteps()}
        initialData={[1, 2, 3, 5, 8, 13, 21]}
      />;
    }
    return <SortingVisualizer />;
  };

  const getArraySteps = () => {
    return [
      { description: "Starting array: [2, 7, 11, 15], target = 9", highlight: [] },
      { description: "Index 0: Add 2 to map. Complement = 9 - 2 = 7", highlight: [0], result: [2, 7, 11, 15] },
      { description: "Index 1: Complement 7 found in map! Return [0, 1]", highlight: [0, 1], result: [2, 7, 11, 15] },
    ];
  };

  const getDPSteps = () => {
    return [
      { description: "Climbing Stairs: Ways to reach step n", highlight: [] },
      { description: "Base: step 1 = 1 way, step 2 = 2 ways", highlight: [0, 1] },
      { description: "Step 3: ways[3] = ways[2] + ways[1] = 2 + 1 = 3", highlight: [2], result: [1, 1, 2, 3] },
      { description: "Step 4: ways[4] = ways[3] + ways[2] = 3 + 2 = 5", highlight: [3], result: [1, 1, 2, 3, 5] },
      { description: "Continue building up the DP table...", highlight: [] },
    ];
  };

  const getCodeSteps = () => {
    if (id === 1) {
      return [
        { line: 1, description: "Create a hash map to store number → index", variables: { map: "new Map()" } },
        { line: 2, description: "Loop through each number with its index" },
        { line: 3, description: "Calculate what number we need: complement = target - current number", variables: { complement: "target - nums[i]" } },
        { line: 4, description: "Check if complement exists in our map" },
        { line: 5, description: "If found, return both indices - we found our pair!", variables: { result: "[map.get(complement), i]" } },
        { line: 6, description: "Store current number and its index for future lookups", variables: { "map.set(nums[i])": "i" } },
        { line: 7, description: "Return empty array if no solution found" },
      ];
    }
    if (id === 70) {
      return [
        { line: 1, description: "Handle base cases: n=1 returns 1, n=2 returns 2" },
        { line: 2, description: "Initialize two variables for the previous two steps", variables: { prev1: "1", prev2: "2" } },
        { line: 3, description: "Loop from step 3 to n, calculating ways for each step" },
        { line: 4, description: "Current ways = sum of ways to reach previous two steps", variables: { current: "prev1 + prev2" } },
        { line: 5, description: "Update previous values for next iteration", variables: { prev1: "prev2", prev2: "current" } },
        { line: 6, description: "Return the number of ways to reach step n" },
      ];
    }
    if (id === 104) {
      return [
        { line: 1, description: "Base case: if node is null, depth is 0" },
        { line: 2, description: "Recursively calculate depth of left subtree" },
        { line: 3, description: "Recursively calculate depth of right subtree" },
        { line: 4, description: "Return 1 + max of both subtrees (include current node)" },
      ];
    }
    return [];
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/leetcode" className="text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
              LeetCode
            </Link>
            <span className="text-zinc-400">/</span>
            <Link href={`/leetcode/${problem.category.toLowerCase().replace(/\s+/g, '-')}`} className="text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
              {problem.category}
            </Link>
            <span className="text-zinc-400">/</span>
            <span className="text-zinc-600 dark:text-zinc-400">#{problem.id}</span>
          </div>

          <div className="mt-6">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                {problem.title}
              </h1>
              <span
                className={`rounded-full px-3 py-1 text-sm font-medium ${
                  problem.difficulty === "Easy"
                    ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                    : problem.difficulty === "Medium"
                    ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                    : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                }`}
              >
                {problem.difficulty}
              </span>
            </div>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">{problem.category} • Problem #{problem.id}</p>
          </div>

          <div className="mt-6 flex gap-2 border-b border-zinc-200 dark:border-zinc-800">
            {(["overview", "visualize", "practice"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-4 py-3 text-sm font-medium capitalize transition-all ${
                  activeTab === tab
                    ? "text-indigo-600 dark:text-indigo-400"
                    : "text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />
                )}
              </button>
            ))}
          </div>

          <div className="mt-8">
            {activeTab === "overview" && (
              <div className="grid gap-8 lg:grid-cols-2">
                <div className="space-y-6">
                  <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-xl font-bold text-white shadow-lg">📖</span>
                      <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Problem</h2>
                    </div>
                    <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{problem.description}</p>
                  </div>

                  <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 text-xl">💡</span>
                      <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Approach</h2>
                    </div>
                    <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{problem.approach}</p>
                  </div>

                  <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 text-xl">📊</span>
                      <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Complexity</h2>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-lg bg-indigo-50 p-4 dark:bg-indigo-950/30">
                        <p className="text-xs font-medium uppercase text-indigo-600 dark:text-indigo-400">Time</p>
                        <p className="mt-1 font-mono text-lg font-semibold text-indigo-700 dark:text-indigo-300">{problem.complexity.time}</p>
                      </div>
                      <div className="rounded-lg bg-purple-50 p-4 dark:bg-purple-950/30">
                        <p className="text-xs font-medium uppercase text-purple-600 dark:text-purple-400">Space</p>
                        <p className="mt-1 font-mono text-lg font-semibold text-purple-700 dark:text-purple-300">{problem.complexity.space}</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-xl">🎮</span>
                      <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Code Walkthrough</h2>
                    </div>
                    {getCodeSteps().length > 0 ? (
                      <StepThroughCodeViewer code={problem.code} steps={getCodeSteps()} title="Solution Steps" />
                    ) : (
                      <div className="rounded-lg bg-zinc-100 p-8 text-center dark:bg-zinc-800">
                        <div className="mb-4 text-5xl">🚀</div>
                        <p className="text-sm text-zinc-500">Walkthrough coming soon!</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-xl">🧠</span>
                      <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Quick Quiz</h2>
                    </div>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
                      What&apos;s the time complexity of this algorithm?
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {["O(1)", "O(log n)", "O(n)", "O(n²)"].map((option) => (
                        <button
                          key={option}
                          onClick={() => setQuizAnswer(option === "O(n)" ? "✅ Correct!" : "❌ Try again!")}
                          className={`rounded-lg border px-4 py-2 text-sm font-medium transition-all ${
                            quizAnswer?.includes("Correct") && option === "O(n)"
                              ? "border-green-500 bg-green-50 text-green-700 dark:bg-green-950/30"
                              : quizAnswer?.includes("Try") && option === option
                              ? "border-red-500 bg-red-50 text-red-700 dark:bg-red-950/30"
                              : "border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    {quizAnswer && (
                      <p className={`mt-3 text-sm font-medium ${
                        quizAnswer.includes("Correct") ? "text-green-600" : "text-red-600"
                      }`}>
                        {quizAnswer}
                      </p>
                    )}
                  </div>

                  <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                    <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Key Takeaways</h3>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">1</span>
                        <span className="text-sm text-zinc-600 dark:text-zinc-400">
                          {problem.category === "Hashing" 
                            ? "Use hash maps to achieve O(1) lookup time"
                            : problem.category === "Dynamic Programming"
                            ? "Break problem into overlapping subproblems"
                            : problem.category === "Binary Tree"
                            ? "Use recursion for tree traversal"
                            : "Understand the core pattern and apply it"}
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">2</span>
                        <span className="text-sm text-zinc-600 dark:text-zinc-400">
                          {problem.complexity.time} time, {problem.complexity.space} space
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">3</span>
                        <span className="text-sm text-zinc-600 dark:text-zinc-400">
                          Practice similar problems to reinforce the pattern
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                    <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Related Problems</h3>
                    <div className="space-y-3">
                      {leetCodeProblems
                        .filter(p => p.category === problem.category && p.id !== id)
                        .slice(0, 4)
                        .map((p) => (
                          <Link
                            key={p.id}
                            href={`/leetcode/${p.category.toLowerCase().replace(/\s+/g, '-')}/${p.id}`}
                            className="flex items-center justify-between rounded-lg border border-zinc-200 p-4 transition-all hover:border-indigo-300 hover:bg-indigo-50 dark:border-zinc-800 dark:hover:bg-indigo-950/30"
                          >
                            <div>
                              <p className="font-medium text-zinc-900 dark:text-zinc-100">#{p.id} {p.title}</p>
                              <p className="text-xs text-zinc-500 mt-1">{p.difficulty}</p>
                            </div>
                            <span className="text-indigo-600 dark:text-indigo-400">→</span>
                          </Link>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "visualize" && (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                    Interactive Visualization
                  </h2>
                  <span className="text-sm text-zinc-500">{problem.category}</span>
                </div>
                
                {getCategoryVisualizer()}

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                    <h3 className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Why This Works</h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {problem.category === "Hashing" 
                        ? "By storing each number we've seen in a hash map, we can instantly check if the complement exists. This trades space for time - we use O(n) space to achieve O(n) time with O(1) lookups."
                        : problem.category === "Binary Tree"
                        ? "Trees are naturally recursive structures. The depth of a tree is 1 + max(left depth, right depth). This self-similar property makes recursion a perfect fit."
                        : problem.category === "Dynamic Programming"
                        ? "We break the problem into smaller subproblems. For climbing stairs, to reach step n, we could have come from step n-1 (1 step) or step n-2 (2 steps). So ways(n) = ways(n-1) + ways(n-2)."
                        : "This algorithm works by understanding the core pattern and applying it systematically. Watch the visualization to see how each step builds on the previous."}
                    </p>
                  </div>

                  <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                    <h3 className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Common Pitfalls</h3>
                    <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                      <li className="flex items-start gap-2">
                        <span className="text-red-500">⚠️</span>
                        {problem.category === "Hashing" 
                          ? "Forgetting to check if complement exists before adding current number"
                          : problem.category === "Binary Tree"
                          ? "Not handling the base case (null node) properly"
                          : "Not understanding the recurrence relation"}
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-500">⚠️</span>
                        Off-by-one errors in loops or indices
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "practice" && (
              <div className="max-w-2xl space-y-8">
                <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 text-xl">🎯</span>
                    <div>
                      <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Practice Playground</h2>
                      <p className="text-sm text-zinc-500">Test the algorithm with your own input</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        Enter input (comma-separated numbers)
                      </label>
                      <input
                        type="text"
                        value={customInput}
                        onChange={(e) => setCustomInput(e.target.value)}
                        placeholder="e.g., 1, 2, 3, 4, 5"
                        className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                      />
                    </div>
                    <button className="w-full rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl">
                      ▶ Run Algorithm
                    </button>
                  </div>
                </div>

                <div className="rounded-xl border border-zinc-200 bg-gradient-to-br from-indigo-50 to-purple-50 p-6 dark:border-zinc-800 dark:from-indigo-950/50 dark:to-purple-950/50">
                  <h3 className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">💪 Keep Practicing!</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
                    The best way to master these algorithms is through practice. Try solving similar problems in each category.
                  </p>
                  <Link
                    href="/leetcode"
                    className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-indigo-500"
                  >
                    Browse More Problems
                    <span>→</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}