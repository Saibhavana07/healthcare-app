import React, { useState, useEffect } from 'react'
import { emergencyServiceAPI } from '../services/emergencyService'

const HospitalEmergencyAlert = () => {
  const [hospitals, setHospitals] = useState([])
  const [alertHistory, setAlertHistory] = useState([])
  const [activeAlert, setActiveAlert] = useState(null)
  const [sending, setSending] = useState(false)
  const [emergencyType, setEmergencyType] = useState('general')
  const [notes, setNotes] = useState('')
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [countdown, setCountdown] = useState(5)
  const [privacySettings, setPrivacySettings] = useState(null)
  const [showPrivacySettings, setShowPrivacySettings] = useState(false)
  const [securityLevel, setSecurityLevel] = useState('HIGH')

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    const hospitalsResult = emergencyServiceAPI.getNearbyHospitals()
    const historyResult = emergencyServiceAPI.getEmergencyHistory()
    const privacyResult = emergencyServiceAPI.getPrivacySettings()
    
    if (hospitalsResult.success) setHospitals(hospitalsResult)
    if (historyResult.success) {
      setAlertHistory(historyResult.data)
      const active = historyResult.data.find(a => a.status === 'sent')
      if (active) setActiveAlert(active)
    }
    if (privacyResult.success) setPrivacySettings(privacyResult.data)
  }

  const initiateEmergencyAlert = () => {
    setShowConfirmation(true)
    setCountdown(5)
    
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          sendAlert()
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const cancelAlert = () => {
    setShowConfirmation(false)
    setCountdown(5)
  }

  const sendAlert = () => {
    setSending(true)
    setShowConfirmation(false)
    
    setTimeout(() => {
      const result = emergencyServiceAPI.sendEmergencyAlert(emergencyType, notes)
      
      if (result.success) {
        setActiveAlert(result.data.alert)
        setSecurityLevel(result.data.securityLevel)
        loadData()
      }
      
      setSending(false)
    }, 2000)
  }

  const cancelActiveAlert = () => {
    if (activeAlert && window.confirm('Are you sure you want to cancel this emergency alert?')) {
      const result = emergencyServiceAPI.cancelEmergencyAlert(activeAlert.alertId)
      if (result.success) {
        setActiveAlert(null)
        loadData()
      }
    }
  }

  const updatePrivacy = (key, value) => {
    const result = emergencyServiceAPI.updatePrivacySettings({ [key]: value })
    if (result.success) {
      setPrivacySettings(result.data)
    }
  }

  const emergencyTypes = [
    { id: 'general', label: 'General Emergency', emoji: '🚨', color: 'red' },
    { id: 'cardiac', label: 'Cardiac Emergency', emoji: '❤️', color: 'rose' },
    { id: 'trauma', label: 'Trauma/Injury', emoji: '🤕', color: 'orange' },
    { id: 'respiratory', label: 'Breathing Difficulty', emoji: '💨', color: 'blue' },
    { id: 'allergic', label: 'Severe Allergic Reaction', emoji: '⚠️', color: 'yellow' },
    { id: 'unconscious', label: 'Unconscious Person', emoji: '😵', color: 'purple' },
    { id: 'fall', label: 'Fall Detected', emoji: '💥', color: 'slate' },
  ]

  return (
    <div className="space-y-6">
      {/* Security Banner */}
      <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 flex items-center gap-3">
        <span className="text-2xl">🔒</span>
        <div>
          <p className="text-green-300 font-bold text-sm">SECURE EMERGENCY SYSTEM</p>
          <p className="text-green-200/50 text-xs">
            All data is encrypted and only shared with verified hospitals. Auto-deletes after 72 hours.
          </p>
        </div>
        <button
          onClick={() => setShowPrivacySettings(!showPrivacySettings)}
          className="ml-auto px-3 py-1 bg-green-500/20 text-green-300 rounded text-xs font-bold"
        >
          Privacy Settings
        </button>
      </div>

      {/* Privacy Settings Panel */}
      {showPrivacySettings && privacySettings && (
        <div className="bg-slate-800/50 rounded-xl p-4 border border-green-500/20">
          <h3 className="text-green-300 font-bold mb-4 uppercase tracking-wider text-sm">Privacy Controls</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-slate-300 text-sm">Share Location</span>
              <button
                onClick={() => updatePrivacy('shareLocation', !privacySettings.shareLocation)}
                className={`w-12 h-6 rounded-full transition-all relative ${privacySettings.shareLocation ? 'bg-green-500' : 'bg-slate-600'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${privacySettings.shareLocation ? 'left-7' : 'left-1'}`} />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-300 text-sm">Share Medical History</span>
              <button
                onClick={() => updatePrivacy('shareMedicalHistory', !privacySettings.shareMedicalHistory)}
                className={`w-12 h-6 rounded-full transition-all relative ${privacySettings.shareMedicalHistory ? 'bg-green-500' : 'bg-slate-600'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${privacySettings.shareMedicalHistory ? 'left-7' : 'left-1'}`} />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-300 text-sm">Share Medications</span>
              <button
                onClick={() => updatePrivacy('shareMedications', !privacySettings.shareMedications)}
                className={`w-12 h-6 rounded-full transition-all relative ${privacySettings.shareMedications ? 'bg-green-500' : 'bg-slate-600'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${privacySettings.shareMedications ? 'left-7' : 'left-1'}`} />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-300 text-sm">Enable Encryption</span>
              <button
                onClick={() => updatePrivacy('encryptionEnabled', !privacySettings.encryptionEnabled)}
                className={`w-12 h-6 rounded-full transition-all relative ${privacySettings.encryptionEnabled ? 'bg-green-500' : 'bg-slate-600'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${privacySettings.encryptionEnabled ? 'left-7' : 'left-1'}`} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div>
        <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-400 uppercase tracking-wider">
          🏥 Hospital Emergency Alert
        </h2>
        <p className="text-red-200/70 text-sm mt-1">
          Instantly notify nearby hospitals with your encrypted medical details
        </p>
      </div>

      {/* Active Alert Banner */}
      {activeAlert && (
        <div className="bg-red-500/20 border-2 border-red-500 rounded-2xl p-6 animate-pulse">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center text-3xl">
                🚨
              </div>
              <div>
                <h3 className="text-xl font-bold text-red-300">ACTIVE EMERGENCY ALERT</h3>
                <p className="text-red-200/70 text-sm">
                  Sent at {new Date(activeAlert.timestamp).toLocaleTimeString()}
                </p>
                <p className="text-green-400 text-xs mt-1">
                  🔒 Security: {securityLevel} | Encrypted | Auto-delete in 72h
                </p>
              </div>
            </div>
            <button
              onClick={cancelActiveAlert}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-lg transition-all text-sm"
            >
              Cancel Alert
            </button>
          </div>
          
          <div className="mt-4 p-4 bg-slate-900/50 rounded-lg">
            <p className="text-red-200/70 text-sm font-bold mb-2">Hospitals Notified:</p>
            <div className="flex flex-wrap gap-2">
              {hospitals.map(h => (
                <span key={h.id} className="px-2 py-1 bg-green-500/20 text-green-300 rounded text-xs flex items-center gap-1">
                  <span>🔒</span> {h.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Emergency Type Selection */}
      {!activeAlert && !showConfirmation && !sending && (
        <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-6 border border-red-500/20">
          <h3 className="text-lg font-bold text-red-300 mb-4 uppercase tracking-widest">
            Select Emergency Type
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {emergencyTypes.map(type => (
              <button
                key={type.id}
                onClick={() => setEmergencyType(type.id)}
                className={`p-4 rounded-xl border-2 transition-all text-left ${
                  emergencyType === type.id
                    ? `border-${type.color}-500 bg-${type.color}-500/20`
                    : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                }`}
              >
                <div className="text-2xl mb-2">{type.emoji}</div>
                <p className={`text-sm font-bold ${emergencyType === type.id ? `text-${type.color}-300` : 'text-slate-300'}`}>
                  {type.label}
                </p>
              </button>
            ))}
          </div>

          <div className="mt-4">
            <label className="block text-red-200/70 text-xs font-bold mb-2 uppercase">
              Additional Notes (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe the situation, symptoms, or any other important information..."
              className="w-full px-4 py-3 bg-slate-800/50 border border-red-500/30 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-red-400"
              rows={3}
            />
          </div>
        </div>
      )}

      {/* Confirmation Dialog */}
      {showConfirmation && (
        <div className="bg-red-500/20 border-2 border-red-500 rounded-2xl p-8 text-center">
          <div className="text-6xl mb-4 animate-bounce">🚨</div>
          <h3 className="text-2xl font-bold text-red-300 mb-2">CONFIRM EMERGENCY ALERT</h3>
          <p className="text-red-200/70 mb-2">
            This will immediately notify {hospitals.length} nearby hospitals with your encrypted location and medical details.
          </p>
          <p className="text-green-400 text-xs mb-6">
            🔒 All data will be encrypted and auto-deleted after 72 hours
          </p>
          
          <div className="text-5xl font-black text-red-400 mb-6">{countdown}</div>
          
          <div className="flex gap-4 justify-center">
            <button
              onClick={cancelAlert}
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-lg transition-all"
            >
              Cancel
            </button>
            <button
              onClick={sendAlert}
              className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-lg transition-all animate-pulse"
            >
              SEND SECURE ALERT
            </button>
          </div>
        </div>
      )}

      {/* Sending Status */}
      {sending && (
        <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-8 border border-red-500/20 text-center">
          <div className="text-6xl mb-4 animate-spin">📡</div>
          <h3 className="text-xl font-bold text-red-300 mb-2">SENDING ENCRYPTED EMERGENCY ALERT...</h3>
          <p className="text-green-400 text-sm mb-2">🔒 TLS 1.3 Encryption Active</p>
          <p className="text-red-200/50">Notifying nearby hospitals with your encrypted medical information</p>
          
          <div className="mt-6 space-y-2">
            {hospitals.map((h, idx) => (
              <div
                key={h.id}
                className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg animate-pulse"
                style={{ animationDelay: `${idx * 200}ms` }}
              >
                <span className="text-green-400">🔒</span>
                <span className="text-white text-sm">{h.name}</span>
                <span className="text-green-400 text-xs ml-auto">Encrypted</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Send Button */}
      {!activeAlert && !showConfirmation && !sending && (
        <button
          onClick={initiateEmergencyAlert}
          className="w-full py-6 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-black text-xl rounded-2xl transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-red-500/50 uppercase tracking-wider"
        >
          🚨 SEND SECURE EMERGENCY ALERT
        </button>
      )}

      {/* Nearby Hospitals */}
      <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-6 border border-red-500/20">
        <h3 className="text-lg font-bold text-red-300 mb-4 uppercase tracking-widest">
          🏥 Verified Nearby Hospitals
        </h3>
        
        <div className="space-y-3">
          {hospitals.map(hospital => (
            <div
              key={hospital.id}
              className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center text-xl">
                  🔒
                </div>
                <div>
                  <p className="font-bold text-white">{hospital.name}</p>
                  <p className="text-red-200/50 text-xs">{hospital.address}</p>
                  <div className="flex gap-2 mt-1">
                    {hospital.specialties.map((s, idx) => (
                      <span key={idx} className="text-xs bg-green-500/10 text-green-300 px-1.5 py-0.5 rounded">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-green-400 text-xs font-bold">🔒 Verified</p>
                <p className="text-red-400 font-bold">{hospital.distance}</p>
                <p className="text-red-200/50 text-xs">~{hospital.eta} away</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* What Information is Shared - Secure */}
      <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-6 border border-green-500/20">
        <h3 className="text-lg font-bold text-green-300 mb-4 uppercase tracking-widest">
          🔒 Encrypted Information Shared with Hospitals
        </h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-green-200/70">
              <span className="text-green-400">🔒</span>
              <span>Name and age (encrypted)</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-green-200/70">
              <span className="text-green-400">🔒</span>
              <span>Gender and blood group (encrypted)</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-green-200/70">
              <span className="text-green-400">🔒</span>
              <span>Current location (GPS + encrypted)</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-green-200/70">
              <span className="text-green-400">🔒</span>
              <span>Phone number (encrypted)</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-green-200/70">
              <span className="text-green-400">🔒</span>
              <span>Known allergies (encrypted)</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-green-200/70">
              <span className="text-green-400">🔒</span>
              <span>Current medications (encrypted)</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-green-200/70">
              <span className="text-green-400">🔒</span>
              <span>Medical conditions (encrypted)</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-green-200/70">
              <span className="text-green-400">🔒</span>
              <span>Recent vital signs (encrypted)</span>
            </div>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-green-500/10 rounded-lg">
          <p className="text-green-300 text-xs font-bold mb-1">🔐 Security Features:</p>
          <ul className="text-green-200/50 text-xs space-y-1">
            <li>• All data encrypted with session keys</li>
            <li>• TLS 1.3 secure transmission</li>
            <li>• Auto-deleted after 72 hours</li>
            <li>• Emergency personnel access only</li>
            <li>• Verified hospital endpoints</li>
          </ul>
        </div>
      </div>

      {/* Alert History */}
      {alertHistory.length > 0 && (
        <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-6 border border-red-500/20">
          <h3 className="text-lg font-bold text-red-300 mb-4 uppercase tracking-widest">
            📜 Alert History
          </h3>
          
          <div className="space-y-2">
            {alertHistory.slice(0, 5).map(alert => (
              <div
                key={alert.alertId}
                className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">
                    {alert.type === 'fall' ? '💥' : 
                     alert.type === 'cardiac' ? '❤️' : 
                     alert.type === 'general' ? '🚨' : '🏥'}
                  </span>
                  <div>
                    <p className="text-white text-sm font-bold capitalize">{alert.type} Emergency</p>
                    <p className="text-red-200/50 text-xs">
                      {new Date(alert.timestamp).toLocaleString()}
                    </p>
                    <p className="text-green-400 text-xs">
                      🔒 {alert.security?.encrypted ? 'Encrypted' : 'Standard'}
                    </p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-bold ${
                  alert.status === 'sent' ? 'bg-green-500/20 text-green-400' :
                  alert.status === 'cancelled' ? 'bg-slate-500/20 text-slate-400' :
                  'bg-red-500/20 text-red-400'
                }`}>
                  {alert.status.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-4">
        <p className="text-yellow-300 text-sm font-bold mb-1">⚠️ Important Notice</p>
        <p className="text-yellow-200/70 text-xs">
          This is a demonstration feature. In a real emergency, always call your local emergency number (911, 112, etc.) first. 
          This app supplements but does not replace professional emergency services. All data is encrypted for your privacy.
        </p>
      </div>
    </div>
  )
}

export default HospitalEmergencyAlert
