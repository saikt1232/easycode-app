import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { dsAlgoTopics } from "@/data/leetcode-problems";
import SortingVisualizer from "@/components/visualizer/SortingVisualizer";
import TreeVisualizerV2 from "@/components/visualizer/TreeVisualizerV2";
import LinkedListVisualizer from "@/components/visualizer/LinkedListVisualizer";
import GraphVisualizer from "@/components/visualizer/GraphVisualizer";

interface TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

const topicContent: Record<string, { 
  title: string; 
  explanation: string; 
  steps: string[];
  visualizer: "sorting" | "tree" | "linkedlist" | "graph" | "array";
}> = {
  arrays: {
    title: "Arrays & Strings",
    explanation: "Arrays store elements in contiguous memory locations, providing O(1) random access. Strings are essentially arrays of characters. Understanding array operations is fundamental to algorithm design - insertion, deletion, and search each have different time complexities depending on the position.",
    steps: [
      "Access: O(1) - Direct index access, like jumping to a specific seat in a theater",
      "Search: O(n) - Must check each element in worst case, like finding a book by scanning shelves",
      "Insert: O(n) - Requires shifting elements, like making room for a new guest at a crowded table",
      "Delete: O(n) - Requires shifting elements to fill the gap, like closing a gap after someone leaves",
    ],
    visualizer: "array",
  },
  "linked-lists": {
    title: "Linked Lists",
    explanation: "Linked lists store elements as nodes connected by pointers. Each node contains data and a reference to the next node. Unlike arrays, linked lists don't require contiguous memory, making insertion and deletion O(1) when you have the node reference.",
    steps: [
      "Access: O(n) - Must traverse from head, like reading a book page by page",
      "Search: O(n) - Linear traversal required, no random access",
      "Insert: O(1) - Just update pointers, like inserting a page into a binder",
      "Delete: O(1) - Just update pointers (if you have the node reference)",
    ],
    visualizer: "linkedlist",
  },
  "stacks-queues": {
    title: "Stacks & Queues",
    explanation: "Stacks follow LIFO (Last In, First Out) - like a stack of plates. Queues follow FIFO (First In, First Out) - like a line at a coffee shop. Both are fundamental abstract data types with O(1) push/pop operations.",
    steps: [
      "Stack Push: O(1) - Add to top, like placing a plate on a stack",
      "Stack Pop: O(1) - Remove from top, like taking the top plate",
      "Queue Enqueue: O(1) - Add to rear, like joining a line",
      "Queue Dequeue: O(1) - Remove from front, like being served",
    ],
    visualizer: "array",
  },
  trees: {
    title: "Trees & Binary Search Trees",
    explanation: "Trees are hierarchical structures with parent-child relationships. Binary Search Trees (BST) maintain sorted order: all left descendants < parent < all right descendants. This ordering enables efficient search, insertion, and deletion operations.",
    steps: [
      "Inorder Traversal: Left → Root → Right (gives sorted order for BST)",
      "Preorder Traversal: Root → Left → Right (useful for copying trees)",
      "Postorder Traversal: Left → Right → Root (useful for deletion)",
      "Search: O(log n) average, O(n) worst case (for unbalanced trees)",
    ],
    visualizer: "tree",
  },
  heaps: {
    title: "Heaps & Priority Queues",
    explanation: "Heaps are complete binary trees where parent nodes are always greater (max-heap) or smaller (min-heap) than children. The heap property makes them perfect for priority queues and sorting algorithms like heap sort.",
    steps: [
      "Insert: O(log n) - Bubble up to maintain heap property",
      "Extract Min/Max: O(log n) - Bubble down after removing root",
      "Peek: O(1) - Root element is always accessible",
      "Build Heap: O(n) - Efficient bottom-up construction",
    ],
    visualizer: "tree",
  },
  hashing: {
    title: "Hash Tables",
    explanation: "Hash tables map keys to values using a hash function that converts keys into array indices. They provide average case O(1) lookup, insertion, and deletion, making them ideal for implementing dictionaries and caches.",
    steps: [
      "Hash Function: Converts key to array index, should distribute keys uniformly",
      "Collision Handling: Chaining (linked lists) or Open Addressing (probing)",
      "Load Factor: Ratio of filled slots to total slots, triggers rehashing when high",
      "Rehashing: Resize table when load factor exceeds threshold (usually 0.75)",
    ],
    visualizer: "array",
  },
  graphs: {
    title: "Graphs",
    explanation: "Graphs model relationships between objects using vertices (nodes) and edges (connections). They can be directed or undirected, weighted or unweighted. Graphs are used to model networks, dependencies, and many real-world relationships.",
    steps: [
      "BFS: Level-order traversal using queue, O(V+E) - explores uniformly",
      "DFS: Deep traversal using stack/recursion, O(V+E) - explores as far as possible",
      "Topological Sort: Linear ordering of DAG - used for task scheduling",
      "Dijkstra: Shortest path with non-negative weights",
    ],
    visualizer: "graph",
  },
  trie: {
    title: "Trie (Prefix Tree)",
    explanation: "Tries store strings in a tree where each node represents a character. Each path from root to a node spells a word (or prefix). Tries excel at prefix-based operations like autocomplete and spell checking.",
    steps: [
      "Insert: O(m) where m is word length - add each character as a node",
      "Search: O(m) - follow character path, check if word ends",
      "StartsWith: O(m) - just check if path exists",
      "Space: O(ALPHABET_SIZE × N × M) - can be memory intensive",
    ],
    visualizer: "tree",
  },
  sorting: {
    title: "Sorting Algorithms",
    explanation: "Sorting arranges elements in a specific order (usually ascending). Different algorithms have different time/space tradeoffs and performance characteristics. Understanding when to use which sorting algorithm is a key skill.",
    steps: [
      "Bubble Sort: O(n²) - Simple but inefficient, good for educational purposes",
      "Quick Sort: O(n log n) average - Fast in practice, uses divide and conquer",
      "Merge Sort: O(n log n) - Stable sort, great for linked lists",
      "Heap Sort: O(n log n) - Uses heap data structure, in-place but not stable",
    ],
    visualizer: "sorting",
  },
  dp: {
    title: "Dynamic Programming",
    explanation: "Dynamic Programming (DP) solves complex problems by breaking them into overlapping subproblems and storing results to avoid redundant computation. It's all about remembering past work to avoid recomputation.",
    steps: [
      "Identify overlapping subproblems - same calculations happening repeatedly",
      "Define recurrence relation - express solution in terms of smaller subproblems",
      "Choose approach: Memoization (top-down) or Tabulation (bottom-up)",
      "Optimize space when possible - sometimes you don't need to store everything",
    ],
    visualizer: "array",
  },
  greedy: {
    title: "Greedy Algorithms",
    explanation: "Greedy algorithms make the locally optimal choice at each step, hoping to find the global optimum. They don't reconsider previous choices, which makes them fast but requires proof that local optimal leads to global optimal.",
    steps: [
      "Make the locally optimal choice at each step",
      "Prove greedy choice property - optimal local choice leads to optimal global",
      "Prove optimal substructure - problem has optimal solution composed of optimal subproblems",
      "Common applications: Huffman coding, Dijkstra's algorithm, activity selection",
    ],
    visualizer: "array",
  },
  backtracking: {
    title: "Backtracking",
    explanation: "Backtracking builds solutions incrementally and abandons (backtracks) partial solutions when they cannot lead to a valid solution. It's essentially DFS on a decision tree, exploring all possibilities systematically.",
    steps: [
      "Choose: Make a decision at the current step",
      "Explore: Recursively try all possible next steps",
      "Un-choose: Backtrack and revert the decision",
      "Base case: Solution found or no valid options remain",
    ],
    visualizer: "array",
  },
};

