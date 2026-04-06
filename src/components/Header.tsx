import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/50 bg-white/80 backdrop-blur-xl dark:border-zinc-800/50 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold shadow-lg shadow-indigo-500/30 transition-transform group-hover:scale-110">
            e
          </div>
          <span className="text-xl font-bold gradient-text transition-all group-hover:tracking-wider">
            easycode
          </span>
        </Link>
        <nav className="flex items-center gap-2">
          <Link 
            href="/learn" 
            className="group relative rounded-full px-4 py-2 text-sm font-medium text-zinc-600 transition-all hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <span className="relative z-10">Learn</span>
            <div className="absolute inset-0 rounded-full bg-indigo-100 opacity-0 transition-opacity group-hover:opacity-100 dark:bg-indigo-900/30" />
          </Link>
          <Link 
            href="/leetcode" 
            className="group relative rounded-full px-4 py-2 text-sm font-medium text-zinc-600 transition-all hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <span className="relative z-10">LeetCode 100</span>
            <div className="absolute inset-0 rounded-full bg-indigo-100 opacity-0 transition-opacity group-hover:opacity-100 dark:bg-indigo-900/30" />
          </Link>
          <Link 
            href="/leetcode/backtracking" 
            className="ml-2 flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/30"
          >
            Start Practice
          </Link>
        </nav>
      </div>
    </header>
  );
}