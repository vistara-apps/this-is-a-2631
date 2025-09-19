import React, { useState } from 'react'
import { useClub } from '../../contexts/ClubContext'
import Navbar from '../../components/Navbar'
import { Users, Search, Filter, Mail, Phone, Calendar, CreditCard, CheckCircle, Clock } from 'lucide-react'
import { format } from 'date-fns'

const ManageMembers = () => {
  const { members, updateMemberStatus } = useClub()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedMember, setSelectedMember] = useState(null)

  const filteredMembers = members.filter(member => {
    const matchesSearch = 
      member.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || member.membership.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const handleStatusChange = (userId, newStatus) => {
    updateMemberStatus(userId, newStatus)
    if (selectedMember && selectedMember.userId === userId) {
      setSelectedMember({
        ...selectedMember,
        membership: { ...selectedMember.membership, status: newStatus }
      })
    }
  }

  const stats = {
    total: members.length,
    active: members.filter(m => m.membership.status === 'active').length,
    pending: members.filter(m => m.membership.status === 'pending').length,
    revenue: members.reduce((sum, m) => sum + (m.membership.feePaidDate ? m.membership.feeAmount : 0), 0)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="py-8">
        <div className="max-w-6xl mx-auto px-5">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Manage Members</h1>
            <p className="text-gray-600">View and manage club membership</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="card text-center">
              <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
              <div className="text-gray-600">Total Members</div>
            </div>
            <div className="card text-center">
              <div className="text-2xl font-bold text-green-600">{stats.active}</div>
              <div className="text-gray-600">Active Members</div>
            </div>
            <div className="card text-center">
              <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
              <div className="text-gray-600">Pending Members</div>
            </div>
            <div className="card text-center">
              <div className="text-2xl font-bold text-primary">{stats.revenue.toLocaleString()} CZK</div>
              <div className="text-gray-600">Total Revenue</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Members List */}
            <div className="lg:col-span-2">
              <div className="card">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4 md:mb-0">Members</h2>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Search */}
                    <div className="relative">
                      <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search members..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                      />
                    </div>

                    {/* Filter */}
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    >
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="pending">Pending</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  {filteredMembers.map((member) => (
                    <div
                      key={member.userId}
                      onClick={() => setSelectedMember(member)}
                      className={`border rounded-lg p-4 cursor-pointer transition-all duration-200 hover:shadow-md ${
                        selectedMember?.userId === member.userId 
                          ? 'border-primary bg-blue-50' 
                          : 'border-gray-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {member.firstName} {member.lastName}
                          </h3>
                          <p className="text-gray-600 text-sm">{member.email}</p>
                          <p className="text-gray-500 text-sm">
                            Member since: {format(new Date(member.membership.startDate), 'MMM dd, yyyy')}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            member.membership.status === 'active' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {member.membership.status}
                          </span>
                          <p className="text-sm text-gray-500 mt-1">
                            {member.membership.feeAmount} CZK
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}

                  {filteredMembers.length === 0 && (
                    <div className="text-center py-8">
                      <Users size={48} className="mx-auto text-gray-400 mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">No members found</h3>
                      <p className="text-gray-600">Try adjusting your search or filter criteria</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Member Details */}
            <div>
              {selectedMember ? (
                <div className="card">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Member Details</h2>
                  
                  <div className="space-y-6">
                    {/* Personal Info */}
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-3">Personal Information</h3>
                      <div className="space-y-3">
                        <div className="flex items-center">
                          <Mail size={16} className="mr-3 text-gray-500" />
                          <span className="text-gray-700">{selectedMember.email}</span>
                        </div>
                        <div className="flex items-center">
                          <Phone size={16} className="mr-3 text-gray-500" />
                          <span className="text-gray-700">
                            {selectedMember.phone || 'Not provided'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Membership Info */}
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-3">Membership</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Status:</span>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            selectedMember.membership.status === 'active' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {selectedMember.membership.status}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Valid until:</span>
                          <span className="text-gray-900">
                            {format(new Date(selectedMember.membership.endDate), 'MMM dd, yyyy')}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Annual fee:</span>
                          <span className="text-gray-900">{selectedMember.membership.feeAmount} CZK</span>
                        </div>
                        
                        {selectedMember.membership.feePaidDate && (
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Last payment:</span>
                            <span className="text-gray-900">
                              {format(new Date(selectedMember.membership.feePaidDate), 'MMM dd, yyyy')}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-3">Actions</h3>
                      <div className="space-y-2">
                        {selectedMember.membership.status === 'pending' && (
                          <button
                            onClick={() => handleStatusChange(selectedMember.userId, 'active')}
                            className="w-full btn-primary flex items-center justify-center"
                          >
                            <CheckCircle size={16} className="mr-2" />
                            Approve Membership
                          </button>
                        )}
                        
                        {selectedMember.membership.status === 'active' && (
                          <button
                            onClick={() => handleStatusChange(selectedMember.userId, 'pending')}
                            className="w-full bg-yellow-500 text-white py-2 px-4 rounded-md hover:bg-yellow-600 transition-colors duration-200 flex items-center justify-center"
                          >
                            <Clock size={16} className="mr-2" />
                            Set to Pending
                          </button>
                        )}
                        
                        <button className="w-full btn-outline">
                          Send Email
                        </button>
                        
                        <button className="w-full bg-red-500 text-white py-2 px-4 rounded-md hover:bg-red-600 transition-colors duration-200">
                          Remove Member
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="card text-center py-12">
                  <Users size={48} className="mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a Member</h3>
                  <p className="text-gray-600">Click on a member from the list to view their details</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ManageMembers