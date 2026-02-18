import { useState, useEffect } from "react"
import Layout from "../components/Layout"
import HealthChart from "../components/HealthChart"
import AIRecommendations from "../components/AIRecommendations"
import ReportUpload from "../components/ReportUpload"
import { healthAPI } from "../services/api"
import { LoadingSpinner } from "../components/UIComponents"

export default function Dashboard() {
  const [vitals, setVitals] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // 📡 Fetch vital signs from API
  useEffect(() => {
    const fetchVitals = async () => {
      setLoading(true)
      try {
        const result = await healthAPI.getVitals("user_123")
        if (result.success) {
          setVitals(result.data)
          setError(null)
        } else {
          setError(result.error)
        }
      } catch (err) {
        setError("Failed to fetch vitals")
      } finally {
        setLoading(false)
      }
    }

    fetchVitals()

    // 🔄 Real-time updates every 2 seconds
    const interval = setInterval(fetchVitals, 2000)
    return () => clearInterval(interval)
  }, [])

  const StatCard = ({ label, value, unit, icon, gradient, trend }) => (
    <div className={`relative group overflow-hidden`}>
      {/* Glowing Border */}
      <div className="absolute -inset-0.5 bg-gradient-to-r ${gradient} rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-300"></div>
      
      <div className={`relative bg-gradient-to-br ${gradient} rounded-2xl p-6 text-white shadow-lg backdrop-blur-sm border border-white/10 group-hover:scale-105 transition-transform duration-300`}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-white/80 text-xs font-bold uppercase tracking-widest mb-2">{label}</p>
            <p className="text-5xl font-black">
              {value}
              <span className="text-2xl ml-2 font-bold">{unit}</span>
            </p>
            {trend && <p className="text-xs text-green-200 mt-3 font-bold">✨ {trend}</p>}
          </div>
          <span className="text-7xl opacity-60">{icon}</span>
        </div>
      </div>
    </div>
  )

  return (
    <Layout>
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-6xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-2">
          Dashboard
        </h1>
        <p className="text-lg font-bold text-white/60 uppercase tracking-widest">Real-time Health Monitoring • AI Insights</p>
      </div>

      {/* Error State */}
      {error && (
        <div className="group relative overflow-hidden rounded-xl mb-6">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-pink-600 rounded-xl blur opacity-30"></div>
          <div className="relative bg-red-900/20 border border-red-500/50 rounded-xl p-4 text-red-300 flex items-center gap-3 backdrop-blur-sm">
            <span className="text-2xl flex-shrink-0">⚠️</span>
            <span className="font-bold">{error}</span>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && !vitals ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <LoadingSpinner size="lg" color="purple" />
            <p className="text-white/60 mt-4 font-bold">Fetching your health data...</p>
          </div>
        </div>
      ) : vitals ? (
        <>
          {/* Vital Signs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard
              label="Heart Rate"
              value={vitals.heartRate}
              unit="bpm"
              icon="❤️"
              gradient="from-red-500 to-pink-600"
              trend="Normal"
            />

            <StatCard
              label="Steps"
              value={vitals.steps}
              unit="steps"
              icon="👟"
              gradient="from-green-500 to-emerald-600"
              trend="Active"
            />

            <StatCard
              label="Oxygen Level"
              value={vitals.oxygenLevel}
              unit="%"
              icon="💨"
              gradient="from-blue-500 to-cyan-600"
              trend="Excellent"
            />

            <StatCard
              label="Temperature"
              value={vitals.temperature.toFixed(1)}
              unit="°F"
              icon="🌡️"
              gradient="from-orange-500 to-amber-600"
              trend="Stable"
            />
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[
              { icon: "📅", label: "Appointments", count: "2" },
              { icon: "💊", label: "Medications", count: "3" },
              { icon: "📝", label: "Reports", count: "5" },
              { icon: "🎯", label: "Goals", count: "4/5" },
            ].map((item, idx) => (
              <div key={idx} className="group relative overflow-hidden">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-2xl blur opacity-20 group-hover:opacity-100 transition duration-300"></div>
                <div className="relative bg-gradient-to-br from-slate-900 to-black rounded-2xl p-6 border border-white/10 text-center hover:border-white/30 transition cursor-pointer group-hover:scale-105 duration-300">
                  <p className="text-4xl mb-3 group-hover:scale-125 transition-transform">{item.icon}</p>
                  <p className="text-xs font-bold text-white/60 uppercase tracking-widest">{item.label}</p>
                  <p className="text-3xl font-black bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mt-2">{item.count}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="mb-8 group relative overflow-hidden rounded-2xl">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-100 transition duration-300"></div>
            <div className="relative bg-gradient-to-br from-slate-900 to-black rounded-2xl p-8 border border-white/10">
              <h3 className="text-xl font-black text-white/80 uppercase tracking-wider mb-4">Health Trends</h3>
              <div className="bg-black/40 rounded-xl p-4 border border-white/5">
                <HealthChart />
              </div>
            </div>
          </div>

          {/* AI + Upload */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* AI Recommendations */}
            <div className="group relative overflow-hidden rounded-2xl">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative bg-gradient-to-br from-slate-900 to-black rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-black text-white/80 uppercase tracking-wider mb-4">AI Recommendations</h3>
                <AIRecommendations />
              </div>
            </div>

            {/* Report Upload */}
            <div className="group relative overflow-hidden rounded-2xl">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-2xl blur opacity-20 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative bg-gradient-to-br from-slate-900 to-black rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-black text-white/80 uppercase tracking-wider mb-4">Upload Reports</h3>
                <ReportUpload />
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="group relative overflow-hidden rounded-2xl">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-2xl blur opacity-20"></div>
          <div className="relative bg-gradient-to-br from-slate-900 to-black border border-white/10 rounded-2xl p-12 text-center">
            <p className="text-white/60 font-bold text-lg">No data available</p>
          </div>
        </div>
      )}
    </Layout>
  )
}
