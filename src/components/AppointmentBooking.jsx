import React, { useState } from 'react';

const AppointmentBooking = () => {
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      doctor: 'Dr. Sarah Johnson',
      specialty: 'General',
      date: '2024-12-20',
      time: '10:30 AM',
      status: 'Confirmed',
      location: 'Medical Center A',
    },
    {
      id: 2,
      doctor: 'Dr. Michael Chen',
      specialty: 'Cardiology',
      date: '2024-12-28',
      time: '2:00 PM',
      status: 'Pending',
      location: 'Heart Care Clinic',
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newAppointment, setNewAppointment] = useState({
    doctor: '',
    specialty: 'General',
    date: '',
    time: '',
    location: '',
  });

  const doctors = [
    { name: 'Dr. Sarah Johnson', specialty: 'General' },
    { name: 'Dr. Michael Chen', specialty: 'Cardiology' },
    { name: 'Dr. Emily Rodriguez', specialty: 'Dermatology' },
    { name: 'Dr. James Wilson', specialty: 'Orthopedics' },
  ];

  const specialty = ['General', 'Cardiology', 'Dermatology', 'Orthopedics', 'Pediatrics', 'Psychiatry'];

  const handleBooking = (e) => {
    e.preventDefault();

    if (!newAppointment.doctor || !newAppointment.date || !newAppointment.time) {
      alert('Please fill all fields');
      return;
    }

    const doctor = doctors.find((d) => d.name === newAppointment.doctor);
    const appointment = {
      id: appointments.length + 1,
      doctor: newAppointment.doctor,
      specialty: doctor?.specialty || 'General',
      date: newAppointment.date,
      time: newAppointment.time,
      location: newAppointment.location || 'Medical Center',
      status: 'Pending',
    };

    setAppointments([...appointments, appointment]);
    setNewAppointment({ doctor: '', specialty: 'General', date: '', time: '', location: '' });
    setShowForm(false);
  };

  const handleCancel = (id) => {
    setAppointments(appointments.filter((apt) => apt.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 uppercase tracking-wider">
            Medical Appointments
          </h2>
          <p className="text-purple-200/70 text-sm mt-1">Schedule & manage your health appointments</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-lg transition-all duration-300 uppercase tracking-wider text-sm"
        >
          + New Appointment
        </button>
      </div>

      {/* Booking form */}
      {showForm && (
        <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-6 border border-purple-500/20">
          <h3 className="text-xl font-bold text-purple-300 mb-6 uppercase tracking-widest">Book an Appointment</h3>
          <form onSubmit={handleBooking} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Doctor selection */}
            <div>
              <label className="block text-purple-200 text-xs font-bold mb-2 uppercase tracking-widest">
                Select Doctor
              </label>
              <select
                value={newAppointment.doctor}
                onChange={(e) => setNewAppointment({ ...newAppointment, doctor: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all"
              >
                <option value="">Choose a doctor</option>
                {doctors.map((doc) => (
                  <option key={doc.name} value={doc.name}>
                    {doc.name} - {doc.specialty}
                  </option>
                ))}
              </select>
            </div>

            {/* Date selection */}
            <div>
              <label className="block text-purple-200 text-xs font-bold mb-2 uppercase tracking-widest">
                Date
              </label>
              <input
                type="date"
                value={newAppointment.date}
                onChange={(e) => setNewAppointment({ ...newAppointment, date: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all"
              />
            </div>

            {/* Time selection */}
            <div>
              <label className="block text-purple-200 text-xs font-bold mb-2 uppercase tracking-widest">
                Time
              </label>
              <input
                type="time"
                value={newAppointment.time}
                onChange={(e) => setNewAppointment({ ...newAppointment, time: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all"
              />
            </div>

            {/* Location */}
            <div>
              <label className="block text-purple-200 text-xs font-bold mb-2 uppercase tracking-widest">
                Location
              </label>
              <input
                type="text"
                placeholder="Clinic name or address"
                value={newAppointment.location}
                onChange={(e) => setNewAppointment({ ...newAppointment, location: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all"
              />
            </div>

            {/* Buttons */}
            <div className="md:col-span-2 flex gap-3">
              <button
                type="submit"
                className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold rounded-lg transition-all duration-300 uppercase tracking-wider"
              >
                Book Appointment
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

      {/* Appointments list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {appointments.map((apt) => (
          <div
            key={apt.id}
            className="bg-gradient-to-br from-slate-800/40 to-purple-900/20 backdrop-blur-2xl rounded-xl p-6 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 group"
          >
            {/* Status badge */}
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-lg font-bold text-purple-300">{apt.doctor}</h4>
                <p className="text-cyan-400 text-sm">{apt.specialty}</p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  apt.status === 'Confirmed'
                    ? 'bg-green-500/20 border border-green-500/50 text-green-300'
                    : 'bg-yellow-500/20 border border-yellow-500/50 text-yellow-300'
                }`}
              >
                {apt.status}
              </span>
            </div>

            {/* Details */}
            <div className="space-y-2 mb-6 text-purple-200/70">
              <div className="flex items-center gap-3">
                <span className="text-pink-400">📅</span>
                <span className="text-sm">{apt.date} at {apt.time}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-cyan-400">📍</span>
                <span className="text-sm">{apt.location}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button className="flex-1 py-2 bg-purple-600/50 hover:bg-purple-600 text-white font-bold text-xs rounded-lg transition-all duration-300 uppercase tracking-wider">
                Reschedule
              </button>
              <button
                onClick={() => handleCancel(apt.id)}
                className="flex-1 py-2 bg-red-600/50 hover:bg-red-600 text-white font-bold text-xs rounded-lg transition-all duration-300 uppercase tracking-wider"
              >
                Cancel
              </button>
            </div>
          </div>
        ))}
      </div>

      {appointments.length === 0 && !showForm && (
        <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-12 border border-purple-500/20 text-center">
          <p className="text-purple-200/70 text-lg">No appointments scheduled</p>
          <button
            onClick={() => setShowForm(true)}
            className="mt-4 px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-lg transition-all"
          >
            Book your first appointment
          </button>
        </div>
      )}
    </div>
  );
};

export default AppointmentBooking;
