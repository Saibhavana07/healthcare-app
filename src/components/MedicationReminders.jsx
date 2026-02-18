import React, { useState } from 'react';

const MedicationReminders = () => {
  const [medications, setMedications] = useState([
    {
      id: 1,
      name: 'Aspirin',
      dosage: '500mg',
      frequency: 'Once daily',
      time: '09:00 AM',
      reason: 'Heart health',
      taken: true,
      nextDue: '2024-12-20 09:00',
    },
    {
      id: 2,
      name: 'Vitamin D',
      dosage: '1000 IU',
      frequency: 'Once daily',
      time: '02:00 PM',
      reason: 'Bone health',
      taken: false,
      nextDue: '2024-12-19 14:00',
    },
    {
      id: 3,
      name: 'Metformin',
      dosage: '500mg',
      frequency: 'Twice daily',
      time: '08:00 AM, 08:00 PM',
      reason: 'Diabetes management',
      taken: true,
      nextDue: '2024-12-19 20:00',
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newMed, setNewMed] = useState({
    name: '',
    dosage: '',
    frequency: 'Once daily',
    time: '09:00',
    reason: '',
  });

  const handleAddMedication = (e) => {
    e.preventDefault();

    if (!newMed.name || !newMed.dosage || !newMed.time) {
      alert('Please fill all required fields');
      return;
    }

    const medication = {
      id: medications.length + 1,
      name: newMed.name,
      dosage: newMed.dosage,
      frequency: newMed.frequency,
      time: newMed.time,
      reason: newMed.reason,
      taken: false,
      nextDue: `2024-12-19 ${newMed.time}`,
    };

    setMedications([...medications, medication]);
    setNewMed({ name: '', dosage: '', frequency: 'Once daily', time: '09:00', reason: '' });
    setShowForm(false);
  };

  const handleMarkTaken = (id) => {
    const updated = medications.map((med) => {
      if (med.id === id) {
        const medWithTime = { ...med, taken: !med.taken };
        
        // Save to localStorage for emergency system to track compliance
        if (!med.taken) {
          const emergencyMeds = JSON.parse(localStorage.getItem('emergencyMedications') || '[]');
          const existingMedIndex = emergencyMeds.findIndex(m => m.name === med.name);
          
          const medData = {
            id: med.id,
            name: med.name,
            dosage: med.dosage,
            lastTaken: new Date().toISOString(),
            scheduleTime: med.time,
            scheduleInterval: med.frequency === 'Twice daily' ? 12 : med.frequency === 'Once daily' ? 24 : 8,
            reason: med.reason,
          };
          
          if (existingMedIndex !== -1) {
            emergencyMeds[existingMedIndex] = medData;
          } else {
            emergencyMeds.push(medData);
          }
          
          localStorage.setItem('emergencyMedications', JSON.stringify(emergencyMeds));
        }
        
        return medWithTime;
      }
      return med;
    });
    
    setMedications(updated);
  };

  const handleRemoveMedication = (id) => {
    setMedications(medications.filter((med) => med.id !== id));
  };

  const takenCount = medications.filter((m) => m.taken).length;
  const dueMedications = medications.filter((m) => !m.taken);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 uppercase tracking-wider">
            Medication Reminders
          </h2>
          <p className="text-purple-200/70 text-sm mt-1">Never miss a dose - set reminders for your medications</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-lg transition-all duration-300 uppercase tracking-wider text-sm"
        >
          + Add Medication
        </button>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
        <div className="bg-slate-900/40 backdrop-blur-2xl rounded-lg p-4 border border-cyan-500/20">
          <p className="text-2xl font-black text-cyan-400">{medications.length}</p>
          <p className="text-purple-200/70 text-xs font-bold mt-1 uppercase tracking-wider">Total Meds</p>
        </div>
        <div className="bg-slate-900/40 backdrop-blur-2xl rounded-lg p-4 border border-green-500/20">
          <p className="text-2xl font-black text-green-400">{takenCount}</p>
          <p className="text-purple-200/70 text-xs font-bold mt-1 uppercase tracking-wider">Taken Today</p>
        </div>
        <div className="bg-slate-900/40 backdrop-blur-2xl rounded-lg p-4 border border-red-500/20">
          <p className="text-2xl font-black text-red-400">{dueMedications.length}</p>
          <p className="text-purple-200/70 text-xs font-bold mt-1 uppercase tracking-wider">Pending</p>
        </div>
        <div className="bg-slate-900/40 backdrop-blur-2xl rounded-lg p-4 border border-yellow-500/20">
          <p className="text-2xl font-black text-yellow-400">{Math.round((takenCount / medications.length) * 100)}%</p>
          <p className="text-purple-200/70 text-xs font-bold mt-1 uppercase tracking-wider">Compliance</p>
        </div>
      </div>

      {/* Add medication form */}
      {showForm && (
        <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-6 border border-purple-500/20">
          <h3 className="text-xl font-bold text-purple-300 mb-6 uppercase tracking-widest">Add New Medication</h3>
          <form onSubmit={handleAddMedication} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Medication name */}
            <div>
              <label className="block text-purple-200 text-xs font-bold mb-2 uppercase tracking-widest">
                Medication Name *
              </label>
              <input
                type="text"
                placeholder="e.g., Aspirin"
                value={newMed.name}
                onChange={(e) => setNewMed({ ...newMed, name: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all"
              />
            </div>

            {/* Dosage */}
            <div>
              <label className="block text-purple-200 text-xs font-bold mb-2 uppercase tracking-widest">
                Dosage *
              </label>
              <input
                type="text"
                placeholder="e.g., 500mg"
                value={newMed.dosage}
                onChange={(e) => setNewMed({ ...newMed, dosage: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all"
              />
            </div>

            {/* Frequency */}
            <div>
              <label className="block text-purple-200 text-xs font-bold mb-2 uppercase tracking-widest">
                Frequency
              </label>
              <select
                value={newMed.frequency}
                onChange={(e) => setNewMed({ ...newMed, frequency: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all"
              >
                <option value="Once daily">Once daily</option>
                <option value="Twice daily">Twice daily</option>
                <option value="Thrice daily">Thrice daily</option>
                <option value="Every 12 hours">Every 12 hours</option>
                <option value="As needed">As needed</option>
              </select>
            </div>

            {/* Time */}
            <div>
              <label className="block text-purple-200 text-xs font-bold mb-2 uppercase tracking-widest">
                Time *
              </label>
              <input
                type="time"
                value={newMed.time}
                onChange={(e) => setNewMed({ ...newMed, time: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all"
              />
            </div>

            {/* Reason */}
            <div className="md:col-span-2">
              <label className="block text-purple-200 text-xs font-bold mb-2 uppercase tracking-widest">
                Reason / Condition
              </label>
              <input
                type="text"
                placeholder="e.g., Heart health"
                value={newMed.reason}
                onChange={(e) => setNewMed({ ...newMed, reason: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all"
              />
            </div>

            {/* Buttons */}
            <div className="md:col-span-2 flex gap-3">
              <button
                type="submit"
                className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold rounded-lg transition-all duration-300 uppercase tracking-wider"
              >
                Add Medication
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

      {/* Medications list */}
      <div className="space-y-4">
        {dueMedications.length > 0 && (
          <div>
            <h3 className="text-lg font-bold text-yellow-400 mb-3 uppercase tracking-widest flex items-center gap-2">
              ⏰ Due Now
            </h3>
            <div className="space-y-3">
              {dueMedications.map((med) => (
                <div
                  key={med.id}
                  className="bg-gradient-to-r from-yellow-900/20 to-orange-900/20 backdrop-blur-2xl rounded-xl p-6 border border-yellow-500/30 hover:border-yellow-400/50 transition-all duration-300"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-yellow-300">{med.name}</h4>
                      <div className="mt-2 space-y-1">
                        <p className="text-yellow-200/70 text-sm">
                          <span className="font-bold">Dosage:</span> {med.dosage}
                        </p>
                        <p className="text-yellow-200/70 text-sm">
                          <span className="font-bold">Time:</span> {med.time}
                        </p>
                        <p className="text-yellow-200/70 text-sm">
                          <span className="font-bold">Reason:</span> {med.reason}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-3">
                    <button
                      onClick={() => handleMarkTaken(med.id)}
                      className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold rounded-lg transition-all duration-300 uppercase tracking-wider text-sm"
                    >
                      ✓ Mark Taken
                    </button>
                    <button
                      onClick={() => handleRemoveMedication(med.id)}
                      className="px-4 py-3 bg-red-600/50 hover:bg-red-600 text-white font-bold rounded-lg transition-all duration-300 uppercase tracking-wider text-sm"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {medications.filter((m) => m.taken).length > 0 && (
          <div>
            <h3 className="text-lg font-bold text-green-400 mb-3 uppercase tracking-widest flex items-center gap-2">
              ✓ Taken Today
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {medications
                .filter((m) => m.taken)
                .map((med) => (
                  <div
                    key={med.id}
                    className="bg-gradient-to-br from-green-900/20 to-emerald-900/20 backdrop-blur-2xl rounded-lg p-4 border border-green-500/30 opacity-75"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className="font-bold text-green-300">{med.name}</h5>
                        <p className="text-green-200/70 text-xs mt-1">{med.dosage}</p>
                      </div>
                      <span className="text-2xl">✓</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>

      {medications.length === 0 && !showForm && (
        <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-12 border border-purple-500/20 text-center">
          <p className="text-purple-200/70 text-lg">No medications scheduled</p>
          <button
            onClick={() => setShowForm(true)}
            className="mt-4 px-6 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-lg transition-all"
          >
            Add your first medication
          </button>
        </div>
      )}

      {/* Medication history */}
      <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-6 border border-purple-500/20">
        <h3 className="text-lg font-bold text-purple-300 mb-4 uppercase tracking-widest">Medication Adherence</h3>
        <div className="grid grid-cols-7 gap-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
            <div key={day} className="text-center">
              <p className="text-purple-200/70 text-xs font-bold mb-2 uppercase">{day}</p>
              <div className="w-full aspect-square bg-slate-800/50 rounded-lg border border-purple-500/20 flex items-center justify-center">
                <span className={`text-lg font-bold ${idx < 5 ? 'text-green-400' : 'text-purple-400'}`}>
                  {idx < 5 ? '100%' : '0%'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MedicationReminders;
