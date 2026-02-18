import { Link, useLocation } from "react-router-dom"
import { useState } from "react"
import Notifications from "./Notifications"

export default function Layout({ children }) {
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const isActive = (path) => location.pathname === path

  const navItems = [
    { path: "/dashboard", label: "Dashboard", icon: "📊" },
    { path: "/health-tracking", label: "Health Tracking", icon: "📈" },
    { path: "/health-goals", label: "Health Goals", icon: "🎯" },
    { path: "/appointments", label: "Appointments", icon: "📅" },
    { path: "/medications", label: "Medications", icon: "💊" },
    { path: "/emergency-sos", label: "Emergency SOS", icon: "🚨" },
    { path: "/emergency-contacts", label: "Emergency Contacts", icon: "🆘" },
    { path: "/profile", label: "Profile", icon: "👤" },
    { path: "/insights", label: "AI Insights", icon: "🤖" },
    { path: "/chatbot", label: "Symptom Check", icon: "💬" },
  ]

  return (
    <div className="flex min-h-screen bg-black">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? "w-72" : "w-24"} bg-gradient-to-b from-slate-950 via-slate-900 to-black border-r border-white/10 flex flex-col transition-all duration-300 p-6 hidden md:flex`}>
        {/* Logo */}
        <div className="flex items-center gap-4 mb-12">
          <div className="w-14 h-14 bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 rounded-2xl flex items-center justify-center text-2xl font-black shadow-lg hover:scale-110 transition">
            ❤️
          </div>
          {sidebarOpen && (
            <div>
              <h1 className="text-2xl font-black bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                HealthCare+
              </h1>
              <p className="text-xs font-bold text-transparent bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text mt-0.5">
                AI HEALTH
              </p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="space-y-3 flex-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 px-5 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden ${
                isActive(item.path)
                  ? "bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-lg shadow-purple-500/50"
                  : "text-white/70 hover:text-white hover:bg-white/5"
              }`}
              title={sidebarOpen ? "" : item.label}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 opacity-0 group-hover:opacity-10 transition duration-300"></div>
              <span className="text-2xl relative z-10">{item.icon}</span>
              {sidebarOpen && <span className="font-bold text-sm relative z-10">{item.label}</span>}
            </Link>
          ))}
        </nav>

        {/* User Stats */}
        {sidebarOpen && (
          <div className="mt-auto pt-6 border-t border-white/10">
            <div className="bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-xl p-4 border border-white/10">
              <p className="text-xs font-bold text-white/60 uppercase tracking-widest mb-3">Today's Activity</p>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-white/70">💪 Steps</span>
                  <span className="text-cyan-400 font-bold">8,200</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <div className="bg-gradient-to-r from-cyan-500 to-purple-500 h-2 rounded-full w-3/4"></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Toggle Button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 transition text-white/70 hover:text-white font-bold text-xs uppercase tracking-widest mt-6 border border-white/10"
        >
          {sidebarOpen ? "← COLLAPSE" : "→"}
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-gradient-to-br from-black via-slate-950 to-black">
        {/* Top Bar */}
        <div className="bg-gradient-to-r from-slate-950/80 to-slate-900/80 border-b border-white/10 px-8 py-5 flex justify-between items-center backdrop-blur-xl">
          <div className="flex items-center gap-4">
            <button className="p-3 hover:bg-white/10 rounded-xl transition md:hidden text-white text-xl">
              ☰
            </button>
            <h1 className="text-2xl font-black text-white hidden md:block">HealthCare+</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm font-bold text-white/60 bg-white/5 px-4 py-2 rounded-lg border border-white/10">
              📅 {new Date().toLocaleDateString()}
            </div>
            <Notifications />
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-6 md:p-8 bg-gradient-to-b from-transparent via-purple-950/10 to-black">
          {children}
        </div>
      </div>
    </div>
  )
}
