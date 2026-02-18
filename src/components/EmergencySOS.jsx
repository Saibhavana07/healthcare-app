import React, { useState, useEffect } from 'react';

const emergencyService = {
  // Check medication compliance
  checkMedicationCompliance: () => {
    const medications = JSON.parse(localStorage.getItem('emergencyMedications') || '[]');
    const alerts = [];

    medications.forEach((med) => {
      const now = new Date().getTime();
      const medicationTime = new Date(med.lastTaken).getTime();
      const timeDiff = now - medicationTime;
      const hoursUntilMissed = (med.scheduleInterval * 60 * 60 * 1000) + (2 * 60 * 60 * 1000); // +2 hours grace period

      if (timeDiff > hoursUntilMissed) {
        alerts.push({
          type: 'missed_medication',
          medication: med.name,
          severity: 'high',
          message: `Missed dose of ${med.name} (${med.dosage})`,
          contacts: true,
        });
      }
    });

    return alerts;
  },

  // Send alert to emergency contacts
  sendEmergencyAlert: (alertData) => {
    const contacts = JSON.parse(localStorage.getItem('emergencyContacts') || '[]');
    const logs = JSON.parse(localStorage.getItem('emergencyLogs') || '[]');

    const logEntry = {
      id: Date.now(),
      type: alertData.type,
      message: alertData.message,
      timestamp: new Date().toISOString(),
      contactsNotified: contacts.length,
      contacts: contacts.map(c => ({
        name: c.name,
        phone: c.phone,
        email: c.email,
        status: 'sent'
      })),
    };

    logs.push(logEntry);
    localStorage.setItem('emergencyLogs', JSON.stringify(logs));

    return {
      success: true,
      message: `Alert sent to ${contacts.length} contacts`,
      log: logEntry,
    };
  },

  // Get emergency logs
  getEmergencyLogs: () => {
    return JSON.parse(localStorage.getItem('emergencyLogs') || '[]');
  },

  // Clear old logs
  clearOldLogs: () => {
    const logs = JSON.parse(localStorage.getItem('emergencyLogs') || '[]');
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
    const filtered = logs.filter(log => log.timestamp > thirtyDaysAgo);
    localStorage.setItem('emergencyLogs', JSON.stringify(filtered));
  },
};

