import { useState, useEffect } from "react"
import { aiAPI } from "../services/api"
import { LoadingSpinner } from "./UIComponents"

export default function AIRecommendations() {
  const [recommendations, setRecommendations] = useState([])
  const [insight, setInsight] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRecommendations = async () => {
      setLoading(true)
      try {
        const result = await aiAPI.getRecommendations("user_123")
        if (result.success) {
          setRecommendations(result.data.recommendations)
          setInsight(result.data.aiInsight)
        }
      } catch (error) {
        console.error("Error fetching recommendations:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchRecommendations()
  }, [])

  const getRecommendationColor = (type) => {
    const colors = {
      exercise: "from-green-900/30 to-emerald-900/30 border-green-500/30 hover:border-green-500/50",
      nutrition: "from-purple-900/30 to-pink-900/30 border-purple-500/30 hover:border-purple-500/50",
      sleep: "from-blue-900/30 to-cyan-900/30 border-blue-500/30 hover:border-blue-500/50",
      mental: "from-pink-900/30 to-rose-900/30 border-pink-500/30 hover:border-pink-500/50",
    }
    return colors[type] || "from-slate-900/30 to-gray-900/30 border-white/10 hover:border-white/20"
  }

  return (
    <div className="bg-gradient-to-br from-slate-900 to-black rounded-2xl shadow-xl overflow-hidden border border-white/10">
      {/* Header */}
      <div className="bg-white/5 backdrop-blur-sm px-8 py-6 border-b border-white/10">
        <div className="flex items-start gap-3">
          <div className="text-4xl">🤖</div>
          <div>
            <h2 className="text-2xl font-black text-white/80 uppercase tracking-wider">AI Health Assistant</h2>
            <p className="text-white/60 text-sm font-bold">Personalized recommendations based on your data</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <LoadingSpinner size="lg" color="purple" />
          </div>
        ) : (
          <>
            {/* Insight */}
            {insight && (
              <div className="bg-cyan-900/20 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-4 mb-6 hover:border-cyan-500/50 transition">
                <p className="text-white/80 text-sm font-medium">💡 <span className="text-cyan-300">{insight}</span></p>
              </div>
            )}

            {/* Recommendations */}
            <div className="space-y-3">
              {recommendations.map((rec) => (
                <div key={rec.id} className={`flex items-start gap-4 p-4 rounded-xl border-2 bg-gradient-to-br ${getRecommendationColor(rec.type)} backdrop-blur-sm hover:bg-opacity-50 transition`}>
                  <span className="text-2xl mt-1 flex-shrink-0">{rec.emoji}</span>
                  <div className="flex-1">
                    <p className="font-bold text-white/80">{rec.title}</p>
                    <p className="text-sm text-white/60 font-medium">{rec.description}</p>
                  </div>
                  {rec.priority === "high" && (
                    <span className="text-xs bg-gradient-to-r from-red-600 to-pink-600 text-white px-3 py-1 rounded-full whitespace-nowrap font-bold uppercase tracking-wider">High</span>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Footer Action */}
      <div className="bg-white/5 backdrop-blur-sm px-8 py-4 border-t border-white/10 flex justify-between items-center">
        <p className="text-white/60 text-sm font-bold">Last updated 2 mins ago</p>
        <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-lg font-bold hover:shadow-lg hover:shadow-purple-500/50 transition transform hover:scale-105 text-sm uppercase tracking-wider">
          View All →
        </button>
      </div>
    </div>
  )
}
