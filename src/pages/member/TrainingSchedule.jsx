import React, { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useClub } from '../../contexts/ClubContext'
import Navbar from '../../components/Navbar'
import { Calendar, MapPin, Clock, Users, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import { format } from 'date-fns'

const TrainingSchedule = () => {
  const { user } = useAuth()
  const { events, rsvps, addRsvp } = useClub()
  const [filter, setFilter] = useState('all') // all, attending, not-attending, no-response

  const userRsvps = rsvps.filter(rsvp => rsvp.userId === user.userId)

  const getRsvpStatus = (eventId) => {
    const rsvp = userRsvps.find(r => r.eventId === eventId)
    return rsvp ? rsvp.status : 'no-response'
  }

  const handleRsvp = (eventId, status) => {
    addRsvp(eventId, user.userId, status)
  }

  const filteredEvents = events.filter(event => {
    if (filter === 'all') return true
    return getRsvpStatus(event.eventId) === filter
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'attending': return 'text-green-600 bg-green-50 border-green-200'
      case 'not-attending': return 'text-red-600 bg-red-50 border-red-200'
      case 'maybe': return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      default: return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'attending': return <CheckCircle size={16} />
      case 'not-attending': return <XCircle size={16} />
      case 'maybe': return <AlertCircle size={16} />
      default: return <Clock size={16} />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="py-8">
        <div className="max-w-6xl mx-auto px-5">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Training Schedule</h1>
            <p className="text-gray-600">View upcoming training sessions and manage your attendance</p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4 mb-8">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-md font-medium transition-colors duration-200 ${
                filter === 'all' 
                  ? 'bg-primary text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Events ({events.length})
            </button>
            <button
              onClick={() => setFilter('attending')}
              className={`px-4 py-2 rounded-md font-medium transition-colors duration-200 flex items-center ${
                filter === 'attending' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <CheckCircle size={16} className="mr-2" />
              Attending ({userRsvps.filter(r => r.status === 'attending').length})
            </button>
            <button
              onClick={() => setFilter('not-attending')}
              className={`px-4 py-2 rounded-md font-medium transition-colors duration-200 flex items-center ${
                filter === 'not-attending' 
                  ? 'bg-red-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <XCircle size={16} className="mr-2" />
              Not Attending ({userRsvps.filter(r => r.status === 'not-attending').length})
            </button>
            <button
              onClick={() => setFilter('no-response')}
              className={`px-4 py-2 rounded-md font-medium transition-colors duration-200 flex items-center ${
                filter === 'no-response' 
                  ? 'bg-gray-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Clock size={16} className="mr-2" />
              No Response ({events.filter(e => getRsvpStatus(e.eventId) === 'no-response').length})
            </button>
          </div>

          {/* Events List */}
          <div className="space-y-6">
            {filteredEvents.length > 0 ? (
              filteredEvents.map((event) => {
                const rsvpStatus = getRsvpStatus(event.eventId)
                const isUpcoming = new Date(event.startTime) > new Date()
                
                return (
                  <div key={event.eventId} className="card">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">{event.title}</h3>
                            <p className="text-gray-600 mb-4">{event.description}</p>
                          </div>
                          <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(rsvpStatus)}`}>
                            <div className="flex items-center">
                              {getStatusIcon(rsvpStatus)}
                              <span className="ml-2">
                                {rsvpStatus === 'attending' ? 'Attending' :
                                 rsvpStatus === 'not-attending' ? 'Not attending' :
                                 rsvpStatus === 'maybe' ? 'Maybe' : 'No response'}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                          <div className="flex items-center">
                            <Calendar size={16} className="mr-2 text-primary" />
                            <span>{format(new Date(event.startTime), 'EEEE, MMM dd, yyyy')}</span>
                          </div>
                          <div className="flex items-center">
                            <Clock size={16} className="mr-2 text-primary" />
                            <span>
                              {format(new Date(event.startTime), 'HH:mm')} - {format(new Date(event.endTime), 'HH:mm')}
                            </span>
                          </div>
                          <div className="flex items-center">
                            <MapPin size={16} className="mr-2 text-primary" />
                            <span>{event.location}</span>
                          </div>
                        </div>
                      </div>

                      {/* RSVP Buttons */}
                      {isUpcoming && event.rsvpOpen && !event.rsvpClosed && (
                        <div className="mt-6 lg:mt-0 lg:ml-8">
                          <div className="flex flex-col sm:flex-row gap-2">
                            <button
                              onClick={() => handleRsvp(event.eventId, 'attending')}
                              className={`px-4 py-2 rounded-md font-medium transition-colors duration-200 flex items-center justify-center ${
                                rsvpStatus === 'attending'
                                  ? 'bg-green-600 text-white'
                                  : 'bg-green-100 text-green-700 hover:bg-green-200'
                              }`}
                            >
                              <CheckCircle size={16} className="mr-2" />
                              Attending
                            </button>
                            <button
                              onClick={() => handleRsvp(event.eventId, 'maybe')}
                              className={`px-4 py-2 rounded-md font-medium transition-colors duration-200 flex items-center justify-center ${
                                rsvpStatus === 'maybe'
                                  ? 'bg-yellow-600 text-white'
                                  : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                              }`}
                            >
                              <AlertCircle size={16} className="mr-2" />
                              Maybe
                            </button>
                            <button
                              onClick={() => handleRsvp(event.eventId, 'not-attending')}
                              className={`px-4 py-2 rounded-md font-medium transition-colors duration-200 flex items-center justify-center ${
                                rsvpStatus === 'not-attending'
                                  ? 'bg-red-600 text-white'
                                  : 'bg-red-100 text-red-700 hover:bg-red-200'
                              }`}
                            >
                              <XCircle size={16} className="mr-2" />
                              Can't attend
                            </button>
                          </div>
                        </div>
                      )}

                      {!isUpcoming && (
                        <div className="mt-6 lg:mt-0 lg:ml-8">
                          <span className="px-4 py-2 bg-gray-100 text-gray-600 rounded-md">
                            Event finished
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })
            ) : (
              <div className="card text-center py-12">
                <Calendar size={48} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No events found</h3>
                <p className="text-gray-600">
                  {filter === 'all' 
                    ? 'There are no scheduled events at the moment.'
                    : `You have no events with status "${filter.replace('-', ' ')}".`
                  }
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrainingSchedule