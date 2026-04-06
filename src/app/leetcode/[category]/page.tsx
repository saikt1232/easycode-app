import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { categories, leetCodeProblems } from "@/data/leetcode-problems";

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: categorySlug } = await params;
  
  const matchedCategory = categories.find(
    c => c.toLowerCase() === categorySlug.toLowerCase()
  );

  if (!matchedCategory) {
    notFound();
  }

  const problems = leetCodeProblems.filter(p => p.category === matchedCategory);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <Link href="/leetcode" className="text-sm text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
            &larr; Back to All Categories
          </Link>

          <div className="mt-6">
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
              {matchedCategory}
            </h1>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              {problems.length} problems in this category
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {problems.map((problem) => (
              <Link
                key={problem.id}
                href={`/leetcode/${categorySlug}/${problem.id}`}
                className="card-hover rounded-lg border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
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
                <p className="mt-2 line-clamp-2 text-xs text-zinc-500 dark:text-zinc-400">
                  {problem.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