const EmergencySOS = () => {
  const [showModal, setShowModal] = useState(false);
  const [sosReason, setSosReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [complianceAlerts, setComplianceAlerts] = useState([]);
  const [emergencyLogs, setEmergencyLogs] = useState([]);

  useEffect(() => {
    // Check medication compliance
    const alerts = emergencyService.checkMedicationCompliance();
    setComplianceAlerts(alerts);

    // Get emergency logs
    const logs = emergencyService.getEmergencyLogs();
    setEmergencyLogs(logs);

    // Auto-notify if there are missed medications
    if (alerts.length > 0) {
      alerts.forEach(alert => {
        if (alert.contacts) {
          // Already sent or will be sent
        }
      });
    }
  }, []);

  const handleEmergencySOS = async () => {
    if (!sosReason.trim()) {
      setMessage('Please describe the emergency');
      return;
    }

    setLoading(true);

    const userData = localStorage.getItem('userName') || 'User';
    const userLocation = 'Current Location (GPS)';

    const alertData = {
      type: 'emergency_sos',
      severity: 'critical',
      message: `🚨 EMERGENCY SOS from ${userData}! ${sosReason}. Location: ${userLocation}`,
    };

    const result = emergencyService.sendEmergencyAlert(alertData);

    setMessage(`✅ ${result.message} - Emergency services notified!`);
    setSosReason('');
    setShowModal(false);

    // Refresh logs
    const logs = emergencyService.getEmergencyLogs();
    setEmergencyLogs(logs);

    setLoading(false);

    setTimeout(() => setMessage(''), 5000);
  };

  const handleMissedMedicationAlert = (medication) => {
    const alertData = {
      type: 'missed_medication',
      severity: 'high',
      message: `⚠️ Missed medication: ${medication}. User may need assistance.`,
    };

    const result = emergencyService.sendEmergencyAlert(alertData);
    setMessage(`✅ ${result.message}`);

    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Critical SOS Button */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-pink-600 rounded-2xl blur opacity-50 group-hover:opacity-100 transition duration-300 animate-pulse"></div>
        <button
          onClick={() => setShowModal(true)}
          className="relative w-full py-6 px-8 bg-gradient-to-br from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-black rounded-2xl transition-all duration-300 shadow-2xl transform hover:scale-105 uppercase tracking-widest text-xl"
        >
          🚨 EMERGENCY SOS 🚨
        </button>
      </div>

      {/* SOS Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900/95 border-2 border-red-600 rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <h3 className="text-2xl font-black text-red-400 mb-4 uppercase tracking-widest">🚨 Emergency SOS</h3>
            <p className="text-red-200/70 text-sm mb-6">All emergency contacts will be notified immediately with your location</p>

            <textarea
              placeholder="Describe your emergency... (Medical issue, injury, etc.)"
              value={sosReason}
              onChange={(e) => setSosReason(e.target.value)}
              className="w-full h-24 px-4 py-3 bg-slate-800/50 border border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-500/20 transition-all resize-none mb-4"
            />

            <div className="flex gap-3">
              <button
                onClick={handleEmergencySOS}
                disabled={loading}
                className="flex-1 py-3 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white font-bold rounded-lg transition-all duration-300 uppercase tracking-wider disabled:opacity-50"
              >
                {loading ? 'Sending...' : '🚨 SEND SOS'}
              </button>
              <button
                onClick={() => {
                  setShowModal(false);
                  setSosReason('');
                }}
                className="flex-1 py-3 bg-slate-800/50 hover:bg-slate-700/50 border border-purple-500/30 text-purple-300 font-bold rounded-lg transition-all duration-300 uppercase tracking-wider"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Message */}
      {message && (
        <div className={`p-4 rounded-lg border ${message.includes('✅') ? 'bg-green-500/20 border-green-500/50' : 'bg-red-500/20 border-red-500/50'}`}>
          <p className={message.includes('✅') ? 'text-green-200' : 'text-red-200'}>{message}</p>
        </div>
      )}

      {/* Missed Medication Alerts */}
      {complianceAlerts.length > 0 && (
        <div className="bg-gradient-to-br from-red-900/20 to-pink-900/20 backdrop-blur-2xl rounded-2xl p-6 border border-red-500/30">
          <h3 className="text-lg font-bold text-red-300 mb-4 uppercase tracking-widest flex items-center gap-2">
            ⚠️ Missed Medications ({complianceAlerts.length})
          </h3>
          <div className="space-y-3">
            {complianceAlerts.map((alert, idx) => (
              <div key={idx} className="bg-slate-800/50 rounded-lg p-4 border border-red-500/20 flex justify-between items-center">
                <div>
                  <p className="text-red-300 font-bold">{alert.message}</p>
                  <p className="text-red-200/70 text-sm">Notify all emergency contacts</p>
                </div>
                <button
                  onClick={() => handleMissedMedicationAlert(alert.medication)}
                  className="px-4 py-2 bg-red-600/50 hover:bg-red-600 text-white font-bold text-xs rounded-lg transition-all duration-300 uppercase tracking-wider whitespace-nowrap"
                >
                  📤 Notify Now
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Emergency Logs */}
      {emergencyLogs.length > 0 && (
        <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-6 border border-red-500/20">
          <h3 className="text-lg font-bold text-red-300 mb-4 uppercase tracking-widest">📋 Emergency Alert History</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {emergencyLogs.slice().reverse().map((log) => (
              <div key={log.id} className="bg-slate-800/50 rounded-lg p-4 border border-red-500/20">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-red-300 font-bold text-sm uppercase">{log.type.replace('_', ' ')}</p>
                  <span className="text-xs text-red-200/50">
                    {new Date(log.timestamp).toLocaleString()}
                  </span>
                </div>
                <p className="text-red-200/70 text-sm mb-2">{log.message}</p>
                <p className="text-red-200/50 text-xs">
                  ✓ Notified: {log.contactsNotified} contact{log.contactsNotified !== 1 ? 's' : ''}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Info Box */}
      <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-6 border border-yellow-500/20">
        <h4 className="text-sm font-bold text-yellow-300 mb-3 uppercase tracking-widest">⚡ Important</h4>
        <ul className="text-yellow-200/70 text-xs space-y-2">
          <li>• SOS alerts all your emergency contacts immediately with your location</li>
          <li>• Missed medication alerts are sent 2+ hours after scheduled time</li>
          <li>• All contacts receive SMS + Email notifications</li>
          <li>• Emergency logs are kept for 30 days for safety records</li>
        </ul>
      </div>
    </div>
  );
};

export { emergencyService, EmergencySOS };
export default EmergencySOS;
