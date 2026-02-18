import { useState, useEffect } from "react"
import { newsAPI } from "../services/api"
import { LoadingSpinner } from "./UIComponents"

export default function HealthNews() {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true)
      try {
        const result = await newsAPI.getHealthNews(5)
        if (result.success) {
          setNews(result.data)
        }
      } catch (error) {
        console.error("Error fetching news:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchNews()
  }, [])

  const getCategoryColor = (category) => {
    const colors = {
      fitness: "bg-green-500/20 text-green-300 border-green-500/30",
      nutrition: "bg-purple-500/20 text-purple-300 border-purple-500/30",
      sleep: "bg-blue-500/20 text-blue-300 border-blue-500/30",
      "mental-health": "bg-pink-500/20 text-pink-300 border-pink-500/30",
    }
    return colors[category] || "bg-white/10 text-white/60 border-white/20"
  }

  const getTimeAgo = (date) => {
    const now = new Date()
    const diff = now - new Date(date)
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    return days === 0 ? "Today" : days === 1 ? "Yesterday" : `${days} days ago`
  }

  return (
    <div className="bg-gradient-to-br from-slate-900 to-black rounded-2xl shadow-lg overflow-hidden border border-white/10">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-900/30 to-orange-900/30 px-8 py-6 border-b border-white/10 backdrop-blur-sm">
        <h2 className="text-2xl font-black text-white/80 mb-1 uppercase tracking-wider">📰 Health News</h2>
        <p className="text-white/60 text-sm font-bold">Latest health insights and research</p>
      </div>

      {/* Content */}
      <div className="p-8">
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <LoadingSpinner size="lg" color="purple" />
          </div>
        ) : news.length > 0 ? (
          <div className="space-y-4">
            {news.map((item) => (
              <div
                key={item.id}
                className="p-4 border border-white/10 rounded-xl hover:border-white/30 hover:bg-white/5 transition cursor-pointer group backdrop-blur-sm"
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl flex-shrink-0 group-hover:scale-125 transition-transform">{item.emoji}</span>
                  <div className="flex-1">
                    <h3 className="font-bold text-white/80 group-hover:text-white transition text-sm">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      <span className={`text-xs font-bold px-3 py-1 rounded-full border ${getCategoryColor(item.category)}`}>
                        {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                      </span>
                      <span className="text-xs text-white/50 font-bold">{getTimeAgo(item.published)}</span>
                      <span className="text-xs text-white/50 font-bold">• {item.source}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-white/60 font-bold">
            <p>No news available</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-white/5 border-t border-white/10 px-8 py-4 text-center backdrop-blur-sm">
        <button className="text-purple-400 font-bold hover:text-purple-300 transition uppercase tracking-wider text-sm">
          View All News →
        </button>
      </div>
    </div>
  )
}
