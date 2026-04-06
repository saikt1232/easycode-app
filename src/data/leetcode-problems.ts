export interface CodeStep {
  line: number;
  description: string;
  variables?: Record<string, string | number | string[]>;
}

export interface LeetCodeProblem {
  id: number;
  title: string;
  slug: string;
  difficulty: "Easy" | "Medium" | "Hard";
  category: string;
  description: string;
  approach: string;
  complexity: {
    time: string;
    space: string;
  };
  code: string;
  codeSteps?: CodeStep[];
  exampleInput?: string;
  exampleOutput?: string;
}

export const categories = [
  "All",
  "Backtracking",
  "Binary Search",
  "Binary Tree",
  "Dynamic Programming",
  "Graph",
  "Greedy",
  "Hashing",
  "Heap",
  "Linked Lists",
  "Matrix",
  "Sliding Window",
  "Stack",
  "Two Pointers",
  "Trie",
  "Misc",
];

export const leetCodeProblems: LeetCodeProblem[] = [
  {
    id: 17,
    title: "Letter Combinations of a Phone Number",
    slug: "letter-combinations-of-a-phone-number",
    difficulty: "Medium",
    category: "Backtracking",
    description: "Given a string containing digits from 2-9 inclusive, return all possible letter combinations that the number could represent.",
    approach: "Use backtracking to explore all possible combinations. Map each digit to its corresponding letters and recursively build combinations.",
    complexity: { time: "O(4^n)", space: "O(n)" },
    code: `function letterCombinations(digits: string): string[] {
  if (!digits) return [];
  
  const phoneMap = {
    '2': 'abc', '3': 'def', '4': 'ghi', '5': 'jkl',
    '6': 'mno', '7': 'pqrs', '8': 'tuv', '9': 'wxyz'
  };
  
  const result: string[] = [];
  
  function backtrack(index: number, path: string) {
    if (path.length === digits.length) {
      result.push(path);
      return;
    }
    
    const letters = phoneMap[digits[index] as keyof typeof phoneMap];
    for (const letter of letters) {
      backtrack(index + 1, path + letter);
    }
  }
  
  backtrack(0, "");
  return result;
}`,
  },
  {
    id: 22,
    title: "Generate Parentheses",
    slug: "generate-parentheses",
    difficulty: "Medium",
    category: "Backtracking",
    description: "Given n pairs of parentheses, write a function to generate all combinations of well-formed parentheses.",
    approach: "Use backtracking. Add open parenthesis if count < n, add close parenthesis if count < open count.",
    complexity: { time: "O(4^n/sqrt(n))", space: "O(n)" },
    code: `function generateParenthesis(n: number): string[] {
  const result: string[] = [];
  
  function backtrack(s: string, open: number, close: number) {
    if (s.length === n * 2) {
      result.push(s);
      return;
    }
    
    if (open < n) backtrack(s + '(', open + 1, close);
    if (close < open) backtrack(s + ')', open, close + 1);
  }
  
  backtrack("", 0, 0);
  return result;
}`,
  },
  {
    id: 39,
    title: "Combination Sum",
    slug: "combination-sum",
    difficulty: "Medium",
    category: "Backtracking",
    description: "Given an array of distinct integers and a target, return all unique combinations where candidate numbers sum to target.",
    approach: "Backtracking with the ability to reuse elements. At each step, either include the current candidate or move to the next.",
    complexity: { time: "O(2^n)", space: "O(target)" },
    code: `function combinationSum(candidates: number[], target: number): number[][] {
  const result: number[][] = [];
  
  function backtrack(start: number, currentSum: number, path: number[]) {
    if (currentSum === target) {
      result.push([...path]);
      return;
    }
    if (currentSum > target) return;
    
    for (let i = start; i < candidates.length; i++) {
      path.push(candidates[i]);
      backtrack(i, currentSum + candidates[i], path);
      path.pop();
    }
  }
  
  backtrack(0, 0, []);
  return result;
}`,
  },
  {
    id: 46,
    title: "Permutations",
    slug: "permutations",
    difficulty: "Medium",
    category: "Backtracking",
    description: "Given an array of distinct integers, return all possible permutations.",
    approach: "Classic backtracking. Use a visited array to track which elements are used in the current permutation.",
    complexity: { time: "O(n!)", space: "O(n)" },
    code: `function permute(nums: number[]): number[][] {
  const result: number[][] = [];
  const visited = new Array(nums.length).fill(false);
  
  function backtrack(path: number[]) {
    if (path.length === nums.length) {
      result.push([...path]);
      return;
    }
    
    for (let i = 0; i < nums.length; i++) {
      if (visited[i]) continue;
      visited[i] = true;
      path.push(nums[i]);
      backtrack(path);
      path.pop();
      visited[i] = false;
    }
  }
  
  backtrack([]);
  return result;
}`,
  },
  {
    id: 78,
    title: "Subsets",
    slug: "subsets",
    difficulty: "Medium",
    category: "Backtracking",
    description: "Given an integer array of unique elements, return all possible subsets (the power set).",
    approach: "Backtracking where at each step we decide to include or exclude the current element.",
    complexity: { time: "O(2^n)", space: "O(n)" },
    code: `function subsets(nums: number[]): number[][] {
  const result: number[][] = [];
  
  function backtrack(start: number, path: number[]) {
    result.push([...path]);
    
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      backtrack(i + 1, path);
      path.pop();
    }
  }
  
  backtrack(0, []);
  return result;
}`,
  },
  {
    id: 33,
    title: "Search in Rotated Sorted Array",
    slug: "search-in-rotated-sorted-array",
    difficulty: "Medium",
    category: "Binary Search",
    description: "Given a rotated sorted array and a target, return the index if found, otherwise -1. Must be O(log n).",
    approach: "Modified binary search. Determine which half is sorted and check if target falls within that range.",
    complexity: { time: "O(log n)", space: "O(1)" },
    code: `function search(nums: number[], target: number): number {
  let left = 0, right = nums.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    
    if (nums[left] <= nums[mid]) {
      if (nums[left] <= target && target < nums[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      if (nums[mid] < target && target <= nums[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }
  
  return -1;
}`,
  },
  {
    id: 34,
    title: "Find First and Last Position of Element in Sorted Array",
    slug: "find-first-and-last-position-of-element-in-sorted-array",
    difficulty: "Medium",
    category: "Binary Search",
    description: "Given a sorted array, find the starting and ending position of a given target value in O(log n).",
    approach: "Run binary search twice: once to find the first occurrence, once to find the last.",
    complexity: { time: "O(log n)", space: "O(1)" },
    code: `function searchRange(nums: number[], target: number): number[] {
  function findBound(isFirst: boolean): number {
    let left = 0, right = nums.length - 1;
    let bound = -1;
    
    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      if (nums[mid] === target) {
        bound = mid;
        if (isFirst) right = mid - 1;
        else left = mid + 1;
      } else if (nums[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
    return bound;
  }
  
  return [findBound(true), findBound(false)];
}`,
  },
  {
    id: 153,
    title: "Find Minimum in Rotated Sorted Array",
    slug: "find-minimum-in-rotated-sorted-array",
    difficulty: "Medium",
    category: "Binary Search",
    description: "Find the minimum element in a rotated sorted array in O(log n) time.",
    approach: "Binary search comparing mid with right boundary. If mid > right, minimum is in right half.",
    complexity: { time: "O(log n)", space: "O(1)" },
    code: `function findMin(nums: number[]): number {
  let left = 0, right = nums.length - 1;
  
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] > nums[right]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }
  
  return nums[left];
}`,
  },
  {
    id: 98,
    title: "Validate Binary Search Tree",
    slug: "validate-binary-search-tree",
    difficulty: "Medium",
    category: "Binary Tree",
    description: "Determine if a binary tree is a valid BST. All left nodes < current < all right nodes.",
    approach: "DFS with min/max bounds. Each node must be within a valid range that narrows as we traverse.",
    complexity: { time: "O(n)", space: "O(h)" },
    code: `function isValidBST(root: TreeNode | null): boolean {
  function validate(node: TreeNode | null, min: number, max: number): boolean {
    if (!node) return true;
    if (node.val <= min || node.val >= max) return false;
    return validate(node.left, min, node.val) && validate(node.right, node.val, max);
  }
  
  return validate(root, -Infinity, Infinity);
}`,
  },
  {
    id: 104,
    title: "Maximum Depth of Binary Tree",
    slug: "maximum-depth-of-binary-tree",
    difficulty: "Easy",
    category: "Binary Tree",
    description: "Given the root of a binary tree, return its maximum depth.",
    approach: "Recursive DFS: depth = 1 + max(left depth, right depth). Base case: null node returns 0.",
    complexity: { time: "O(n)", space: "O(h)" },
    code: `function maxDepth(root: TreeNode | null): number {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,
  },
  {
    id: 124,
    title: "Binary Tree Maximum Path Sum",
    slug: "binary-tree-maximum-path-sum",
    difficulty: "Hard",
    category: "Binary Tree",
    description: "A path is any sequence of nodes. Return the maximum path sum in the tree.",
    approach: "DFS with global max tracking. At each node, compute max path through it and update global maximum.",
    complexity: { time: "O(n)", space: "O(h)" },
    code: `function maxPathSum(root: TreeNode | null): number {
  let maxSum = -Infinity;
  
  function dfs(node: TreeNode | null): number {
    if (!node) return 0;
    const left = Math.max(0, dfs(node.left));
    const right = Math.max(0, dfs(node.right));
    maxSum = Math.max(maxSum, node.val + left + right);
    return node.val + Math.max(left, right);
  }
  
  dfs(root);
  return maxSum;
}`,
  },
  {
    id: 226,
    title: "Invert Binary Tree",
    slug: "invert-binary-tree",
    difficulty: "Easy",
    category: "Binary Tree",
    description: "Given the root of a binary tree, invert the tree and return its root.",
    approach: "Recursive: swap left and right children, then recursively invert both subtrees.",
    complexity: { time: "O(n)", space: "O(h)" },
    code: `function invertTree(root: TreeNode | null): TreeNode | null {
  if (!root) return null;
  [root.left, root.right] = [invertTree(root.right), invertTree(root.left)];
  return root;
}`,
  },
  {
    id: 236,
    title: "Lowest Common Ancestor of a Binary Tree",
    slug: "lowest-common-ancestor-of-a-binary-tree",
    difficulty: "Medium",
    category: "Binary Tree",
    description: "Find the lowest common ancestor of two given nodes in a binary tree.",
    approach: "DFS: if current node is p or q, return it. If both subtrees return non-null, current is LCA.",
    complexity: { time: "O(n)", space: "O(h)" },
    code: `function lowestCommonAncestor(root: TreeNode | null, p: TreeNode | null, q: TreeNode | null): TreeNode | null {
  if (!root || root === p || root === q) return root;
  
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  
  if (left && right) return root;
  return left || right;
}`,
  },
  {
    id: 543,
    title: "Diameter of Binary Tree",
    slug: "diameter-of-binary-tree",
    difficulty: "Easy",
    category: "Binary Tree",
    description: "Return the length of the diameter of a binary tree (longest path between any two nodes).",
    approach: "DFS computing height while tracking max diameter as left height + right height at each node.",
    complexity: { time: "O(n)", space: "O(h)" },
    code: `function diameterOfBinaryTree(root: TreeNode | null): number {
  let diameter = 0;
  
  function height(node: TreeNode | null): number {
    if (!node) return 0;
    const left = height(node.left);
    const right = height(node.right);
    diameter = Math.max(diameter, left + right);
    return 1 + Math.max(left, right);
  }
  
  height(root);
  return diameter;
}`,
  },
  {
    id: 70,
    title: "Climbing Stairs",
    slug: "climbing-stairs",
    difficulty: "Easy",
    category: "Dynamic Programming",
    description: "You can climb 1 or 2 steps. How many distinct ways to reach the top of n steps?",
    approach: "Fibonacci sequence: dp[i] = dp[i-1] + dp[i-2]. Can optimize to O(1) space.",
    complexity: { time: "O(n)", space: "O(1)" },
    code: `function climbStairs(n: number): number {
  if (n <= 2) return n;
  let prev1 = 1, prev2 = 2;
  for (let i = 3; i <= n; i++) {
    [prev1, prev2] = [prev2, prev1 + prev2];
  }
  return prev2;
}`,
  },
  {
    id: 198,
    title: "House Robber",
    slug: "house-robber",
    difficulty: "Medium",
    category: "Dynamic Programming",
    description: "Rob houses to maximize money. Cannot rob adjacent houses. Return max amount.",
    approach: "DP: dp[i] = max(dp[i-1], nums[i] + dp[i-2]). Either skip current or rob it.",
    complexity: { time: "O(n)", space: "O(1)" },
    code: `function rob(nums: number[]): number {
  let prev1 = 0, prev2 = 0;
  for (const num of nums) {
    [prev1, prev2] = [Math.max(prev1, prev2 + num), prev1];
  }
  return prev1;
}`,
  },
  {
    id: 300,
    title: "Longest Increasing Subsequence",
    slug: "longest-increasing-subsequence",
    difficulty: "Medium",
    category: "Dynamic Programming",
    description: "Find the length of the longest strictly increasing subsequence.",
    approach: "DP with binary search optimization. Maintain a tails array where tails[i] is the smallest tail for LIS of length i+1.",
    complexity: { time: "O(n log n)", space: "O(n)" },
    code: `function lengthOfLIS(nums: number[]): number {
  const tails: number[] = [];
  for (const num of nums) {
    let left = 0, right = tails.length;
    while (left < right) {
      const mid = Math.floor((left + right) / 2);
      if (tails[mid] < num) left = mid + 1;
      else right = mid;
    }
    if (left === tails.length) tails.push(num);
    else tails[left] = num;
  }
  return tails.length;
}`,
  },
  {
    id: 322,
    title: "Coin Change",
    slug: "coin-change",
    difficulty: "Medium",
    category: "Dynamic Programming",
    description: "Given coins of different denominations, find the fewest coins needed to make up that amount.",
    approach: "Bottom-up DP. dp[i] = min(dp[i], dp[i - coin] + 1) for each coin.",
    complexity: { time: "O(amount * coins)", space: "O(amount)" },
    code: `function coinChange(coins: number[], amount: number): number {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  
  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (i - coin >= 0) {
        dp[i] = Math.min(dp[i], dp[i - coin] + 1);
      }
    }
  }
  
  return dp[amount] === Infinity ? -1 : dp[amount];
}`,
  },
  {
    id: 200,
    title: "Number of Islands",
    slug: "number-of-islands",
    difficulty: "Medium",
    category: "Graph",
    description: "Given a 2D grid of '1's (land) and '0's (water), return the number of islands.",
    approach: "DFS/BFS to explore connected components. Each unvisited '1' starts a new island.",
    complexity: { time: "O(m*n)", space: "O(m*n)" },
    code: `function numIslands(grid: string[][]): number {
  let count = 0;
  const rows = grid.length, cols = grid[0].length;
  
  function dfs(r: number, c: number) {
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] === '0') return;
    grid[r][c] = '0';
    dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
  }
  
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === '1') {
        count++;
        dfs(r, c);
      }
    }
  }
  
  return count;
}`,
  },
  {
    id: 207,
    title: "Course Schedule",
    slug: "course-schedule",
    difficulty: "Medium",
    category: "Graph",
    description: "Determine if you can finish all courses given prerequisites. Detect cycle in directed graph.",
    approach: "Topological sort using Kahn's algorithm or DFS cycle detection.",
    complexity: { time: "O(V + E)", space: "O(V + E)" },
    code: `function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  const adj: number[][] = Array.from({ length: numCourses }, () => []);
  const inDegree = new Array(numCourses).fill(0);
  
  for (const [course, prereq] of prerequisites) {
    adj[prereq].push(course);
    inDegree[course]++;
  }
  
  const queue: number[] = [];
  for (let i = 0; i < numCourses; i++) {
    if (inDegree[i] === 0) queue.push(i);
  }
  
  let completed = 0;
  while (queue.length > 0) {
    const curr = queue.shift()!;
    completed++;
    for (const neighbor of adj[curr]) {
      inDegree[neighbor]--;
      if (inDegree[neighbor] === 0) queue.push(neighbor);
    }
  }
  
  return completed === numCourses;
}`,
  },
  {
    id: 261,
    title: "Graph Valid Tree",
    slug: "graph-valid-tree",
    difficulty: "Medium",
    category: "Graph",
    description: "Given n nodes and edges, determine if they form a valid tree.",
    approach: "A valid tree has exactly n-1 edges and is connected. Use Union-Find or BFS/DFS.",
    complexity: { time: "O(V + E)", space: "O(V)" },
    code: `function validTree(n: number, edges: number[][]): boolean {
  if (edges.length !== n - 1) return false;
  
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  
  const visited = new Set<number>();
  function dfs(node: number, parent: number) {
    if (visited.has(node)) return false;
    visited.add(node);
    for (const neighbor of adj[node]) {
      if (neighbor === parent) continue;
      if (!dfs(neighbor, node)) return false;
    }
    return true;
  }
  
  return dfs(0, -1) && visited.size === n;
}`,
  },
  {
    id: 417,
    title: "Pacific Atlantic Water Flow",
    slug: "pacific-atlantic-water-flow",
    difficulty: "Medium",
    category: "Graph",
    description: "Find cells where water can flow to both Pacific and Atlantic oceans.",
    approach: "Reverse BFS/DFS from ocean borders inward. Find cells reachable from both oceans.",
    complexity: { time: "O(m*n)", space: "O(m*n)" },
    code: `function pacificAtlantic(heights: number[][]): number[][] {
  const rows = heights.length, cols = heights[0].length;
  const pacific = Array.from({ length: rows }, () => new Array(cols).fill(false));
  const atlantic = Array.from({ length: rows }, () => new Array(cols).fill(false));
  
  function dfs(r: number, c: number, visited: boolean[][], prevHeight: number) {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return;
    if (visited[r][c] || heights[r][c] < prevHeight) return;
    visited[r][c] = true;
    dfs(r + 1, c, visited, heights[r][c]);
    dfs(r - 1, c, visited, heights[r][c]);
    dfs(r, c + 1, visited, heights[r][c]);
    dfs(r, c - 1, visited, heights[r][c]);
  }
  
  for (let r = 0; r < rows; r++) {
    dfs(r, 0, pacific, heights[r][0]);
    dfs(r, cols - 1, atlantic, heights[r][cols - 1]);
  }
  for (let c = 0; c < cols; c++) {
    dfs(0, c, pacific, heights[0][c]);
    dfs(rows - 1, c, atlantic, heights[rows - 1][c]);
  }
  
  const result: number[][] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (pacific[r][c] && atlantic[r][c]) result.push([r, c]);
    }
  }
  return result;
}`,
  },
  {
    id: 55,
    title: "Jump Game",
    slug: "jump-game",
    difficulty: "Medium",
    category: "Greedy",
    description: "Given an array where each element represents max jump length, determine if you can reach the last index.",
    approach: "Greedy: track the furthest reachable index. If current index > furthest, return false.",
    complexity: { time: "O(n)", space: "O(1)" },
    code: `function canJump(nums: number[]): boolean {
  let maxReach = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > maxReach) return false;
    maxReach = Math.max(maxReach, i + nums[i]);
  }
  return true;
}`,
  },
  {
    id: 45,
    title: "Jump Game II",
    slug: "jump-game-ii",
    difficulty: "Medium",
    category: "Greedy",
    description: "Return the minimum number of jumps to reach the last index.",
    approach: "Greedy BFS-like approach. Track current range end and update when reaching it.",
    complexity: { time: "O(n)", space: "O(1)" },
    code: `function jump(nums: number[]): number {
  let jumps = 0, currentEnd = 0, farthest = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    if (i === currentEnd) {
      jumps++;
      currentEnd = farthest;
    }
  }
  return jumps;
}`,
  },
  {
    id: 121,
    title: "Best Time to Buy and Sell Stock",
    slug: "best-time-to-buy-and-sell-stock",
    difficulty: "Easy",
    category: "Greedy",
    description: "Find the maximum profit from one buy and one sell transaction.",
    approach: "Track minimum price seen so far. At each day, calculate profit if sold today.",
    complexity: { time: "O(n)", space: "O(1)" },
    code: `function maxProfit(prices: number[]): number {
  let minPrice = Infinity, maxProfit = 0;
  for (const price of prices) {
    minPrice = Math.min(minPrice, price);
    maxProfit = Math.max(maxProfit, price - minPrice);
  }
  return maxProfit;
}`,
  },
  {
    id: 1,
    title: "Two Sum",
    slug: "two-sum",
    difficulty: "Easy",
    category: "Hashing",
    description: "Given an array and target, return indices of the two numbers that add up to target.",
    approach: "Use a hash map to store seen values. For each number, check if (target - num) exists.",
    complexity: { time: "O(n)", space: "O(n)" },
    code: `function twoSum(nums: number[], target: number): number[] {
  const map = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) return [map.get(complement)!, i];
    map.set(nums[i], i);
  }
  return [];
}`,
  },
  {
    id: 36,
    title: "Valid Sudoku",
    slug: "valid-sudoku",
    difficulty: "Medium",
    category: "Hashing",
    description: "Determine if a 9x9 Sudoku board is valid. Only filled cells need validation.",
    approach: "Use hash sets for each row, column, and 3x3 box. Check for duplicates.",
    complexity: { time: "O(1)", space: "O(1)" },
    code: `function isValidSudoku(board: string[][]): boolean {
  const rows = Array.from({ length: 9 }, () => new Set<string>());
  const cols = Array.from({ length: 9 }, () => new Set<string>());
  const boxes = Array.from({ length: 9 }, () => new Set<string>());
  
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const val = board[r][c];
      if (val === '.') continue;
      
      const boxIdx = Math.floor(r / 3) * 3 + Math.floor(c / 3);
      if (rows[r].has(val) || cols[c].has(val) || boxes[boxIdx].has(val)) return false;
      rows[r].add(val);
      cols[c].add(val);
      boxes[boxIdx].add(val);
    }
  }
  return true;
}`,
  },
  {
    id: 49,
    title: "Group Anagrams",
    slug: "group-anagrams",
    difficulty: "Medium",
    category: "Hashing",
    description: "Group strings that are anagrams of each other.",
    approach: "Use sorted string as hash key. All anagrams sort to the same string.",
    complexity: { time: "O(n * k log k)", space: "O(n * k)" },
    code: `function groupAnagrams(strs: string[]): string[][] {
  const map = new Map<string, string[]>();
  for (const str of strs) {
    const key = str.split('').sort().join('');
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(str);
  }
  return Array.from(map.values());
}`,
  },
  {
    id: 128,
    title: "Longest Consecutive Sequence",
    slug: "longest-consecutive-sequence",
    difficulty: "Medium",
    category: "Hashing",
    description: "Find the length of the longest consecutive elements sequence in O(n) time.",
    approach: "Use a Set. For each number, only start counting if num-1 doesn't exist (start of sequence).",
    complexity: { time: "O(n)", space: "O(n)" },
    code: `function longestConsecutive(nums: number[]): number {
  const numSet = new Set(nums);
  let longest = 0;
  
  for (const num of numSet) {
    if (!numSet.has(num - 1)) {
      let length = 1;
      while (numSet.has(num + length)) length++;
      longest = Math.max(longest, length);
    }
  }
  
  return longest;
}`,
  },
  {
    id: 217,
    title: "Contains Duplicate",
    slug: "contains-duplicate",
    difficulty: "Easy",
    category: "Hashing",
    description: "Return true if any value appears at least twice in the array.",
    approach: "Use a Set to track seen elements. If element already in set, return true.",
    complexity: { time: "O(n)", space: "O(n)" },
    code: `function containsDuplicate(nums: number[]): boolean {
  const seen = new Set<number>();
  for (const num of nums) {
    if (seen.has(num)) return true;
    seen.add(num);
  }
  return false;
}`,
  },
  {
    id: 295,
    title: "Find Median from Data Stream",
    slug: "find-median-from-data-stream",
    difficulty: "Hard",
    category: "Heap",
    description: "Design a data structure that supports addNum and findMedian operations.",
    approach: "Use two heaps: max-heap for lower half, min-heap for upper half. Median is top of larger heap or average.",
    complexity: { time: "O(log n) add, O(1) find", space: "O(n)" },
    code: `class MedianFinder {
  private lower: number[] = [];
  private upper: number[] = [];
  
  addNum(num: number): void {
    this.lower.push(num);
    this.lower.sort((a, b) => b - a);
    this.upper.push(this.lower.shift()!);
    this.upper.sort((a, b) => a - b);
    if (this.upper.length > this.lower.length + 1) {
      this.lower.push(this.upper.shift()!);
      this.lower.sort((a, b) => b - a);
    }
  }
  
  findMedian(): number {
    if (this.lower.length === this.upper.length) {
      return (this.lower[0] + this.upper[0]) / 2;
    }
    return this.upper[0];
  }
}`,
  },
  {
    id: 23,
    title: "Merge k Sorted Lists",
    slug: "merge-k-sorted-lists",
    difficulty: "Hard",
    category: "Heap",
    description: "Merge k sorted linked lists into one sorted linked list.",
    approach: "Use a min-heap of size k. Extract min, add next node from that list.",
    complexity: { time: "O(n log k)", space: "O(k)" },
    code: `function mergeKLists(lists: Array<ListNode | null>): ListNode | null {
  const heap: ListNode[] = [];
  for (const list of lists) {
    if (list) heap.push(list);
  }
  heap.sort((a, b) => a.val - b.val);
  
  const dummy = new ListNode(0);
  let current = dummy;
  
  while (heap.length > 0) {
    const node = heap.shift()!;
    current.next = node;
    current = current.next;
    if (node.next) {
      heap.push(node.next);
      heap.sort((a, b) => a.val - b.val);
    }
  }
  
  return dummy.next;
}`,
  },
  {
    id: 215,
    title: "Kth Largest Element in an Array",
    slug: "kth-largest-element-in-an-array",
    difficulty: "Medium",
    category: "Heap",
    description: "Find the kth largest element in an array.",
    approach: "Use a min-heap of size k. The root will be the kth largest element.",
    complexity: { time: "O(n log k)", space: "O(k)" },
    code: `function findKthLargest(nums: number[], k: number): number {
  const heap: number[] = [];
  for (const num of nums) {
    heap.push(num);
    heap.sort((a, b) => a - b);
    if (heap.length > k) heap.shift();
  }
  return heap[0];
}`,
  },
  {
    id: 2,
    title: "Add Two Numbers",
    slug: "add-two-numbers",
    difficulty: "Medium",
    category: "Linked Lists",
    description: "Add two numbers represented by linked lists where digits are stored in reverse order.",
    approach: "Simulate addition digit by digit with carry. Create new nodes for the result.",
    complexity: { time: "O(max(m,n))", space: "O(max(m,n))" },
    code: `function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {
  const dummy = new ListNode(0);
  let current = dummy, carry = 0;
  
  while (l1 || l2 || carry) {
    const sum = (l1?.val || 0) + (l2?.val || 0) + carry;
    current.next = new ListNode(sum % 10);
    carry = Math.floor(sum / 10);
    current = current.next;
    l1 = l1?.next;
    l2 = l2?.next;
  }
  
  return dummy.next;
}`,
  },
  {
    id: 19,
    title: "Remove Nth Node From End of List",
    slug: "remove-nth-node-from-end-of-list",
    difficulty: "Medium",
    category: "Linked Lists",
    description: "Remove the nth node from the end of the list and return its head.",
    approach: "Two pointers: advance fast by n, then move both until fast reaches end.",
    complexity: { time: "O(n)", space: "O(1)" },
    code: `function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
  const dummy = new ListNode(0, head);
  let fast: ListNode | null = dummy, slow: ListNode | null = dummy;
  
  for (let i = 0; i <= n; i++) fast = fast!.next;
  while (fast) {
    fast = fast.next;
    slow = slow!.next;
  }
  slow!.next = slow!.next!.next;
  return dummy.next;
}`,
  },
  {
    id: 21,
    title: "Merge Two Sorted Lists",
    slug: "merge-two-sorted-lists",
    difficulty: "Easy",
    category: "Linked Lists",
    description: "Merge two sorted linked lists and return it as a new sorted list.",
    approach: "Iterative: compare heads, attach smaller, advance. Or recursive solution.",
    complexity: { time: "O(m + n)", space: "O(1)" },
    code: `function mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode | null {
  const dummy = new ListNode(0);
  let current = dummy;
  
  while (list1 && list2) {
    if (list1.val < list2.val) {
      current.next = list1;
      list1 = list1.next;
    } else {
      current.next = list2;
      list2 = list2.next;
    }
    current = current.next;
  }
  
  current.next = list1 || list2;
  return dummy.next;
}`,
  },
  {
    id: 141,
    title: "Linked List Cycle",
    slug: "linked-list-cycle",
    difficulty: "Easy",
    category: "Linked Lists",
    description: "Determine if a linked list has a cycle in it.",
    approach: "Floyd's Tortoise and Hare: slow moves 1 step, fast moves 2. If they meet, there's a cycle.",
    complexity: { time: "O(n)", space: "O(1)" },
    code: `function hasCycle(head: ListNode | null): boolean {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow!.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}`,
  },
  {
    id: 206,
    title: "Reverse Linked List",
    slug: "reverse-linked-list",
    difficulty: "Easy",
    category: "Linked Lists",
    description: "Reverse a singly linked list.",
    approach: "Iterative: track prev, curr, next. Reverse pointers one by one.",
    complexity: { time: "O(n)", space: "O(1)" },
    code: `function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null;
  let current = head;
  while (current) {
    const next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }
  return prev;
}`,
  },
  {
    id: 48,
    title: "Rotate Image",
    slug: "rotate-image",
    difficulty: "Medium",
    category: "Matrix",
    description: "Rotate an n x n 2D matrix by 90 degrees clockwise in-place.",
    approach: "Transpose the matrix then reverse each row.",
    complexity: { time: "O(n^2)", space: "O(1)" },
    code: `function rotate(matrix: number[][]): void {
  const n = matrix.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
    }
    matrix[i].reverse();
  }
}`,
  },
  {
    id: 54,
    title: "Spiral Matrix",
    slug: "spiral-matrix",
    difficulty: "Medium",
    category: "Matrix",
    description: "Return all elements of the matrix in spiral order.",
    approach: "Track boundaries (top, bottom, left, right). Traverse in spiral pattern, shrinking boundaries.",
    complexity: { time: "O(m*n)", space: "O(1)" },
    code: `function spiralOrder(matrix: number[][]): number[] {
  const result: number[] = [];
  let top = 0, bottom = matrix.length - 1, left = 0, right = matrix[0].length - 1;
  
  while (top <= bottom && left <= right) {
    for (let i = left; i <= right; i++) result.push(matrix[top][i]);
    top++;
    for (let i = top; i <= bottom; i++) result.push(matrix[i][right]);
    right--;
    if (top <= bottom) {
      for (let i = right; i >= left; i--) result.push(matrix[bottom][i]);
      bottom--;
    }
    if (left <= right) {
      for (let i = bottom; i >= top; i--) result.push(matrix[i][left]);
      left++;
    }
  }
  
  return result;
}`,
  },
  {
    id: 73,
    title: "Set Matrix Zeroes",
    slug: "set-matrix-zeroes",
    difficulty: "Medium",
    category: "Matrix",
    description: "If an element is 0, set its entire row and column to 0. Do it in-place.",
    approach: "Use first row and first column as markers. Handle first row/col separately.",
    complexity: { time: "O(m*n)", space: "O(1)" },
    code: `function setZeroes(matrix: number[][]): void {
  const rows = matrix.length, cols = matrix[0].length;
  let firstRowZero = false, firstColZero = false;
  
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (matrix[r][c] === 0) {
        if (r === 0) firstRowZero = true;
        if (c === 0) firstColZero = true;
        matrix[r][0] = 0;
        matrix[0][c] = 0;
      }
    }
  }
  
  for (let r = 1; r < rows; r++) {
    for (let c = 1; c < cols; c++) {
      if (matrix[r][0] === 0 || matrix[0][c] === 0) {
        matrix[r][c] = 0;
      }
    }
  }
  
  if (firstRowZero) for (let c = 0; c < cols; c++) matrix[0][c] = 0;
  if (firstColZero) for (let r = 0; r < rows; r++) matrix[r][0] = 0;
}`,
  },
  {
    id: 3,
    title: "Longest Substring Without Repeating Characters",
    slug: "longest-substring-without-repeating-characters",
    difficulty: "Medium",
    category: "Sliding Window",
    description: "Find the length of the longest substring without repeating characters.",
    approach: "Sliding window with a Set. Expand right, shrink left when duplicate found.",
    complexity: { time: "O(n)", space: "O(min(n, charset))" },
    code: `function lengthOfLongestSubstring(s: string): number {
  const seen = new Set<string>();
  let left = 0, maxLen = 0;
  
  for (let right = 0; right < s.length; right++) {
    while (seen.has(s[right])) {
      seen.delete(s[left]);
      left++;
    }
    seen.add(s[right]);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  
  return maxLen;
}`,
  },
  {
    id: 424,
    title: "Longest Repeating Character Replacement",
    slug: "longest-repeating-character-replacement",
    difficulty: "Medium",
    category: "Sliding Window",
    description: "Find the length of longest substring with same characters after at most k replacements.",
    approach: "Sliding window tracking max frequency. Window is valid if windowLen - maxFreq <= k.",
    complexity: { time: "O(n)", space: "O(1)" },
    code: `function characterReplacement(s: string, k: number): number {
  const count = new Array(26).fill(0);
  let left = 0, maxFreq = 0, maxLen = 0;
  
  for (let right = 0; right < s.length; right++) {
    count[s.charCodeAt(right) - 65]++;
    maxFreq = Math.max(maxFreq, count[s.charCodeAt(right) - 65]);
    
    while ((right - left + 1) - maxFreq > k) {
      count[s.charCodeAt(left) - 65]--;
      left++;
    }
    
    maxLen = Math.max(maxLen, right - left + 1);
  }
  
  return maxLen;
}`,
  },
  {
    id: 567,
    title: "Permutation in String",
    slug: "permutation-in-string",
    difficulty: "Medium",
    category: "Sliding Window",
    description: "Given two strings, return true if s2 contains a permutation of s1.",
    approach: "Sliding window with character frequency comparison. Window size equals s1 length.",
    complexity: { time: "O(n)", space: "O(1)" },
    code: `function checkInclusion(s1: string, s2: string): boolean {
  if (s1.length > s2.length) return false;
  
  const count1 = new Array(26).fill(0);
  const count2 = new Array(26).fill(0);
  
  for (let i = 0; i < s1.length; i++) {
    count1[s1.charCodeAt(i) - 97]++;
    count2[s2.charCodeAt(i) - 97]++;
  }
  
  if (count1.every((v, i) => v === count2[i])) return true;
  
  for (let i = s1.length; i < s2.length; i++) {
    count2[s2.charCodeAt(i) - 97]++;
    count2[s2.charCodeAt(i - s1.length) - 97]--;
    if (count1.every((v, j) => v === count2[j])) return true;
  }
  
  return false;
}`,
  },
  {
    id: 76,
    title: "Minimum Window Substring",
    slug: "minimum-window-substring",
    difficulty: "Hard",
    category: "Sliding Window",
    description: "Find the minimum window in s which will contain all characters in t.",
    approach: "Sliding window with character count map. Expand until valid, contract to minimize.",
    complexity: { time: "O(m + n)", space: "O(charset)" },
    code: `function minWindow(s: string, t: string): string {
  if (t.length > s.length) return "";
  
  const need = new Map<string, number>();
  for (const c of t) need.set(c, (need.get(c) || 0) + 1);
  
  let left = 0, formed = 0, required = need.size;
  let minLen = Infinity, minStart = 0;
  const window = new Map<string, number>();
  
  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    window.set(c, (window.get(c) || 0) + 1);
    if (need.has(c) && window.get(c) === need.get(c)) formed++;
    
    while (formed === required) {
      if (right - left + 1 < minLen) {
        minLen = right - left + 1;
        minStart = left;
      }
      const leftChar = s[left];
      window.set(leftChar, window.get(leftChar)! - 1);
      if (need.has(leftChar) && window.get(leftChar)! < need.get(leftChar)!) formed--;
      left++;
    }
  }
  
  return minLen === Infinity ? "" : s.substring(minStart, minStart + minLen);
}`,
  },
  {
    id: 20,
    title: "Valid Parentheses",
    slug: "valid-parentheses",
    difficulty: "Easy",
    category: "Stack",
    description: "Determine if the input string of parentheses is valid.",
    approach: "Use a stack. Push opening brackets, pop and match on closing brackets.",
    complexity: { time: "O(n)", space: "O(n)" },
    code: `function isValid(s: string): boolean {
  const stack: string[] = [];
  const map = { ')': '(', '}': '{', ']': '[' };
  
  for (const char of s) {
    if (char === '(' || char === '{' || char === '[') {
      stack.push(char);
    } else if (map[char as keyof typeof map] === stack.pop()) {
      continue;
    } else {
      return false;
    }
  }
  
  return stack.length === 0;
}`,
  },
  {
    id: 155,
    title: "Min Stack",
    slug: "min-stack",
    difficulty: "Medium",
    category: "Stack",
    description: "Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.",
    approach: "Use two stacks: one for values, one for minimums. Or store (value, min) pairs.",
    complexity: { time: "O(1) all ops", space: "O(n)" },
    code: `class MinStack {
  private stack: number[] = [];
  private minStack: number[] = [];
  
  push(val: number): void {
    this.stack.push(val);
    this.minStack.push(Math.min(val, this.minStack[this.minStack.length - 1] ?? Infinity));
  }
  
  pop(): void {
    this.stack.pop();
    this.minStack.pop();
  }
  
  top(): number {
    return this.stack[this.stack.length - 1];
  }
  
  getMin(): number {
    return this.minStack[this.minStack.length - 1];
  }
}`,
  },
  {
    id: 853,
    title: "Car Fleet",
    slug: "car-fleet",
    difficulty: "Medium",
    category: "Stack",
    description: "Calculate the number of car fleets that will arrive at the destination.",
    approach: "Sort by position, calculate time to target. Use stack to count fleets.",
    complexity: { time: "O(n log n)", space: "O(n)" },
    code: `function carFleet(target: number, position: number[], speed: number[]): number {
  const cars = position.map((p, i) => ({ pos: p, time: (target - p) / speed[i] }));
  cars.sort((a, b) => b.pos - a.pos);
  
  let fleets = 0, maxTime = 0;
  for (const car of cars) {
    if (car.time > maxTime) {
      fleets++;
      maxTime = car.time;
    }
  }
  
  return fleets;
}`,
  },
  {
    id: 15,
    title: "3Sum",
    slug: "3sum",
    difficulty: "Medium",
    category: "Two Pointers",
    description: "Find all unique triplets in the array which gives the sum of zero.",
    approach: "Sort array, fix one element, use two pointers for the remaining two.",
    complexity: { time: "O(n^2)", space: "O(1)" },
    code: `function threeSum(nums: number[]): number[][] {
  nums.sort((a, b) => a - b);
  const result: number[][] = [];
  
  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    
    let left = i + 1, right = nums.length - 1;
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      if (sum === 0) {
        result.push([nums[i], nums[left], nums[right]]);
        while (left < right && nums[left] === nums[left + 1]) left++;
        while (left < right && nums[right] === nums[right - 1]) right--;
        left++;
        right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }
  
  return result;
}`,
  },
  {
    id: 11,
    title: "Container With Most Water",
    slug: "container-with-most-water",
    difficulty: "Medium",
    category: "Two Pointers",
    description: "Find two lines that together with the x-axis form a container that holds the most water.",
    approach: "Two pointers from ends. Move the shorter line inward to potentially find a taller line.",
    complexity: { time: "O(n)", space: "O(1)" },
    code: `function maxArea(height: number[]): number {
  let left = 0, right = height.length - 1;
  let maxArea = 0;
  
  while (left < right) {
    const area = Math.min(height[left], height[right]) * (right - left);
    maxArea = Math.max(maxArea, area);
    if (height[left] < height[right]) left++;
    else right--;
  }
  
  return maxArea;
}`,
  },
  {
    id: 42,
    title: "Trapping Rain Water",
    slug: "trapping-rain-water",
    difficulty: "Hard",
    category: "Two Pointers",
    description: "Compute how much water can be trapped after raining given an elevation map.",
    approach: "Two pointers tracking max left and max right. Water at each position = min(maxL, maxR) - height.",
    complexity: { time: "O(n)", space: "O(1)" },
    code: `function trap(height: number[]): number {
  let left = 0, right = height.length - 1;
  let maxLeft = 0, maxRight = 0;
  let water = 0;
  
  while (left < right) {
    if (height[left] < height[right]) {
      maxLeft = Math.max(maxLeft, height[left]);
      water += maxLeft - height[left];
      left++;
    } else {
      maxRight = Math.max(maxRight, height[right]);
      water += maxRight - height[right];
      right--;
    }
  }
  
  return water;
}`,
  },
  {
    id: 208,
    title: "Implement Trie (Prefix Tree)",
    slug: "implement-trie-prefix-tree",
    difficulty: "Medium",
    category: "Trie",
    description: "Implement a Trie with insert, search, and startsWith methods.",
    approach: "Tree where each node has 26 children (a-z). Track end of word with boolean flag.",
    complexity: { time: "O(m) per operation", space: "O(ALPHABET_SIZE * N * M)" },
    code: `class TrieNode {
  children: Map<string, TrieNode> = new Map();
  isEndOfWord: boolean = false;
}

