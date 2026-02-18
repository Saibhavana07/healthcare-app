import React, { useState } from "react";

export default function EmergencyAlert() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleSend = () => {
    if (!name || !email) {
      setStatus("Please enter both name and email!");
      return;
    }
    // Simulate sending alert
    setStatus(`Emergency alert sent for ${name} to ${email}!`);
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-pink-600 rounded-2xl blur opacity-20 group-hover:opacity-100 transition duration-300"></div>
      <div className="relative bg-gradient-to-br from-slate-900 to-black rounded-2xl p-6 border border-white/10">
        <h2 className="text-2xl font-black text-white/80 uppercase tracking-wider mb-4">🚨 Emergency Alert</h2>
        
        <div className="space-y-3 mb-4">
          <input
            placeholder="Your Name"
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full px-4 py-3 border-2 border-white/20 rounded-xl focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/30 transition bg-white/5 text-white placeholder-white/40 font-medium backdrop-blur-sm"
          />
          <input
            placeholder="Your Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full px-4 py-3 border-2 border-white/20 rounded-xl focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/30 transition bg-white/5 text-white placeholder-white/40 font-medium backdrop-blur-sm"
          />
        </div>

        <button
          onClick={handleSend}
          className="w-full bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white px-6 py-3 rounded-xl font-bold transition transform hover:scale-105 active:scale-95 shadow-lg shadow-red-500/30 hover:shadow-red-500/50 uppercase tracking-wider text-sm mb-4"
        >
          Send Emergency Alert
        </button>

        {status && (
          <div className={`p-3 rounded-lg text-sm font-bold ${
            status.includes("sent") 
              ? "bg-green-900/20 border border-green-500/30 text-green-300" 
              : "bg-red-900/20 border border-red-500/30 text-red-300"
          }`}>
            {status}
          </div>
        )}
      </div>
    </div>
  );
}
