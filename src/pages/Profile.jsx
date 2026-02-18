import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from "../components/Layout"
import { authAPI } from '../services/api'

export default function Profile() {
  const navigate = useNavigate()
  const [profileData, setProfileData] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({})
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  useEffect(() => {
    // Load user data from localStorage
    const userName = localStorage.getItem('userName')
    const userEmail = localStorage.getItem('userEmail')
    const userId = localStorage.getItem('userId')
    
    // Get full user data from registered users
    const users = JSON.parse(localStorage.getItem('healthcareUsers') || '[]')
    const user = users.find(u => u.email === userEmail)

    if (user) {
      setProfileData({
        id: user.id,
        name: user.fullName,
        age: user.age,
        bloodGroup: user.bloodGroup,
        email: user.email,
        phone: user.phone,
        address: user.address || 'San Francisco, CA',
        conditions: user.conditions || 'None',
        allergies: user.allergies || 'None',
        medications: user.medications || 'None',
        lastCheckup: user.lastCheckup || 'March 15, 2024',
        insurance: user.insurance || 'Healthcare Plus Pro',
      })
      setEditData(user)
    } else if (userEmail === 'demo@healthcare.com') {
      // Demo user
      setProfileData({
        id: 'demo_user_123',
        name: 'Demo User',
        age: 28,
        bloodGroup: 'O+',
        email: 'demo@healthcare.com',
        phone: '+1 (555) 123-4567',
        address: 'San Francisco, CA',
        conditions: 'None',
        allergies: 'None',
        medications: 'Vitamin D',
        lastCheckup: 'March 15, 2024',
        insurance: 'Healthcare Plus Pro',
      })
    }
    
    setLoading(false)
  }, [])

  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to log out?')) {
      await authAPI.logout()
      navigate('/login')
    }
  }

  const handleEditChange = (e) => {
    const { name, value } = e.target
    setEditData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSaveProfile = async () => {
    try {
      const users = JSON.parse(localStorage.getItem('healthcareUsers') || '[]')
      const userIndex = users.findIndex(u => u.id === editData.id)
      
      if (userIndex !== -1) {
        users[userIndex] = editData
        localStorage.setItem('healthcareUsers', JSON.stringify(users))
      }
      
      setProfileData({
        ...editData,
        name: editData.fullName,
      })
      setIsEditing(false)
      setMessage('Profile updated successfully!')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      setMessage('Error updating profile: ' + error.message)
    }
  }

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-white text-xl">Loading profile...</p>
        </div>
      </Layout>
    )
  }

  const ProfileField = ({ label, value, icon, editable = false, fieldName = '' }) => {
    if (isEditing && editable) {
      return (
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <p className="text-xs font-bold text-white/50 uppercase tracking-widest mb-2">{label}</p>
          <input
            type={fieldName === 'age' ? 'number' : 'text'}
            name={fieldName}
            value={editData[fieldName] || ''}
            onChange={handleEditChange}
            className="w-full px-3 py-2 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-400"
          />
        </div>
      )
    }

    return (
      <div className="group p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/10 transition">
        <p className="text-xs font-bold text-white/50 uppercase tracking-widest mb-1">{label}</p>
        <div className="flex items-center gap-2">
          {icon && <span className="text-2xl">{icon}</span>}
          <p className="text-lg font-black text-white">{value}</p>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      {/* Header */}
      <div className="mb-12 flex justify-between items-start">
        <div>
          <h1 className="text-6xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-2">
            My Profile
          </h1>
          <p className="text-lg font-bold text-white/60 uppercase tracking-widest">Personal Health Information</p>
        </div>
        <button
          onClick={handleLogout}
          className="px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white font-bold rounded-lg transition-all duration-300 uppercase tracking-wider text-sm shadow-lg"
        >
          🚪 Logout
        </button>
      </div>

      {/* Success message */}
      {message && (
        <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg">
          <p className="text-green-200 text-sm font-medium">{message}</p>
        </div>
      )}

      {/* Avatar & Basic Info */}
      {profileData && (
        <>
          <div className="mb-12 group relative overflow-hidden rounded-2xl">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-20 group-hover:opacity-100 transition duration-300"></div>
            <div className="relative bg-gradient-to-br from-slate-900 to-black rounded-2xl p-8 border border-white/10">
              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                {/* Avatar */}
                <div className="relative">
                  <div className="w-28 h-28 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 p-1">
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-900 to-black flex items-center justify-center">
                      <span className="text-5xl">👤</span>
                    </div>
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-black"></div>
                </div>

                {/* Info */}
                <div className="flex-1">
                  <h2 className="text-4xl font-black text-white mb-1">{profileData.name}</h2>
                  <p className="text-white/60 text-sm font-bold uppercase tracking-widest mb-4">Patient ID: HC-{profileData.id?.substring(5, 10) || '2024'}</p>
                  
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                      <p className="text-xs text-white/50 uppercase tracking-widest">Age</p>
                      <p className="text-2xl font-black text-white">{profileData.age}</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                      <p className="text-xs text-white/50 uppercase tracking-widest">Blood Type</p>
                      <p className="text-2xl font-black text-white">{profileData.bloodGroup}</p>
                    </div>
                  </div>

                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-bold hover:shadow-lg hover:shadow-purple-500/50 transition transform hover:scale-105 uppercase tracking-wider text-sm"
                    >
                      ✏️ Edit Profile
                    </button>
                  ) : (
                    <div className="flex gap-3">
                      <button
                        onClick={handleSaveProfile}
                        className="px-6 py-3 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold hover:shadow-lg transition transform hover:scale-105 uppercase tracking-wider text-sm"
                      >
                        💾 Save
                      </button>
                      <button
                        onClick={() => {
                          setIsEditing(false)
                          setEditData(profileData)
                        }}
                        className="px-6 py-3 rounded-xl bg-gradient-to-r from-slate-600 to-slate-700 text-white font-bold hover:shadow-lg transition transform hover:scale-105 uppercase tracking-wider text-sm"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mb-12">
            <h3 className="text-2xl font-black text-white/80 uppercase tracking-widest mb-6">Contact Information</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <ProfileField 
                label="Email" 
                value={isEditing ? editData.email : profileData.email} 
                icon="📧"
                editable={true}
                fieldName="email"
              />
              <ProfileField 
                label="Phone" 
                value={isEditing ? editData.phone : profileData.phone} 
                icon="📱"
                editable={true}
                fieldName="phone"
              />
              <ProfileField 
                label="Address" 
                value={isEditing ? editData.address : profileData.address} 
                icon="📍"
                editable={true}
                fieldName="address"
              />
              <ProfileField label="Insurance" value={profileData.insurance} icon="🛡️" />
            </div>
          </div>

          {/* Medical Information */}
          <div className="mb-12">
            <h3 className="text-2xl font-black text-white/80 uppercase tracking-widest mb-6">Medical Information</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <ProfileField 
                label="Conditions" 
                value={isEditing ? editData.conditions : profileData.conditions} 
                icon="🏥"
                editable={true}
                fieldName="conditions"
              />
              <ProfileField 
                label="Allergies" 
                value={isEditing ? editData.allergies : profileData.allergies} 
                icon="⚠️"
                editable={true}
                fieldName="allergies"
              />
              <ProfileField 
                label="Medications" 
                value={isEditing ? editData.medications : profileData.medications} 
                icon="💊"
                editable={true}
                fieldName="medications"
              />
              <ProfileField label="Last Checkup" value={profileData.lastCheckup} icon="📅" />
            </div>
          </div>

          {/* Medical Records Section */}
          <div className="mb-12">
            <h3 className="text-2xl font-black text-white/80 uppercase tracking-widest mb-6">Medical Records</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: "📋", label: "Lab Reports", count: "12", color: "from-blue-500 to-cyan-600" },
                { icon: "🖼️", label: "Scans", count: "5", color: "from-purple-500 to-pink-600" },
                { icon: "📝", label: "Prescriptions", count: "8", color: "from-green-500 to-emerald-600" },
              ].map((record, idx) => (
                <div key={idx} className="group relative overflow-hidden rounded-2xl cursor-pointer">
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${record.color} rounded-2xl blur opacity-20 group-hover:opacity-100 transition duration-300`}></div>
                  <div className={`relative bg-gradient-to-br from-slate-900 to-black rounded-2xl p-6 border border-white/10 text-center hover:border-white/30 transition group-hover:scale-105 duration-300`}>
                    <p className="text-4xl mb-3 group-hover:scale-125 transition-transform">{record.icon}</p>
                    <p className="text-sm font-bold text-white/60 uppercase tracking-widest">{record.label}</p>
                    <p className="text-3xl font-black mt-2 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">{record.count}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="px-6 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold hover:shadow-lg hover:shadow-purple-500/50 transition transform hover:scale-105 uppercase tracking-wider text-sm">
              📲 Request Appointment
            </button>
            <button className="px-6 py-4 rounded-xl bg-gradient-to-r from-pink-600 to-cyan-600 text-white font-bold hover:shadow-lg hover:shadow-pink-500/50 transition transform hover:scale-105 uppercase tracking-wider text-sm">
              ⬇️ Download Records
            </button>
            <button className="px-6 py-4 rounded-xl bg-gradient-to-r from-cyan-600 to-purple-600 text-white font-bold hover:shadow-lg hover:shadow-cyan-500/50 transition transform hover:scale-105 uppercase tracking-wider text-sm">
              ⚙️ Account Settings
            </button>
          </div>
        </>
      )}
    </Layout>
  )
}
