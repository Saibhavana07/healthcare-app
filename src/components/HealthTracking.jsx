import React, { useState } from 'react';

const HealthTracking = () => {
  const [vitals, setVitals] = useState([
    {
      id: 1,
      name: 'Blood Pressure',
      value: '120/80',
      unit: 'mmHg',
      ideal: '120/80',
      status: 'Normal',
      timestamp: '2024-12-19 09:30 AM',
      icon: '❤️',
      color: 'from-red-600 to-pink-600',
    },
    {
      id: 2,
      name: 'Heart Rate',
      value: '72',
      unit: 'bpm',
      ideal: '60-100',
      status: 'Normal',
      timestamp: '2024-12-19 09:30 AM',
      icon: '💓',
      color: 'from-pink-600 to-rose-600',
    },
    {
      id: 3,
      name: 'Blood Sugar',
      value: '95',
      unit: 'mg/dL',
      ideal: '70-100',
      status: 'Normal',
      timestamp: '2024-12-19 08:00 AM',
      icon: '🩸',
      color: 'from-orange-600 to-yellow-600',
    },
    {
      id: 4,
      name: 'Temperature',
      value: '98.6',
      unit: '°F',
      ideal: '98.6',
      status: 'Normal',
      timestamp: '2024-12-19 07:00 AM',
      icon: '🌡️',
      color: 'from-yellow-600 to-amber-600',
    },
    {
      id: 5,
      name: 'Oxygen Level',
      value: '98',
      unit: '%',
      ideal: '95-100',
      status: 'Normal',
      timestamp: '2024-12-19 09:30 AM',
      icon: '💨',
      color: 'from-cyan-600 to-blue-600',
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newReading, setNewReading] = useState({
    vitalType: vitals[0].name,
    value: '',
    notes: '',
  });

  const [history, setHistory] = useState([
    { date: 'Today', entries: 5, status: 'All normal' },
    { date: 'Yesterday', entries: 5, status: 'All normal' },
    { date: '2 days ago', entries: 4, status: 'One elevated' },
  ]);

  const handleAddReading = (e) => {
    e.preventDefault();

    if (!newReading.value) {
      alert('Please enter a value');
      return;
    }

    const vital = vitals.find((v) => v.name === newReading.vitalType);
    if (vital) {
      const updatedVitals = vitals.map((v) => {
        if (v.name === newReading.vitalType) {
          return {
            ...v,
            value: newReading.value,
            timestamp: new Date().toLocaleString(),
          };
        }
        return v;
      });

      setVitals(updatedVitals);
      setNewReading({ vitalType: vitals[0].name, value: '', notes: '' });
      setShowForm(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 uppercase tracking-wider">
            Health Tracking
          </h2>
          <p className="text-purple-200/70 text-sm mt-1">Monitor your vital signs and health metrics</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-lg transition-all duration-300 uppercase tracking-wider text-sm"
        >
          + Log Reading
        </button>
      </div>

      {/* Add reading form */}
      {showForm && (
        <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-6 border border-purple-500/20">
          <h3 className="text-xl font-bold text-purple-300 mb-6 uppercase tracking-widest">Log New Reading</h3>
          <form onSubmit={handleAddReading} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Vital type */}
            <div>
              <label className="block text-purple-200 text-xs font-bold mb-2 uppercase tracking-widest">
                Vital Type
              </label>
              <select
                value={newReading.vitalType}
                onChange={(e) => setNewReading({ ...newReading, vitalType: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all"
              >
                {vitals.map((vital) => (
                  <option key={vital.id} value={vital.name}>
                    {vital.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Value */}
            <div>
              <label className="block text-purple-200 text-xs font-bold mb-2 uppercase tracking-widest">
                Value
              </label>
              <input
                type="text"
                placeholder="e.g., 120/80"
                value={newReading.value}
                onChange={(e) => setNewReading({ ...newReading, value: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all"
              />
            </div>

            {/* Notes */}
            <div>
              <label className="block text-purple-200 text-xs font-bold mb-2 uppercase tracking-widest">
                Notes (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g., After exercise"
                value={newReading.notes}
                onChange={(e) => setNewReading({ ...newReading, notes: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all"
              />
            </div>

            {/* Buttons */}
            <div className="md:col-span-3 flex gap-3">
              <button
                type="submit"
                className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold rounded-lg transition-all duration-300 uppercase tracking-wider"
              >
                Log Reading
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 py-3 bg-slate-800/50 hover:bg-slate-700/50 border border-purple-500/30 text-purple-300 font-bold rounded-lg transition-all duration-300 uppercase tracking-wider"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Current vitals grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {vitals.map((vital) => (
          <div
            key={vital.id}
            className={`bg-gradient-to-br ${vital.color} bg-opacity-10 backdrop-blur-2xl rounded-xl p-6 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 group`}
          >
            <div className="flex items-start justify-between mb-4">
              <span className="text-3xl">{vital.icon}</span>
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                vital.status === 'Normal'
                  ? 'bg-green-500/20 border border-green-500/50 text-green-300'
                  : 'bg-yellow-500/20 border border-yellow-500/50 text-yellow-300'
              }`}>
                {vital.status}
              </span>
            </div>

            <h4 className="text-lg font-bold text-purple-300 mb-2">{vital.name}</h4>

            <div className="mb-4">
              <p className="text-3xl font-black text-white">
                {vital.value}
                <span className="text-lg text-purple-200/70 ml-2">{vital.unit}</span>
              </p>
              <p className="text-purple-200/70 text-xs mt-2">Ideal: {vital.ideal}</p>
            </div>

            <div className="pt-3 border-t border-purple-500/20">
              <p className="text-purple-200/50 text-xs">{vital.timestamp}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Health trends */}
      <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-6 border border-purple-500/20">
        <h3 className="text-lg font-bold text-purple-300 mb-6 uppercase tracking-widest">Recent History</h3>
        <div className="space-y-3">
          {history.map((entry, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
            >
              <div>
                <h5 className="font-bold text-purple-300">{entry.date}</h5>
                <p className="text-purple-200/70 text-sm">{entry.entries} readings logged</p>
              </div>
              <div className="text-center">
                <p className={`font-bold text-sm ${entry.status === 'All normal' ? 'text-green-400' : 'text-yellow-400'}`}>
                  {entry.status}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Health insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-6 border border-cyan-500/20">
          <h4 className="text-lg font-bold text-cyan-300 mb-4 uppercase tracking-widest">💡 Insights</h4>
          <ul className="space-y-3 text-purple-200/70 text-sm">
            <li className="flex items-center gap-3">
              <span className="inline-block w-2 h-2 bg-cyan-400 rounded-full"></span>
              Your blood pressure is consistently healthy
            </li>
            <li className="flex items-center gap-3">
              <span className="inline-block w-2 h-2 bg-cyan-400 rounded-full"></span>
              Heart rate is in optimal range
            </li>
            <li className="flex items-center gap-3">
              <span className="inline-block w-2 h-2 bg-cyan-400 rounded-full"></span>
              Oxygen levels are excellent
            </li>
          </ul>
        </div>

        <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-6 border border-pink-500/20">
          <h4 className="text-lg font-bold text-pink-300 mb-4 uppercase tracking-widest">📋 Recommendations</h4>
          <ul className="space-y-3 text-purple-200/70 text-sm">
            <li className="flex items-center gap-3">
              <span className="inline-block w-2 h-2 bg-pink-400 rounded-full"></span>
              Maintain current exercise routine
            </li>
            <li className="flex items-center gap-3">
              <span className="inline-block w-2 h-2 bg-pink-400 rounded-full"></span>
              Keep daily water intake consistent
            </li>
            <li className="flex items-center gap-3">
              <span className="inline-block w-2 h-2 bg-pink-400 rounded-full"></span>
              Consider stress management techniques
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default HealthTracking;
