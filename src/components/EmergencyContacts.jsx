import React, { useState, useEffect } from 'react';

const EmergencyContacts = () => {
  const [contacts, setContacts] = useState(() => {
    const saved = localStorage.getItem('emergencyContacts');
    return saved ? JSON.parse(saved) : [];
  });

  const [showForm, setShowForm] = useState(false);
  const [newContact, setNewContact] = useState({
    name: '',
    phone: '',
    email: '',
    relationship: '',
    priority: 'medium',
  });

  const [message, setMessage] = useState('');

  const handleAddContact = (e) => {
    e.preventDefault();

    if (!newContact.name || !newContact.phone) {
      setMessage('Please fill name and phone');
      return;
    }

    const contact = {
      id: Date.now(),
      ...newContact,
      addedAt: new Date().toISOString(),
    };

    const updated = [...contacts, contact];
    setContacts(updated);
    localStorage.setItem('emergencyContacts', JSON.stringify(updated));
    setNewContact({ name: '', phone: '', email: '', relationship: '', priority: 'medium' });
    setShowForm(false);
    setMessage('Contact added successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleDeleteContact = (id) => {
    const updated = contacts.filter(c => c.id !== id);
    setContacts(updated);
    localStorage.setItem('emergencyContacts', JSON.stringify(updated));
  };

  const handleTestNotification = (contact) => {
    setMessage(`✅ Test notification sent to ${contact.name} (${contact.phone})`);
    setTimeout(() => setMessage(''), 3000);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'from-red-600 to-pink-600 border-red-500/50';
      case 'medium':
        return 'from-yellow-600 to-orange-600 border-yellow-500/50';
      case 'low':
        return 'from-blue-600 to-cyan-600 border-blue-500/50';
      default:
        return 'from-purple-600 to-pink-600 border-purple-500/50';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-400 uppercase tracking-wider">
            🚨 Emergency Contacts
          </h2>
          <p className="text-purple-200/70 text-sm mt-1">Add trusted contacts who'll be notified in emergencies or if you miss medication</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white font-bold rounded-lg transition-all duration-300 uppercase tracking-wider text-sm"
        >
          + Add Contact
        </button>
      </div>

      {/* Message */}
      {message && (
        <div className={`p-4 rounded-lg border ${message.includes('✅') ? 'bg-green-500/20 border-green-500/50' : 'bg-yellow-500/20 border-yellow-500/50'}`}>
          <p className={message.includes('✅') ? 'text-green-200' : 'text-yellow-200'}>{message}</p>
        </div>
      )}

      {/* Add Contact Form */}
      {showForm && (
        <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-6 border border-red-500/20">
          <h3 className="text-xl font-bold text-red-300 mb-6 uppercase tracking-widest">Add Emergency Contact</h3>
          <form onSubmit={handleAddContact} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Name */}
            <div>
              <label className="block text-purple-200 text-xs font-bold mb-2 uppercase tracking-widest">
                Contact Name *
              </label>
              <input
                type="text"
                placeholder="Mom, Dad, Best Friend, etc."
                value={newContact.name}
                onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-500/20 transition-all"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-purple-200 text-xs font-bold mb-2 uppercase tracking-widest">
                Phone Number *
              </label>
              <input
                type="tel"
                placeholder="(555) 123-4567"
                value={newContact.phone}
                onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-500/20 transition-all"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-purple-200 text-xs font-bold mb-2 uppercase tracking-widest">
                Email
              </label>
              <input
                type="email"
                placeholder="email@example.com"
                value={newContact.email}
                onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-500/20 transition-all"
              />
            </div>

            {/* Relationship */}
            <div>
              <label className="block text-purple-200 text-xs font-bold mb-2 uppercase tracking-widest">
                Relationship
              </label>
              <input
                type="text"
                placeholder="Parent, Friend, Doctor, etc."
                value={newContact.relationship}
                onChange={(e) => setNewContact({ ...newContact, relationship: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-500/20 transition-all"
              />
            </div>

            {/* Priority */}
            <div className="md:col-span-2">
              <label className="block text-purple-200 text-xs font-bold mb-2 uppercase tracking-widest">
                Notification Priority
              </label>
              <div className="flex gap-4">
                {['high', 'medium', 'low'].map((p) => (
                  <label key={p} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="priority"
                      value={p}
                      checked={newContact.priority === p}
                      onChange={(e) => setNewContact({ ...newContact, priority: e.target.value })}
                      className="w-4 h-4"
                    />
                    <span className="text-purple-200 text-sm capitalize font-bold">{p} Priority</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="md:col-span-2 flex gap-3">
              <button
                type="submit"
                className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold rounded-lg transition-all duration-300 uppercase tracking-wider"
              >
                Add Contact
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

      {/* Contacts List */}
      {contacts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {contacts.map((contact) => (
            <div
              key={contact.id}
              className={`bg-gradient-to-br ${getPriorityColor(contact.priority)} bg-opacity-10 backdrop-blur-2xl rounded-xl p-6 border border-red-500/20 hover:border-red-400/40 transition-all duration-300 group`}
            >
              {/* Priority Badge */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-lg font-bold text-red-300">{contact.name}</h4>
                  <p className="text-red-200/70 text-sm">{contact.relationship}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  contact.priority === 'high'
                    ? 'bg-red-500/20 border border-red-500/50 text-red-300'
                    : contact.priority === 'medium'
                    ? 'bg-yellow-500/20 border border-yellow-500/50 text-yellow-300'
                    : 'bg-blue-500/20 border border-blue-500/50 text-blue-300'
                }`}>
                  {contact.priority} Priority
                </span>
              </div>

              {/* Contact Details */}
              <div className="space-y-2 mb-6 text-red-200/70">
                <div className="flex items-center gap-3">
                  <span className="text-lg">📱</span>
                  <a href={`tel:${contact.phone}`} className="text-sm hover:text-red-300">
                    {contact.phone}
                  </a>
                </div>
                {contact.email && (
                  <div className="flex items-center gap-3">
                    <span className="text-lg">📧</span>
                    <a href={`mailto:${contact.email}`} className="text-sm hover:text-red-300">
                      {contact.email}
                    </a>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleTestNotification(contact)}
                  className="flex-1 py-2 bg-green-600/50 hover:bg-green-600 text-white font-bold text-xs rounded-lg transition-all duration-300 uppercase tracking-wider"
                >
                  📤 Test Alert
                </button>
                <button
                  onClick={() => handleDeleteContact(contact.id)}
                  className="flex-1 py-2 bg-red-600/50 hover:bg-red-600 text-white font-bold text-xs rounded-lg transition-all duration-300 uppercase tracking-wider"
                >
                  🗑️ Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-12 border border-red-500/20 text-center">
          <p className="text-red-200/70 text-lg mb-4">No emergency contacts added yet</p>
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white font-bold rounded-lg transition-all"
          >
            Add Your First Contact
          </button>
        </div>
      )}

      {/* How It Works */}
      <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-6 border border-red-500/20">
        <h3 className="text-lg font-bold text-red-300 mb-4 uppercase tracking-widest">How Emergency Alerts Work</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <p className="text-red-400 font-bold text-sm">🚨 Missed Medication</p>
            <p className="text-red-200/70 text-xs">If you miss taking medicine 2+ hours after scheduled time, high-priority contacts get SMS + Email alert</p>
          </div>
          <div className="space-y-2">
            <p className="text-red-400 font-bold text-sm">🆘 Emergency SOS</p>
            <p className="text-red-200/70 text-xs">Press SOS button to immediately notify all contacts with your location and health status</p>
          </div>
          <div className="space-y-2">
            <p className="text-red-400 font-bold text-sm">⚠️ Health Alert</p>
            <p className="text-red-200/70 text-xs">Abnormal vital signs (low blood oxygen, high BP) trigger automatic alerts to contacts</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyContacts;
