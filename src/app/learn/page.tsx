import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { dsAlgoTopics } from "@/data/leetcode-problems";

const difficultyColors: Record<string, { bg: string; text: string }> = {
  arrays: { bg: "from-blue-500 to-cyan-500", text: "text-blue-600 dark:text-blue-400" },
  "linked-lists": { bg: "from-green-500 to-emerald-500", text: "text-green-600 dark:text-green-400" },
  "stacks-queues": { bg: "from-purple-500 to-violet-500", text: "text-purple-600 dark:text-purple-400" },
  trees: { bg: "from-emerald-500 to-teal-500", text: "text-emerald-600 dark:text-emerald-400" },
  heaps: { bg: "from-orange-500 to-amber-500", text: "text-orange-600 dark:text-orange-400" },
  hashing: { bg: "from-rose-500 to-pink-500", text: "text-rose-600 dark:text-rose-400" },
  graphs: { bg: "from-cyan-500 to-sky-500", text: "text-cyan-600 dark:text-cyan-400" },
  trie: { bg: "from-indigo-500 to-purple-500", text: "text-indigo-600 dark:text-indigo-400" },
  sorting: { bg: "from-red-500 to-orange-500", text: "text-red-600 dark:text-red-400" },
  dp: { bg: "from-yellow-500 to-amber-500", text: "text-yellow-600 dark:text-yellow-400" },
  greedy: { bg: "from-teal-500 to-green-500", text: "text-teal-600 dark:text-teal-400" },
  backtracking: { bg: "from-violet-500 to-purple-500", text: "text-violet-600 dark:text-violet-400" },
};

export default function LearnPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="mb-12 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
              📚 Choose your path
            </div>
            <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100">
              DS & Algorithms Learning Hub
            </h1>
            <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
              Master each topic with interactive visualizations and hands-on examples
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {dsAlgoTopics.map((topic, idx) => {
              const colors = difficultyColors[topic.id] || { bg: "from-gray-500 to-gray-600", text: "text-gray-600 dark:text-gray-400" };
              return (
                <Link
                  key={topic.id}
                  href={`/learn/${topic.id}`}
                  className="group card-hover rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
                  style={{ animationDelay: `${idx * 80}ms` }}
                >
                  <div className="mb-5 flex items-center gap-4">
                    <div className={`inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br shadow-lg ${colors.bg} text-xl font-bold text-white`}>
                      {topic.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                        {topic.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {topic.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {topic.concepts.map((c) => (
                      <span key={c} className={`rounded-full px-3 py-1 text-xs font-medium ${colors.text} bg-opacity-10 bg-gray-100 dark:bg-opacity-20 dark:bg-zinc-800`}>
                        {c}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center gap-2 rounded-lg bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-600 transition-all group-hover:bg-indigo-100 dark:bg-indigo-950/30 dark:text-indigo-400">
                    <span>Start Learning</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-16 rounded-2xl border border-zinc-200 bg-gradient-to-br from-indigo-50 to-purple-50 p-8 dark:border-zinc-800 dark:from-indigo-950/50 dark:to-purple-950/50">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                🎯 Ready for LeetCode?
              </h2>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                Apply what you learned to solve real interview problems
              </p>
              <Link
                href="/leetcode"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:scale-105 hover:bg-indigo-500"
              >
                Browse LeetCode Problems
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}