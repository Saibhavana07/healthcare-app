import { useState } from "react"

export default function ReportUpload() {
  const [fileName, setFileName] = useState("")
  const [analysis, setAnalysis] = useState("")

  function handleFileChange(e) {
    const file = e.target.files[0]
    if (file) {
      setFileName(file.name)

      // Fake AI analysis
      setAnalysis(
        "✨ AI Analysis: Report looks normal. No critical issues detected. Maintain healthy lifestyle."
      )
    }
  }

  return (
    <div className="space-y-4">
      {/* Upload Input */}
      <div className="group relative">
        <label className="block text-sm font-black text-white/60 mb-3 uppercase tracking-wider">📄 Medical Report</label>
        <div className="relative overflow-hidden rounded-xl border-2 border-dashed border-white/20 hover:border-white/40 transition p-6 bg-white/5 hover:bg-white/10 cursor-pointer">
          <input 
            type="file" 
            onChange={handleFileChange}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
          <div className="text-center">
            <p className="text-3xl mb-2">📁</p>
            <p className="text-white/70 font-bold">Click to upload or drag & drop</p>
            <p className="text-white/50 text-sm">PDF, JPG, or PNG</p>
          </div>
        </div>
      </div>

      {/* File Name Display */}
      {fileName && (
        <div className="p-4 bg-green-900/20 border border-green-500/30 rounded-xl">
          <p className="text-white/80 font-bold">
            ✅ Uploaded: <span className="text-green-400">{fileName}</span>
          </p>
        </div>
      )}

      {/* Analysis Result */}
      {analysis && (
        <div className="p-4 bg-cyan-900/20 border border-cyan-500/30 rounded-xl backdrop-blur-sm hover:border-cyan-500/50 transition">
          <p className="text-cyan-300 font-medium text-sm">{analysis}</p>
        </div>
      )}
    </div>
  )
}
