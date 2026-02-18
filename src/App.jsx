import React from "react"
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import Login from "./pages/Login"
import SignUp from "./pages/SignUp"
import Dashboard from "./pages/Dashboard"
import Insights from "./pages/Insights"
import Profile from "./pages/Profile"
import Chartbot from "./pages/Chartbot"
import Home from "./components/Home"
import Layout from "./components/Layout"
import AppointmentBooking from "./components/AppointmentBooking"
import HealthGoals from "./components/HealthGoals"
import MedicationReminders from "./components/MedicationReminders"
import HealthTracking from "./components/HealthTracking"
import EmergencyContacts from "./components/EmergencyContacts"
import EmergencySOS from "./components/EmergencySOS"

// Protected Route Component
const ProtectedRoute = ({ element }) => {
  const token = localStorage.getItem('authToken')
  return token ? element : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        
        {/* Protected Routes */}
        <Route path="/home" element={<ProtectedRoute element={<Home />} />} />
        <Route path="/dashboard" element={<ProtectedRoute element={<Dashboard />} />} />
        <Route path="/insights" element={<ProtectedRoute element={<Insights />} />} />
        <Route path="/profile" element={<ProtectedRoute element={<Profile />} />} />
        <Route path="/chatbot" element={<ProtectedRoute element={<Chartbot />} />} />
        
        {/* Feature Routes */}
        <Route path="/appointments" element={<ProtectedRoute element={<Layout><AppointmentBooking /></Layout>} />} />
        <Route path="/health-goals" element={<ProtectedRoute element={<Layout><HealthGoals /></Layout>} />} />
        <Route path="/medications" element={<ProtectedRoute element={<Layout><MedicationReminders /></Layout>} />} />
        <Route path="/health-tracking" element={<ProtectedRoute element={<Layout><HealthTracking /></Layout>} />} />
        <Route path="/emergency-contacts" element={<ProtectedRoute element={<Layout><EmergencyContacts /></Layout>} />} />
        <Route path="/emergency-sos" element={<ProtectedRoute element={<Layout><EmergencySOS /></Layout>} />} />
        
        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  )
}
