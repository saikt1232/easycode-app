"use client";

interface TreeNode {
  val: number;
  left?: TreeNode | null;
  right?: TreeNode | null;
}

interface TreeVisualizerProps {
  root: TreeNode | null;
  title?: string;
}

export default function TreeVisualizer({ root, title }: TreeVisualizerProps) {
  if (!root) return <div className="text-center text-zinc-500">Empty tree</div>;

  const levels: TreeNode[][] = [];
  const queue: (TreeNode | null)[] = [root];
  
  while (queue.some(n => n !== null)) {
    const levelSize = queue.length;
    const level: TreeNode[] = [];
    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift();
      if (node) {
        level.push(node);
        queue.push(node.left || null);
        queue.push(node.right || null);
      } else {
        level.push(null as any);
        queue.push(null);
        queue.push(null);
      }
    }
    levels.push(level);
  }

  return (
    <div className="w-full">
      {title && <h3 className="mb-3 text-sm font-medium text-zinc-700 dark:text-zinc-300">{title}</h3>}
      <div className="overflow-x-auto rounded-lg bg-zinc-100 p-6 dark:bg-zinc-800">
        <div className="flex flex-col items-center gap-4">
          {levels.map((level, li) => (
            <div key={li} className="flex gap-4">
              {level.map((node, ni) => (
                <div
                  key={ni}
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-all ${
                    node
                      ? "bg-indigo-500 text-white shadow-md"
                      : "bg-transparent"
                  }`}
                >
                  {node?.val ?? ""}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
