import React, { useState } from 'react'
import { useClub } from '../../contexts/ClubContext'
import Navbar from '../../components/Navbar'
import { Plus, Calendar, MapPin, Users, Edit2, Trash2, Eye } from 'lucide-react'
import { format } from 'date-fns'

const ManageEvents = () => {
  const { events, addEvent, updateEvent, deleteEvent, rsvps } = useClub()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingEvent, setEditingEvent] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startTime: '',
    endTime: '',
    location: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (editingEvent) {
      updateEvent(editingEvent.eventId, formData)
      setEditingEvent(null)
    } else {
      addEvent(formData)
    }
    
    setFormData({
      title: '',
      description: '',
      startTime: '',
      endTime: '',
      location: ''
    })
    setShowCreateForm(false)
  }

  const handleEdit = (event) => {
    setEditingEvent(event)
    setFormData({
      title: event.title,
      description: event.description,
      startTime: event.startTime,
      endTime: event.endTime,
      location: event.location
    })
    setShowCreateForm(true)
  }

  const handleDelete = (eventId) => {
    if (confirm('Are you sure you want to delete this event?')) {
      deleteEvent(eventId)
    }
  }

  const handleCancel = () => {
    setShowCreateForm(false)
    setEditingEvent(null)
    setFormData({
      title: '',
      description: '',
      startTime: '',
      endTime: '',
      location: ''
    })
  }

  const getEventStats = (eventId) => {
    const eventRsvps = rsvps.filter(r => r.eventId === eventId)
    return {
      total: eventRsvps.length,
      attending: eventRsvps.filter(r => r.status === 'attending').length,
      notAttending: eventRsvps.filter(r => r.status === 'not-attending').length,
      maybe: eventRsvps.filter(r => r.status === 'maybe').length
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="py-8">
        <div className="max-w-6xl mx-auto px-5">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Manage Events</h1>
              <p className="text-gray-600">Create and manage training sessions and club events</p>
            </div>
            <button
              onClick={() => setShowCreateForm(true)}
              className="btn-primary flex items-center"
            >
              <Plus size={20} className="mr-2" />
              Create Event
            </button>
          </div>

          {/* Create/Edit Form */}
          {showCreateForm && (
            <div className="card mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                {editingEvent ? 'Edit Event' : 'Create New Event'}
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                    Event Title *
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    required
                    value={formData.title}
                    onChange={handleChange}
                    className="input"
                    placeholder="Training Session"
                  />
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={3}
                    value={formData.description}
                    onChange={handleChange}
                    className="input resize-none"
                    placeholder="Event description..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="startTime" className="block text-sm font-medium text-gray-700 mb-2">
                      Start Time *
                    </label>
                    <input
                      type="datetime-local"
                      id="startTime"
                      name="startTime"
                      required
                      value={formData.startTime}
                      onChange={handleChange}
                      className="input"
                    />
                  </div>

                  <div>
                    <label htmlFor="endTime" className="block text-sm font-medium text-gray-700 mb-2">
                      End Time *
                    </label>
                    <input
                      type="datetime-local"
                      id="endTime"
                      name="endTime"
                      required
                      value={formData.endTime}
                      onChange={handleChange}
                      className="input"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                    Location *
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    required
                    value={formData.location}
                    onChange={handleChange}
                    className="input"
                    placeholder="Main Court"
                  />
                </div>

                <div className="flex space-x-4">
                  <button type="submit" className="btn-primary">
                    {editingEvent ? 'Update Event' : 'Create Event'}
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

          {/* Events List */}
          <div className="space-y-6">
            {events.length > 0 ? (
              events.map((event) => {
                const stats = getEventStats(event.eventId)
                const isUpcoming = new Date(event.startTime) > new Date()
                
                return (
                  <div key={event.eventId} className="card">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">{event.title}</h3>
                            {event.description && (
                              <p className="text-gray-600 mb-4">{event.description}</p>
                            )}
                          </div>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            isUpcoming ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                          }`}>
                            {isUpcoming ? 'Upcoming' : 'Past'}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 mb-4">
                          <div className="flex items-center">
                            <Calendar size={16} className="mr-2 text-primary" />
                            <span>{format(new Date(event.startTime), 'EEEE, MMM dd, yyyy')}</span>
                          </div>
                          <div className="flex items-center">
                            <Calendar size={16} className="mr-2 text-primary" />
                            <span>
                              {format(new Date(event.startTime), 'HH:mm')} - {format(new Date(event.endTime), 'HH:mm')}
                            </span>
                          </div>
                          <div className="flex items-center">
                            <MapPin size={16} className="mr-2 text-primary" />
                            <span>{event.location}</span>
                          </div>
                        </div>

                        {/* RSVP Stats */}
                        <div className="flex flex-wrap gap-4 text-sm">
                          <div className="flex items-center">
                            <Users size={16} className="mr-1 text-green-600" />
                            <span className="text-green-600 font-medium">{stats.attending} attending</span>
                          </div>
                          <div className="flex items-center">
                            <Users size={16} className="mr-1 text-yellow-600" />
                            <span className="text-yellow-600 font-medium">{stats.maybe} maybe</span>
                          </div>
                          <div className="flex items-center">
                            <Users size={16} className="mr-1 text-red-600" />
                            <span className="text-red-600 font-medium">{stats.notAttending} not attending</span>
                          </div>
                          <div className="flex items-center">
                            <Users size={16} className="mr-1 text-gray-600" />
                            <span className="text-gray-600 font-medium">{stats.total} total responses</span>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="mt-6 lg:mt-0 lg:ml-8">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEdit(event)}
                            className="p-2 text-gray-600 hover:text-primary hover:bg-gray-100 rounded-md transition-colors duration-200"
                            title="Edit event"
                          >
                            <Edit2 size={20} />
                          </button>
                          <button
                            onClick={() => handleDelete(event.eventId)}
                            className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors duration-200"
                            title="Delete event"
                          >
                            <Trash2 size={20} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })
            ) : (
              <div className="card text-center py-12">
                <Calendar size={48} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No events yet</h3>
                <p className="text-gray-600 mb-4">Create your first event to get started</p>
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="btn-primary"
                >
                  Create Event
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ManageEvents