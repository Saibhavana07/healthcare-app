import React from "react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black relative overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-cyan-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="max-w-2xl text-center">
          {/* Logo/Icon */}
          <div className="mb-8 text-8xl animate-bounce">🏥</div>

          {/* Main Heading */}
          <h1 className="text-6xl md:text-7xl font-black mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            HealthCare Pro
          </h1>

          {/* Subheading */}
          <p className="text-2xl md:text-3xl font-bold text-white/80 mb-6 uppercase tracking-wider">
            Your AI-Powered Health Companion
          </p>

          {/* Description */}
          <p className="text-lg text-white/60 mb-12 font-medium leading-relaxed">
            Navigate using the buttons above to explore features. Monitor your health,
            <span className="text-cyan-400 font-bold"> get AI insights</span>, and live better.
          </p>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            {[
              { icon: "📊", label: "Dashboard", desc: "Real-time health monitoring" },
              { icon: "🤖", label: "AI Chat", desc: "24/7 health assistance" },
              { icon: "📈", label: "Insights", desc: "Personalized recommendations" },
            ].map((feature, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-xl">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl blur opacity-20 group-hover:opacity-100 transition duration-300"></div>
                <div className="relative bg-gradient-to-br from-slate-900 to-black rounded-xl p-6 border border-white/10 group-hover:border-white/30 transition text-center">
                  <p className="text-4xl mb-2">{feature.icon}</p>
                  <p className="text-white/80 font-bold uppercase tracking-wider text-sm">{feature.label}</p>
                  <p className="text-white/50 text-xs mt-2">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <button className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-xl font-black text-lg transition transform hover:scale-110 active:scale-95 shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 uppercase tracking-wider">
            Get Started →
          </button>

          {/* Stats */}
          <div className="mt-16 pt-16 border-t border-white/10 grid grid-cols-3 gap-8">
            <div>
              <p className="text-4xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">50K+</p>
              <p className="text-white/60 text-sm font-bold mt-2">Active Users</p>
            </div>
            <div>
              <p className="text-4xl font-black bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent">98%</p>
              <p className="text-white/60 text-sm font-bold mt-2">Satisfaction</p>
            </div>
            <div>
              <p className="text-4xl font-black bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">24/7</p>
              <p className="text-white/60 text-sm font-bold mt-2">AI Support</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/40 animate-bounce">
        <p className="text-sm font-bold">Scroll for more</p>
      </div>
    </div>
  );
}
