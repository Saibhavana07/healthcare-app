import { useState } from "react"
import { symptomAPI } from "../services/api"
import { LoadingSpinner } from "./UIComponents"

export default function SymptomChecker() {
  const [symptoms, setSymptoms] = useState("")
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const commonSymptoms = [
    "fever",
    "cough",
    "headache",
    "fatigue",
    "nausea",
    "sore throat",
    "dizzy",
    "chest pain",
  ]

  const handleAddSymptom = (symptom) => {
    if (!symptoms.includes(symptom)) {
      setSymptoms(symptoms ? `${symptoms}, ${symptom}` : symptom)
    }
  }

  const handleRemoveSymptom = (symptom) => {
    setSymptoms(
      symptoms
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s !== symptom)
        .join(", ")
    )
  }

  const handleCheck = async () => {
    if (!symptoms.trim()) {
      setError("Please enter at least one symptom")
      return
    }

    setLoading(true)
    setError(null)
    try {
      const result = await symptomAPI.checkSymptoms(symptoms.split(",").map((s) => s.trim()))
      if (result.success) {
        setResults(result.data)
      } else {
        setError(result.error || "Unable to analyze symptoms. Please try again.")
        setResults(null)
      }
    } catch (err) {
      console.error("Error checking symptoms:", err)
      setError("An error occurred while analyzing symptoms. Please try again.")
      setResults(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="group relative overflow-hidden rounded-2xl">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-rose-600 to-pink-600 rounded-2xl blur opacity-20 group-hover:opacity-100 transition duration-300"></div>
      <div className="relative bg-gradient-to-br from-slate-900 to-black rounded-2xl shadow-lg overflow-hidden border border-white/10">
        {/* Header */}
        <div className="bg-gradient-to-r from-rose-900/30 to-pink-900/30 px-8 py-6 border-b border-white/10 backdrop-blur-sm">
          <h2 className="text-2xl font-black text-white/80 mb-1 uppercase tracking-wider">🏥 Symptom Checker</h2>
          <p className="text-white/60 text-sm font-bold">Describe your symptoms for AI-powered guidance</p>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Input Section */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-white/60 mb-3 uppercase tracking-wider">Your Symptoms</label>
            <textarea
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="Type symptoms (e.g., fever, cough, headache)..."
              className="w-full px-4 py-3 border-2 border-white/20 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition resize-none bg-white/5 text-white placeholder-white/40 backdrop-blur-sm font-medium"
              rows="3"
            />
          </div>

          {/* Common Symptoms */}
          <div className="mb-6">
            <label className="text-sm font-bold text-white/60 mb-3 block uppercase tracking-wider">Quick Select</label>
            <div className="flex flex-wrap gap-2">
              {commonSymptoms.map((symptom) => {
                const isSelected = symptoms.includes(symptom)
                return (
                  <button
                    key={symptom}
                    onClick={() => (isSelected ? handleRemoveSymptom(symptom) : handleAddSymptom(symptom))}
                    className={`px-4 py-2 rounded-lg font-bold transition text-sm uppercase tracking-wider ${
                      isSelected
                        ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white border border-purple-400 shadow-lg shadow-purple-500/30"
                        : "bg-white/10 text-white/80 border border-white/20 hover:bg-white/20 hover:border-white/30"
                    }`}
                  >
                    {symptom}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-900/20 border-2 border-red-500/30 rounded-xl p-4 backdrop-blur-sm mb-6">
              <p className="text-red-300 font-bold text-sm">⚠️ {error}</p>
            </div>
          )}

          {/* Check Button */}
          <button
            onClick={handleCheck}
            disabled={loading || !symptoms.trim()}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-3 rounded-xl font-bold transition transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mb-6 shadow-lg shadow-purple-500/30 uppercase tracking-wider text-sm"
          >
            {loading ? (
              <>
                <LoadingSpinner size="sm" color="white" />
                Analyzing with AI...
              </>
            ) : (
              <>
                🔍 Check Symptoms
              </>
            )}
          </button>

          {/* Results Section */}
          {results && (
            <div className="space-y-4">
              {/* AI Analysis */}
              <div className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border-2 border-cyan-500/30 rounded-xl p-6 backdrop-blur-sm">
                <p className="font-bold text-cyan-300 mb-3 uppercase tracking-wider text-lg">🤖 AI Analysis</p>
                <div className="text-white/80 text-sm leading-relaxed space-y-3">
                  {results.analysis.split('\n').map((line, idx) => (
                    line.trim() && <p key={idx} className="text-white/70">{line}</p>
                  ))}
                </div>
              </div>

              {/* Disclaimer */}
              <div className="bg-yellow-900/20 border-2 border-yellow-500/30 rounded-xl p-4 backdrop-blur-sm">
                <p className="text-yellow-300 font-bold text-sm">
                  ⚕️ Medical Disclaimer: This analysis is for informational purposes only and should not replace professional medical advice. Always consult a licensed healthcare provider for diagnosis and treatment.
                </p>
              </div>

              {/* Confidence Score */}
              <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded-xl p-4">
                <span className="text-white/70 font-bold">AI Confidence Score</span>
                <span className="text-purple-400 font-black text-lg">{Math.round(results.confidence * 100)}%</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-white/5 border-t border-white/10 px-8 py-4 backdrop-blur-sm">
          <p className="text-xs text-white/50 text-center font-bold">
            🚑 For emergencies, call 911. For severe symptoms, seek immediate medical attention.
          </p>
        </div>
      </div>
    </div>
  )
}
