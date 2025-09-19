import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useClub } from '../../contexts/ClubContext'
import Navbar from '../../components/Navbar'
import { Calendar, Users, FileText, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import { format } from 'date-fns'

const MemberDashboard = () => {
  const { user } = useAuth()
  const { events, rsvps, members, documents } = useClub()

  // Get current user's membership info
  const currentMember = members.find(m => m.userId === user.userId)
  const upcomingEvents = events.filter(event => new Date(event.startTime) > new Date()).slice(0, 3)
  const userRsvps = rsvps.filter(rsvp => rsvp.userId === user.userId)
  const recentDocuments = documents.slice(0, 3)

  const getRsvpStatus = (eventId) => {
    const rsvp = userRsvps.find(r => r.eventId === eventId)
    return rsvp ? rsvp.status : 'no-response'
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'attending': return 'text-green-600'
      case 'not-attending': return 'text-red-600'
      case 'maybe': return 'text-yellow-600'
      default: return 'text-gray-500'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'attending': return <CheckCircle size={16} className="text-green-600" />
      case 'not-attending': return <XCircle size={16} className="text-red-600" />
      case 'maybe': return <AlertCircle size={16} className="text-yellow-600" />
      default: return <Clock size={16} className="text-gray-500" />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="py-8">
        <div className="max-w-6xl mx-auto px-5">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome back, {user.firstName}!
            </h1>
            <p className="text-gray-600">Here's what's happening in your club</p>
          </div>

          {/* Membership Status */}
          {currentMember && (
            <div className="card mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">Membership Status</h2>
                  <div className="flex items-center space-x-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      currentMember.membership.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {currentMember.membership.status === 'active' ? 'Active' : 'Pending'}
                    </span>
                    <span className="text-gray-600">
                      Valid until: {format(new Date(currentMember.membership.endDate), 'MMM dd, yyyy')}
                    </span>
                  </div>
                </div>
                <Link to="/member/profile" className="btn-outline">
                  View Profile
                </Link>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Upcoming Events */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                  <Calendar className="mr-2" size={24} />
                  Upcoming Events
                </h2>
                <Link to="/member/training" className="text-primary hover:underline">
                  View all
                </Link>
              </div>

              <div className="space-y-4">
                {upcomingEvents.length > 0 ? (
                  upcomingEvents.map((event) => (
                    <div key={event.eventId} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{event.title}</h3>
                          <p className="text-gray-600 text-sm mt-1">{event.description}</p>
                          <div className="flex items-center text-sm text-gray-500 mt-2">
                            <span>📅 {format(new Date(event.startTime), 'MMM dd, yyyy')}</span>
                            <span className="mx-2">•</span>
                            <span>🕐 {format(new Date(event.startTime), 'HH:mm')}</span>
                            <span className="mx-2">•</span>
                            <span>📍 {event.location}</span>
                          </div>
                        </div>
                        <div className="flex items-center ml-4">
                          {getStatusIcon(getRsvpStatus(event.eventId))}
                          <span className={`ml-1 text-sm font-medium ${getStatusColor(getRsvpStatus(event.eventId))}`}>
                            {getRsvpStatus(event.eventId) === 'attending' ? 'Attending' :
                             getRsvpStatus(event.eventId) === 'not-attending' ? 'Not attending' :
                             getRsvpStatus(event.eventId) === 'maybe' ? 'Maybe' : 'No response'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-8">No upcoming events</p>
                )}
              </div>
            </div>

            {/* Recent Documents */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                  <FileText className="mr-2" size={24} />
                  Recent Documents
                </h2>
                <Link to="/member/documents" className="text-primary hover:underline">
                  View all
                </Link>
              </div>

              <div className="space-y-4">
                {recentDocuments.length > 0 ? (
                  recentDocuments.map((document) => (
                    <div key={document.documentId} className="border border-gray-200 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-900">{document.title}</h3>
                      <p className="text-gray-600 text-sm mt-1">{document.description}</p>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-sm text-gray-500">
                          Uploaded: {format(new Date(document.uploadedDate), 'MMM dd, yyyy')}
                        </span>
                        <button className="text-primary hover:underline text-sm">
                          Download
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-8">No documents available</p>
                )}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <Link to="/member/training" className="card hover:shadow-lg transition-shadow duration-200">
              <div className="text-center">
                <div className="bg-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Calendar className="text-white" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Training Schedule</h3>
                <p className="text-gray-600">View and RSVP to training sessions</p>
              </div>
            </Link>

            <Link to="/member/profile" className="card hover:shadow-lg transition-shadow duration-200">
              <div className="text-center">
                <div className="bg-accent rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Users className="text-white" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">My Profile</h3>
                <p className="text-gray-600">Update your personal information</p>
              </div>
            </Link>

            <div className="card">
              <div className="text-center">
                <div className="bg-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <FileText className="text-white" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Club Documents</h3>
                <p className="text-gray-600">Access important club documents</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MemberDashboard