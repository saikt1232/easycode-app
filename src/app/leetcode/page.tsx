import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { categories, leetCodeProblems } from "@/data/leetcode-problems";

export default function LeetCodePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
              LeetCode Top 100
            </h1>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              Visual solutions for the most important interview problems
            </p>
          </div>

          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((cat) => {
              const count = cat === "All" 
                ? leetCodeProblems.length 
                : leetCodeProblems.filter(p => p.category === cat).length;
              return (
                <Link
                  key={cat}
                  href={`/leetcode/${cat === "All" ? "" : encodeURIComponent(cat.toLowerCase())}`}
                  className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-indigo-600 dark:hover:bg-indigo-950 dark:hover:text-indigo-300"
                >
                  {cat} ({count})
                </Link>
              );
            })}
          </div>

          <div className="space-y-4">
            {categories.filter(c => c !== "All").map((cat) => {
              const problems = leetCodeProblems.filter(p => p.category === cat);
              if (problems.length === 0) return null;
              return (
                <div key={cat}>
                  <h2 className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                    {cat}
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {problems.map((problem) => (
                      <Link
                        key={`${problem.category}-${problem.id}`}
                        href={`/leetcode/${encodeURIComponent(problem.category.toLowerCase())}/${problem.id}`}
                        className="card-hover rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                            #{problem.id}. {problem.title}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-xs font-medium ${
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
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
