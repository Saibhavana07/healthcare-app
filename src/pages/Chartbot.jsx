import { useState } from "react"
import Layout from "../components/Layout"
import { aiAPI } from "../services/api"
import { LoadingSpinner } from "../components/UIComponents"
import SymptomChecker from "../components/SymptomChecker"

export default function ChatbotPage() {
  const [message, setMessage] = useState("")
  const [chat, setChat] = useState([
    {
      user: false,
      text: "Hello! 👋 I'm your AI Health Assistant. How can I help you today? You can ask about symptoms, health tips, or general wellness questions.",
    },
  ])
  const [loading, setLoading] = useState(false)

  const handleSendMessage = async () => {
    if (!message.trim()) return

    // Add user message to chat
    const userMessage = message
    setChat((prev) => [...prev, { user: true, text: userMessage }])
    setMessage("")

    // Get AI response
    setLoading(true)
    try {
      const result = await aiAPI.chatWithAI(userMessage)
      if (result.success) {
        setChat((prev) => [
          ...prev,
          {
            user: false,
            text: result.data.message,
            confidence: result.data.confidence,
          },
        ])
      }
    } catch (error) {
      setChat((prev) => [
        ...prev,
        { user: false, text: "Sorry, I encountered an error. Please try again." },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <Layout>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-6xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-2">
          AI Health Chat
        </h1>
        <p className="text-lg font-bold text-white/60 uppercase tracking-widest">Your 24/7 AI Health Assistant</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-8">
        {/* Chat Interface */}
        <div className="md:col-span-2 group relative overflow-hidden rounded-2xl">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-20 group-hover:opacity-100 transition duration-300"></div>
          <div className="relative bg-gradient-to-br from-slate-900 to-black rounded-2xl shadow-lg overflow-hidden border border-white/10 flex flex-col h-[600px]">
            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide">
              {chat.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.user ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-xs px-6 py-3 rounded-2xl backdrop-blur-sm transition transform ${
                      msg.user
                        ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-br-none hover:shadow-lg hover:shadow-purple-500/30 scale-100 hover:scale-105"
                        : "bg-white/10 border border-white/20 text-white rounded-bl-none hover:bg-white/20 hover:border-white/30"
                    }`}
                  >
                    <p className="text-sm font-medium leading-relaxed">{msg.text}</p>
                    {msg.confidence && !msg.user && (
                      <p className="text-xs mt-2 opacity-70 font-bold">
                        ✨ Confidence: {Math.round(msg.confidence * 100)}%
                      </p>
                    )}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white/10 border border-white/20 text-white px-6 py-3 rounded-2xl rounded-bl-none flex items-center gap-3 backdrop-blur-sm">
                    <LoadingSpinner size="sm" color="purple" />
                    <span className="text-sm font-bold">AI is thinking...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Section */}
            <div className="border-t border-white/10 p-6 bg-gradient-to-r from-black/60 to-slate-900/60 backdrop-blur-sm">
              <div className="flex gap-3 items-end">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything about your health..."
                  className="flex-1 px-4 py-3 border-2 border-white/20 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition resize-none max-h-24 bg-white/5 text-white placeholder-white/40 font-medium backdrop-blur-sm"
                  rows="2"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={loading || !message.trim()}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-xl font-bold transition transform hover:scale-110 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50"
                >
                  ✈️
                </button>
              </div>
              <p className="text-xs text-white/50 mt-2 font-bold uppercase tracking-wider">Shift+Enter for new line, Enter to send</p>
            </div>
          </div>
        </div>

        {/* Quick Actions Sidebar */}
        <div className="space-y-4">
          {/* Tips Card */}
          <div className="group relative overflow-hidden rounded-2xl">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-100 transition duration-300"></div>
            <div className="relative bg-gradient-to-br from-slate-900 to-black rounded-2xl p-6 border border-white/10 backdrop-blur-sm">
              <h3 className="font-black text-white/80 mb-4 uppercase tracking-widest text-lg">💡 Quick Tips</h3>
              <div className="space-y-3 text-sm text-white/70">
                <p className="flex items-center gap-2"><span className="text-cyan-400">✓</span> Ask about common health concerns</p>
                <p className="flex items-center gap-2"><span className="text-purple-400">✓</span> Get personalized health tips</p>
                <p className="flex items-center gap-2"><span className="text-pink-400">✓</span> Learn about wellness practices</p>
                <p className="flex items-center gap-2"><span className="text-cyan-400">✓</span> Get exercise recommendations</p>
                <p className="flex items-center gap-2"><span className="text-purple-400">✓</span> Nutrition and diet advice</p>
              </div>
            </div>
          </div>

          {/* Suggested Questions Card */}
          <div className="group relative overflow-hidden rounded-2xl">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-cyan-600 rounded-2xl blur opacity-20 group-hover:opacity-100 transition duration-300"></div>
            <div className="relative bg-gradient-to-br from-slate-900 to-black rounded-2xl p-6 border border-white/10 backdrop-blur-sm">
              <h3 className="font-black text-white/80 mb-4 uppercase tracking-widest text-lg">🎯 Try Asking:</h3>
              <div className="space-y-2">
                {[
                  "Hello",
                  "How to improve sleep",
                  "Best exercises",
                  "Nutrition tips",
                ].map((question, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setMessage(question)
                    }}
                    className="w-full text-left px-4 py-2 bg-white/5 rounded-lg hover:bg-white/15 transition text-sm text-white/80 font-bold border border-white/10 hover:border-white/30 backdrop-blur-sm uppercase tracking-wider"
                  >
                    "{question}"
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Symptom Checker Section */}
      <div className="mb-8">
        <SymptomChecker />
      </div>
    </Layout>
  )
}
