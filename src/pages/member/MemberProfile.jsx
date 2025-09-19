import React, { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useClub } from '../../contexts/ClubContext'
import Navbar from '../../components/Navbar'
import { User, Mail, Phone, Calendar, CreditCard, Edit2, Save, X } from 'lucide-react'
import { format } from 'date-fns'

const MemberProfile = () => {
  const { user } = useAuth()
  const { members } = useClub()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phone: '',
    emergencyContact: '',
    emergencyPhone: ''
  })

  // Get current member's full information
  const currentMember = members.find(m => m.userId === user.userId)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSave = () => {
    // In production, this would update via API
    console.log('Saving profile data:', formData)
    setIsEditing(false)
    alert('Profile updated successfully!')
  }

  const handleCancel = () => {
    setFormData({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: '',
      emergencyContact: '',
      emergencyPhone: ''
    })
    setIsEditing(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="py-8">
        <div className="max-w-4xl mx-auto px-5">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">My Profile</h1>
              <p className="text-gray-600">Manage your personal information and preferences</p>
            </div>
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="btn-primary flex items-center"
              >
                <Edit2 size={20} className="mr-2" />
                Edit Profile
              </button>
            ) : (
              <div className="flex space-x-3">
                <button
                  onClick={handleSave}
                  className="btn-primary flex items-center"
                >
                  <Save size={20} className="mr-2" />
                  Save Changes
                </button>
                <button
                  onClick={handleCancel}
                  className="btn-secondary flex items-center"
                >
                  <X size={20} className="mr-2" />
                  Cancel
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Information */}
            <div className="lg:col-span-2">
              <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Personal Information</h2>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          className="input"
                        />
                      ) : (
                        <div className="flex items-center p-3 bg-gray-50 rounded-md">
                          <User size={16} className="mr-3 text-gray-500" />
                          <span>{user.firstName}</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          className="input"
                        />
                      ) : (
                        <div className="flex items-center p-3 bg-gray-50 rounded-md">
                          <User size={16} className="mr-3 text-gray-500" />
                          <span>{user.lastName}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    {isEditing ? (
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="input"
                      />
                    ) : (
                      <div className="flex items-center p-3 bg-gray-50 rounded-md">
                        <Mail size={16} className="mr-3 text-gray-500" />
                        <span>{user.email}</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="input"
                        placeholder="+420 123 456 789"
                      />
                    ) : (
                      <div className="flex items-center p-3 bg-gray-50 rounded-md">
                        <Phone size={16} className="mr-3 text-gray-500" />
                        <span>{formData.phone || 'Not provided'}</span>
                      </div>
                    )}
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Emergency Contact</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Contact Name
                        </label>
                        {isEditing ? (
                          <input
                            type="text"
                            name="emergencyContact"
                            value={formData.emergencyContact}
                            onChange={handleChange}
                            className="input"
                            placeholder="Emergency contact name"
                          />
                        ) : (
                          <div className="flex items-center p-3 bg-gray-50 rounded-md">
                            <User size={16} className="mr-3 text-gray-500" />
                            <span>{formData.emergencyContact || 'Not provided'}</span>
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Contact Phone
                        </label>
                        {isEditing ? (
                          <input
                            type="tel"
                            name="emergencyPhone"
                            value={formData.emergencyPhone}
                            onChange={handleChange}
                            className="input"
                            placeholder="+420 123 456 789"
                          />
                        ) : (
                          <div className="flex items-center p-3 bg-gray-50 rounded-md">
                            <Phone size={16} className="mr-3 text-gray-500" />
                            <span>{formData.emergencyPhone || 'Not provided'}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Membership Info Sidebar */}
            <div className="space-y-6">
              {/* Membership Status */}
              {currentMember && (
                <div className="card">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Membership Details</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                        currentMember.membership.status === 'active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {currentMember.membership.status === 'active' ? 'Active' : 'Pending'}
                      </span>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Member Since</label>
                      <div className="flex items-center text-gray-600">
                        <Calendar size={16} className="mr-2" />
                        <span>{format(new Date(currentMember.membership.startDate), 'MMM dd, yyyy')}</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Valid Until</label>
                      <div className="flex items-center text-gray-600">
                        <Calendar size={16} className="mr-2" />
                        <span>{format(new Date(currentMember.membership.endDate), 'MMM dd, yyyy')}</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Annual Fee</label>
                      <div className="flex items-center text-gray-600">
                        <CreditCard size={16} className="mr-2" />
                        <span>{currentMember.membership.feeAmount} CZK</span>
                      </div>
                    </div>

                    {currentMember.membership.feePaidDate && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Last Payment</label>
                        <div className="flex items-center text-gray-600">
                          <CreditCard size={16} className="mr-2" />
                          <span>{format(new Date(currentMember.membership.feePaidDate), 'MMM dd, yyyy')}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Quick Actions */}
              <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
                
                <div className="space-y-3">
                  <button className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-md transition-colors duration-200">
                    Change Password
                  </button>
                  <button className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-md transition-colors duration-200">
                    Download Membership Card
                  </button>
                  <button className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-md transition-colors duration-200">
                    View Payment History
                  </button>
                  <button className="w-full text-left p-3 bg-red-50 hover:bg-red-100 text-red-700 rounded-md transition-colors duration-200">
                    Deactivate Account
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MemberProfile