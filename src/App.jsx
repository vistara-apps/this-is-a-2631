import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'

// Public Pages
import HomePage from './pages/public/HomePage'
import AboutPage from './pages/public/AboutPage'
import MembershipPage from './pages/public/MembershipPage'
import ContactPage from './pages/public/ContactPage'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'

// Member Pages
import MemberDashboard from './pages/member/MemberDashboard'
import TrainingSchedule from './pages/member/TrainingSchedule'
import MemberProfile from './pages/member/MemberProfile'

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard'
import ManageMembers from './pages/admin/ManageMembers'
import ManageEvents from './pages/admin/ManageEvents'
import ManagePenalties from './pages/admin/ManagePenalties'
import ManageDocuments from './pages/admin/ManageDocuments'

// Protected Route Component
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-background">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/membership" element={<MembershipPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Member Routes */}
        <Route path="/member" element={
          <ProtectedRoute requiredRole="member">
            <MemberDashboard />
          </ProtectedRoute>
        } />
        <Route path="/member/training" element={
          <ProtectedRoute requiredRole="member">
            <TrainingSchedule />
          </ProtectedRoute>
        } />
        <Route path="/member/profile" element={
          <ProtectedRoute requiredRole="member">
            <MemberProfile />
          </ProtectedRoute>
        } />

        {/* Admin Routes */}
        <Route path="/admin" element={
          <ProtectedRoute requiredRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/members" element={
          <ProtectedRoute requiredRole="admin">
            <ManageMembers />
          </ProtectedRoute>
        } />
        <Route path="/admin/events" element={
          <ProtectedRoute requiredRole="admin">
            <ManageEvents />
          </ProtectedRoute>
        } />
        <Route path="/admin/penalties" element={
          <ProtectedRoute requiredRole="admin">
            <ManagePenalties />
          </ProtectedRoute>
        } />
        <Route path="/admin/documents" element={
          <ProtectedRoute requiredRole="admin">
            <ManageDocuments />
          </ProtectedRoute>
        } />
      </Routes>
    </div>
  )
}

export default App