const topicColors: Record<string, string> = {
  arrays: "from-blue-500 to-cyan-500",
  "linked-lists": "from-green-500 to-emerald-500",
  "stacks-queues": "from-purple-500 to-violet-500",
  trees: "from-emerald-500 to-teal-500",
  heaps: "from-orange-500 to-amber-500",
  hashing: "from-rose-500 to-pink-500",
  graphs: "from-cyan-500 to-sky-500",
  trie: "from-indigo-500 to-purple-500",
  sorting: "from-red-500 to-orange-500",
  dp: "from-yellow-500 to-amber-500",
  greedy: "from-teal-500 to-green-500",
  backtracking: "from-violet-500 to-purple-500",
};

export default async function TopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic: topicId } = await params;
  const topic = dsAlgoTopics.find(t => t.id === topicId);
  const content = topicContent[topicId];

  if (!topic || !content) {
    notFound();
  }

  const colorClass = topicColors[topicId] || "from-gray-500 to-gray-600";

  const renderVisualizer = () => {
    switch (content.visualizer) {
      case "sorting":
        return <SortingVisualizer />;
      case "tree":
        return <TreeVisualizerV2 />;
      case "linkedlist":
        return <LinkedListVisualizer />;
      case "graph":
        return <GraphVisualizer />;
      default:
        return <SortingVisualizer />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <Link 
            href="/learn" 
            className="inline-flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 transition-colors"
          >
            <span>←</span> Back to Topics
          </Link>

          <div className="mt-8">
            <div className="flex items-center gap-4">
              <div className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br shadow-xl ${colorClass} text-2xl font-bold text-white`}>
                {topic.icon}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
                  {content.title}
                </h1>
                <p className="mt-1 text-zinc-600 dark:text-zinc-400">{topic.description}</p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-xl">📚</span>
                  <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Overview</h2>
                </div>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {content.explanation}
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-xl">⚡</span>
                  <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Key Operations</h2>
                </div>
                <ul className="mt-4 space-y-4">
                  {content.steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <span className={`mt-1 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${colorClass} text-xs font-bold text-white`}>
                        {i + 1}
                      </span>
                      <span className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 text-xl">🎯</span>
                  <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Key Concepts</h2>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {topic.concepts.map((c) => (
                    <span 
                      key={c} 
                      className="rounded-full bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-300"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-xl">✨</span>
                  <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Interactive Visualization</h2>
                </div>
                <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
                  Watch the algorithm in action. Use the controls to step through.
                </p>
                {renderVisualizer()}
              </div>

              <div className="rounded-xl border border-zinc-200 bg-gradient-to-br from-indigo-50 to-purple-50 p-6 dark:border-zinc-800 dark:from-indigo-950/30 dark:to-purple-950/30">
                <h3 className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Ready to practice?</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
                  Apply what you learned to solve real LeetCode problems.
                </p>
                <Link
                  href={`/leetcode/${topicId === "linked-lists" ? "linked-lists" : topicId === "stacks-queues" ? "stack" : topicId === "trees" ? "binary-tree" : topicId}`}
                  className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-indigo-500"
                >
                  Solve Problems
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}