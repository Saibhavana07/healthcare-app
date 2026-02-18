import { useState, useEffect } from "react"
import Layout from "../components/Layout"
import { aiAPI } from "../services/api"
import { LoadingSpinner, ProgressBar } from "../components/UIComponents"
import HealthNews from "../components/HealthNews"
import WeatherHealthTips from "../components/WeatherHealthTips"

export default function Insights() {
  const [insights, setInsights] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchInsights = async () => {
      setLoading(true)
      try {
        const result = await aiAPI.getInsights("user_123")
        if (result.success) {
          setInsights(result.data)
        }
      } catch (error) {
        console.error("Error fetching insights:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchInsights()
  }, [])

  const getTrendEmoji = (trend) => {
    return trend === "improving" ? "📈" : trend === "declining" ? "📉" : "➡️"
  }

  return (
    <Layout>
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-6xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-2">
          AI Insights
        </h1>
        <p className="text-lg font-bold text-white/60 uppercase tracking-widest">Deep analysis of your health patterns & trends</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <LoadingSpinner size="lg" color="purple" />
            <p className="text-white/60 mt-4">Analyzing your health data...</p>
          </div>
        </div>
      ) : insights ? (
        <div className="space-y-8">
          {/* Overall Health Score */}
          <div className="group relative overflow-hidden rounded-2xl">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-300"></div>
            <div className="relative bg-gradient-to-br from-purple-900/50 to-black rounded-2xl shadow-xl p-8 text-white border border-white/10">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-4xl font-black mb-2">Your Health Score</h2>
                  <p className="text-white/70 font-bold uppercase tracking-wider">Based on latest metrics & trends</p>
                </div>
                <span className="text-7xl animate-bounce">{getTrendEmoji(insights.trend)}</span>
              </div>

              <div className="flex items-end gap-8 mb-6">
                <div>
                  <p className="text-7xl font-black bg-gradient-to-r from-purple-300 to-cyan-300 bg-clip-text text-transparent">{insights.score}</p>
                  <p className="text-white/60 text-sm font-bold uppercase tracking-widest">out of 100</p>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-white/60 mb-2 font-bold uppercase">Progress</p>
                  <div className="w-full bg-white/10 rounded-full h-4 overflow-hidden border border-white/20">
                    <div className="bg-gradient-to-r from-green-400 to-emerald-500 h-full rounded-full shadow-lg shadow-green-500/50 transition-all duration-500" style={{ width: `${insights.score}%` }}></div>
                  </div>
                </div>
              </div>

              <p className="text-white/70 font-bold capitalize text-lg">
                Trend: <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">{insights.trend}</span> {getTrendEmoji(insights.trend)}
              </p>
            </div>
          </div>

          {/* Key Insights */}
          <div className="group relative overflow-hidden rounded-2xl">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-100 transition duration-300"></div>
            <div className="relative bg-gradient-to-br from-slate-900 to-black rounded-2xl shadow-lg overflow-hidden border border-white/10">
              <div className="bg-gradient-to-r from-pink-600/20 to-purple-600/20 px-8 py-6 border-b border-white/10 backdrop-blur-sm">
                <h2 className="text-2xl font-black text-white/80 mb-1 uppercase tracking-wider">💡 Key Insights</h2>
                <p className="text-white/60 text-sm font-bold">Important findings from your health data</p>
              </div>

              <div className="p-8">
                <div className="space-y-3">
                  {insights.insights.map((insight, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-4 p-4 bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-xl border border-white/10 hover:border-white/20 hover:bg-purple-900/40 transition backdrop-blur-sm"
                    >
                      <span className="text-2xl flex-shrink-0">📌</span>
                      <p className="text-white/80 font-medium text-lg">{insight}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Health News & Weather Tips */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="group relative overflow-hidden rounded-2xl">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 to-black p-6 backdrop-blur-sm">
                <HealthNews />
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-2xl">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl blur opacity-20 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 to-black p-6 backdrop-blur-sm">
                <WeatherHealthTips />
              </div>
            </div>
          </div>

          {/* Recommendations Summary */}
          <div className="group relative overflow-hidden rounded-2xl">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl blur opacity-20 group-hover:opacity-100 transition duration-300"></div>
            <div className="relative bg-gradient-to-br from-slate-900 to-black rounded-2xl p-8 border border-white/10 backdrop-blur-sm">
              <h2 className="text-2xl font-black text-white/80 mb-6 uppercase tracking-wider">✅ Action Items</h2>
              <div className="space-y-3">
                {[
                  { title: "Continue Daily Exercise", desc: "Maintain your current 30 minutes of daily activity" },
                  { title: "Improve Sleep Quality", desc: "Target 7-9 hours of sleep each night" },
                  { title: "Stay Hydrated", desc: "Drink 8-10 glasses of water daily" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/20 transition backdrop-blur-sm cursor-pointer group/item">
                    <input 
                      type="checkbox" 
                      className="w-5 h-5 mt-1 accent-green-500 cursor-pointer flex-shrink-0" 
                    />
                    <div className="flex-1">
                      <p className="font-bold text-white/80 text-lg group-hover/item:text-white transition">{item.title}</p>
                      <p className="text-sm text-white/50 font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="group relative overflow-hidden rounded-2xl">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-pink-600 rounded-2xl blur opacity-20"></div>
          <div className="relative bg-red-900/20 border border-red-500/50 rounded-2xl p-8 text-center backdrop-blur-sm">
            <p className="text-white/80 font-bold text-lg">Unable to load insights. Please try again later.</p>
          </div>
        </div>
      )}
    </Layout>
  )
}
