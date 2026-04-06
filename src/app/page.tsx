import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { dsAlgoTopics, categories, leetCodeProblems } from "@/data/leetcode-problems";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-indigo-950">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-200/30 via-transparent to-transparent dark:from-indigo-900/20" />
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
            <div className="text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                <span className="flex h-2 w-2 animate-pulse rounded-full bg-green-500" />
                Interactive Learning Platform
              </div>
              <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
                <span className="gradient-text">Master</span>
                <br />
                <span className="text-zinc-900 dark:text-zinc-100">Data Structures</span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
                Learn DS & Algorithms through interactive visualizations. 
                Master the Top 100 LeetCode problems with step-by-step solutions.
              </p>
              <div className="mt-10 flex justify-center gap-4">
                <Link
                  href="/learn"
                  className="group relative overflow-hidden rounded-full bg-indigo-600 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/30"
                >
                  <span className="relative z-10">Start Learning →</span>
                  <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                </Link>
                <Link
                  href="/leetcode"
                  className="group rounded-full border-2 border-indigo-200 bg-white/80 px-8 py-4 text-sm font-semibold text-indigo-600 backdrop-blur-sm transition-all hover:scale-105 hover:border-indigo-300 hover:bg-white dark:border-indigo-800 dark:bg-zinc-900/80 dark:text-indigo-400"
                >
                  LeetCode 100
                </Link>
              </div>
            </div>
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent dark:from-zinc-950" />
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
              🚀 Start Your Journey
            </h2>
            <p className="mt-3 text-zinc-600 dark:text-zinc-400">
              Interactive modules from beginner to advanced level
            </p>
          </div>
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {dsAlgoTopics.map((topic, idx) => (
              <Link
                key={topic.id}
                href={`/learn/${topic.id}`}
                className="group card-hover rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br shadow-lg ${topic.color} text-xl font-bold text-white">
                  {topic.icon}
                </div>
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                  {topic.name}
                </h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  {topic.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {topic.concepts.slice(0, 3).map((c) => (
                    <span key={c} className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                      {c}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                  Explore topic
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="border-t border-zinc-200 bg-gradient-to-b from-zinc-50 to-white dark:border-zinc-800 dark:from-zinc-950 dark:to-zinc-900">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
                💪 LeetCode Top 100
              </h2>
              <p className="mt-3 text-zinc-600 dark:text-zinc-400">
                Visual solutions for the most important interview problems
              </p>
            </div>
            
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {categories.filter(c => c !== "All").map((cat, idx) => {
                const count = leetCodeProblems.filter(p => p.category === cat).length;
                const difficultyColors: Record<string, string> = {
                  "Backtracking": "from-orange-400 to-red-500",
                  "Binary Search": "from-blue-400 to-indigo-500",
                  "Binary Tree": "from-green-400 to-emerald-500",
                  "Dynamic Programming": "from-purple-400 to-pink-500",
                  "Graph": "from-cyan-400 to-blue-500",
                  "Greedy": "from-yellow-400 to-orange-500",
                  "Hashing": "from-rose-400 to-pink-500",
                  "Heap": "from-emerald-400 to-green-500",
                  "Linked Lists": "from-indigo-400 to-purple-500",
                  "Matrix": "from-teal-400 to-cyan-500",
                  "Sliding Window": "from-amber-400 to-yellow-500",
                  "Stack": "from-violet-400 to-purple-500",
                  "Two Pointers": "from-fuchsia-400 to-pink-500",
                  "Trie": "from-sky-400 to-blue-500",
                  "Misc": "from-gray-400 to-zinc-500",
                };
                const colorClass = difficultyColors[cat] || "from-gray-400 to-gray-500";
                
                return (
                  <Link
                    key={cat}
                    href={`/leetcode/${cat.toLowerCase()}`}
                    className="group card-hover rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    <div className={`mb-3 h-1 w-12 rounded-full bg-gradient-to-r ${colorClass} opacity-80 transition-all group-hover:w-full`} />
                    <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{cat}</h3>
                    <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{count} problems</p>
                  </Link>
                );
              })}
            </div>
            
            <div className="mt-12 text-center">
              <Link
                href="/leetcode"
                className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:scale-105 hover:bg-indigo-500"
              >
                View all problems
                <span>→</span>
              </Link>
            </div>
          </div>
        </section>
        
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
              ⭐ Why easycode?
            </h2>
          </div>
          
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="mb-4 text-4xl">🎨</div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Visual Learning</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                Complex algorithms explained through interactive animations and step-by-step visualizations
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="mb-4 text-4xl">🧩</div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Step-by-Step</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                Code walkthroughs that break down each line so you understand exactly what happens
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="mb-4 text-4xl">🎯</div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Interview Ready</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                Master the top 100 most asked LeetCode problems with proven approaches
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}