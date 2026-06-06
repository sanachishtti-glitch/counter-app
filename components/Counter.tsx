

"use client";

import { useEffect, useState } from "react";

export default function Counter() {
  const [count, setCount] = useState<number>(0);

  // Load count from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("count");
    if (saved) {
      setCount(parseInt(saved));
    }
  }, []);

  // Save count to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("count", count.toString());
  }, [count]);

  // Function to get color classes (Now using Gradients for better look)
  const getCountColor = () => {
    if (count > 0) {
      // Green Gradient for Positive
      return "bg-gradient-to-br from-green-400 to-green-600";
    }
    if (count < 0) {
      // Red Gradient for Negative
      return "bg-gradient-to-br from-red-400 to-red-600";
    }
    // Blue Gradient for Zero
    return "bg-gradient-to-br from-sky-400 to-blue-600";
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4 py-10">
      
      {/* Main Heading - Styled */}
      <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-10 tracking-tight text-center">
        Modern <span className="text-blue-600">Counter</span> App
      </h1>

      {/* Counter Card - White & Clean */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-slate-100 p-8 transition-all hover:shadow-2xl">
        
        {/* Counter Display Box - Gradient & Shiny */}
        <div
          className={`${getCountColor()} text-white text-center text-6xl md:text-7xl font-bold py-10 rounded-2xl shadow-lg transform transition-all duration-300`}
        >
          {count}
        </div>

        {/* Buttons Area - Grid Layout */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          {/* Increase Button */}
          <button
            onClick={() => setCount(count + 1)}
            className="bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white py-4 rounded-xl font-bold text-lg shadow-md transition-all duration-200 flex items-center justify-center gap-2"
          >
            Increase
          </button>

          {/* Decrease Button */}
          <button
            onClick={() => setCount(count - 1)}
            className="bg-rose-500 hover:bg-rose-600 active:scale-95 text-white py-4 rounded-xl font-bold text-lg shadow-md transition-all duration-200 flex items-center justify-center gap-2"
          >
            Decrease
          </button>

          {/* Reset Button */}
          <button
            onClick={() => setCount(0)}
            className="bg-slate-400 hover:bg-slate-300 active:scale-95 text-white py-4 rounded-xl font-bold text-lg shadow-sm transition-all duration-200 flex items-center justify-center gap-2"
          >
            Reset
          </button>
          
        </div>
      </div>
    </div>
  );
}