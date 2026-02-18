import { useState, useEffect } from "react"
import { weatherAPI } from "../services/api"
import { LoadingSpinner } from "./UIComponents"

export default function WeatherHealthTips() {
  const [weatherTips, setWeatherTips] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchWeatherTips = async () => {
      setLoading(true)
      try {
        const result = await weatherAPI.getWeatherHealthTips("Current Location")
        if (result.success) {
          setWeatherTips(result.data)
        }
      } catch (error) {
        console.error("Error fetching weather tips:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchWeatherTips()
  }, [])

  const getWeatherEmoji = (weather) => {
    const emojis = {
      sunny: "☀️",
      rainy: "🌧️",
      cold: "❄️",
    }
    return emojis[weather] || "🌤️"
  }

  return (
    <div className="bg-gradient-to-br from-slate-900 to-black rounded-2xl shadow-lg overflow-hidden border border-white/10">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-900/30 to-orange-900/30 px-8 py-6 border-b border-white/10 backdrop-blur-sm">
        <h2 className="text-2xl font-black text-white/80 mb-1 uppercase tracking-wider">🌤️ Weather Health Tips</h2>
        <p className="text-white/60 text-sm font-bold">Personalized health advice based on current conditions</p>
      </div>

      {/* Content */}
      <div className="p-8">
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <LoadingSpinner size="lg" color="purple" />
          </div>
        ) : weatherTips ? (
          <>
            {/* Weather Badge */}
            <div className="flex items-center gap-4 mb-6 p-4 bg-gradient-to-r from-amber-900/30 to-orange-900/30 rounded-xl border border-amber-500/30 backdrop-blur-sm">
              <span className="text-5xl">{getWeatherEmoji(weatherTips.weather)}</span>
              <div>
                <p className="font-black text-white/80 text-lg uppercase tracking-wider capitalize">{weatherTips.weather.charAt(0).toUpperCase() + weatherTips.weather.slice(1)} Weather</p>
                <p className="text-sm text-white/60 font-bold">{weatherTips.location}</p>
              </div>
            </div>

            {/* Tips List */}
            <div className="space-y-3">
              {weatherTips.tips.map((tip, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/10 transition backdrop-blur-sm group"
                >
                  <span className="text-xl flex-shrink-0 text-green-400 group-hover:scale-125 transition-transform">✓</span>
                  <p className="text-white/80 font-medium group-hover:text-white transition">{tip}</p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-8 text-white/60 font-bold">
            <p>Unable to load weather tips</p>
          </div>
        )}
      </div>

      {/* Refresh Button */}
      <div className="bg-white/5 border-t border-white/10 px-8 py-4 text-center backdrop-blur-sm">
        <button className="text-cyan-400 font-bold hover:text-cyan-300 transition flex items-center justify-center gap-2 mx-auto uppercase tracking-wider text-sm">
          🔄 Refresh Tips
        </button>
      </div>
    </div>
  )
}
