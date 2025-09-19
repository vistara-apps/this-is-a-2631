import React, { useState } from 'react'
import { useClub } from '../../contexts/ClubContext'
import { useAuth } from '../../contexts/AuthContext'
import Navbar from '../../components/Navbar'
import { Plus, AlertTriangle, Calendar, User, FileText } from 'lucide-react'
import { format } from 'date-fns'

const ManagePenalties = () => {
  const { penalties, addPenalty, members } = useClub()
  const { user } = useAuth()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    userId: '',
    reason: '',
    sanction: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    addPenalty({
      ...formData,
      adminId: user.userId
    })
    
    setFormData({
      userId: '',
      reason: '',
      sanction: ''
    })
    setShowCreateForm(false)
  }

  const handleCancel = () => {
    setShowCreateForm(false)
    setFormData({
      userId: '',
      reason: '',
      sanction: ''
    })
  }

  const getMemberName = (userId) => {
    const member = members.find(m => m.userId === userId)
    return member ? `${member.firstName} ${member.lastName}` : 'Unknown Member'
  }

  const getAdminName = (adminId) => {
    const admin = members.find(m => m.userId === adminId)
    return admin ? `${admin.firstName} ${admin.lastName}` : 'Unknown Admin'
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="py-8">
        <div className="max-w-6xl mx-auto px-5">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Manage Penalties</h1>
              <p className="text-gray-600">Track and manage disciplinary actions</p>
            </div>
            <button
              onClick={() => setShowCreateForm(true)}
              className="btn-primary flex items-center"
            >
              <Plus size={20} className="mr-2" />
              Add Penalty
            </button>
          </div>

          {/* Create Form */}
          {showCreateForm && (
            <div className="card mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Add New Penalty</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="userId" className="block text-sm font-medium text-gray-700 mb-2">
                    Member *
                  </label>
                  <select
                    id="userId"
                    name="userId"
                    required
                    value={formData.userId}
                    onChange={handleChange}
                    className="input"
                  >
                    <option value="">Select a member</option>
                    {members.filter(m => m.role === 'member').map((member) => (
                      <option key={member.userId} value={member.userId}>
                        {member.firstName} {member.lastName} ({member.email})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="reason" className="block text-sm font-medium text-gray-700 mb-2">
                    Reason *
                  </label>
                  <textarea
                    id="reason"
                    name="reason"
                    required
                    rows={3}
                    value={formData.reason}
                    onChange={handleChange}
                    className="input resize-none"
                    placeholder="Describe the reason for this penalty..."
                  />
                </div>

                <div>
                  <label htmlFor="sanction" className="block text-sm font-medium text-gray-700 mb-2">
                    Sanction *
                  </label>
                  <textarea
                    id="sanction"
                    name="sanction"
                    required
                    rows={3}
                    value={formData.sanction}
                    onChange={handleChange}
                    className="input resize-none"
                    placeholder="Describe the sanction or penalty imposed..."
                  />
                </div>

                <div className="flex space-x-4">
                  <button type="submit" className="btn-primary">
                    Add Penalty
                  </button>
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Penalties List */}
          <div className="space-y-6">
            {penalties.length > 0 ? (
              penalties.map((penalty) => (
                <div key={penalty.penaltyId} className="card">
                  <div className="flex items-start space-x-4">
                    <div className="bg-red-100 rounded-full p-3">
                      <AlertTriangle className="text-red-600" size={24} />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            Penalty for {getMemberName(penalty.userId)}
                          </h3>
                          <div className="flex items-center text-sm text-gray-500 mt-1 space-x-4">
                            <div className="flex items-center">
                              <Calendar size={14} className="mr-1" />
                              <span>Issued: {format(new Date(penalty.dateIssued), 'MMM dd, yyyy')}</span>
                            </div>
                            <div className="flex items-center">
                              <User size={14} className="mr-1" />
                              <span>By: {getAdminName(penalty.adminId)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Reason:</h4>
                          <p className="text-gray-700 bg-gray-50 p-3 rounded-md">{penalty.reason}</p>
                        </div>
                        
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Sanction:</h4>
                          <p className="text-gray-700 bg-red-50 p-3 rounded-md border border-red-100">
                            {penalty.sanction}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="card text-center py-12">
                <AlertTriangle size={48} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No penalties recorded</h3>
                <p className="text-gray-600 mb-4">
                  No disciplinary actions have been recorded yet. This is a good sign!
                </p>
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="btn-primary"
                >
                  Add First Penalty
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ManagePenalties