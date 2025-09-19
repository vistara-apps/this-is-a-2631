import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useClub } from '../../contexts/ClubContext'
import Navbar from '../../components/Navbar'
import { Users, Calendar, FileText, AlertTriangle, TrendingUp, Clock, DollarSign, Star } from 'lucide-react'

const AdminDashboard = () => {
  const { user } = useAuth()
  const { events, members, documents, penalties, rsvps } = useClub()

  // Calculate stats
  const activeMembers = members.filter(m => m.membership.status === 'active').length
  const pendingMembers = members.filter(m => m.membership.status === 'pending').length
  const upcomingEvents = events.filter(e => new Date(e.startTime) > new Date()).length
  const totalRevenue = members.reduce((sum, m) => sum + (m.membership.feePaidDate ? m.membership.feeAmount : 0), 0)

  // Recent activity
  const recentEvents = events.slice(0, 3)
  const recentMembers = members.slice(-3)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="py-8">
        <div className="max-w-6xl mx-auto px-5">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Admin Dashboard
            </h1>
            <p className="text-gray-600">
              Welcome back, {user.firstName}! Here's an overview of your club.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="card">
              <div className="flex items-center">
                <div className="bg-primary rounded-full p-3 mr-4">
                  <Users className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Active Members</p>
                  <p className="text-2xl font-bold text-gray-900">{activeMembers}</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center">
                <div className="bg-accent rounded-full p-3 mr-4">
                  <Calendar className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Upcoming Events</p>
                  <p className="text-2xl font-bold text-gray-900">{upcomingEvents}</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center">
                <div className="bg-yellow-500 rounded-full p-3 mr-4">
                  <Clock className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Pending Members</p>
                  <p className="text-2xl font-bold text-gray-900">{pendingMembers}</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center">
                <div className="bg-green-500 rounded-full p-3 mr-4">
                  <DollarSign className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Total Revenue</p>
                  <p className="text-2xl font-bold text-gray-900">{totalRevenue.toLocaleString()} CZK</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Recent Events */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Recent Events</h2>
                <Link to="/admin/events" className="text-primary hover:underline">
                  Manage Events
                </Link>
              </div>

              <div className="space-y-4">
                {recentEvents.map((event) => {
                  const eventRsvps = rsvps.filter(r => r.eventId === event.eventId)
                  const attendingCount = eventRsvps.filter(r => r.status === 'attending').length
                  
                  return (
                    <div key={event.eventId} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-gray-900">{event.title}</h3>
                          <p className="text-gray-600 text-sm">{event.location}</p>
                          <p className="text-gray-500 text-sm">
                            {new Date(event.startTime).toLocaleDateString()} at {new Date(event.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="text-sm text-gray-500">Attending</span>
                          <p className="text-lg font-semibold text-primary">{attendingCount}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Recent Members */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Recent Members</h2>
                <Link to="/admin/members" className="text-primary hover:underline">
                  Manage Members
                </Link>
              </div>

              <div className="space-y-4">
                {recentMembers.map((member) => (
                  <div key={member.userId} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {member.firstName} {member.lastName}
                        </h3>
                        <p className="text-gray-600 text-sm">{member.email}</p>
                        <p className="text-gray-500 text-sm">
                          Joined: {new Date(member.membership.startDate).toLocaleDateString()}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        member.membership.status === 'active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {member.membership.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link to="/admin/events" className="card hover:shadow-lg transition-shadow duration-200">
              <div className="text-center">
                <div className="bg-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Calendar className="text-white" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Manage Events</h3>
                <p className="text-gray-600">Create and manage training sessions</p>
              </div>
            </Link>

            <Link to="/admin/members" className="card hover:shadow-lg transition-shadow duration-200">
              <div className="text-center">
                <div className="bg-accent rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Users className="text-white" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Manage Members</h3>
                <p className="text-gray-600">View and manage club membership</p>
              </div>
            </Link>

            <Link to="/admin/documents" className="card hover:shadow-lg transition-shadow duration-200">
              <div className="text-center">
                <div className="bg-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <FileText className="text-white" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Documents</h3>
                <p className="text-gray-600">Manage club documents and files</p>
              </div>
            </Link>

            <Link to="/admin/penalties" className="card hover:shadow-lg transition-shadow duration-200">
              <div className="text-center">
                <div className="bg-red-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle className="text-white" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Penalties</h3>
                <p className="text-gray-600">Track disciplinary actions</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard