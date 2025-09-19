import React from 'react'
import { Link } from 'react-router-dom'
import { useClub } from '../../contexts/ClubContext'
import { useAuth } from '../../contexts/AuthContext'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { Calendar, Users, Trophy, Star } from 'lucide-react'

const HomePage = () => {
  const { clubData, events } = useClub()
  const { user } = useAuth()

  const upcomingEvents = events.slice(0, 3)

  return (
    <div className="min-h-screen bg-dark-primary">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-dark-primary to-dark-secondary text-white py-20">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">
                Welcome to our<br />
                <span className="text-accent">Nohejbalový Club</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                {clubData.publicInfo}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/membership" className="btn-primary text-center">
                  Become a Member
                </Link>
                <Link to="/about" className="btn-outline text-center">
                  Learn More
                </Link>
              </div>
            </div>

            {/* Member Login Card */}
            <div className="bg-dark-surface rounded-lg p-8 shadow-modal">
              <h3 className="text-2xl font-bold mb-6 text-center">Members Area</h3>
              {user ? (
                <div className="text-center">
                  <p className="text-gray-300 mb-4">Welcome back, {user.firstName}!</p>
                  <Link
                    to={user.role === 'admin' || user.role === 'coach' ? '/admin' : '/member'}
                    className="btn-primary w-full"
                  >
                    Go to Dashboard
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-gray-300 text-center mb-6">Access your training schedule and club information</p>
                  <Link to="/login" className="btn-primary w-full text-center block">
                    Member Login
                  </Link>
                  <Link to="/register" className="btn-outline w-full text-center block">
                    Join Club
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-5">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Why Choose Our Club?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Trophy className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Professional Training</h3>
              <p className="text-gray-600">Expert coaches and structured training programs</p>
            </div>
            <div className="text-center">
              <div className="bg-accent rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Great Community</h3>
              <p className="text-gray-600">Join a passionate community of nohejbal players</p>
            </div>
            <div className="text-center">
              <div className="bg-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Calendar className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Flexible Schedule</h3>
              <p className="text-gray-600">Multiple training sessions throughout the week</p>
            </div>
            <div className="text-center">
              <div className="bg-accent rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Star className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Competitive Play</h3>
              <p className="text-gray-600">Regular tournaments and league participation</p>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-5">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Upcoming Events
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcomingEvents.map((event) => (
              <div key={event.eventId} className="card">
                <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
                <p className="text-gray-600 mb-4">{event.description}</p>
                <div className="text-sm text-gray-500">
                  <p>📅 {new Date(event.startTime).toLocaleDateString()}</p>
                  <p>🕐 {new Date(event.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                  <p>📍 {event.location}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/membership" className="btn-primary">
              Join to See All Events
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default HomePage