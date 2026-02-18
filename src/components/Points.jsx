import React, { useState } from "react";
import { points, addPoints } from "../features";

export default function Points() {
  const [currentPoints, setCurrentPoints] = useState(points);

  const handleAddPoints = () => {
    setCurrentPoints(addPoints(10));
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-600 to-amber-600 rounded-2xl blur opacity-20 group-hover:opacity-100 transition duration-300"></div>
      <div className="relative bg-gradient-to-br from-slate-900 to-black rounded-2xl p-6 border border-white/10 text-center">
        <h2 className="text-2xl font-black text-white/80 uppercase tracking-wider mb-2">⭐ Points System</h2>
        <p className="text-5xl font-black bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent mb-4">{currentPoints}</p>
        <p className="text-white/60 font-bold text-sm mb-4">Current Points Balance</p>
        <button 
          onClick={handleAddPoints}
          className="w-full bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-700 hover:to-amber-700 text-white px-6 py-3 rounded-xl font-bold transition transform hover:scale-105 active:scale-95 shadow-lg shadow-yellow-500/30 hover:shadow-yellow-500/50 uppercase tracking-wider text-sm"
        >
          + 10 Points
        </button>
      </div>
    </div>
  );
}
