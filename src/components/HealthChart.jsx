import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
  AreaChart,
  Area,
} from "recharts"

const heartRateData = [
  { day: "Mon", heart: 72, target: 75 },
  { day: "Tue", heart: 75, target: 75 },
  { day: "Wed", heart: 78, target: 75 },
  { day: "Thu", heart: 74, target: 75 },
  { day: "Fri", heart: 76, target: 75 },
  { day: "Sat", heart: 73, target: 75 },
  { day: "Sun", heart: 77, target: 75 },
]

export default function HealthChart() {
  return (
    <div className="bg-gradient-to-br from-slate-900 to-black rounded-2xl shadow-lg overflow-hidden border border-white/10">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 px-8 py-6 border-b border-white/10 backdrop-blur-sm">
        <h2 className="text-2xl font-black text-white/80 mb-1 uppercase tracking-wider">📊 Heart Rate Trend</h2>
        <p className="text-white/60 text-sm font-bold">Weekly heart rate analysis & progress</p>
      </div>

      {/* Chart */}
      <div className="p-8 bg-black/40">
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={heartRateData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorHeart" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ec4899" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#ec4899" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="day" stroke="#ffffff" opacity={0.5} />
            <YAxis stroke="#ffffff" opacity={0.5} />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(0, 0, 0, 0.9)",
                border: "2px solid #ec4899",
                borderRadius: "8px",
                color: "#ffffff",
              }}
              cursor={{ stroke: "rgba(236, 72, 153, 0.3)", strokeWidth: 2 }}
            />
            <Legend wrapperStyle={{ color: "rgba(255, 255, 255, 0.8)" }} />
            <Area
              type="monotone"
              dataKey="heart"
              stroke="#ec4899"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorHeart)"
              name="Your Heart Rate"
            />
            <Line
              type="monotone"
              dataKey="target"
              stroke="#10b981"
              strokeWidth={2}
              strokeDasharray="5 5"
              name="Target Range"
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Stats Footer */}
      <div className="grid grid-cols-3 gap-4 px-8 py-6 bg-white/5 border-t border-white/10 backdrop-blur-sm">
        <div className="text-center p-4 bg-white/5 rounded-lg border border-white/10 hover:border-white/30 transition">
          <p className="text-white/60 text-sm font-bold uppercase">Average</p>
          <p className="text-3xl font-black bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent mt-2">75 bpm</p>
        </div>
        <div className="text-center p-4 bg-white/5 rounded-lg border border-white/10 hover:border-white/30 transition">
          <p className="text-white/60 text-sm font-bold uppercase">Highest</p>
          <p className="text-3xl font-black text-red-400 mt-2">78 bpm</p>
        </div>
        <div className="text-center p-4 bg-white/5 rounded-lg border border-white/10 hover:border-white/30 transition">
          <p className="text-white/60 text-sm font-bold uppercase">Lowest</p>
          <p className="text-3xl font-black text-green-400 mt-2">72 bpm</p>
        </div>
      </div>
    </div>
  )
}
