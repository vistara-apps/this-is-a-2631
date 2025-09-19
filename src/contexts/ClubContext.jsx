import React, { createContext, useContext, useState, useEffect } from 'react'
import { format, addDays } from 'date-fns'

const ClubContext = createContext()

export const useClub = () => {
  const context = useContext(ClubContext)
  if (!context) {
    throw new Error('useClub must be used within a ClubProvider')
  }
  return context
}

export const ClubProvider = ({ children }) => {
  const [clubData, setClubData] = useState({
    clubId: '1',
    name: 'Nohejbalový Club',
    publicInfo: 'Welcome to our premier nohejbal club where excellence meets passion.',
    contactEmail: 'info@nohejbalovyclub.com',
    contactPhone: '+420 123 456 789',
    logoUrl: '/logo.png'
  })

  const [events, setEvents] = useState([
    {
      eventId: '1',
      clubId: '1',
      title: 'Training Session',
      description: 'Regular training session for all members',
      startTime: format(addDays(new Date(), 1), "yyyy-MM-dd'T'18:00"),
      endTime: format(addDays(new Date(), 1), "yyyy-MM-dd'T'20:00"),
      location: 'Main Court',
      rsvpOpen: true,
      rsvpClosed: false
    },
    {
      eventId: '2',
      clubId: '1',
      title: 'Team Meeting',
      description: 'Monthly team meeting to discuss club matters',
      startTime: format(addDays(new Date(), 3), "yyyy-MM-dd'T'19:00"),
      endTime: format(addDays(new Date(), 3), "yyyy-MM-dd'T'21:00"),
      location: 'Club House',
      rsvpOpen: true,
      rsvpClosed: false
    }
  ])

  const [rsvps, setRsvps] = useState([])
  const [members, setMembers] = useState([
    {
      userId: '1',
      email: 'admin@clubsync.com',
      firstName: 'John',
      lastName: 'Doe',
      role: 'admin',
      membership: {
        membershipId: '1',
        status: 'active',
        startDate: '2024-01-01',
        endDate: '2024-12-31',
        feeAmount: 500,
        feePaidDate: '2024-01-01'
      }
    },
    {
      userId: '2',
      email: 'coach@clubsync.com',
      firstName: 'Jane',
      lastName: 'Smith',
      role: 'coach',
      membership: {
        membershipId: '2',
        status: 'active',
        startDate: '2024-01-01',
        endDate: '2024-12-31',
        feeAmount: 0,
        feePaidDate: '2024-01-01'
      }
    },
    {
      userId: '3',
      email: 'member@clubsync.com',
      firstName: 'Mike',
      lastName: 'Johnson',
      role: 'member',
      membership: {
        membershipId: '3',
        status: 'active',
        startDate: '2024-01-01',
        endDate: '2024-12-31',
        feeAmount: 500,
        feePaidDate: '2024-01-01'
      }
    }
  ])

  const [penalties, setPenalties] = useState([])
  const [documents, setDocuments] = useState([
    {
      documentId: '1',
      clubId: '1',
      title: 'Club Rules and Regulations',
      fileUrl: '/documents/club-rules.pdf',
      uploadedDate: '2024-01-01',
      description: 'Official club rules and regulations document'
    },
    {
      documentId: '2',
      clubId: '1',
      title: 'Training Schedule',
      fileUrl: '/documents/training-schedule.pdf',
      uploadedDate: '2024-01-15',
      description: 'Current training schedule for all teams'
    }
  ])

  const addEvent = (eventData) => {
    const newEvent = {
      eventId: Date.now().toString(),
      clubId: clubData.clubId,
      ...eventData,
      rsvpOpen: true,
      rsvpClosed: false
    }
    setEvents(prev => [...prev, newEvent])
    return newEvent
  }

  const updateEvent = (eventId, eventData) => {
    setEvents(prev => prev.map(event => 
      event.eventId === eventId ? { ...event, ...eventData } : event
    ))
  }

  const deleteEvent = (eventId) => {
    setEvents(prev => prev.filter(event => event.eventId !== eventId))
    setRsvps(prev => prev.filter(rsvp => rsvp.eventId !== eventId))
  }

  const addRsvp = (eventId, userId, status) => {
    const existingRsvp = rsvps.find(r => r.eventId === eventId && r.userId === userId)
    
    if (existingRsvp) {
      setRsvps(prev => prev.map(rsvp => 
        rsvp.eventId === eventId && rsvp.userId === userId 
          ? { ...rsvp, status, timestamp: new Date().toISOString() }
          : rsvp
      ))
    } else {
      const newRsvp = {
        rsvpId: Date.now().toString(),
        eventId,
        userId,
        status,
        timestamp: new Date().toISOString()
      }
      setRsvps(prev => [...prev, newRsvp])
    }
  }

  const addMember = (memberData) => {
    const newMember = {
      userId: Date.now().toString(),
      ...memberData,
      role: 'member',
      membership: {
        membershipId: Date.now().toString(),
        status: 'pending',
        startDate: new Date().toISOString().split('T')[0],
        endDate: format(addDays(new Date(), 365), 'yyyy-MM-dd'),
        feeAmount: 500,
        feePaidDate: null
      }
    }
    setMembers(prev => [...prev, newMember])
    return newMember
  }

  const updateMemberStatus = (userId, status) => {
    setMembers(prev => prev.map(member => 
      member.userId === userId 
        ? { 
            ...member, 
            membership: { 
              ...member.membership, 
              status,
              feePaidDate: status === 'active' ? new Date().toISOString().split('T')[0] : member.membership.feePaidDate
            }
          }
        : member
    ))
  }

  const addPenalty = (penaltyData) => {
    const newPenalty = {
      penaltyId: Date.now().toString(),
      clubId: clubData.clubId,
      ...penaltyData,
      dateIssued: new Date().toISOString().split('T')[0]
    }
    setPenalties(prev => [...prev, newPenalty])
    return newPenalty
  }

  const addDocument = (documentData) => {
    const newDocument = {
      documentId: Date.now().toString(),
      clubId: clubData.clubId,
      ...documentData,
      uploadedDate: new Date().toISOString().split('T')[0]
    }
    setDocuments(prev => [...prev, newDocument])
    return newDocument
  }

  const value = {
    clubData,
    events,
    rsvps,
    members,
    penalties,
    documents,
    addEvent,
    updateEvent,
    deleteEvent,
    addRsvp,
    addMember,
    updateMemberStatus,
    addPenalty,
    addDocument
  }

  return (
    <ClubContext.Provider value={value}>
      {children}
    </ClubContext.Provider>
  )
}