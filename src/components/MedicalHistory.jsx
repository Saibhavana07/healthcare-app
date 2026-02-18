import React, { useState, useEffect } from "react";

export default function MedicalHistory() {
  const [surgeries, setSurgeries] = useState([]);
  const [formData, setFormData] = useState({
    surgeryName: "",
    hospital: "",
    doctor: "",
    date: "",
    notes: "",
  });

  // Load saved surgeries
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("surgeryHistory")) || [];
    setSurgeries(saved);
  }, []);

  // Save surgery
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.surgeryName || !formData.date) {
      alert("Please fill required fields");
      return;
    }

    const updated = [...surgeries, formData];

    setSurgeries(updated);
    localStorage.setItem("surgeryHistory", JSON.stringify(updated));

    setFormData({
      surgeryName: "",
      hospital: "",
      doctor: "",
      date: "",
      notes: "",
    });

    alert("Surgery details saved successfully!");
  };

  return (
    <div className="p-6 space-y-6">

      <h2 className="text-3xl font-bold text-purple-400">
        🏥 Surgery / Operation History
      </h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4 bg-slate-900 p-6 rounded-lg">

        <input
          type="text"
          placeholder="Surgery Name"
          value={formData.surgeryName}
          onChange={(e) =>
            setFormData({ ...formData, surgeryName: e.target.value })
          }
          className="w-full p-2 rounded bg-slate-800 text-white"
        />

        <input
          type="text"
          placeholder="Hospital Name"
          value={formData.hospital}
          onChange={(e) =>
            setFormData({ ...formData, hospital: e.target.value })
          }
          className="w-full p-2 rounded bg-slate-800 text-white"
        />

        <input
          type="text"
          placeholder="Doctor Name"
          value={formData.doctor}
          onChange={(e) =>
            setFormData({ ...formData, doctor: e.target.value })
          }
          className="w-full p-2 rounded bg-slate-800 text-white"
        />

        <input
          type="date"
          value={formData.date}
          onChange={(e) =>
            setFormData({ ...formData, date: e.target.value })
          }
          className="w-full p-2 rounded bg-slate-800 text-white"
        />

        <textarea
          placeholder="Additional Notes"
          value={formData.notes}
          onChange={(e) =>
            setFormData({ ...formData, notes: e.target.value })
          }
          className="w-full p-2 rounded bg-slate-800 text-white"
        />

        <button
          type="submit"
          className="bg-green-600 px-6 py-2 rounded text-white font-bold"
        >
          Save Surgery Details
        </button>
      </form>

      {/* Display Saved Surgeries */}
      <div>
        <h3 className="text-xl font-bold text-purple-300 mb-4">
          Previous Surgeries
        </h3>

        {surgeries.length === 0 && (
          <p className="text-gray-400">No surgery history added yet.</p>
        )}

        {surgeries.map((surgery, index) => (
          <div
            key={index}
            className="bg-slate-800 p-4 rounded-lg mb-4 border border-purple-500/20"
          >
            <p className="text-white font-semibold">
              🏥 {surgery.surgeryName}
            </p>
            <p>Hospital: {surgery.hospital}</p>
            <p>Doctor: {surgery.doctor}</p>
            <p>Date: {surgery.date}</p>
            <p>Notes: {surgery.notes}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
