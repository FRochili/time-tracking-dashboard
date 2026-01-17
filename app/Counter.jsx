"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  // Logic functions (JavaScript)
  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);

  // The UI (JSX)
  return (
    <>
      <div className="bg-white dark:bg-zinc-800 p-8 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-700">
        <h2 className="text-xl font-medium text-zinc-500 dark:text-zinc-400 mb-2">
          Current Count
        </h2>
        
        <div className="text-7xl font-bold text-black dark:text-white mb-8 tracking-tighter">
          {count}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={decrement}
            className="flex items-center justify-center h-12 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-700 dark:hover:bg-zinc-600 transition-colors text-lg font-bold"
          >
            -
          </button>
          
          <button 
            onClick={increment}
            className="flex items-center justify-center h-12 rounded-xl bg-black text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200 transition-colors text-lg font-bold"
          >
            +
          </button>
        </div>

        {count !== 0 && (
          <button 
            onClick={() => setCount(0)}
            className="mt-4 text-sm text-zinc-400 hover:text-red-500 transition-colors"
          >
            Reset to Zero
          </button>
        )}
      </div>
    </>
  );
}