class Trie {
  private root: TrieNode = new TrieNode();
  
  insert(word: string): void {
    let node = this.root;
    for (const char of word) {
      if (!node.children.has(char)) node.children.set(char, new TrieNode());
      node = node.children.get(char)!;
    }
    node.isEndOfWord = true;
  }
  
  search(word: string): boolean {
    const node = this.searchNode(word);
    return node ? node.isEndOfWord : false;
  }
  
  startsWith(prefix: string): boolean {
    return this.searchNode(prefix) !== null;
  }
  
  private searchNode(word: string): TrieNode | null {
    let node = this.root;
    for (const char of word) {
      if (!node.children.has(char)) return null;
      node = node.children.get(char)!;
    }
    return node;
  }
}`,
  },
  {
    id: 211,
    title: "Design Add and Search Words Data Structure",
    slug: "design-add-and-search-words-data-structure",
    difficulty: "Medium",
    category: "Trie",
    description: "Design a data structure that supports adding words and searching with wildcard '.'.",
    approach: "Trie with DFS for search. When encountering '.', try all children recursively.",
    complexity: { time: "O(m) insert, O(26^m) search", space: "O(ALPHABET_SIZE * N * M)" },
    code: `class WordDictionary {
  private trie: Map<string, any> = new Map();
  private isEnd: boolean = false;
  
  addWord(word: string): void {
    let node: any = this.trie;
    for (const char of word) {
      if (!node.has(char)) node.set(char, new Map());
      node = node.get(char);
    }
    (node as any).isEnd = true;
  }
  
  search(word: string): boolean {
    return this.dfs(word, 0, this.trie);
  }
  
  private dfs(word: string, index: number, node: Map<string, any>): boolean {
    if (index === word.length) return (node as any).isEnd === true;
    
    const char = word[index];
    if (char === '.') {
      for (const [key, child] of node) {
        if (key !== 'isEnd' && this.dfs(word, index + 1, child)) return true;
      }
      return false;
    }
    
    if (!node.has(char)) return false;
    return this.dfs(word, index + 1, node.get(char));
  }
}`,
  },
  {
    id: 121,
    title: "Best Time to Buy and Sell Stock",
    slug: "best-time-to-buy-and-sell-stock",
    difficulty: "Easy",
    category: "Misc",
    description: "Find the maximum profit from one buy and one sell transaction.",
    approach: "Track minimum price seen so far. At each day, calculate profit if sold today.",
    complexity: { time: "O(n)", space: "O(1)" },
    code: `function maxProfit(prices: number[]): number {
  let minPrice = Infinity, maxProfit = 0;
  for (const price of prices) {
    minPrice = Math.min(minPrice, price);
    maxProfit = Math.max(maxProfit, price - minPrice);
  }
  return maxProfit;
}`,
  },
  {
    id: 238,
    title: "Product of Array Except Self",
    slug: "product-of-array-except-self",
    difficulty: "Medium",
    category: "Misc",
    description: "Return an array where each element is the product of all other elements except itself. No division, O(n) time.",
    approach: "Two passes: left products then right products. Multiply them together.",
    complexity: { time: "O(n)", space: "O(1)" },
    code: `function productExceptSelf(nums: number[]): number[] {
  const result = new Array(nums.length).fill(1);
  
  let prefix = 1;
  for (let i = 0; i < nums.length; i++) {
    result[i] = prefix;
    prefix *= nums[i];
  }
  
  let suffix = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    result[i] *= suffix;
    suffix *= nums[i];
  }
  
  return result;
}`,
  },
  {
    id: 242,
    title: "Valid Anagram",
    slug: "valid-anagram",
    difficulty: "Easy",
    category: "Misc",
    description: "Given two strings, determine if the second is an anagram of the first.",
    approach: "Count character frequencies. All counts must be zero for anagrams.",
    complexity: { time: "O(n)", space: "O(1)" },
    code: `function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false;
  const count = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) {
    count[s.charCodeAt(i) - 97]++;
    count[t.charCodeAt(i) - 97]--;
  }
  return count.every(c => c === 0);
}`,
  },
  {
    id: 347,
    title: "Top K Frequent Elements",
    slug: "top-k-frequent-elements",
    difficulty: "Medium",
    category: "Misc",
    description: "Return the k most frequent elements.",
    approach: "Count frequencies, use bucket sort or min-heap to get top k.",
    complexity: { time: "O(n)", space: "O(n)" },
    code: `function topKFrequent(nums: number[], k: number): number[] {
  const freq = new Map<number, number>();
  for (const num of nums) freq.set(num, (freq.get(num) || 0) + 1);
  
  const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);
  for (const [num, count] of freq) buckets[count].push(num);
  
  const result: number[] = [];
  for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
    result.push(...buckets[i]);
  }
  return result;
}`,
  },
  {
    id: 412,
    title: "Fizz Buzz",
    slug: "fizz-buzz",
    difficulty: "Easy",
    category: "Misc",
    description: "Return string representation of 1 to n where multiples of 3 are Fizz, 5 are Buzz, 15 are FizzBuzz.",
    approach: "Simple iteration with modulo checks.",
    complexity: { time: "O(n)", space: "O(1)" },
    code: `function fizzBuzz(n: number): string[] {
  const result: string[] = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) result.push("FizzBuzz");
    else if (i % 3 === 0) result.push("Fizz");
    else if (i % 5 === 0) result.push("Buzz");
    else result.push(i.toString());
  }
  return result;
}`,
  },
  {
    id: 217,
    title: "Contains Duplicate",
    slug: "contains-duplicate",
    difficulty: "Easy",
    category: "Misc",
    description: "Return true if any value appears at least twice in the array.",
    approach: "Use a Set to track seen elements. If element already in set, return true.",
    complexity: { time: "O(n)", space: "O(n)" },
    code: `function containsDuplicate(nums: number[]): boolean {
  return new Set(nums).size !== nums.length;
}`,
  },
];

export function getProblemById(id: number): LeetCodeProblem | undefined {
  return leetCodeProblems.find(p => p.id === id);
}

export function getProblemsByCategory(category: string): LeetCodeProblem[] {
  if (category === "All") return leetCodeProblems;
  return leetCodeProblems.filter(p => p.category === category);
}

export function getProblemsByDifficulty(difficulty: string): LeetCodeProblem[] {
  return leetCodeProblems.filter(p => p.difficulty === difficulty);
}

export const dsAlgoTopics = [
  {
    id: "arrays",
    name: "Arrays & Strings",
    icon: "[]",
    description: "Fundamental data structures with essential operations",
    concepts: ["Dynamic Arrays", "Two Pointers", "Sliding Window", "Prefix Sum"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "linked-lists",
    name: "Linked Lists",
    icon: "->",
    description: "Sequential data structures with node connections",
    concepts: ["Singly Linked", "Doubly Linked", "Fast/Slow Pointers", "Reversal"],
    color: "from-green-500 to-emerald-500",
  },
  {
    id: "stacks-queues",
    name: "Stacks & Queues",
    icon: "[]<",
    description: "LIFO and FIFO data structures for ordered processing",
    concepts: ["Stack Operations", "Queue Operations", "Monotonic Stack", "BFS Queue"],
    color: "from-yellow-500 to-orange-500",
  },
  {
    id: "trees",
    name: "Trees & BST",
    icon: "Y",
    description: "Hierarchical structures for efficient searching and organization",
    concepts: ["Binary Trees", "BST", "Traversal", "Balancing"],
    color: "from-purple-500 to-violet-500",
  },
  {
    id: "heaps",
    name: "Heaps & Priority Queues",
    icon: "/\\",
    description: "Specialized trees for efficient min/max operations",
    concepts: ["Min Heap", "Max Heap", "Heap Sort", "Top K Elements"],
    color: "from-pink-500 to-rose-500",
  },
  {
    id: "hashing",
    name: "Hash Tables",
    icon: "{}",
    description: "Key-value stores for O(1) average lookups",
    concepts: ["Hash Functions", "Collision Resolution", "Sets", "Maps"],
    color: "from-indigo-500 to-blue-500",
  },
  {
    id: "graphs",
    name: "Graphs",
    icon: "O-O",
    description: "Network structures modeling relationships and connections",
    concepts: ["BFS", "DFS", "Topological Sort", "Shortest Path"],
    color: "from-red-500 to-orange-500",
  },
  {
    id: "trie",
    name: "Trie",
    icon: "T",
    description: "Prefix trees for efficient string operations",
    concepts: ["Insert", "Search", "Prefix Match", "Autocomplete"],
    color: "from-teal-500 to-green-500",
  },
  {
    id: "sorting",
    name: "Sorting Algorithms",
    icon: "|||",
    description: "Methods to arrange data in specific order",
    concepts: ["Merge Sort", "Quick Sort", "Heap Sort", "Counting Sort"],
    color: "from-amber-500 to-yellow-500",
  },
  {
    id: "dp",
    name: "Dynamic Programming",
    icon: "DP",
    description: "Breaking complex problems into overlapping subproblems",
    concepts: ["Memoization", "Tabulation", "State Machine", "Knapsack"],
    color: "from-fuchsia-500 to-purple-500",
  },
  {
    id: "greedy",
    name: "Greedy Algorithms",
    icon: "$",
    description: "Making locally optimal choices at each step",
    concepts: ["Interval Scheduling", "Huffman Coding", "Activity Selection", "Fractional Knapsack"],
    color: "from-lime-500 to-green-500",
  },
  {
    id: "backtracking",
    name: "Backtracking",
    icon: "<-",
    description: "Exploring all possibilities and pruning invalid paths",
    concepts: ["Permutations", "Combinations", "Subsets", "N-Queens"],
    color: "from-sky-500 to-blue-500",
  },
];
